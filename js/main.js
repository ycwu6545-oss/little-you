/* ==========================================================
   Little You — Shared JavaScript (used by every page)
   ----------------------------------------------------------
   1. Mobile menu toggle
   2. Fade-in on scroll
   3. Footer year
   4. Interactive mochi mascots (homepage + About page)
   5. makeMochiTalk(): reusable talking mochi (homepage + quiz results)
   ========================================================== */

// Tell the CSS that JavaScript is running (used by the fade-in effect)
document.documentElement.classList.add("js");

// Wait until the HTML is loaded before running any code
document.addEventListener("DOMContentLoaded", function () {

  /* ---------- 1. Mobile menu toggle ---------- */
  var menuButton = document.querySelector(".nav-toggle");
  var menuLinks = document.querySelector(".nav-links");

  if (menuButton && menuLinks) {
    // Open or close the menu when the hamburger is clicked
    menuButton.addEventListener("click", function () {
      var isOpen = menuLinks.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", isOpen);
      menuButton.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    });

    // Close the menu after a link is clicked
    menuLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menuLinks.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open menu");
      });
    });
  }


  /* ---------- 2. Fade-in on scroll ---------- */
  // Any element with the class "reveal" fades up when it scrolls into view
  var revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target); // only animate once
        }
      });
    }, { threshold: 0.15 });

    revealItems.forEach(function (item, index) {
      // Small stagger so cards in a row appear one after another
      item.style.animationDelay = (index % 3) * 0.1 + "s";
      observer.observe(item);
    });
  } else {
    // Older browsers: just show everything
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }


  /* ---------- 3. Footer year ---------- */
  var yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }


  /* ---------- 4. Interactive mochi mascots (homepage + About page) ---------- */
  var heroArt = document.querySelector(".hero-art");
  var mochi = document.querySelector(".mascot-button");
  var bubble = document.querySelector(".speech-bubble");

  // Only run on pages that have the mascot (the homepage)
  if (heroArt && mochi && bubble) {
    // Everything Mochi can say. Add or change lines here!
    makeMochiTalk(heroArt, mochi, bubble, [
      "Hello there!",
      "Pick a quiz~",
      "Nice to meet you!",
      "You're so sweet ♡",
      "Mochi mochi~"
    ]);
  }

  // The little Mochi in the note on the About page
  var letterStage = document.querySelector(".letter-mochi-stage");
  var letterMochi = document.querySelector(".letter-mochi");
  var letterBubble = document.querySelector(".letter-bubble");

  if (letterStage && letterMochi && letterBubble) {
    makeMochiTalk(letterStage, letterMochi, letterBubble, [
      "That's me, Mochi!",
      "Thanks for visiting ♡",
      "I cheer in every quiz~",
      "Which world first?",
      "Mochi mochi~"
    ]);
  }

});


/* ---------- 5. makeMochiTalk(): a reusable "talking mochi" ----------
   stage:    the element that gets the "is-happy" class
             (CSS uses that class to bounce the mochi and show the bubble)
   button:   what visitors hover over or click
   bubble:   the speech bubble element
   messages: a list of lines; each hover or click shows the next one

   This function is outside the DOMContentLoaded block above, so
   other scripts (like quiz.js) can use it too. */
function makeMochiTalk(stage, button, bubble, messages) {
  var messageIndex = 0; // which message to show next (0 = the first one)
  var hideTimer;        // remembers the timer so we can reset it

  function talk() {
    // Put the next message in the bubble
    bubble.textContent = messages[messageIndex];

    // Move on to the next message. The % (remainder) sign makes the
    // number go back to 0 after the last message: 0, 1, 2, 0, 1...
    messageIndex = (messageIndex + 1) % messages.length;

    // Remove the class first so the bounce can play again
    // if the mochi is hovered or clicked twice in a row.
    stage.classList.remove("is-happy");
    void stage.offsetWidth; // tiny trick: makes the browser "notice" the removal
    stage.classList.add("is-happy");

    // Hide the bubble again after 2.5 seconds
    clearTimeout(hideTimer);
    hideTimer = setTimeout(function () {
      stage.classList.remove("is-happy");
    }, 2500);
  }

  // Hover: only for a real mouse. On phones, one tap also counts as a
  // "hover", which would make the mochi skip a message (or, on iPhones,
  // swallow the tap). Checking pointerType avoids both problems.
  button.addEventListener("pointerenter", function (event) {
    if (event.pointerType === "mouse") {
      talk();
    }
  });

  // Click, tap, or Enter/Space key
  button.addEventListener("click", talk);
}
