/* ==========================================================
   Little You — Quiz Engine (quiz.html only)
   ----------------------------------------------------------
   This code works for ANY quiz in quiz-data.js.
   It never mentions "strawberry" or "matcha": it only reads
   the quiz data, so new quizzes need no new code.

   1. Page elements & quiz state
   2. Starting a quiz
   3. Showing a question
   4. Choosing answers, Back & Next
   5. Scoring (reusable)
   6. The result screen
   7. Mochi pop-up (7b: big reading buddy on wide screens)
   8. Getting started when the page loads
   ========================================================== */

document.addEventListener("DOMContentLoaded", function () {

  /* ---------- 1. Page elements & quiz state ---------- */

  // The three screens
  var shelfScreen = document.getElementById("shelf-screen");
  var questionScreen = document.getElementById("question-screen");
  var resultScreen = document.getElementById("result-screen");

  // Parts of the question screen
  var quizName = document.getElementById("quiz-name");
  var progress = document.getElementById("progress");
  var progressFill = document.getElementById("progress-fill");
  var pageCounter = document.getElementById("page-counter");
  var bookPage = document.getElementById("book-page");
  var sceneIcon = document.getElementById("scene-icon");
  var sceneTitle = document.getElementById("scene-title");
  var sceneText = document.getElementById("scene-text");
  var answerGrid = document.getElementById("answer-grid");
  var backButton = document.getElementById("back-button");
  var nextButton = document.getElementById("next-button");

  // Parts of the result screen
  var resultHeading = document.getElementById("result-heading");
  var resultIntro = document.getElementById("result-intro");
  var resultCards = document.getElementById("result-cards");
  var retakeButton = document.getElementById("retake-button");

  // Mochi pop-up
  var mochiPop = document.getElementById("mochi-pop");
  var mochiPopText = document.getElementById("mochi-pop-text");

  // Big reading buddy beside the page (only shown on wide screens)
  var buddy = document.getElementById("quiz-buddy");
  var buddyBubble = document.getElementById("quiz-buddy-bubble");
  var buddyMochi = document.getElementById("quiz-buddy-mochi");

  // Quiz state: everything we need to remember while the quiz runs
  var quiz = null;           // the quiz being played (an object from QUIZZES)
  var quizId = "";           // its id, for example "mochi"
  var currentIndex = 0;      // which question is showing (0 = the first one)
  var selectedAnswers = [];  // the category chosen on each page, e.g. ["taro", "matcha"]
  var mochiBreaksShown = []; // pop-up spots Mochi has already visited
  var isChangingPage = false; // true during the fade, so double-clicks are ignored
  var lastMochiMessage = "";
  var mochiTimer;
  var buddyTimer;

  var FADE_TIME = 300; // milliseconds; matches the 0.3s transition in quiz.css


  /* ---------- 2. Starting a quiz ---------- */

  // Show one screen and hide the other two
  function showScreen(screenToShow) {
    [shelfScreen, questionScreen, resultScreen].forEach(function (screen) {
      screen.hidden = (screen !== screenToShow);
    });
    window.scrollTo(0, 0);
  }

  function startQuiz(id) {
    quizId = id;
    quiz = QUIZZES[id];

    // Reset everything so a retake starts fresh
    currentIndex = 0;
    selectedAnswers = [];
    mochiBreaksShown = [];
    isChangingPage = false;

    quizName.textContent = quiz.title;
    document.title = quiz.title + " | Little You";
    progress.setAttribute("aria-valuemax", quiz.questions.length);

    showScreen(questionScreen);
    showQuestion();

    // The big buddy says hello once it has popped in
    setTimeout(function () {
      buddySay(pickRandom(MOCHI_MESSAGES.positive));
    }, 700);
  }


  /* ---------- 3. Showing a question ---------- */

  function showQuestion() {
    var question = quiz.questions[currentIndex];
    var total = quiz.questions.length;
    var pageNumber = currentIndex + 1;

    // Storybook text
    sceneIcon.textContent = question.icon;
    sceneTitle.textContent = question.title;
    sceneText.textContent = question.text;

    // Page counter and progress bar
    pageCounter.textContent = "Page " + pageNumber + " of " + total;
    progressFill.style.width = (pageNumber / total) * 100 + "%";
    progress.setAttribute("aria-valuenow", pageNumber);

    // Build the four answer cards
    answerGrid.innerHTML = "";
    question.answers.forEach(function (answer) {
      var card = document.createElement("button");
      card.type = "button";
      card.className = "answer-card";
      card.innerHTML =
        '<span class="answer-emoji" aria-hidden="true">' + answer.emoji + "</span>" +
        "<span>" + answer.text + "</span>";

      // If the visitor already answered this page (they pressed Back),
      // show their earlier choice as selected
      var isChosen = selectedAnswers[currentIndex] === answer.category;
      card.classList.toggle("is-selected", isChosen);
      card.setAttribute("aria-pressed", isChosen);

      card.addEventListener("click", function () {
        chooseAnswer(answer.category, card);
      });

      answerGrid.appendChild(card);
    });

    updateNavButtons();
  }

  function updateNavButtons() {
    var isLastPage = currentIndex === quiz.questions.length - 1;
    var hasAnswer = selectedAnswers[currentIndex] !== undefined;

    // Back always works: on Page 1 it leads to the homepage (see goBack)
    backButton.disabled = false;
    nextButton.disabled = !hasAnswer; // can't skip a page without answering
    nextButton.textContent = isLastPage ? "See my result ♡" : "Next →";
  }


  /* ---------- 4. Choosing answers, Back & Next ---------- */

  function chooseAnswer(category, chosenCard) {
    if (isChangingPage) {
      return; // ignore clicks while the page is fading
    }

    // Save the answer for THIS page. If the visitor changes their mind,
    // the old answer is simply replaced, so it can never count twice.
    selectedAnswers[currentIndex] = category;

    // Highlight the chosen card only
    answerGrid.querySelectorAll(".answer-card").forEach(function (card) {
      var isChosen = card === chosenCard;
      card.classList.toggle("is-selected", isChosen);
      card.setAttribute("aria-pressed", isChosen);
    });
    // The page does NOT turn by itself: choosing an answer
    // only switches on the Next button.
    updateNavButtons();
  }

  function goNext() {
    // Don't move on while fading, or if this page has no answer yet
    if (isChangingPage || selectedAnswers[currentIndex] === undefined) {
      return;
    }

    if (currentIndex < quiz.questions.length - 1) {
      changePage(currentIndex + 1);
    } else {
      showResults();
    }
  }

  function goBack() {
    if (isChangingPage) {
      return; // ignore clicks while the page is fading
    }

    if (currentIndex === 0) {
      // On the very first page there is no earlier page,
      // so Back takes the visitor to the homepage instead.
      window.location.href = "index.html";
    } else {
      changePage(currentIndex - 1);
    }
  }

  // Fade the storybook page out, swap the question, then fade it back in
  function changePage(newIndex) {
    var isGoingForward = newIndex > currentIndex;
    isChangingPage = true;
    bookPage.classList.add("is-fading");

    setTimeout(function () {
      currentIndex = newIndex;
      showQuestion();
      bookPage.classList.remove("is-fading");
      isChangingPage = false;

      // Move keyboard / screen-reader focus to the new page title
      sceneTitle.focus({ preventScroll: true });

      // On small screens, scroll back up if the page top is hidden
      if (bookPage.getBoundingClientRect().top < 0) {
        questionScreen.scrollIntoView({ behavior: "smooth" });
      }

      // Mochi pops up after certain pages (only once per quiz)
      // newIndex is also the number of pages finished so far
      if (isGoingForward &&
          quiz.mochiBreaks.indexOf(newIndex) !== -1 &&
          mochiBreaksShown.indexOf(newIndex) === -1) {
        mochiBreaksShown.push(newIndex);
        showMochi(pickRandom(MOCHI_MESSAGES.cheer));
      } else if (isGoingForward) {
        // On every other new page, the big buddy says something positive
        buddySay(pickRandom(MOCHI_MESSAGES.positive));
      }
    }, FADE_TIME);
  }

  backButton.addEventListener("click", goBack);
  nextButton.addEventListener("click", goNext);


  /* ---------- 5. Scoring (reusable) ---------- */

  // Count the points for each category.
  // We always start again from zero and count the saved answers,
  // so a changed answer is never counted twice.
  function calculateScores(quizData, answers) {
    var scores = {};

    // Every category starts with 0 points
    quizData.categories.forEach(function (category) {
      scores[category] = 0;
    });

    // Each saved answer gives its category 1 point
    answers.forEach(function (category) {
      scores[category] = scores[category] + 1;
    });

    return scores;
  }

  // Find the category (or categories, if tied) with the highest score
  function findWinners(quizData, scores) {
    var highest = 0;
    quizData.categories.forEach(function (category) {
      if (scores[category] > highest) {
        highest = scores[category];
      }
    });

    return quizData.categories.filter(function (category) {
      return scores[category] === highest;
    });
  }


  /* ---------- 6. The result screen ---------- */

  function showResults() {
    var scores = calculateScores(quiz, selectedAnswers);
    var winners = findWinners(quiz, scores);

    // Heading text depends on how many results tied
    if (winners.length === 1) {
      // winnerHeading comes from the quiz data, e.g. "You are a {name}!".
      // replace() swaps {name} for the result's name.
      resultHeading.textContent = quiz.winnerHeading.replace("{name}", quiz.results[winners[0]].name);
      resultIntro.textContent = "Here's the little you hiding inside ♡";
    } else {
      // tieHeading comes from the quiz data, e.g. "You're a mix of {count} mochi!"
      // or "{count} kittens chose you!". replace() swaps {count} for the number of ties.
      resultHeading.textContent = quiz.tieHeading.replace("{count}", winners.length);
      resultIntro.textContent = "Your answers were so balanced that more than one result matches you ♡";
    }

    // Build one card per winning category
    resultCards.innerHTML = "";
    resultCards.classList.toggle("is-single", winners.length === 1);
    winners.forEach(function (category) {
      resultCards.appendChild(createResultCard(quiz.results[category]));
    });

    showScreen(resultScreen);
    resultHeading.focus({ preventScroll: true });

    // Mochi celebrates ties (each quiz has its own tie messages).
    // Otherwise, hide any cheer message still showing from the last pages.
    if (winners.length === 2) {
      showMochi(pickRandom(quiz.tieMessages.two));
    } else if (winners.length >= 3) {
      showMochi(pickRandom(quiz.tieMessages.three));
    } else {
      mochiPop.classList.remove("is-visible");
    }
  }

  function createResultCard(result) {
    var card = document.createElement("article");
    card.className = "card result-card";

    // Trait tags, e.g. <span class="tag">Cheerful</span>
    var traitTags = result.traits.map(function (trait) {
      return '<span class="tag">' + trait + "</span>";
    }).join("");

    // Pick the drawing for this quiz: "mochi", "cloud", or "kitten" (set in quiz-data.js)
    var drawing;
    if (quiz.character === "cloud") {
      drawing = cloudDrawing();
    } else if (quiz.character === "kitten") {
      drawing = kittenDrawing(result); // each kitten has its own eyes and markings
    } else {
      drawing = mochiDrawing();
    }

    // The small emoji on top of the character (e.g. 🍓 on Strawberry Mochi).
    // Results without a "topping" in quiz-data.js (the kittens) get none.
    var toppingHtml = "";
    if (result.topping) {
      toppingHtml = '<span class="result-topping">' + result.topping + "</span>";
    }

    // The character is a button so visitors can hover over it or tap it.
    // .result-character-stage gets the "is-happy" class (see makeMochiTalk in main.js).
    card.innerHTML =
      '<div class="result-character-stage">' +
        '<p class="result-bubble" aria-live="polite"></p>' +
        '<button type="button" class="result-character" style="--character-color: ' + result.color + '"' +
        ' aria-label="Say hi to ' + result.name + '">' +
          '<span class="result-character-bounce" aria-hidden="true">' +
            drawing +
            toppingHtml +
          "</span>" +
        "</button>" +
      "</div>" +
      "<h3>" + result.name + "</h3>" +
      '<p class="result-nickname">' + result.nickname + "</p>" +
      '<div class="result-traits">' + traitTags + "</div>" +
      "<p>" + result.description + "</p>" +
      '<p class="result-tip"><strong>Mochi\'s tip:</strong> ' + result.tip + "</p>";

    // Make the result character say its own lines on hover or tap
    // (makeMochiTalk is the same function the homepage Mochi uses)
    if (result.sayings) {
      makeMochiTalk(
        card.querySelector(".result-character-stage"),
        card.querySelector(".result-character"),
        card.querySelector(".result-bubble"),
        result.sayings
      );
    }

    return card;
  }

  // The mochi drawing used on result cards.
  // The body has class "character-body", so CSS can color it per result.
  function mochiDrawing() {
    return (
      '<svg viewBox="0 0 200 170">' +
        '<ellipse cx="100" cy="160" rx="58" ry="7" fill="#5b4b7a" opacity="0.08"/>' +
        '<path class="character-body" d="M22 105 C22 57 58 33 100 33 C142 33 178 57 178 105 C178 143 144 155 100 155 C56 155 22 143 22 105 Z" stroke="#5b4b7a" stroke-width="5"/>' +
        '<ellipse cx="74" cy="93" rx="8" ry="10" fill="#5b4b7a"/>' +
        '<ellipse cx="126" cy="93" rx="8" ry="10" fill="#5b4b7a"/>' +
        '<circle cx="77" cy="89" r="3" fill="#fff"/>' +
        '<circle cx="129" cy="89" r="3" fill="#fff"/>' +
        '<ellipse cx="54" cy="113" rx="12" ry="7" fill="#f47a9a" opacity="0.45"/>' +
        '<ellipse cx="146" cy="113" rx="12" ry="7" fill="#f47a9a" opacity="0.45"/>' +
        '<path d="M88 111 q6 8 12 0 q6 8 12 0" stroke="#5b4b7a" stroke-width="4" stroke-linecap="round" fill="none"/>' +
      "</svg>"
    );
  }

  // The cloud drawing used on cloud quiz result cards.
  // Three round bumps on top and a flat bottom, with the same cute face.
  function cloudDrawing() {
    return (
      '<svg viewBox="0 0 200 170">' +
        '<ellipse cx="100" cy="160" rx="62" ry="7" fill="#5b4b7a" opacity="0.08"/>' +
        '<path class="character-body" d="M44 144 a33 33 0 0 1 6 -64 a48 48 0 0 1 92 -8 a36 36 0 0 1 10 72 Z" stroke="#5b4b7a" stroke-width="5" stroke-linejoin="round"/>' +
        '<ellipse cx="78" cy="112" rx="7" ry="9" fill="#5b4b7a"/>' +
        '<ellipse cx="122" cy="112" rx="7" ry="9" fill="#5b4b7a"/>' +
        '<circle cx="80" cy="108" r="2.5" fill="#fff"/>' +
        '<circle cx="124" cy="108" r="2.5" fill="#fff"/>' +
        '<ellipse cx="62" cy="126" rx="10" ry="6" fill="#f47a9a" opacity="0.45"/>' +
        '<ellipse cx="138" cy="126" rx="10" ry="6" fill="#f47a9a" opacity="0.45"/>' +
        '<path d="M90 126 q5 7 10 0 q5 7 10 0" stroke="#5b4b7a" stroke-width="4" stroke-linecap="round" fill="none"/>' +
      "</svg>"
    );
  }

  // The kitten drawing used on kitten quiz result cards.
  // Unlike the mochi and cloud, each kitten looks a little different,
  // so this function reads three settings from the result in quiz-data.js:
  //   eyeColor    - the color of the eyes (e.g. sky blue for Skye)
  //   accentColor - the color of the markings
  //   pattern     - "tabby" (forehead stripes), "points" (darker ears and
  //                 face, like a Ragdoll), or "none"
  function kittenDrawing(result) {
    var outline = "#5b4b7a";

    // Inner ears: pink normally, or the darker marking color for "points"
    var innerEarColor = result.pattern === "points" ? result.accentColor : "#f7b6cb";

    // Extra markings, drawn on top of the face
    var markings = "";
    if (result.pattern === "tabby") {
      markings =
        '<path d="M100 48 v16 M84 51 l4 13 M116 51 l-4 13" stroke="' + result.accentColor +
        '" stroke-width="6" stroke-linecap="round"/>';
    } else if (result.pattern === "points") {
      markings =
        '<ellipse cx="100" cy="112" rx="40" ry="26" fill="' + result.accentColor + '" opacity="0.45"/>';
    }

    // One eye: colored circle, dark pupil, white sparkle
    function eye(x) {
      return (
        '<ellipse cx="' + x + '" cy="98" rx="11" ry="13" fill="' + result.eyeColor + '" stroke="' + outline + '" stroke-width="3"/>' +
        '<ellipse cx="' + x + '" cy="99" rx="4" ry="8" fill="' + outline + '"/>' +
        '<circle cx="' + (x + 4) + '" cy="92" r="3" fill="#fff"/>'
      );
    }

    return (
      '<svg viewBox="0 0 200 170">' +
        '<ellipse cx="100" cy="163" rx="60" ry="6" fill="' + outline + '" opacity="0.08"/>' +
        // ears (behind the head)
        '<path class="character-body" d="M38 78 L50 18 L94 50 Z" stroke="' + outline + '" stroke-width="5" stroke-linejoin="round"/>' +
        '<path class="character-body" d="M162 78 L150 18 L106 50 Z" stroke="' + outline + '" stroke-width="5" stroke-linejoin="round"/>' +
        '<path d="M52 62 L56 34 L78 50 Z" fill="' + innerEarColor + '"/>' +
        '<path d="M148 62 L144 34 L122 50 Z" fill="' + innerEarColor + '"/>' +
        // head
        '<ellipse class="character-body" cx="100" cy="102" rx="72" ry="56" stroke="' + outline + '" stroke-width="5"/>' +
        markings +
        eye(74) + eye(126) +
        // blush, nose, mouth, whiskers
        '<ellipse cx="56" cy="124" rx="10" ry="6" fill="#f47a9a" opacity="0.35"/>' +
        '<ellipse cx="144" cy="124" rx="10" ry="6" fill="#f47a9a" opacity="0.35"/>' +
        '<path d="M94 113 h12 l-6 7 Z" fill="#f47a9a"/>' +
        '<path d="M100 120 q-5 7 -11 3 M100 120 q5 7 11 3" stroke="' + outline + '" stroke-width="3.5" stroke-linecap="round" fill="none"/>' +
        '<path d="M44 112 l-24 -5 M44 120 l-24 3 M156 112 l24 -5 M156 120 l24 3" stroke="' + outline + '" stroke-width="3" stroke-linecap="round"/>' +
      "</svg>"
    );
  }

  retakeButton.addEventListener("click", function () {
    startQuiz(quizId);
  });


  /* ---------- 7. Mochi pop-up ---------- */

  // Pick a random message, but never the same one twice in a row
  function pickRandom(messages) {
    var message;
    do {
      message = messages[Math.floor(Math.random() * messages.length)];
    } while (messages.length > 1 && message === lastMochiMessage);
    lastMochiMessage = message;
    return message;
  }

  function showMochi(message) {
    // On wide screens the big buddy is already beside the page,
    // so it says the message instead of the small corner pop-up
    if (isBuddyShowing()) {
      buddySay(message);
      return;
    }

    mochiPopText.textContent = message;
    mochiPop.classList.add("is-visible");

    // Slide back down after 3.5 seconds
    clearTimeout(mochiTimer);
    mochiTimer = setTimeout(function () {
      mochiPop.classList.remove("is-visible");
    }, 3500);
  }

  // Tapping Mochi hides it early
  mochiPop.addEventListener("click", function () {
    mochiPop.classList.remove("is-visible");
  });


  /* ---------- 7b. Big reading buddy (wide screens) ---------- */

  // Is the big buddy on screen right now?
  // CSS hides it below 1200px wide, and it lives on the question screen,
  // so it is only showing on a wide screen while a question is shown.
  function isBuddyShowing() {
    return !questionScreen.hidden && getComputedStyle(buddy).display !== "none";
  }

  // Make the big buddy bounce and say a message for 4 seconds
  // The faces Mochi can make while talking (they match data-face in quiz.css)
  var BUDDY_FACES = ["happy", "sparkle", "wink", "shy", "love"];
  var lastBuddyFace = "";

  // Pick a new face, never the same one twice in a row
  function pickBuddyFace() {
    var face;
    do {
      face = BUDDY_FACES[Math.floor(Math.random() * BUDDY_FACES.length)];
    } while (face === lastBuddyFace);
    lastBuddyFace = face;
    return face;
  }

  function buddySay(message) {
    if (!isBuddyShowing()) {
      return; // small screens: the buddy is hidden, so stay quiet
    }

    buddyBubble.textContent = message;
    buddy.setAttribute("data-face", pickBuddyFace()); // a new expression each time

    // Remove and re-add "is-happy" so the bounce plays again every time
    buddy.classList.remove("is-happy");
    void buddy.offsetWidth; // forces the browser to notice the change
    buddy.classList.add("is-happy");

    clearTimeout(buddyTimer);
    buddyTimer = setTimeout(function () {
      buddy.classList.remove("is-happy");
      buddy.setAttribute("data-face", "calm"); // back to the resting face
    }, 4000);
  }

  // Hovering (with a mouse) or clicking the buddy gets a new message too
  buddyMochi.addEventListener("pointerenter", function (event) {
    if (event.pointerType === "mouse") {
      buddySay(pickRandom(MOCHI_MESSAGES.positive));
    }
  });
  buddyMochi.addEventListener("click", function () {
    buddySay(pickRandom(MOCHI_MESSAGES.positive));
  });


  /* ---------- 8. Getting started when the page loads ---------- */

  // Read the quiz id from the address, e.g. quiz.html?quiz=mochi
  var params = new URLSearchParams(window.location.search);
  var requestedQuiz = params.get("quiz");

  if (requestedQuiz && QUIZZES[requestedQuiz]) {
    startQuiz(requestedQuiz);
  } else {
    showScreen(shelfScreen); // no quiz (or an unknown one): show the shelf
  }

});
