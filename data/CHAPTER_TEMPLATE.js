/**
 * ============================================================================
 * NIOS Class 12 Study Hub — Chapter Data Template
 * ============================================================================
 * HOW TO POPULATE A NEW CHAPTER:
 * 1. Copy this file to `data/<subject>/<lesson-id>.js`
 *    (e.g., `data/physics/ch-03.js` or `data/chemistry/ch-02.js`).
 * 2. Replace the first argument of `window.registerChapter("...", { ... })`
 *    with the exact lesson `id` from `data/syllabus.js` (e.g., "physics/ch-03").
 * 3. Fill in `meta`, `conceptMode`, `examMode`, and `activeRecall`.
 *    - Inline math:  \\( E = mc^2 \\)
 *    - Display math: \\[ F = G \\frac{m_1 m_2}{r^2} \\]
 *    - Chemistry:    \\( \\ce{2H2 + O2 -> 2H2O} \\)
 *    - Keywords:     Wrap board marking-scheme keywords in <mark class="kw">...</mark>
 * 4. Open `data/syllabus.js` and change that lesson's `status` from
 *    "pending" to "ready".
 * ============================================================================
 */

window.registerChapter("subject/ch-00", {
  meta: {
    subject: "Subject Name (Code)",
    lessonNumber: "L-0",
    title: "Exact Lesson Title from Syllabus",
    module: "Module Name",
    readingTime: "25 min",
    overview:
      "A crisp 2–3 sentence plain-English summary of what this chapter is really about and why it matters in the NIOS Public Examination."
  },

  /* --------------------------------------------------------------------------
     CONCEPT MODE: Plain-English Intuition, Analogies, Traps & Visuals
     -------------------------------------------------------------------------- */
  conceptMode: {
    sections: [
      {
        id: "sec-1",
        title: "Core Idea #1",
        // HTML string. Use <p>, <ul>, <strong>, and KaTeX \\( ... \\) / \\[ ... \\]
        content: `
          <p>Explain the concept in plain, clear language without textbook jargon. Build intuition before introducing formulas.</p>
          <ul>
            <li><strong>Point A:</strong> Clear takeaway.</li>
            <li><strong>Point B:</strong> Clear takeaway.</li>
          </ul>
        `,
        // Optional: Highlighted Real-Life Analogy card
        analogy: {
          title: "Everyday Analogy Title",
          text: "Compare the abstract concept to something concrete and familiar."
        },
        // Optional: Expandable 'Why It Works' intuition block
        whyItWorks: {
          question: "Why does this rule actually hold true?",
          explanation:
            "Short, deeper intuitive explanation hidden inside an expandable accordion so the main flow stays clean."
        },
        // Optional: Red-accented Common Exam Trap card
        examTrap: {
          title: "Trap Name (e.g. Unit Conversion Slip)",
          mistake: "What students commonly write wrong under exam pressure.",
          fix: "The exact habit or check that prevents losing marks."
        },
        // Optional: Clean dark-mode inline SVG diagram
        diagram: {
          title: "Diagram Title",
          caption: "Short caption explaining how to read the diagram.",
          svg: `<!-- Optional inline <svg viewBox="0 0 640 220">...</svg> -->`
        }
      }
    ]
  },

  /* --------------------------------------------------------------------------
     EXAM NOTES MODE: Board Definitions, Formula Sheet, Derivations, Numericals & Q&As
     -------------------------------------------------------------------------- */
  examMode: {
    // Sticky / Collapsible Formula Cheat Sheet (omit or leave [] for English)
    formulaSheet: [
      {
        name: "Formula Name",
        formula: "\\[ y = mx + c \\]",
        variables: "m = slope, c = y-intercept",
        unit: "SI unit (optional)"
      }
    ],

    // Memorization-ready Board Definitions with <mark class="kw"> highlights
    definitions: [
      {
        term: "Key Term",
        marks: "1–2 Marks",
        definition:
          'Write the exact board-ready definition with <mark class="kw">highlighted marking-scheme keywords</mark> that examiners look for.'
      }
    ],

    // Step-by-step derivations or standard problem-solving methods (optional)
    derivations: [
      {
        title: "Derivation or Standard Method Title",
        goal: "What we are proving or computing.",
        steps: [
          {
            label: "Step 1: Start from the governing relation",
            math: "\\[ a = \\frac{dv}{dt} \\]",
            note: "Brief justification for this step."
          }
        ],
        result: "Final boxed takeaway or expression."
      }
    ],

    // Formatted Numericals: Given -> Formula -> Steps -> Answer (optional for English)
    numericals: [
      {
        title: "Numerical Type / Topic",
        difficulty: "Standard", // "Easy" | "Standard" | "High-Yield"
        marks: "3 Marks",
        problem: "Full problem statement with KaTeX numbers and units.",
        given: [
          "\\( m = 10\\text{ kg} \\)",
          "\\( a = 2\\text{ m s}^{-2} \\)"
        ],
        formula: "\\[ F = m \\times a \\]",
        steps: [
          "Substitute the given values: \\( F = 10 \\times 2 \\)",
          "Compute final magnitude with SI unit: \\( F = 20\\text{ N} \\)"
        ],
        answer: "\\( F = 20\\text{ N} \\)"
      }
    ],

    // Interactive Reveal-on-Click Model Q&As (answers hidden by default)
    modelQAs: [
      {
        question: "Full NIOS board-style question.",
        marks: "2 Marks",
        type: "Short Answer", // "Very Short" | "Short Answer" | "Long Answer" | "Numerical"
        keyPoints: ["Keyword 1", "Keyword 2"],
        answer:
          "<p>Complete, well-structured full-mark model answer. Supports HTML and KaTeX.</p>"
      }
    ]
  },

  /* --------------------------------------------------------------------------
     ACTIVE RECALL MINI-BAR: Fast Revision Takeaways & Flip Flashcards
     -------------------------------------------------------------------------- */
  activeRecall: {
    takeaways: [
      "One-line high-yield takeaway #1.",
      "One-line high-yield takeaway #2."
    ],
    flashcards: [
      {
        tag: "Formula",
        front: "Prompt or question shown on the front of the card.",
        back: "Concise answer or equation shown when flipped."
      }
    ]
  }
});
