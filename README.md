# NIOS Class 12 — Focus Study Hub

A zero-build, matte-black interactive study web app for the **NIOS Class 12 Public Examination (60%) syllabus** across **Physics (312)**, **Chemistry (313)**, **Mathematics (311)**, and **English (302)**—built with plain HTML, CSS, vanilla JavaScript, and KaTeX (`mhchem` included for chemical equations).

## Deploy to GitHub Pages (Zero Build Step)

1. Create a new GitHub repository (e.g. `nios-study-hub`).
2. Upload all files inside this folder (`index.html`, `styles.css`, `app.js`, `.nojekyll`, `README.md`, and the `data/` directory) to the root of your repository.
3. In your repository on GitHub, go to **Settings → Pages → Build and deployment**, set **Source** to **Deploy from a branch**, select **`main` / `/ (root)`**, and click **Save**.

Your site will go live in ~1 minute. You can also open `index.html` directly on your laptop (`file://`) without running a local server.

---

## Project Structure

```text
├── index.html                   # App shell (KaTeX + mhchem via CDN)
├── styles.css                   # Matte-black frosted-glass design system
├── app.js                       # Hash routing, dynamic loader, localStorage progress
├── .nojekyll                    # Clean static hosting on GitHub Pages
├── README.md
└── data/
    ├── syllabus.js              # Full 77-lesson NIOS Public Exam syllabus map
    ├── CHAPTER_TEMPLATE.js      # Documented schema for adding new chapters
    ├── chemistry/
    │   └── ch-01.js             # Pre-populated sample: L-1 Atoms, Molecules & Chemical Arithmetic
    ├── physics/                 # Drop Physics chapter files here (e.g. ch-03.js)
    ├── mathematics/             # Drop Maths chapter files here (e.g. ch-13.js)
    └── english/                 # Drop English chapter files here (e.g. ch-03.js)
```

---

## How to Add a New Chapter (2 Steps)

Every chapter lives in its own modular `.js` file and is loaded on demand—you never need to edit `index.html` or `app.js`.

### Step 1: Create the Chapter Data File
Copy `data/CHAPTER_TEMPLATE.js` to the target path listed in `data/syllabus.js` (for example, `data/physics/ch-03.js` for **Laws of Motion**).

Make sure the first argument to `window.registerChapter(...)` matches the exact `id` in `data/syllabus.js`:

```js
window.registerChapter("physics/ch-03", {
  meta: { ... },
  conceptMode: { sections: [ ... ] },
  examMode: {
    formulaSheet: [ ... ],
    definitions: [ ... ],
    derivations: [ ... ],
    numericals: [ ... ],
    modelQAs: [ ... ]
  },
  activeRecall: {
    takeaways: [ ... ],
    flashcards: [ ... ]
  }
});
```

> **Tip (AI Workflow):** Click any `"Not Loaded Yet"` chapter inside the web app and hit **Copy AI Prompt for This Chapter**. Paste that prompt along with your Concept Guide + Exam Notes PDFs and `data/CHAPTER_TEMPLATE.js` to generate the exact `.js` file in one shot.

### Step 2: Flip Its Status to `"ready"`
Open `data/syllabus.js`, locate the lesson, and change `status: "pending"` to `status: "ready"`:

```js
{ id: "physics/ch-03", lessonNumber: "L-3", title: "Laws of Motion", status: "ready", file: "data/physics/ch-03.js" }
```

Commit and push—the chapter immediately becomes live with Concept Mode, Exam Notes Mode, Formula Cheat Sheet, Reveal-on-Click Q&As, and Flashcards.

---

## Math, Chemistry & Keyword Syntax

Inside any chapter `.js` string (remember to double-escape backslashes `\\` in JavaScript strings):

- **Inline Math:** `\\( F = ma \\)`
- **Display Equation:** `\\[ E = \\frac{1}{2}mv^2 \\]`
- **Chemical Equation:** `\\( \\ce{N2(g) + 3H2(g) -> 2NH3(g)} \\)`
- **Highlighted Board Keywords:** `<mark class="kw">key phrase</mark>`

## Keyboard Shortcuts

- `/` — Focus quick search bar
- `M` — Toggle between **Concept Mode** and **Exam Notes Mode** inside a chapter
