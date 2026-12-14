# Little You ♡

**A cute, interactive personality-quiz website in a soft Japanese kawaii style.**

Little You is a set of storybook-style personality quizzes that reveal "the little you hiding inside":
the mochi, cloud, or café kitten that matches your personality. A friendly mascot named Mochi guides
visitors through every page, cheers them on, and pops in now and then to say hi.

> Made by **Shelly Wu** as the final project for **Introduction to Web Design**.
> The quizzes are just for fun. They are not a scientific personality test.

---

## Table of Contents

1. [Project Summary](#project-summary)
2. [Getting Started](#getting-started)
3. [Features](#features)
4. [Project Structure](#project-structure)
5. [Technologies](#technologies)
6. [Design](#design)
7. [Accessibility & Responsiveness](#accessibility--responsiveness)
8. [Editing the Content](#editing-the-content)
9. [Documentation](#documentation)
10. [Credits](#credits)

---

## Project Summary

Little You grew out of a psychology class on **personality traits**. The idea was to turn that topic into
something light, cozy, and playful: short quizzes that read like picture books, with a happy result every time.

The website has **three pages**:

| Page | File | What it does |
|------|------|--------------|
| **Home** | `index.html` | Welcomes visitors, introduces Mochi, shows the three featured quizzes, and explains how a quiz works. |
| **Quizzes** | `quiz.html` | One page with three screens: a storybook shelf, the question pages, and the results. All three quizzes run here. |
| **About** | `about.html` | Tells the story behind the site: inspiration, the three storybook worlds, an FAQ, and a "Meet the maker" card. |

There are **three quizzes**, each with **10 questions** and **four possible results**:

| Quiz | Storybook world | Results |
|------|-----------------|---------|
| **Which Mochi Are You?** | A day in Mochi Village | Strawberry, Matcha, Vanilla, Taro |
| **What Kind of Cloud Is Your Mood?** | Floating over Cloud Town | Sunny, Rainbow, Drizzle, Sleepy |
| **Which Café Kitten Would Adopt You?** | An afternoon at Café Koneko | Mango, Skye, John, Luna |

Each answer adds one point to a result. The result with the most points wins. If two or three results tie,
the visitor gets **all of them**, with a special message from Mochi. With 10 questions, a four-way tie is impossible.

The whole site is a **static website**: plain HTML, CSS, and JavaScript, with no backend, database, or build step.
That means it can be hosted on the university's **i6 server** by uploading the folder as it is.

---

## Getting Started

### What you need

- A modern web browser (Chrome, Safari, Firefox, or Edge).
- Nothing to install: no npm, no frameworks, no build tools.

### Option 1: Open it directly

1. Download or copy the project folder.
2. Double-click **`index.html`** to open it in your browser.

Everything works this way, because all links and files use **relative paths**.

### Option 2: Run a small local server (recommended for testing)

A local server makes the site behave exactly like it will online. From inside the project folder, run
**one** of these commands (use whichever language is installed; Ruby comes with macOS):

```bash
python3 -m http.server 8000
```

```bash
ruby -run -e httpd . -p 8000
```

Then open **http://localhost:8000** in your browser.

### Option 3: Publish it on the i6 server

1. Upload the **whole project folder** (all `.html` files plus the `css/`, `js/`, and `images/` folders) to your web
   space on the i6 server, keeping the folder structure the same.
2. Visit the folder's address in a browser. `index.html` opens as the homepage.

Because every path is relative, the site works from any folder name or location on the server.

### Good to know

- You can link straight to one quiz: `quiz.html?quiz=mochi`, `quiz.html?quiz=cloud`, or `quiz.html?quiz=kitten`.
  Plain `quiz.html` shows the shelf with all three quizzes.
- The fonts load from Google Fonts. Without an internet connection, the site falls back to rounded system fonts.
- Some extras only appear on wide screens (**1200px and up**), such as the big reading-buddy Mochi beside the quiz.
  Make your browser window wide to see them.
- If a page looks out of date after changes, do a hard refresh (**Cmd+Shift+R** on Mac, **Ctrl+Shift+R** on Windows).

---

## Features

### Shared across all pages

- **Kawaii design system:** CSS variables hold the pastel palette, rounded corners, and soft shadows, so one
  change in `:root` updates the whole site.
- **Rounded typography:** *M PLUS Rounded 1c*, with heavy headings and airy body text. Headings resize smoothly
  with `clamp()`.
- **Sticky header & mobile menu:** links sit in a row on desktop. On phones they hide behind a round hamburger
  button that turns into an "×". If JavaScript can't run, the links simply show in a row, so the menu always works.
- **Squishy buttons:** pill-shaped buttons that lift on hover and press down when clicked, like a soft toy.
- **Washi-tape labels:** section labels look like strips of Japanese washi tape, with stripes, notched ends, and a tilt.
- **Fade-in on scroll:** sections gently rise into view as you scroll (`IntersectionObserver`).
- **Mochi companion:** every so often, Mochi slides in from a random side of the screen and does one of
  **six actions**, each with its own face, animation, and speech bubble:
  - ♡ forms a heart with its hands: *"Sending you some love!"*
  - flops over and stretches out its arms: *"I want cuddles!"*
  - peeks out from the edge of the screen: *"Found you!"*
  - happily hops up and down: *"You got this!"*
  - blushes and waves: *"H-hi there… ♡"*
  - falls asleep with floating "z Z z" symbols

  Before coming out, Mochi checks its corner, so it never covers links, buttons, headings, quiz answers, or the
  footer. It slides away when you scroll or click it, and it resizes for phones, tablets, and desktops.
- **Footer:** logo, page links, a "just for fun" note, and an automatic year.
- **Tab icon:** Mochi's face appears in the browser tab and when the site is saved to a phone's home screen.

### Home page

- **Hero section:** headline, intro, "Start a Quiz ♡" button, and fun stat pills.
- **Interactive Mochi mascot:** hover or tap Mochi and it bounces and says a new line each time
  ("Hello there!", "Pick a quiz~", "Nice to meet you!"…).
- **Featured quizzes:** three illustrated cards, each with its own pastel theme, linking straight into its quiz.
- **How it works:** three numbered steps explaining how to take a quiz.
- **Call-to-action banner:** a pink-to-sky gradient box inviting visitors to start.

### Quiz page

- **Storybook shelf:** all three quizzes, shown with the same cards as the homepage.
- **One question per storybook page:** a dashed stationery border, a ribbon bookmark, a scene icon, and the story text.
- **Illustrated answer cards:** four pastel cards with big emoji. The chosen card gets a thicker border and a
  little ♡ badge.
- **Progress bar:** "Page 3 of 10" with a pink-to-sky bar.
- **Next & Back:** answers never turn the page by themselves. Press **Next** when ready (pages can't be skipped),
  or **Back** to change an earlier answer. On Page 1, Back returns to the homepage.
- **Smooth page turns:** each new page fades in.
- **Cheering Mochi:** after Pages 3 and 7, Mochi pops up with an encouraging message.
- **Big reading buddy (wide screens):** a large Mochi sits beside the storybook page. On every new page it says a
  random positive message and makes a different face: happy, sparkly-eyed, winking, shy, or heart-eyed.
- **Fair scoring:** scores are recounted from zero each time, so changing an answer can never count twice.
- **Results with ties:** one card per winning result, each with a drawing, nickname, trait tags, a description,
  and "Mochi's tip". Ties show every winner and a special Mochi message. The heading matches each quiz's
  style, e.g. "You're a mix of 2 mochi!" or "2 kittens chose you!".
- **Talking result characters:** the result mochi, cloud, or kitten floats and says its own cute lines when
  hovered or tapped.
- **Retake & Back to quizzes:** start over, or pick another quiz.

### About page

- **Intro & a note from Mochi:** a letter on lined notepaper with a strip of washi tape, and a Mochi who talks
  when hovered or tapped.
- **Inspiration cards:** Japanese stationery, character cafés, and picture books.
- **Storybook worlds:** one card for each quiz world, listing its four results, with a link to start it.
- **FAQ:** five questions that open and close with no JavaScript (`<details>` and `<summary>`).
- **Meet the maker:** an introduction to Shelly Wu with an animated cartoon portrait that blinks, sways, and wiggles.
- **Behind the scenes:** how the site was built (HTML, CSS, JavaScript, responsive design).

---

## Project Structure

```
little-you/
├── index.html          Home page
├── quiz.html           Quiz page (shelf, questions, results)
├── about.html          About page
├── css/
│   ├── style.css       Shared design system: colors, fonts, buttons, header, footer, cards
│   ├── home.css        Home page styles
│   ├── quiz.css        Quiz page styles (storybook page, answers, results, reading buddy)
│   ├── about.css       About page styles
│   └── companion.css   The Mochi companion that pops in on every page
├── js/
│   ├── main.js         Shared scripts: mobile menu, fade-in on scroll, talking Mochi mascots
│   ├── quiz-data.js    All quiz content: questions, answers, results, Mochi's messages
│   ├── quiz.js         The quiz engine: paging, scoring, ties, results
│   └── companion.js    When and where the Mochi companion appears, and which action it does
├── images/
│   ├── favicon.svg     Tab icon: Mochi's face (SVG)
│   └── favicon.png     The same icon as a 180×180 PNG (backup and phone home-screen icon)
├── README.md           This file
├── FEATURES.md         Every finished component and how it works
├── PROMPT_LOG.md       Every prompt used to build the site, with what was achieved
└── CLAUDE.md           Project rules
```

All illustrations on the pages (Mochi, the clouds, the kittens, and the maker portrait) are drawn with
**inline SVG** and emoji. The `images/` folder only holds the tab icon.

---

## Technologies

| Technology | How it is used |
|------------|----------------|
| **HTML5** | Page structure, semantic sections, `<details>` FAQ, inline SVG drawings |
| **CSS3** | Custom properties, Flexbox, Grid, `clamp()`, media queries, keyframe animations, `clip-path`, gradients |
| **JavaScript (vanilla)** | Mobile menu, scroll animations, the quiz engine, scoring, and the Mochi companion |
| **Google Fonts** | *M PLUS Rounded 1c* |

No jQuery, frameworks, libraries, or build tools are used. The code is written to be readable for beginners,
with clear names and comments throughout.

---

## Design

- **Palette:** pastel pink `#f7b6cb`, sky blue `#b4dcf4`, matcha green `#c3dca9`, lavender `#d8cdf3`, and
  muted purple `#8e7ab5` / `#5b4b7a` for outlines and main text.
- **Text colors:** deeper shades of the same hues keep words easy to read: soft purple `#6e6189`,
  purple `#6f5c99`, and pink `#b84573`. The lighter pastels are used for backgrounds, borders, and decorations.
- **Style:** soft Japanese kawaii: rounded shapes, thick friendly outlines, washi tape, lined notepaper, and
  picture-book pages.
- **Mascot:** Mochi, a round white mochi with a little leaf sprout, pink cheeks, and a purple outline. It is an
  original character drawn for this project.
- **Motion:** gentle floating, bouncing, and twinkling, never fast or flashy.

---

## Accessibility & Responsiveness

- **Mobile-first layout** with breakpoints at **768px** (tablet), **960px** and **1200px** (desktop), plus a small-phone
  adjustment below 360px.
- Tested from **280px to 1440px** wide with **no horizontal scrolling**.
- Interactive mascots and answer cards are real `<button>` elements, so they work with a keyboard.
- The chosen answer uses `aria-pressed`, the progress bar has `role="progressbar"`, and decorative drawings are
  hidden from screen readers with `aria-hidden`.
- **Readable text:** every text color has at least **4.5:1 contrast** on its background (the WCAG AA
  guideline), checked on all three pages. The question text uses an even darker purple (about 6:1).
- Visitors who turn on **"reduce motion"** on their device get a calm site with animations turned off.
- If JavaScript is off, the navigation and page content still show.

---

## Editing the Content

- **Quiz questions, answers, and results:** edit `js/quiz-data.js`. Each answer has a `category` that
  matches one of the quiz's four results. The quiz engine in `quiz.js` doesn't need to change.
- **Mochi's cheering and positive messages:** `MOCHI_MESSAGES` at the bottom of `js/quiz-data.js`.
- **The Mochi companion's actions and lines:** the `ACTIONS` list at the top of `js/companion.js`.
  The timing settings (how soon and how often it appears) are right below it.
- **Colors:** the variables in `:root` at the top of `css/style.css`.

---

## Documentation

- **[FEATURES.md](FEATURES.md):** a ✅ checklist of every finished component, with a short explanation of how
  each one works.
- **[PROMPT_LOG.md](PROMPT_LOG.md):** every prompt used during development, word for word, with a summary of
  what was achieved each time.

---

## Credits

- **Design, concept & content:** Shelly Wu (NYU, Psychology), for Introduction to Web Design.
- **Font:** [M PLUS Rounded 1c](https://fonts.google.com/specimen/M+PLUS+Rounded+1c) from Google Fonts
  (SIL Open Font License).
- **Illustrations:** original inline SVG drawings made for this project.

Made with ♡, and lots of mochi.
