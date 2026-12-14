/* ==========================================================
   Little You — Mochi Companion (used by every page)
   ----------------------------------------------------------
   Every so often, Mochi slides in from the left or right edge
   of the screen, does one cute action, then slides away.

   1. The actions Mochi can do
   2. Timing settings
   3. When Mochi should stay away
   4. Checking that Mochi won't cover anything important
   5. Showing and hiding Mochi
   6. Clicking Mochi, scrolling, and resizing
   7. Start!
   ========================================================== */

document.addEventListener("DOMContentLoaded", function () {

  var companion = document.getElementById("companion");
  if (!companion) {
    return; // this page has no companion
  }

  var bubble = document.getElementById("companion-bubble");
  var mochi = document.getElementById("companion-mochi");


  /* ---------- 1. The actions Mochi can do ----------
     "name" matches data-action in css/companion.css.
     "time" is how long Mochi stays on screen (milliseconds).
     An empty message means no speech bubble. */
  var ACTIONS = [
    { name: "heart",  message: "Sending you some love!", time: 5000 },
    { name: "cuddle", message: "I want cuddles!",        time: 5500 },
    { name: "peek",   message: "Found you!",             time: 4000 },
    { name: "jump",   message: "You got this!",          time: 4500 },
    { name: "wave",   message: "H-hi there… ♡",          time: 4800 },
    { name: "sleep",  message: "",                       time: 6500 }
  ];

  // What Mochi says when it is clicked, just before it leaves
  var CLICK_MESSAGES = {
    sleep:   "Oh! You woke me up~",
    default: "Hehe~ see you soon!"
  };


  /* ---------- 2. Timing settings (milliseconds) ---------- */
  var FIRST_VISIT_MIN = 4000;    // first visit: 4–7 seconds after the page opens
  var FIRST_VISIT_MAX = 7000;
  var BETWEEN_MIN = 18000;       // then every 18–30 seconds
  var BETWEEN_MAX = 30000;
  var RETRY_DELAY = 4000;        // if Mochi can't come out now, try again soon
  var WIDE_SCREEN = 1200;        // matches the reading buddy's media query in quiz.css
  var SLIDE_OUT_TIME = 600;      // matches the leaving transition in the CSS

  var lastActionName = "";
  var visitTimer;                // waits until the next visit
  var leaveTimer;                // waits until Mochi leaves
  var shownAt = 0;               // when Mochi came out
  var lastScrollAt = 0;          // when the visitor last scrolled


  // Is the visitor on the quiz page, answering questions right now?
  function isAnsweringQuestions() {
    var questionScreen = document.getElementById("question-screen");
    return questionScreen !== null && !questionScreen.hidden;
  }

  /* ---------- 3. When Mochi should stay away ---------- */
  function shouldStayAway() {
    // The visitor is on another browser tab
    if (document.hidden) {
      return true;
    }

    // The mobile menu is open
    var menu = document.querySelector(".nav-links.is-open");
    if (menu) {
      return true;
    }

    // The visitor is scrolling right now (wait until they stop)
    if (Date.now() - lastScrollAt < 1500) {
      return true;
    }

    // Quiz questions on phones and tablets: the answers fill the screen,
    // so Mochi waits. (On wide screens it visits the empty left side.)
    if (isAnsweringQuestions() && window.innerWidth < WIDE_SCREEN) {
      return true;
    }

    // The big reading buddy is talking (one talking Mochi at a time!)
    var buddyTalking = document.querySelector(".quiz-buddy.is-happy");
    if (buddyTalking) {
      return true;
    }

    // The quiz pop-up Mochi is already talking
    var quizPop = document.querySelector(".mochi-pop.is-visible");
    if (quizPop) {
      return true;
    }

    return false;
  }


  /* ---------- 4. Checking that Mochi won't cover anything important ----------
     Before coming out, we check a few spots in the corner where Mochi and
     its bubble would appear. If any spot is on a link, button, heading or
     the footer, that side is not clear. */
  var IMPORTANT = "a, button, input, select, textarea, label, summary, " +
                  "h1, h2, h3, .site-footer, .answer-card, .quiz-nav, " +
                  ".quiz-container, .quiz-buddy";

  function isSideClear(side) {
    var size = companion.offsetWidth;          // Mochi's width (changes with screen size)
    var areaWidth = size * 2.2;                // Mochi + its bubble beside it
    if (isAnsweringQuestions()) {
      areaWidth = size * 1.5;                  // during questions the bubble sits above Mochi
    }
    var areaHeight = size * 1.9;
    var bottom = window.innerHeight - 8;
    var top = bottom - areaHeight;

    // Check a 4 × 4 grid of spots inside that area
    for (var row = 0; row < 4; row++) {
      for (var col = 0; col < 4; col++) {
        var x = 6 + (areaWidth - 12) * (col / 3);
        var y = top + (areaHeight - 6) * (row / 3);

        if (side === "right") {
          x = window.innerWidth - x;           // measure from the right edge instead
        }

        var element = document.elementFromPoint(x, y);
        if (element && element.closest(IMPORTANT)) {
          return false;
        }
      }
    }
    return true;
  }


  /* ---------- 5. Showing and hiding Mochi ---------- */

  // Pick a random action, but never the same one twice in a row.
  // During quiz questions, skip "cuddle": lying down takes too much room
  // beside the storybook page.
  function pickAction() {
    var choices = ACTIONS.filter(function (action) {
      if (isAnsweringQuestions() && action.name === "cuddle") {
        return false;
      }
      return action.name !== lastActionName;
    });
    return choices[Math.floor(Math.random() * choices.length)];
  }

  function randomBetween(min, max) {
    return min + Math.random() * (max - min);
  }

  function scheduleVisit(delay) {
    clearTimeout(visitTimer);
    visitTimer = setTimeout(tryToVisit, delay);
  }

  function tryToVisit() {
    if (shouldStayAway()) {
      scheduleVisit(RETRY_DELAY);
      return;
    }

    // Pick a random side. If it is busy, try the other side.
    // (During quiz questions on wide screens, the storybook page and the big
    // reading buddy count as "busy", so Mochi only uses the empty space below
    // the buddy or beside the page.)
    var side = Math.random() < 0.5 ? "left" : "right";
    if (!isSideClear(side)) {
      side = (side === "left") ? "right" : "left";
      if (!isSideClear(side)) {
        scheduleVisit(RETRY_DELAY); // both corners are busy: try later
        return;
      }
    }

    showMochi(side, pickAction());
  }

  function showMochi(side, action) {
    lastActionName = action.name;

    // Jump to the chosen edge without sliding across the screen
    companion.classList.add("no-transition");
    companion.classList.remove("from-left", "from-right", "is-leaving");
    companion.classList.add("from-" + side);
    companion.classList.toggle("in-quiz", isAnsweringQuestions()); // bubble above Mochi
    companion.setAttribute("data-action", action.name);
    void companion.offsetWidth;                // makes the browser apply the jump now
    companion.classList.remove("no-transition");

    bubble.textContent = action.message;
    bubble.hidden = (action.message === "");

    // Slide in
    companion.classList.add("is-visible");
    shownAt = Date.now();

    // Leave after the action's time
    clearTimeout(leaveTimer);
    leaveTimer = setTimeout(hideMochi, action.time);
  }

  // comeBackSoon = true when Mochi was only shooed away by scrolling
  function hideMochi(comeBackSoon) {
    if (!companion.classList.contains("is-visible")) {
      return;
    }
    clearTimeout(leaveTimer);
    companion.classList.add("is-leaving");
    companion.classList.remove("is-visible");

    // After sliding away, tidy up and plan the next visit
    setTimeout(function () {
      companion.classList.remove("is-leaving");
    }, SLIDE_OUT_TIME);

    if (comeBackSoon === true) {
      scheduleVisit(RETRY_DELAY * 2);
    } else {
      scheduleVisit(randomBetween(BETWEEN_MIN, BETWEEN_MAX));
    }
  }


  /* ---------- 6. Clicking Mochi, scrolling, and resizing ---------- */

  // Click Mochi: it says goodbye and leaves a moment later
  mochi.addEventListener("click", function () {
    var action = companion.getAttribute("data-action");
    bubble.textContent = CLICK_MESSAGES[action] || CLICK_MESSAGES.default;
    bubble.hidden = false;

    clearTimeout(leaveTimer);
    leaveTimer = setTimeout(hideMochi, 1200);
  });

  // If the visitor scrolls, Mochi politely slides away, so it never
  // sits on top of what they are reading. (We wait one second first,
  // so a tiny scroll right as Mochi arrives doesn't scare it off.)
  window.addEventListener("scroll", function () {
    lastScrollAt = Date.now();
    if (companion.classList.contains("is-visible") && Date.now() - shownAt > 1000) {
      hideMochi(true); // it peeks back a little later
    }
  }, { passive: true });

  // The screen size changed (for example, a phone was turned sideways)
  window.addEventListener("resize", function () {
    hideMochi(true);
  });


  /* ---------- 7. Start! ---------- */
  scheduleVisit(randomBetween(FIRST_VISIT_MIN, FIRST_VISIT_MAX));
});
