# Features

This file tracks each finished component of the website.
When a component is completed, it is added below with a ✅ and a short description of how it works.

## Completed Components

### Shared (all pages)

- ✅ **Shared stylesheet (`css/style.css`)** — Holds the kawaii design system: CSS variables for the
  pastel palette (pink, sky blue, matcha green, lavender, muted purple), rounded corner sizes, and shadows.
  It also styles the parts every page uses: buttons, cards, tags, the header, and the footer. Change a
  color in `:root` and it updates across the whole site.
  **Readable text colors:** the light accent colors (`--purple`, `--pink-deep`) are kept for borders and
  decorations, while words use deeper shades of the same hues: `--text-soft` (#6e6189), `--purple-text`
  (#6f5c99), and `--pink-text` (#b84573). Every text color has at least 4.5:1 contrast on the pastel
  backgrounds (the WCAG AA guideline). The current page in the menu uses dark purple text on its pink pill.
- ✅ **Rounded typography & hierarchy** — Uses the free Google Font *M PLUS Rounded 1c* (a rounded Japanese-style
  font), with rounded system fonts as a backup. Headings are heavy (weight 800) and paragraphs are light
  (weight 400) with extra line spacing, so headings stand out and body text is easy to read. The main
  heading uses `clamp()` so it shrinks smoothly on small screens.
- ✅ **Sticky header & navigation** — The header stays at the top while you scroll. On desktop the links
  sit in a row (Flexbox). On phones they hide behind a round hamburger button; `js/main.js` toggles an
  `is-open` class to show the menu and turns the button into an "X". The current page's link is
  highlighted with the `active` class. If JavaScript can't run (it's blocked, or the page is a static preview), the
  `html:not(.js)` rules in `style.css` hide the hamburger and show the links in a row under the logo, so the
  menu always works.
- ✅ **Squishy buttons** — Pill-shaped buttons with a thick outline and a flat "pop" shadow. On hover they
  lift up; when pressed they push down, like a soft toy. The secondary button is sky blue to balance the pink.
- ✅ **Washi-tape labels** — Small section labels (`.eyebrow`) look like strips of sky-blue Japanese washi tape:
  soft diagonal stripes from `repeating-linear-gradient`, notched ends from `clip-path`, and a slight tilt.
- ✅ **Fade-in on scroll** — Elements with the `reveal` class gently fade upward when they scroll into view.
  `js/main.js` uses `IntersectionObserver` to add `is-visible`, with a small stagger between cards.
  If JavaScript is off, everything still shows normally.
- ✅ **Mochi companion (`css/companion.css` + `js/companion.js`)** — On every page, Mochi sometimes slides in
  from a random side (left or right), does one of six actions, and slides away: heart hands ("Sending you some
  love!"), flopping over for cuddles ("I want cuddles!"), peeking from the edge ("Found you!"), happy hops ("You
  got this!"), blushing and waving ("H-hi there… ♡"), and sleeping with floating "z Z z". **How it works:** the
  drawing in each page holds every arm pose, eye, and mouth. Each piece has classes like `for-heart for-wave`.
  `companion.js` sets `data-action` on the companion, and a CSS rule for that action shows only its pieces and
  starts its keyframe animation. Mochi is mirrored with `scaleX(-1)` on the right, so it always faces the page.
  `setTimeout` timers bring it out 4–7 seconds after the page opens, then every 18–30 seconds. Before each
  visit, `document.elementFromPoint()` checks a grid of spots in the corner. If it finds a link, button,
  heading, quiz answer, or the footer, Mochi tries the other side or waits. During quiz questions on large
  screens (1200px and wider) it visits the empty space on either side of the storybook page (on the right, below
  the reading buddy), with its bubble right above it (class `in-quiz`). There it waits while the reading buddy is
  talking and skips the "cuddle" flop.
  On smaller screens it stays away during questions. It also stays away while the visitor is scrolling, while
  the mobile menu is open, or when the browser tab is hidden. It slides away when the visitor scrolls (and peeks
  back about 8 seconds later) or clicks it. Sizes: 84px on phones, 115px on tablets, and 140px on large screens.
- ✅ **Subtle animations** — Reusable `float`, `twinkle`, `wiggle`, and `bounce` keyframes. All motion is turned off
  for visitors whose device is set to "reduce motion".
- ✅ **Footer** — Logo, page links, and a "just for fun" note. The year is filled in automatically by JavaScript.
- ✅ **Tab icon (favicon)** — Every page shows Mochi's face in the browser tab. `images/favicon.svg` is a small
  SVG of Mochi for modern browsers, and `images/favicon.png` (180×180) is a backup for browsers that don't
  support SVG icons and the icon used when the site is saved to a phone's home screen (`apple-touch-icon`).
  All three are linked with relative paths in each page's `<head>`.
- ✅ **Responsive layout** — Mobile-first CSS with breakpoints at 768px (tablet), 960px (desktop), and 1200px
  (wide desktop extras such as the reading buddy), plus small-phone adjustments below 360px.
  Phones get tighter spacing (smaller section padding, smaller card pictures, a compact footer), and
  `@media (min-width: 768px)` brings back the roomier spacing on larger screens.
- ✅ **No horizontal overflow** — Tested from 280px to 1440px wide with no sideways scrolling. Long words wrap
  (`overflow-wrap: break-word`), and the quiz card grid uses `minmax(min(270px, 100%), 1fr)` so a card is
  never wider than the screen.

### Home page (`index.html` + `css/home.css`)

- ✅ **Hero section** — Headline, intro text, a "Start a Quiz ♡" button that links to `quiz.html`, and fun
  stat pills. Uses CSS Grid: stacked on phones, two columns on desktop. On phones the spacing is tighter and
  the two buttons sit side by side, so the quiz button is visible right away. The words "little you" are kept
  together with `white-space: nowrap`.
- ✅ **Interactive mochi mascot** — The original mochi character (inline SVG) stays still until a visitor hovers
  over it with a mouse or clicks/taps it. Then `js/main.js` adds the class `is-happy`, which plays a squishy CSS
  `bounce` animation and pops up a sky-blue speech bubble. The bubble hides again after 2.5 seconds.
  The mascot is a `<button>`, so it also works with the keyboard, and a small "Tap Mochi to say hi ♡"
  hint tells visitors it is interactive.
- ✅ **Rotating Mochi messages** — Mochi's lines are stored in a JavaScript array (`messages`): "Hello there!",
  "Pick a quiz~", "Nice to meet you!", "You're so sweet ♡", and "Mochi mochi~". Each hover or tap shows the
  next line, and the `%` (remainder) operator loops back to the first one after the last. Hover only counts
  for a real mouse (`event.pointerType === "mouse"`), so a phone tap shows exactly one new message.
  This code is now a reusable function, `makeMochiTalk()` in `js/main.js`, which the quiz result mochi uses too.
- ✅ **Featured quizzes** — Three illustrated quiz cards ("Which Mochi Are You?", cloud mood, café kitten) laid out with
  CSS Grid `auto-fit`, so they wrap to fit the screen. Each card has its own pastel theme, and its drawing
  wiggles on hover. Each "Take this quiz" link goes to `quiz.html?quiz=...` so the quiz page can open
  the right quiz.
- ✅ **How it works** — Three numbered step cards (pink, matcha, sky) explaining how to take a quiz. On phones,
  each step is a compact row (a 2-column CSS Grid: icon on the left, title and text on the right). On
  tablets and desktops they become three centered cards side by side.
- ✅ **Call-to-action banner** — A pink-to-sky gradient box with a final button to the quiz page.
  Its styles (`.cta-box`, `.cta-deco`) live in `css/style.css` (section 7c), so the About page reuses them.
  Its two small decorations only appear on larger screens, keeping the phone layout clean.
- ✅ **Shared quiz cards** — The card styles (`.quiz-grid`, `.quiz-card`) live in `css/style.css`, so the
  homepage and the quiz page's storybook shelf use the same cards.

### About page (`about.html` + `css/about.css`)

- ✅ **Intro** — A headline ("A tiny storybook world for big hearts") and two short paragraphs explaining what
  Little You is. On wide screens (960px and up), CSS Grid puts the text on the left and Mochi's note on the right.
- ✅ **A note from Mochi** — A card styled like lined Japanese notepaper: the lines are a
  `repeating-linear-gradient`, and a strip of green washi tape is drawn with `::before` and `clip-path`. The
  little Mochi inside is a `<button>` that bounces and says one of five lines on hover or tap, using the same
  `makeMochiTalk()` function as the homepage (set up in `main.js`, section 4).
- ✅ **Inspiration cards** — Three cards (Japanese stationery, character cafés, picture books). On phones the
  icon sits beside the text to save space; at 768px and up they become centered cards with the icon on top.
- ✅ **Storybook worlds** — One card per quiz world (Mochi Village, Cloud Town, Café Koneko) in its theme color,
  listing the four possible results as tags, with a link that starts that quiz.
- ✅ **FAQ** — Five questions (how results are chosen, ties, changing answers, privacy, "is this real?") built with
  the HTML `<details>` and `<summary>` elements, which open and close on click with no JavaScript. CSS hides the
  default triangle and draws a round "+" that rotates into an "×" when an answer is open (`.faq-item[open]`).
- ✅ **Meet the maker** — In the Behind the scenes section, a card introduces Shelly Wu (NYU sophomore, Psychology
  major) and explains that a psychology class on personality traits inspired the site. It includes a cartoon
  portrait drawn with SVG shapes (long black hair, black eyes, pink hair clip, purple T-shirt) inside a round
  frame (`border-radius: 50%` with `overflow: hidden`). CSS animates it: the eyes blink every 4 seconds
  (`scaleY` with `transform-box: fill-box`), the portrait sways gently, two sparkles twinkle, and it wiggles on
  hover. On phones the portrait sits above the text; at 768px and up it sits on the left.
- ✅ **Behind the scenes** — Four small cards (HTML, CSS, JavaScript, Responsive) about how the site was built:
  a 2×2 grid on phones and one row of four on tablets and desktops. The columns use `minmax(0, 1fr)`, and below
  360px the cards get slimmer padding and a slightly smaller heading, so "Responsive" fits on one line even on
  280px-wide phones.
- ✅ **Call to action** — The shared pink-to-sky box with a "Choose a quiz ✿" button.

### Quiz page (`quiz.html` + `css/quiz.css` + `js/quiz-data.js` + `js/quiz.js`)

- ✅ **Three screens on one page** — The shelf, the question page, and the result live in one HTML file.
  `quiz.js` shows one and hides the others with the `hidden` attribute, and each screen fades in.
  The web address chooses the quiz: `quiz.html?quiz=mochi` starts it, and plain `quiz.html` shows the shelf.
- ✅ **Storybook shelf** — Lists all three quizzes with the same cards as the homepage. All three quizzes are
  ready: "Which Mochi Are You?", "What Kind of Cloud Is Your Mood?", and "Which Café Kitten Would Adopt You?".
- ✅ **Quiz content kept separate** — All questions, answers, results, and Mochi's messages are in
  `js/quiz-data.js`. Each answer has a `category` (strawberry, matcha, vanilla, or taro). The order of the
  categories changes on every page, so there's no pattern to spot.
- ✅ **"Which Mochi Are You?" quiz** — 10 storybook pages describing one day in Mochi Village, with four results:
  Strawberry Mochi, Matcha Mochi, Vanilla Mochi, and Taro Mochi.
- ✅ **One question at a time, like a storybook page** — A white page with a dashed stationery border, a pink
  ribbon bookmark, a scene icon, a title, and the story text. The question sentence uses a darker purple
  (`#67588a`, about 6:1 contrast on white) so it is easier to read.
- ✅ **Illustrated answer cards** — Four `<button>` cards, each with a big emoji in a white circle and its own
  pastel color. They form a 2×2 CSS Grid on desktop and phones. Below 360px wide, a media query switches to
  one card per row with the emoji on the left.
- ✅ **Progress bar & page counter** — "Page 3 of 10", plus a pink-to-sky bar whose width JavaScript sets
  (30%). The bar has `role="progressbar"` for screen readers.
- ✅ **Next, Back, and changing answers** — Choosing an answer only highlights it; the page never turns by
  itself. Visitors can change their choice, then press "Next →", which only works once the page is answered,
  so pages can't be skipped. On the last page the button reads "See my result ♡". "← Back" returns to earlier
  pages and shows the earlier choice. Choosing again replaces it. On Page 1, where there is no earlier page,
  "← Back" takes the visitor to the homepage (`window.location.href = "index.html"`).
- ✅ **Fade between pages** — `quiz.js` adds the `is-fading` class (fade out and slide down 8px), swaps the
  question after 0.3 seconds, then removes the class to fade back in.
- ✅ **Mochi pop-ups** — After Pages 3 and 7, a small Mochi pops up, bounces, and
  says a random cheering line, never the same one twice in a row. It hides after 3.5 seconds, or sooner
  if tapped. It only appears once per spot, even if the visitor goes back and forward.
  If the result has no tie, any pop-up still showing is hidden when the result screen appears.
  On phones Mochi drops in just under the header so it never covers Back or Next. On tablets and desktops
  it slides up from the bottom-right corner. On screens 1200px and wider, the big reading buddy (below) says
  these cheer lines instead; the small pop-up is still used for tie messages on the result screen.
- ✅ **Big reading buddy (wide screens)** — On screens 1200px and wider, a large Mochi with a "Mochi ♡" name tag
  fills the empty space to the right of the storybook page. It pops in with a springy grow (`buddy-pop-in`)
  when a quiz starts, floats gently, and on every new page bounces and shows a speech bubble with a random
  positive message from `MOCHI_MESSAGES.positive` in `quiz-data.js` ("You're doing amazing!", "Take your time~
  no rush!"…). Hovering with a mouse or clicking it gets a new message. It is placed with `position: absolute`
  and `left: calc(50% + 380px + 2rem)` (just past the right edge of the 760px page), and `clamp()` sets its
  width. `buddySay()` in `quiz.js` only talks when the buddy is actually on screen, so smaller screens are
  unchanged. It is marked `aria-hidden` because it is decoration.
  **Changing faces:** its drawing holds six faces (calm, happy, sparkle, wink, shy, and heart-eyed love). Each
  time it talks, `buddySay()` picks a new face (never the same twice in a row) and sets it on `data-face`, and
  `quiz.css` shows only the matching `.face-…` group. When the bubble fades, it goes back to calm.
- ✅ **Reusable scoring system** — `calculateScores()` starts every category at 0 and adds 1 point for each saved
  answer. Answers are stored per page (`selectedAnswers[page]`) and scores are always counted again from
  zero, so a changed answer can never count twice. `findWinners()` returns every category that has the
  highest score. Neither function names a flavor, so any quiz in `quiz-data.js` can use them. Scores stay
  hidden during the quiz.
- ✅ **Result screen** — One result card per winner, showing a mochi drawing in that flavor's color with a
  topping, the name, a nickname, trait tags, a description, and "Mochi's tip". A two-way tie shows two
  cards, and Mochi says something like "Wow, you're so special! ♡". A three-way tie shows three cards,
  and Mochi says "A triple-flavor mochi! You're extra special!". With 10 questions a four-way tie is impossible.
- ✅ **Talking result mochi** — Each result mochi floats gently all the time. When a visitor hovers over it with a
  mouse or taps it, it bounces and a sky-blue bubble shows the next of its three flavor lines (for example,
  Strawberry says "Berry nice to meet you!", "You make me blush ♡", "Let's go on an adventure!"). The lines
  are stored as `sayings` in `quiz-data.js`. The mochi is a `<button>`, and it uses the same `makeMochiTalk()`
  function as the homepage Mochi.
- ✅ **Selected answer design (shared by every quiz)** — When an answer is clicked, `quiz.js` adds the
  `is-selected` class to that card and removes it from the other three (`classList.toggle`). It also sets
  `aria-pressed="true"` so screen readers announce the choice. In `quiz.css`, `.answer-card.is-selected` gives
  the card a 3px dark-purple border and a pop shadow, and its `::after` pseudo-element adds the round pink ♡
  badge in the top-right corner (placed with `position: absolute` inside the `position: relative` card). All
  quizzes share the same CSS and JS, so every quiz looks the same. Pressing Back restores the earlier choice.
- ✅ **Quiz 2: What Kind of Cloud Is Your Mood?** — 10 storybook pages about being a little cloud over Cloud
  Town, with four results: Sunny, Rainbow, Drizzle, and Sleepy Cloud. It only needed new content in
  `quiz-data.js`: the engine in `quiz.js` is reused unchanged. Each quiz now says which result drawing it
  uses (`character: "mochi"` or `"cloud"`), its own tie heading (`tieHeading`, e.g. "You're a mix of {count}
  clouds!"), and its own tie
  messages ("A triple-cloud sky! You're extra special!"). The cloud drawing is an SVG with three bumps; its
  color comes from each result, and it floats and talks just like the result mochi.
- ✅ **Quiz 3: Which Café Kitten Would Adopt You?** — 10 storybook pages about an afternoon at Café Koneko,
  with four kitten results: Mango (orange Chinese domestic cat, white eyes), Skye (Ragdoll with
  sky-blue eyes, "The Café Star"), John (British Blue, "The Quiet Observer"), and Luna (white cat with yellow
  eyes, "The Lap Cuddler"). `kittenDrawing(result)` in `quiz.js` draws a kitten face and reads three extra
  settings from each result: `eyeColor`, `accentColor`, and `pattern` ("tabby" adds forehead stripes, "points"
  darkens the ears and face like a Ragdoll). Unlike the mochi and clouds, the kittens have no emoji on their heads:
  `quiz.js` only adds the `.result-topping` span when a result has a `topping`. Each quiz also sets its own `winnerHeading`: the kitten quiz says
  "Mango chose you!" instead of "You are a …!", using `replace("{name}", …)`. Its `tieHeading` matches that
  style: a tie says "2 kittens chose you!" (`{count}` is swapped for the number of tied results), which also
  fits Mochi's tie message "Two kittens chose you? So special!".
- ✅ **Retake & Back to quizzes** — "Retake quiz ↻" resets everything and starts again at Page 1.
  "Back to quizzes" returns to the shelf.
