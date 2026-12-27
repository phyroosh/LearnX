/**
 * Chemistry (313) — Lesson 1: Atoms, Molecules and Chemical Arithmetic
 * Module I: Some Basic Concepts of Chemistry (NIOS Class 12 Public Exam — 4 Marks)
 * Populated 100% from Concept Guide PDF + Exam Notes PDF.
 */

window.registerChapter("chemistry/ch-01", {
  meta: {
    subject: "Chemistry (313)",
    lessonNumber: "L-1",
    title: "Atoms, Molecules and Chemical Arithmetic",
    module: "Module I: Some Basic Concepts of Chemistry",
    readingTime: "35 min",
    overview:
      "The quantitative foundation of Physical Chemistry (40/80 marks; Chapter 1 carries 4 marks directly). Master the Laws of Chemical Combination, Dalton's atomic picture, SI units & prefixes, 1 amu and the Mole Concept, empirical/molecular formulas, percentage composition, stoichiometry, and limiting reagents."
  },

  /* ==========================================================================
     CONCEPT MODE: Plain-English Intuition, Analogies, Traps & Visuals
     ========================================================================== */
  conceptMode: {
    sections: [
      {
        id: "big-picture-scope",
        title: "The Big Picture & Scope of Chemistry",
        content: `
          <p>Before diving into formulas, decode the chapter's title: <strong>Atoms, Molecules and Chemical Arithmetic</strong>.</p>
          <ul>
            <li><strong>Atoms &amp; Molecules:</strong> The tiny, invisible building blocks that make up everything around you—your phone, the water you drink, the air you breathe.</li>
            <li><strong>Chemical Arithmetic:</strong> Doing basic math with chemicals—counting how many atoms sit in a spoonful of water, weighing how much product a reaction will make, and figuring out which ingredient runs out first.</li>
          </ul>
          <p>In the NIOS Class 12 syllabus, you only need to study the <strong>20 Public Examination (PE) chapters</strong> (skip TMA chapters for the board exam). Chemistry splits into three buckets: <strong>Physical Chemistry (40 marks</strong> — highest weightage, mostly math and concepts), <strong>Organic Chemistry (22 marks</strong> — carbon compounds), and <strong>Inorganic Chemistry (18 marks</strong> — elements and periodic trends). Chapter 1 is the foundation of Physical Chemistry (4 marks directly), and its mole and calculation skills show up across the entire textbook.</p>
          <p><strong>Where is Chemistry used in everyday life?</strong></p>
          <ol>
            <li><strong>Health &amp; Medicine:</strong> Every tablet or syrup is a carefully designed mix of carbon, hydrogen, oxygen, and other atoms arranged to fight a specific illness.</li>
            <li><strong>Materials &amp; Technology:</strong> The plastic casing, glass screen, and silicon chips inside your smartphone all come from chemical engineering.</li>
            <li><strong>Energy &amp; Environment:</strong> Fuels (petrol, LPG), lithium-ion batteries, solar panels, and water purifiers all run on chemical reactions.</li>
            <li><strong>Food &amp; Agriculture:</strong> Fertilisers that help crops grow, food preservatives that stop spoilage, and vitamins all rely on chemistry.</li>
          </ol>
        `
      },
      {
        id: "law-conservation-of-mass",
        title: "Law 1: Law of Conservation of Mass (Nothing Vanishes, Nothing Appears)",
        content: `
          <p>When chemicals react, they never mix randomly—they obey three strict, common-sense rules discovered over 200 years ago. The first is the <strong>Law of Conservation of Mass</strong> (Antoine Lavoisier): "conservation" simply means <em>no change</em>. The total weight before a reaction always equals the total weight after the reaction.</p>
          <p><strong>How it looks in the methane combustion example:</strong> When methane gas (\\(\\ce{CH4}\\)) burns in oxygen (\\(\\ce{O2}\\)), it forms carbon dioxide (\\(\\ce{CO2}\\)) and water (\\(\\ce{H2O}\\)):</p>
          <p>\\[ \\ce{CH4 + 2O2 -> CO2 + 2H2O} \\]</p>
          <p>First balance the equation so both sides have the exact same atoms (1 Carbon, 4 Hydrogens, 4 Oxygens), then weigh both sides:</p>
          <ul>
            <li><strong>Left side (Reactants):</strong> \\(\\ce{CH4}\\) weighs \\(12 + 4(1) = 16\\text{ g}\\), and \\(2\\ce{O2}\\) weighs \\(2 \\times 32 = 64\\text{ g}\\). Total = \\(16 + 64 = \\mathbf{80\\text{ g}}\\).</li>
            <li><strong>Right side (Products):</strong> \\(\\ce{CO2}\\) weighs \\(12 + 32 = 44\\text{ g}\\), and \\(2\\ce{H2O}\\) weighs \\(2 \\times 18 = 36\\text{ g}\\). Total = \\(44 + 36 = \\mathbf{80\\text{ g}}\\).</li>
          </ul>
          <p>Both sides equal \\(80\\text{ g}\\)! The exact same logic works for heating \\(5\\text{ g}\\) of chalk (\\(\\ce{CaCO3}\\)) into \\(2.8\\text{ g}\\) of \\(\\ce{CaO}\\) and \\(2.2\\text{ g}\\) of \\(\\ce{CO2}\\) (\\(2.8 + 2.2 = 5.0\\text{ g}\\)), and for mixing \\(5.3\\text{ g}\\) of \\(\\ce{Na2CO3}\\) with \\(6.0\\text{ g}\\) of \\(\\ce{CH3COOH}\\) (\\(5.3 + 6.0 = 11.3\\text{ g}\\), matching \\(2.2 + 0.9 + 8.2 = 11.3\\text{ g}\\)).</p>
        `,
        analogy: {
          title: "The Sealed LEGO Box",
          text: "Imagine a sealed box containing 500 grams of LEGO bricks built into a toy car. If you take the car apart and rebuild the exact same bricks into a house—without adding or losing a single brick—it still weighs 500 grams. Chemical reactions do the exact same thing: they break apart old molecules and rearrange the exact same atoms into new molecules, so total mass stays identical."
        }
      },
      {
        id: "law-definite-multiple-proportions",
        title: "Laws 2 & 3: Definite Proportions & Multiple Proportions",
        content: `
          <p><strong>2. Law of Definite (Constant) Proportions (Fixed Recipe Everywhere):</strong> "Definite" means fixed. A pure chemical compound always uses the exact same weight ratio of elements, no matter where on Earth it comes from or how it was made.</p>
          <p><strong>3. Law of Multiple Proportions (Whole-Atom Jumps):</strong> Sometimes the same two elements combine in more than one way to create completely different compounds. For example, Carbon and Oxygen can make <strong>Carbon Monoxide (\\(\\ce{CO}\\))</strong> (toxic exhaust gas) OR <strong>Carbon Dioxide (\\(\\ce{CO2}\\))</strong> (the gas you breathe out). Likewise, Hydrogen and Oxygen form both <strong>Water (\\(\\ce{H2O}\\))</strong> and <strong>Hydrogen Peroxide (\\(\\ce{H2O2}\\))</strong>.</p>
        `,
        analogy: {
          title: "Water from Three Different Places",
          text: "Take pure water from a Himalayan river, from your home RO filter, and distilled from the Arabian Sea. Every single drop of pure water is \\(\\ce{H2O}\\): 2 grams of Hydrogen for every 16 grams of Oxygen. Simplify \\(2 : 16\\) by dividing by 2, and you always get \\(1 : 8\\). The source or method of preparation never changes the recipe."
        },
        whyItWorks: {
          question: "Why is the ratio in the Law of Multiple Proportions always a simple whole number?",
          explanation:
            "In \\(\\ce{CO}\\), \\(12\\text{ g}\\) of Carbon attaches to 1 Oxygen atom (\\(16\\text{ g}\\)). In \\(\\ce{CO2}\\), the same \\(12\\text{ g}\\) of Carbon attaches to 2 Oxygen atoms (\\(32\\text{ g}\\)). Compare the Oxygen weights: \\(16 : 32 = 1 : 2\\). It can never be \\(1 : 1.37\\) because you can only attach whole atoms—you cannot chop an Oxygen atom into pieces! The exact same thing happens with \\(\\ce{H2O}\\) (\\(2\\text{ g H} + 16\\text{ g O}\\)) and \\(\\ce{H2O2}\\) (\\(2\\text{ g H} + 32\\text{ g O}\\))—again a neat \\(16 : 32 = 1 : 2\\) whole-number ratio."
        },
        examTrap: {
          title: "Definite vs. Multiple Proportions Mix-Up",
          mistake: "Citing a single compound like \\(\\ce{H2O}\\) to prove the Law of Multiple Proportions.",
          fix: "Definite Proportions compares the SAME compound from different sources (e.g., river vs. sea \\(\\ce{H2O}\\)). Multiple Proportions ALWAYS needs TWO OR MORE different compounds made of the same two elements (e.g., \\(\\ce{CO}\\) & \\(\\ce{CO2}\\), or \\(\\ce{H2O}\\) & \\(\\ce{H2O2}\\))."
        }
      },
      {
        id: "dalton-subatomic",
        title: "Dalton's Atomic Theory & What's Inside an Atom",
        content: `
          <p>To explain why those three laws work, English scientist <strong>John Dalton (1808)</strong> proposed a simple mental picture of matter:</p>
          <ol>
            <li>Everything is made of tiny, solid, unbreakable balls called <strong>atoms</strong> (like microscopic marbles).</li>
            <li>All atoms of the same element (say, iron) are identical twins—same size, same weight.</li>
            <li>Atoms of different elements (say, iron vs. oxygen) have different weights.</li>
            <li>Chemical reactions simply shuffle and reconnect these marbles—no marble ever disappears or pops out of thin air (instantly explaining Conservation of Mass!).</li>
          </ol>
          <p><strong>Modern Update (Subatomic Particles):</strong> Scientists later discovered that atoms aren't solid marbles—they contain three tinier particles:</p>
          <ul>
            <li><strong>Protons (\\(\\text{p}^+\\)):</strong> Positive charge (\\(+1.6 \\times 10^{-19}\\text{ C}\\)), heavy (\\(1.67 \\times 10^{-27}\\text{ kg}\\)), sitting in the center (nucleus).</li>
            <li><strong>Neutrons (\\(\\text{n}^0\\)):</strong> Zero charge (neutral), same heavy weight as protons (\\(1.67 \\times 10^{-27}\\text{ kg}\\)), also in the nucleus.</li>
            <li><strong>Electrons (\\(\\text{e}^-\\)):</strong> Negative charge (\\(-1.6 \\times 10^{-19}\\text{ C}\\)), super lightweight (\\(9.1 \\times 10^{-31}\\text{ kg}\\)—nearly 2000 times lighter than a proton!), buzzing around the outside.</li>
          </ul>
          <p><strong>Quick Lecture Hack for First 20 Elements:</strong> For most of the first 20 elements, atomic mass is roughly double the atomic number (e.g., Oxygen #8 \\(\\rightarrow 16\\); Sulphur #16 \\(\\rightarrow 32\\)), with key exceptions like <strong>Hydrogen (1)</strong>, <strong>Sodium (23)</strong>, and <strong>Chlorine (35.5)</strong>.</p>
        `,
        whyItWorks: {
          question: "Why is Mass Number = Protons + Neutrons (ignoring electrons completely)?",
          explanation:
            "Imagine weighing a full truck carrying a single feather. The feather is so light compared to the truck that it doesn't change the reading on the scale. Similarly, electrons are nearly 2000 times lighter than protons and neutrons, so an atom's mass (Mass Number \\(A = p + n\\)) comes purely from counting protons and neutrons."
        }
      },
      {
        id: "si-units-prefixes",
        title: "SI Base Units & SI Prefixes (Speaking One Global Language)",
        content: `
          <p>If a shopkeeper in Delhi measured cloth using his arm length while a tailor in Mumbai used a wooden stick, nobody could agree on measurements. To prevent chaos, scientists worldwide agreed on <strong>7 fundamental SI base units</strong>: <strong>metre (m)</strong> for length, <strong>kilogram (kg)</strong> for mass, <strong>second (s)</strong> for time, <strong>ampere (A)</strong> for electric current, <strong>kelvin (K)</strong> for temperature, <strong>mole (mol)</strong> for amount of substance, and <strong>candela (cd)</strong> for luminous intensity (brightness of light—think "candle"!).</p>
          <p>Every other unit, like speed (\\(\\text{m/s}\\)), is simply a <strong>derived unit</strong> built by combining these 7.</p>
          <p><strong>Why use SI prefixes like nano, micro, and mega?</strong> Atoms are unimaginably tiny (\\(0.0000000001\\text{ m}\\)), while planetary distances are huge (\\(1{,}000{,}000\\text{ m}\\)). Writing dozens of zeros is error-prone. SI prefixes are shorthand nicknames for powers of 10—like zooming in or zooming out on a camera lens! Instead of \\(1 \\times 10^{-6}\\text{ m}\\), just write \\(1\\,\\mu\\text{m}\\) (1 micrometre).</p>
          <p><strong>Memory tricks for the two most-tested NIOS prefixes:</strong> <strong>nano</strong> sounds like <em>nine</em> (\\(10^{-9}\\)), while <strong>Mega</strong> is capital <strong>M</strong> for <em>Million</em> (\\(10^{6}\\))!</p>
        `,
        diagram: {
          title: "SI Prefixes: Zooming In (Negative Powers) vs. Zooming Out (Positive Powers)",
          caption: "Negative powers zoom IN to microscopic sizes (chemistry's favorite zone); positive powers zoom OUT to huge scales.",
          svg: `<svg viewBox="0 0 680 180" width="680" height="180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SI Prefixes Power of 10 Scale">
            <line x1="28" y1="92" x2="652" y2="92" stroke="#3f3f46" stroke-width="2"/>
            <!-- Negative Zone -->
            <rect x="28" y="22" width="292" height="24" rx="6" fill="rgba(96,165,250,0.12)" stroke="rgba(96,165,250,0.35)"/>
            <text x="174" y="38" text-anchor="middle" fill="#93c5fd" font-family="Inter, sans-serif" font-size="11" font-weight="600">← ZOOMING IN (Microscopic / Negative Powers)</text>
            <!-- Positive Zone -->
            <rect x="360" y="22" width="292" height="24" rx="6" fill="rgba(251,191,36,0.12)" stroke="rgba(251,191,36,0.35)"/>
            <text x="506" y="38" text-anchor="middle" fill="#fcd34d" font-family="Inter, sans-serif" font-size="11" font-weight="600">ZOOMING OUT (Macroscopic / Positive Powers) →</text>
            <!-- Center Base -->
            <circle cx="340" cy="92" r="9" fill="#34d399"/>
            <text x="340" y="74" text-anchor="middle" fill="#34d399" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">10⁰</text>
            <text x="340" y="120" text-anchor="middle" fill="#f4f4f5" font-family="Inter, sans-serif" font-size="10.5" font-weight="600">BASE</text>
            <!-- Negative ticks -->
            <circle cx="48" cy="92" r="4.5" fill="#60a5fa"/><text x="48" y="75" text-anchor="middle" fill="#a1a1aa" font-family="JetBrains Mono, monospace" font-size="10">10⁻¹²</text><text x="48" y="116" text-anchor="middle" fill="#d4d4d8" font-family="Inter, sans-serif" font-size="10">pico (p)</text>
            <circle cx="106" cy="92" r="5" fill="#60a5fa"/><text x="106" y="75" text-anchor="middle" fill="#93c5fd" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">10⁻⁹</text><text x="106" y="116" text-anchor="middle" fill="#f4f4f5" font-family="Inter, sans-serif" font-size="10" font-weight="600">nano (n)</text>
            <circle cx="164" cy="92" r="4.5" fill="#60a5fa"/><text x="164" y="75" text-anchor="middle" fill="#a1a1aa" font-family="JetBrains Mono, monospace" font-size="10">10⁻⁶</text><text x="164" y="116" text-anchor="middle" fill="#d4d4d8" font-family="Inter, sans-serif" font-size="10">micro (µ)</text>
            <circle cx="222" cy="92" r="4.5" fill="#60a5fa"/><text x="222" y="75" text-anchor="middle" fill="#a1a1aa" font-family="JetBrains Mono, monospace" font-size="10">10⁻³</text><text x="222" y="116" text-anchor="middle" fill="#d4d4d8" font-family="Inter, sans-serif" font-size="10">milli (m)</text>
            <circle cx="268" cy="92" r="4" fill="#60a5fa"/><text x="268" y="75" text-anchor="middle" fill="#a1a1aa" font-family="JetBrains Mono, monospace" font-size="9.5">10⁻²</text><text x="268" y="136" text-anchor="middle" fill="#a1a1aa" font-family="Inter, sans-serif" font-size="9.5">centi (c)</text>
            <circle cx="304" cy="92" r="4" fill="#60a5fa"/><text x="304" y="75" text-anchor="middle" fill="#a1a1aa" font-family="JetBrains Mono, monospace" font-size="9.5">10⁻¹</text><text x="304" y="116" text-anchor="middle" fill="#a1a1aa" font-family="Inter, sans-serif" font-size="9.5">deci (d)</text>
            <!-- Positive ticks -->
            <circle cx="376" cy="92" r="4" fill="#fbbf24"/><text x="376" y="75" text-anchor="middle" fill="#a1a1aa" font-family="JetBrains Mono, monospace" font-size="9.5">10¹</text><text x="376" y="116" text-anchor="middle" fill="#a1a1aa" font-family="Inter, sans-serif" font-size="9.5">deca (da)</text>
            <circle cx="414" cy="92" r="4" fill="#fbbf24"/><text x="414" y="75" text-anchor="middle" fill="#a1a1aa" font-family="JetBrains Mono, monospace" font-size="9.5">10²</text><text x="414" y="136" text-anchor="middle" fill="#a1a1aa" font-family="Inter, sans-serif" font-size="9.5">hecto (h)</text>
            <circle cx="460" cy="92" r="4.5" fill="#fbbf24"/><text x="460" y="75" text-anchor="middle" fill="#a1a1aa" font-family="JetBrains Mono, monospace" font-size="10">10³</text><text x="460" y="116" text-anchor="middle" fill="#d4d4d8" font-family="Inter, sans-serif" font-size="10">kilo (k)</text>
            <circle cx="518" cy="92" r="5" fill="#fbbf24"/><text x="518" y="75" text-anchor="middle" fill="#fcd34d" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">10⁶</text><text x="518" y="116" text-anchor="middle" fill="#f4f4f5" font-family="Inter, sans-serif" font-size="10" font-weight="600">mega (M)</text>
            <circle cx="576" cy="92" r="4.5" fill="#fbbf24"/><text x="576" y="75" text-anchor="middle" fill="#a1a1aa" font-family="JetBrains Mono, monospace" font-size="10">10⁹</text><text x="576" y="116" text-anchor="middle" fill="#d4d4d8" font-family="Inter, sans-serif" font-size="10">giga (G)</text>
            <circle cx="634" cy="92" r="4.5" fill="#fbbf24"/><text x="634" y="75" text-anchor="middle" fill="#a1a1aa" font-family="JetBrains Mono, monospace" font-size="10">10¹²</text><text x="634" y="116" text-anchor="middle" fill="#d4d4d8" font-family="Inter, sans-serif" font-size="10">tera (T)</text>
          </svg>`
        }
      },
      {
        id: "amu-and-mole-concept",
        title: "Atomic Mass Unit (1 amu) & The Mole Concept",
        content: `
          <p>This is the heart of the entire chapter. Once you see why chemists invented <strong>1 amu</strong> and <strong>1 mole</strong>, every formula feels obvious.</p>
          <p><strong>Why did scientists invent 1 amu?</strong> A single carbon atom weighs \\(0.0000000000000000000000199\\text{ g}\\)! Nobody wants to do homework with numbers like that. So scientists chose one standard atom—<strong>Carbon-12 (\\(\\ce{^{12}C}\\))</strong>—and defined its weight as exactly <strong>12 amu</strong>. One single unit (\\(1\\text{ amu}\\)) is \\(\\frac{1}{12}\\) of a \\(\\ce{^{12}C}\\) atom, weighing \\(1.66 \\times 10^{-24}\\text{ g}\\).</p>
          <p><strong>What actually is a Mole?</strong> Stop treating "mole" like a scary word—it is just a counting bundle, exactly like "pair" or "dozen":</p>
          <ul>
            <li>1 pair = \\(2\\) items</li>
            <li>1 dozen = \\(12\\) items</li>
            <li><strong>1 mole = \\(6.022 \\times 10^{23}\\) items!</strong> (Avogadro's Constant \\(N_A\\), honouring Italian scientist Amedeo Avogadro)</li>
          </ul>
          <p><strong>Why are there three mole formulas?</strong> Depending on what a question gives you, pick one of three "doors" to find moles (\\(n\\)):</p>
          <ol>
            <li><strong>Given Mass (g)?</strong> Divide by Molar Mass \\(M\\): \\( n = \\dfrac{m}{M} \\). <em>(If 1 dozen mangoes weigh 2 kg, 6 kg is \\(6 \\div 2 = 3\\) dozen!)</em></li>
            <li><strong>Given Particles (N)?</strong> Divide by \\(N_A\\): \\( n = \\dfrac{N}{N_A} \\). <em>(36 bananas \\(\\div 12 = 3\\) dozen!)</em></li>
            <li><strong>Given Gas Volume at STP?</strong> Divide by \\(22.4\\text{ L}\\): \\( n = \\dfrac{V}{22.4\\text{ L}} \\). <em>(At STP, 1 mole of ANY gas inflates a balloon to \\(22.4\\text{ L}\\). Modern IUPAC uses \\(22.7\\text{ L}\\) at 1 bar, but NIOS exams use \\(22.4\\text{ L}\\)!)</em></li>
          </ol>
          <p><strong>Smart MCQ Shortcut (PYQ April 2025 — Maximum Atoms in Fe):</strong> When an MCQ asks which sample of Iron has the maximum number of atoms (\\(5.6\\text{ g}\\), \\(0.56\\text{ g}\\), \\(0.25\\text{ mol}\\), or \\(1\\text{ g}\\)), don't multiply by \\(6.022 \\times 10^{23}\\) four times! Since \\(N = n \\times N_A\\) and \\(N_A\\) is identical for all choices, more moles automatically means more atoms. Convert each to moles (\\(0.10, 0.01, 0.25, 0.018\\))—<strong>\\(0.25\\text{ mol}\\) wins instantly!</strong></p>
        `,
        analogy: {
          title: "The 12-Slice Pizza (and the Teacher's 10 Mangoes)",
          text: "If 10 mangoes cost Rs. 60, 1 mango costs \\(60 \\div 10 = \\text{Rs. }6\\). In the exact same way, if one whole Carbon-12 atom weighs 12 amu (imagine a pizza cut into 12 equal slices), then 1 single slice (1 amu) is simply one-twelfth (\\(\\frac{1}{12}\\)) of the mass of one Carbon-12 atom!"
        },
        whyItWorks: {
          question: "Why that specific weird number (6.022 × 10²³)?",
          explanation:
            "Scientists asked: 'How many Carbon-12 atoms must I pile onto a lab scale until the scale reads exactly 12 grams?' The answer turned out to be \\(6.022 \\times 10^{23}\\) atoms! That brilliant choice means the atomic mass in amu (for 1 molecule) and molar mass in grams (for 1 mole) share the EXACT same number—e.g., 1 water molecule weighs \\(18\\text{ amu}\\), and 1 mole of water weighs \\(18\\text{ g}\\)."
        },
        examTrap: {
          title: "The Molecule-vs-Atom Trap (PYQ Oct 2025: 0.05 g of Water)",
          mistake: "Calculating \\(N = \\frac{0.05}{18} \\times 6.022 \\times 10^{23} = 1.67 \\times 10^{21}\\) and picking Option (D) immediately.",
          fix: "\\(1.67 \\times 10^{21}\\) is the count of \\(\\ce{H2O}\\) MOLECULES, not atoms! Each \\(\\ce{H2O}\\) molecule contains 3 atoms (2 H + 1 O), so you MUST multiply by 3: \\(3 \\times 1.67 \\times 10^{21} = \\mathbf{5.02 \\times 10^{21}\\text{ atoms}}\\)."
        },
        diagram: {
          title: "The Mole Bridge: Bridging the Invisible World to the Lab Scale",
          caption: "Never jump straight from Grams to Atoms! Always cross the Mole Bridge first.",
          svg: `<svg viewBox="0 0 680 215" width="680" height="215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="The Mole Bridge Diagram">
            <defs>
              <marker id="marr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#71717a" />
              </marker>
            </defs>
            <!-- Left: Lab World -->
            <rect x="16" y="42" width="174" height="116" rx="14" fill="rgba(96,165,250,0.1)" stroke="rgba(96,165,250,0.45)" stroke-width="1.5"/>
            <text x="103" y="72" text-anchor="middle" fill="#93c5fd" font-family="Inter, sans-serif" font-size="12" font-weight="700">REAL LAB WORLD</text>
            <text x="103" y="96" text-anchor="middle" fill="#e4e4e7" font-family="Inter, sans-serif" font-size="11.5">What we can weigh</text>
            <text x="103" y="114" text-anchor="middle" fill="#a1a1aa" font-family="JetBrains Mono, monospace" font-size="10.5">(Grams on a scale)</text>
            <text x="103" y="134" text-anchor="middle" fill="#a1a1aa" font-family="JetBrains Mono, monospace" font-size="10.5">or Litres at STP (÷22.4)</text>

            <!-- Center: Mole Bridge -->
            <rect x="252" y="34" width="176" height="132" rx="16" fill="rgba(52,211,153,0.14)" stroke="#34d399" stroke-width="2"/>
            <text x="340" y="68" text-anchor="middle" fill="#34d399" font-family="Inter, sans-serif" font-size="13.5" font-weight="700">THE MOLE BRIDGE</text>
            <text x="340" y="94" text-anchor="middle" fill="#f4f4f5" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600">1 mol = 6.022 × 10²³</text>
            <text x="340" y="116" text-anchor="middle" fill="#d4d4d8" font-family="Inter, sans-serif" font-size="11">(Like '1 dozen = 12')</text>
            <text x="340" y="142" text-anchor="middle" fill="#6ee7b7" font-family="JetBrains Mono, monospace" font-size="10.5">Central SI Unit: n (mol)</text>

            <!-- Right: Atomic World -->
            <rect x="490" y="42" width="174" height="116" rx="14" fill="rgba(167,139,250,0.1)" stroke="rgba(167,139,250,0.45)" stroke-width="1.5"/>
            <text x="577" y="72" text-anchor="middle" fill="#c4b5fd" font-family="Inter, sans-serif" font-size="12" font-weight="700">ATOMIC WORLD</text>
            <text x="577" y="96" text-anchor="middle" fill="#e4e4e7" font-family="Inter, sans-serif" font-size="11.5">What actually reacts</text>
            <text x="577" y="114" text-anchor="middle" fill="#a1a1aa" font-family="JetBrains Mono, monospace" font-size="10.5">(Invisible atoms,</text>
            <text x="577" y="132" text-anchor="middle" fill="#a1a1aa" font-family="JetBrains Mono, monospace" font-size="10.5">molecules &amp; ions)</text>

            <!-- Arrows Left <-> Center -->
            <line x1="194" y1="86" x2="246" y2="86" stroke="#71717a" stroke-width="1.6" marker-end="url(#marr)"/>
            <text x="220" y="77" text-anchor="middle" fill="#93c5fd" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600">÷ M</text>
            <line x1="246" y1="114" x2="194" y2="114" stroke="#71717a" stroke-width="1.6" marker-end="url(#marr)"/>
            <text x="220" y="132" text-anchor="middle" fill="#93c5fd" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600">× M</text>

            <!-- Arrows Center <-> Right -->
            <line x1="432" y1="86" x2="484" y2="86" stroke="#71717a" stroke-width="1.6" marker-end="url(#marr)"/>
            <text x="458" y="77" text-anchor="middle" fill="#c4b5fd" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600">× Nₐ</text>
            <line x1="484" y1="114" x2="432" y2="114" stroke="#71717a" stroke-width="1.6" marker-end="url(#marr)"/>
            <text x="458" y="132" text-anchor="middle" fill="#c4b5fd" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600">÷ Nₐ</text>

            <text x="340" y="196" text-anchor="middle" fill="#a1a1aa" font-family="Inter, sans-serif" font-size="11">Tip: Divide (÷) going IN to Moles · Multiply (×) going OUT of Moles</text>
          </svg>`
        }
      },
      {
        id: "empirical-molecular-table",
        title: "Empirical vs. Molecular Formula & The 5-Column Table",
        content: `
          <p>The <strong>Molecular Formula</strong> tells you the real, exact count of atoms in a molecule (like glucose \\(\\ce{C6H12O6}\\)), while the <strong>Empirical Formula</strong> is its simplest whole-number ratio (\\(\\ce{CH2O}\\)). If a formula's subscripts cannot be divided any further (like \\(\\ce{NH3}\\) or \\(\\ce{CO2}\\)), its empirical formula is identical to its molecular formula!</p>
          <p><strong>Why does the 5-Column Empirical Formula Table work?</strong> Suppose a lab tells you a mystery compound is \\(40\\%\\) Sulphur and \\(60\\%\\) Oxygen:</p>
          <ol>
            <li><strong>Assume \\(100\\text{ g}\\) total (% becomes grams):</strong> Percentages are "out of 100", so \\(40\\% \\rightarrow 40\\text{ g}\\) and \\(60\\% \\rightarrow 60\\text{ g}\\) with zero extra math!</li>
            <li><strong>Divide by Atomic Mass (grams \\(\\rightarrow\\) moles):</strong> Formulas count atoms, not grams. Because Sulphur (\\(32\\)) is twice as heavy as Oxygen (\\(16\\)), \\(40\\text{ g}\\) of S has fewer atoms than \\(60\\text{ g}\\) of O. Dividing gives \\(1.25\\text{ mol S}\\) and \\(3.75\\text{ mol O}\\).</li>
            <li><strong>Divide by the smallest mole (\\(1.25\\)):</strong> Nobody writes \\(\\ce{S_{1.25}O_{3.75}}\\)! Dividing both by \\(1.25\\) scales the smallest number to 1, revealing \\(\\ce{S1O3} = \\ce{SO3}\\).</li>
          </ol>
        `,
        analogy: {
          title: "Simplifying Fractions in Math",
          text: "Think of the fraction \\(\\frac{6}{12}\\). Divide top and bottom by 6 to get its simplest form: \\(\\frac{1}{2}\\). Glucose (\\(\\ce{C6H12O6}\\)) works identically: divide all subscripts (6, 12, 6) by their greatest common factor (6) to get the Empirical Formula \\(\\ce{CH2O}\\). To go back, just multiply by \\(n = 6\\)."
        },
        examTrap: {
          title: "What If You Get a Decimal Like 1.5? (Homework Salt Problem)",
          mistake: "Getting \\(\\text{Na} : \\text{S} : \\text{O} = 1 : 1 : 1.5\\) (from \\(29.11\\%\\) Na, \\(40.51\\%\\) S, \\(30.38\\%\\) O) and rounding \\(1.5\\) up to 2 or down to 1.",
          fix: "NEVER round a half-integer like \\(1.5\\)! That ruins the chemical ratio. Multiply EVERY number by 2 to clear the half: \\(1 \\times 2 = 2\\), \\(1 \\times 2 = 2\\), \\(1.5 \\times 2 = 3 \\implies \\mathbf{\\ce{Na2S2O3}}\\)."
        }
      },
      {
        id: "percentage-composition",
        title: "Percentage Composition (Exactly Like Your Exam Report Card)",
        content: `
          <p>Percentage composition simply tells you what fraction of a compound's total molar mass comes from each individual element, scaled out of 100.</p>
          <p>For example, in calcium carbonate (\\(\\ce{CaCO3}\\)): Calcium (\\(40\\)) + Carbon (\\(12\\)) + 3 Oxygens (\\(48\\)) = Total Molar Mass \\(100\\text{ g}\\). Carbon's share is \\(\\dfrac{12}{100} \\times 100 = \\mathbf{12\\%}\\).</p>
        `,
        analogy: {
          title: "Calculating Your Board Exam Percentage",
          text: "Suppose you score 80, 70, 80, 70, 90 across 5 subjects (total 390 out of 500). Your percentage is \\(\\frac{390}{500} \\times 100 = 78\\%\\). Finding the percentage of an element in a compound uses the exact same formula: (Element's mass in 1 mole ÷ Compound's molar mass) × 100."
        }
      },
      {
        id: "stoichiometry-two-ways",
        title: "Stoichiometry: Reading One Equation in Two Ways",
        content: `
          <p>"Stoichiometry" sounds intimidating, but it literally means using the big numbers in front of a balanced equation (coefficients) like a cooking recipe. Take rusting of iron:</p>
          <p>\\[ \\ce{4Fe(s) + 3O2(g) -> 2Fe2O3(s)} \\]</p>
          <p>You can read this exact same recipe at two zoom levels:</p>
          <ul>
            <li><strong>Microscopic (Home Kitchen — single particles):</strong> 4 iron atoms + 3 oxygen molecules \\(\\rightarrow\\) 2 formula units of iron oxide.</li>
            <li><strong>Macroscopic (Catering Hall — lab-scale moles &amp; grams):</strong> 4 moles of Fe (\\(224\\text{ g}\\)) + 3 moles of \\(\\ce{O2}\\) (\\(96\\text{ g}\\)) \\(\\rightarrow\\) 2 moles of \\(\\ce{Fe2O3}\\) (\\(320\\text{ g}\\)).</li>
          </ul>
          <p>That's why the <strong>PYQ Oct 2025</strong> fill-in-the-blanks are so fast: for \\(3\\ce{O2}\\), just compute \\(3 \\times 32 = \\mathbf{96\\text{ g}}\\); for \\(2\\ce{NH3}\\) in \\(\\ce{N2 + 3H2 -> 2NH3}\\), compute \\(2 \\times (14 + 3) = \\mathbf{34\\text{ g}}\\).</p>
        `,
        examTrap: {
          title: "Gas Volume (22.4 L) Applies ONLY to Gases!",
          mistake: "Multiplying solid iron (\\(4\\text{ mol Fe(s)}\\)) or solid rust (\\(2\\text{ mol }\\ce{Fe2O3(s)}\\)) by \\(22.4\\text{ L}\\) at STP.",
          fix: "\\(1\\text{ mol} = 22.4\\text{ L}\\) at STP works ONLY for gases (like \\(3\\text{ mol }\\ce{O2(g)} = 3 \\times 22.4 = 67.2\\text{ L}\\)). Compact solids and liquids do NOT occupy \\(22.4\\text{ L}\\) per mole."
        }
      },
      {
        id: "limiting-reagent",
        title: "Limiting Reagent vs. Excess Reagent (Chemistry as Cooking)",
        content: `
          <p>In real life, reactants are rarely mixed in exact recipe proportions. One ingredient always runs out first and forces the reaction to stop—that is the <strong>Limiting Reagent</strong>. Whatever reactant is left unused is the <strong>Excess Reagent</strong>.</p>
          <p><strong>Final Homework Walkthrough (\\(3\\text{ mol }\\ce{SO2} + 2\\text{ mol }\\ce{O2} \\rightarrow \\ce{SO3}\\)):</strong></p>
          <ol>
            <li>Balance the equation: \\(\\ce{2SO2 + 1O2 -> 2SO3}\\).</li>
            <li>Check how many "rounds" each reactant can run: \\(\\ce{SO2}\\) gives \\(3 \\div 2 = 1.5\\) rounds, while \\(\\ce{O2}\\) gives \\(2 \\div 1 = 2.0\\) rounds.</li>
            <li>Since \\(1.5 < 2.0\\), <strong>\\(\\ce{SO2}\\) runs out first (Limiting Reagent)</strong>.</li>
            <li>Since \\(2\\text{ mol }\\ce{SO2}\\) makes \\(2\\text{ mol }\\ce{SO3}\\), your \\(3\\text{ mol }\\ce{SO2}\\) produces exactly <strong>\\(3\\text{ mol }\\ce{SO3}\\)</strong> (\\(3 \\times 80 = \\mathbf{240\\text{ g}}\\)).</li>
          </ol>
        `,
        analogy: {
          title: "The 50-Chair Party (From the Lecture)",
          text: "You host a party with 50 chairs, and 60 guests show up. Once 50 guests sit down, all 50 chairs are used up—the remaining 10 guests have to stand! Chairs are the Limiting Reagent (they ran out completely and set the max limit of 50 seated people), while guests are the Excess Reagent (10 left over). Even if 100 more guests arrive, you still only get 50 seated people."
        },
        diagram: {
          title: "Party Analogy: Why the Limiting Reagent Decides Everything",
          caption: "In Chemistry: The reactant that runs out completely = Limiting Reagent. It alone decides maximum product formed!",
          svg: `<svg viewBox="0 0 680 155" width="680" height="155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="50 Chair Party Limiting Reagent Analogy">
            <rect x="16" y="24" width="166" height="96" rx="12" fill="rgba(248,113,113,0.12)" stroke="rgba(248,113,113,0.5)" stroke-width="1.5"/>
            <text x="99" y="56" text-anchor="middle" fill="#fca5a5" font-family="Inter, sans-serif" font-size="13.5" font-weight="700">50 CHAIRS</text>
            <text x="99" y="78" text-anchor="middle" fill="#e4e4e7" font-family="Inter, sans-serif" font-size="11">Runs out first!</text>
            <text x="99" y="100" text-anchor="middle" fill="#f87171" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700">(LIMITING)</text>

            <text x="206" y="78" text-anchor="middle" fill="#a1a1aa" font-family="Inter, sans-serif" font-size="22" font-weight="600">+</text>

            <rect x="230" y="24" width="166" height="96" rx="12" fill="rgba(96,165,250,0.1)" stroke="rgba(96,165,250,0.45)" stroke-width="1.5"/>
            <text x="313" y="56" text-anchor="middle" fill="#93c5fd" font-family="Inter, sans-serif" font-size="13.5" font-weight="700">60 GUESTS</text>
            <text x="313" y="78" text-anchor="middle" fill="#e4e4e7" font-family="Inter, sans-serif" font-size="11">Some left over</text>
            <text x="313" y="100" text-anchor="middle" fill="#60a5fa" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700">(EXCESS)</text>

            <text x="422" y="78" text-anchor="middle" fill="#a1a1aa" font-family="Inter, sans-serif" font-size="22" font-weight="600">→</text>

            <rect x="448" y="24" width="216" height="96" rx="12" fill="rgba(52,211,153,0.12)" stroke="#34d399" stroke-width="1.6"/>
            <text x="556" y="54" text-anchor="middle" fill="#34d399" font-family="Inter, sans-serif" font-size="13.5" font-weight="700">50 SEATED GUESTS</text>
            <text x="556" y="78" text-anchor="middle" fill="#e4e4e7" font-family="Inter, sans-serif" font-size="11">Max 'Product' = 50 (set by chairs!)</text>
            <text x="556" y="100" text-anchor="middle" fill="#a1a1aa" font-family="JetBrains Mono, monospace" font-size="10">+ 10 guests left standing (unused)</text>
          </svg>`
        },
        whyItWorks: {
          question: "Why must we divide moles by the stoichiometric coefficient?",
          explanation:
            "Look at \\(\\ce{2H2 + 1O2 -> 2H2O}\\). Every 'round' of this reaction eats 2 moles of \\(\\ce{H2}\\) but only 1 mole of \\(\\ce{O2}\\)—so \\(\\ce{H2}\\) gets consumed twice as fast! \\(1.5\\text{ mol }\\ce{H2}\\) only lasts \\(1.5 \\div 2 = 0.75\\) rounds, whereas \\(0.9375\\text{ mol }\\ce{O2}\\) lasts \\(0.9375 \\div 1 = 0.9375\\) rounds. Even though \\(\\ce{H2}\\) started with MORE moles (\\(1.5\\) vs. \\(0.9375\\)), it still runs out first!"
        },
        examTrap: {
          title: "The #1 Board-Exam Trap in 3 g H₂ + 30 g O₂ → H₂O",
          mistake: "Multiplying the molar mass of \\(\\ce{H2}\\) by the equation's coefficient '2' (using \\(M = 4\\text{ g/mol}\\) instead of \\(2\\text{ g/mol}\\), giving \\(n = 3 \\div 4 = 0.75\\text{ mol}\\)).",
          fix: "Molar mass of \\(\\ce{H2}\\) is ALWAYS \\(2 \\times 1 = 2\\text{ g mol}^{-1}\\)! Correct steps: \\(n(\\ce{H2}) = 3 \\div 2 = 1.5\\text{ mol}\\), \\(n(\\ce{O2}) = 30 \\div 32 = 0.9375\\text{ mol}\\). Divide by coefficients: \\(\\ce{H2} = 1.5/2 = 0.75 < \\ce{O2} = 0.9375/1 \\implies \\ce{H2}\\) is limiting, producing \\(1.5\\text{ mol }\\ce{H2O} = 1.5 \\times 18 = \\mathbf{27\\text{ g}}\\). (Always use \\(M = 2\\text{ g/mol}\\) in your NIOS board exam for full marks!)"
        }
      }
    ]
  },

  /* ==========================================================================
     EXAM NOTES MODE: Formula Sheet, Board Definitions, Derivations,
     All 12 Solved Numericals & All 6 Model Q&As
     ========================================================================== */
  examMode: {
    formulaSheet: [
      {
        name: "Law of Conservation of Mass",
        formula: "\\[ \\sum m_{\\text{reactants}} = \\sum m_{\\text{products}} \\]",
        variables: "m = mass of each reacting / produced species",
        unit: "g or kg"
      },
      {
        name: "Mass Number",
        formula: "\\[ A = p + n \\]",
        variables: "p = number of protons (Z), n = number of neutrons (N)",
        unit: "u (amu)"
      },
      {
        name: "Atomic Mass Unit (1 amu / 1 u)",
        formula: "\\[ 1\\text{ amu} = \\frac{1}{12}\\,m(\\ce{^{12}C}) = 1.66 \\times 10^{-24}\\text{ g} = 1.66 \\times 10^{-27}\\text{ kg} \\]",
        variables: "m(¹²C) = mass of one Carbon-12 atom",
        unit: "u / g"
      },
      {
        name: "Moles from Mass",
        formula: "\\[ n = \\frac{m}{M} \\]",
        variables: "m = given mass (g), M = molar mass (g mol⁻¹)",
        unit: "mol"
      },
      {
        name: "Moles from Particles",
        formula: "\\[ n = \\frac{N}{N_A} \\]",
        variables: "N = particles (atoms/molecules/ions), Nₐ = 6.022 × 10²³ mol⁻¹",
        unit: "mol"
      },
      {
        name: "Moles from Gas Volume (at STP)",
        formula: "\\[ n = \\frac{V}{22.4\\text{ L}} \\]",
        variables: "V = volume of gas at STP in litres (gases only)",
        unit: "mol"
      },
      {
        name: "Total Number of Atoms",
        formula: "\\[ N_{\\text{atoms}} = n \\times N_A \\times \\text{atomicity} \\]",
        variables: "atomicity = atoms per molecule (e.g., 3 for H₂O)",
        unit: "atoms"
      },
      {
        name: "Mass Percentage of an Element",
        formula: "\\[ \\%\\text{ Element} = \\frac{m_{\\text{element}}}{M_{\\text{compound}}} \\times 100 \\]",
        variables: "m_element = total mass of element in 1 mol of compound",
        unit: "%"
      },
      {
        name: "Molecular Formula from Empirical Formula",
        formula: "\\[ \\text{MF} = n \\times \\text{EF}, \\qquad n = \\frac{M_{\\text{mol}}}{M_{\\text{EF}}} \\]",
        variables: "M_mol = molecular mass, M_EF = empirical formula mass (n = 1, 2, 3...)",
        unit: "integer"
      },
      {
        name: "Limiting Reagent Ratio Test",
        formula: "\\[ \\text{Compare } \\frac{n_A}{a} \\text{ vs } \\frac{n_B}{b} \\quad (\\text{smaller} = \\text{Limiting}) \\]",
        variables: "a, b = balanced stoichiometric coefficients in aA + bB → cC",
        unit: "mol"
      }
    ],

    definitions: [
      {
        term: "Scope of Chemistry & NIOS Syllabus Context",
        marks: "Context / 2 Marks",
        definition:
          'Chemistry is the branch of science that studies the <mark class="kw">composition, structure, properties, and chemical transformations of matter</mark>. Four primary areas of application: (1) <mark class="kw">Health and Medicine</mark> (life-saving drugs, antibiotics, vaccines, diagnostic reagents), (2) <mark class="kw">Materials and Technology</mark> (polymers, alloys, semiconductors, optical fibres, construction materials), (3) <mark class="kw">Energy and Environment</mark> (cleaner fuels, batteries, solar cells, pollution control, water purification), and (4) <mark class="kw">Food and Agriculture</mark> (chemical fertilisers like urea/phosphates, pesticides, preservatives, nutritional supplements). <em>NIOS PE Weightage:</em> Physical Chemistry 40 marks, Organic 22 marks, Inorganic 18 marks; Chapter 1 (Module 1) = 4 marks.'
      },
      {
        term: "1. Law of Conservation of Mass — Antoine Lavoisier (1789)",
        marks: "2 Marks",
        definition:
          'In every chemical reaction, the <mark class="kw">total mass of the reactants is always equal to the total mass of the products</mark>. Equivalently, <mark class="kw">matter (mass) can neither be created nor destroyed</mark> in a chemical reaction; it only changes from one form to another. For \\(A + B \\rightarrow C + D\\): \\(\\sum m_{\\text{reactants}} = \\sum m_{\\text{products}} \\implies m_A + m_B = m_C + m_D\\).'
      },
      {
        term: "2. Law of Definite (Constant) Proportions — Joseph Proust (1799)",
        marks: "2 Marks",
        definition:
          'In a given chemical compound, the <mark class="kw">proportion by mass of the elements</mark> that compose it is <mark class="kw">always fixed (constant)</mark>, <mark class="kw">independent of its origin (source) or mode of preparation</mark>. Example: Pure \\(\\ce{H2O}\\) from river, tap/RO, or sea always has \\(\\text{Mass of H} : \\text{Mass of O} = (2 \\times 1) : 16 = 2 : 16 = \\mathbf{1 : 8}\\).'
      },
      {
        term: "3. Law of Multiple Proportions — John Dalton (1803)",
        marks: "2 Marks",
        definition:
          'When <mark class="kw">two elements combine to form more than one compound</mark>, the masses of one element that combine with a <mark class="kw">fixed mass of the other element</mark> bear a <mark class="kw">simple whole-number ratio</mark> to one another. Examples: (i) \\(\\ce{CO}\\) &amp; \\(\\ce{CO2}\\) — with fixed \\(12\\text{ g C}\\), oxygen masses are \\(16\\text{ g}\\) and \\(32\\text{ g}\\) (\\(1:2\\)); (ii) \\(\\ce{H2O}\\) &amp; \\(\\ce{H2O2}\\) — with fixed \\(2\\text{ g H}\\), oxygen masses are \\(16\\text{ g}\\) and \\(32\\text{ g}\\) (\\(1:2\\)).'
      },
      {
        term: "Postulates of Dalton's Atomic Theory (1808)",
        marks: "2–4 Marks",
        definition:
          '(1) All matter consists of <mark class="kw">extremely small, indivisible particles called atoms</mark>. (2) All atoms of a <mark class="kw">given element are identical in mass and chemical properties</mark>. (3) Atoms of <mark class="kw">different elements have different masses and properties</mark>. (4) Compounds form when atoms combine in <mark class="kw">fixed, simple whole-number ratios</mark>. (5) Chemical reactions involve only the <mark class="kw">rearrangement of atoms</mark>; atoms are <mark class="kw">neither created nor destroyed</mark>.'
      },
      {
        term: "Atom, Molecule, Element, Mass Number & Subatomic Particles",
        marks: "1–2 Marks",
        definition:
          '<strong>Atom:</strong> <mark class="kw">Smallest particle of an element</mark> that takes part in a chemical reaction. <strong>Molecule:</strong> <mark class="kw">Smallest independently existing particle</mark> of an element or compound formed when two or more atoms combine chemically (\\(\\ce{O2}, \\ce{H2O}\\)). <strong>Element:</strong> Pure substance made of <mark class="kw">only one kind of atom</mark> (H, C, O, Fe). <strong>Mass Number (\\(A\\)):</strong> Sum of protons (\\(Z\\)) and neutrons (\\(N\\)) in the nucleus, \\(A = p + n\\).<br><br><strong>Fundamental Subatomic Particles:</strong><br>• <strong>Electron (\\(\\text{e}^-\\)):</strong> Charge \\(-1.6 \\times 10^{-19}\\text{ C}\\) (rel. \\(-1\\)), Mass \\(9.1 \\times 10^{-31}\\text{ kg}\\)<br>• <strong>Proton (\\(\\text{p}^+\\)):</strong> Charge \\(+1.6 \\times 10^{-19}\\text{ C}\\) (rel. \\(+1\\)), Mass \\(1.67 \\times 10^{-27}\\text{ kg}\\)<br>• <strong>Neutron (\\(\\text{n}^0\\)):</strong> Charge \\(0\\text{ C}\\) (Neutral, rel. \\(0\\)), Mass \\(1.67 \\times 10^{-27}\\text{ kg}\\)'
      },
      {
        term: "Seven Fundamental SI Base Units & Standard SI Prefixes",
        marks: "1–2 Marks (PYQ Favorite)",
        definition:
          '<strong>7 SI Base Units:</strong> (1) Length → <mark class="kw">metre (m)</mark>, (2) Mass → <mark class="kw">kilogram (kg)</mark>, (3) Time → <mark class="kw">second (s)</mark>, (4) Electric current → <mark class="kw">ampere (A)</mark>, (5) Thermodynamic temperature → <mark class="kw">kelvin (K)</mark>, (6) Amount of substance → <mark class="kw">mole (mol)</mark>, (7) Luminous intensity → <mark class="kw">candela (cd)</mark>.<br><br><strong>Negative Prefixes:</strong> deci (d, \\(10^{-1}\\)), centi (c, \\(10^{-2}\\)), milli (m, \\(10^{-3}\\)), micro (\\(\\mu\\), \\(10^{-6}\\)), <mark class="kw">nano (n, \\(10^{-9}\\))</mark>, pico (p, \\(10^{-12}\\)).<br><strong>Positive Prefixes:</strong> deca (da, \\(10^1\\)), hecto (h, \\(10^2\\)), kilo (k, \\(10^3\\)), <mark class="kw">mega (M, \\(10^6\\))</mark>, giga (G, \\(10^9\\)), tera (T, \\(10^{12}\\)).<br><strong>Direct PYQ Checks:</strong> Amount of substance → \\(\\text{mol}\\); nano → \\(10^{-9}\\); (PYQ Oct 2025) \\(1\\text{ megametre (Mm)} = 10^6\\text{ m}\\).'
      },
      {
        term: "One Mole (mol) & Avogadro's Constant (Nₐ)",
        marks: "1–2 Marks",
        definition:
          '<strong>One Mole:</strong> The <mark class="kw">amount of a substance</mark> that contains as many <mark class="kw">elementary entities</mark> (atoms, molecules, ions, or other particles) as there are atoms in <mark class="kw">exactly 12 g (0.012 kg) of the carbon-12 (\\(\\ce{^{12}C}\\)) isotope</mark>.<br><strong>Avogadro\'s Constant (\\(N_A\\)):</strong> The constant number of elementary entities present in 1 mole of any substance: <mark class="kw">\\(N_A = 6.022 \\times 10^{23}\\text{ mol}^{-1}\\)</mark>.'
      },
      {
        term: "Atomic Mass Unit (1 amu / 1 u)",
        marks: "1 Mark (PYQ Apr & Oct 2025)",
        definition:
          'One atomic mass unit (\\(1\\text{ amu}\\) or \\(1\\text{ u}\\)) is defined as a mass <mark class="kw">exactly equal to one-twelfth (\\(\\frac{1}{12}\\text{th}\\)) of the mass of one carbon-12 (\\(\\ce{^{12}C}\\)) atom</mark>: \\(1\\text{ amu} = 1.66 \\times 10^{-24}\\text{ g} = 1.66 \\times 10^{-27}\\text{ kg}\\).'
      },
      {
        term: "Empirical Formula, Molecular Formula & Standard Conversions",
        marks: "1–2 Marks",
        definition:
          '<strong>Empirical Formula:</strong> Expresses the <mark class="kw">simplest whole-number ratio of atoms</mark> of various elements in one molecule (e.g., \\(\\ce{CH2O}\\) for glucose).<br><strong>Molecular Formula:</strong> Shows the <mark class="kw">exact (actual) number of atoms</mark> of each element in one molecule (e.g., \\(\\ce{C6H12O6}\\) for glucose).<br><strong>Percentage Composition:</strong> The <mark class="kw">mass of an element present in 100 g</mark> of a compound.<br><br><strong>Lecture Conversions (MF → EF, divisor n):</strong> Ammonia \\(\\ce{NH3} \\to \\ce{NH3}\\) (\\(n=1\\)); Carbon dioxide \\(\\ce{CO2} \\to \\ce{CO2}\\) (\\(n=1\\)); Ethane \\(\\ce{C2H6} \\to \\ce{CH3}\\) (\\(n=2\\)); Glucose/Fructose <em>(PYQ Apr 2025)</em> \\(\\ce{C6H12O6} \\to \\ce{CH2O}\\) (\\(n=6\\)); Benzene \\(\\ce{C6H6} \\to \\ce{CH}\\) (\\(n=6\\)); Sulphur \\(\\ce{S8} \\to \\ce{S}\\) (\\(n=8\\)).'
      },
      {
        term: "Stoichiometry — Microscopic & Macroscopic Levels",
        marks: "2 Marks",
        definition:
          'Numbers placed in front of formulas in a balanced equation are <mark class="kw">stoichiometric coefficients</mark>. For \\(\\ce{4Fe(s) + 3O2(g) -> 2Fe2O3(s)}\\) (\\(\\text{Fe}=56,\\ \\text{O}=16\\)):<br>• <strong>Microscopic (Particles):</strong> 4 atoms Fe + 3 molecules \\(\\ce{O2}\\) → 2 formula units \\(\\ce{Fe2O3}\\).<br>• <strong>Macroscopic (Moles):</strong> 4 mol Fe + 3 mol \\(\\ce{O2}\\) → 2 mol \\(\\ce{Fe2O3}\\).<br>• <strong>Macroscopic (Mass):</strong> \\(224\\text{ g Fe} + 96\\text{ g }\\ce{O2} \\to 320\\text{ g }\\ce{Fe2O3}\\) (Check: \\(224 + 96 = 320\\text{ g}\\)).<br>• <strong>Macroscopic (Gas Vol., STP):</strong> For gaseous species only: \\(3\\text{ mol }\\ce{O2(g)} = 3 \\times 22.4\\text{ L} = 67.2\\text{ L}\\).'
      },
      {
        term: "Limiting Reagent & Excess Reagent",
        marks: "2 Marks",
        definition:
          '<strong>Limiting Reagent:</strong> The reactant that is <mark class="kw">completely consumed first</mark> during a chemical reaction and therefore <mark class="kw">limits (determines) the maximum amount of product formed</mark>.<br><strong>Excess Reagent:</strong> The reactant present in a <mark class="kw">larger quantity than required</mark> that <mark class="kw">remains partially unreacted</mark> after the reaction stops.'
      },
      {
        term: "First 20 Elements — Standard Atomic Mass Reference (for Numericals)",
        marks: "Reference",
        definition:
          '<strong>1–5:</strong> H (1), He (4), Li (7), Be (9), B (11) · <strong>6–10:</strong> C (12), N (14), O (16), F (19), Ne (20) · <strong>11–15:</strong> Na (23), Mg (24), Al (27), Si (28), P (31) · <strong>16–20:</strong> S (32), Cl (35.5), Ar (40), K (39), Ca (40) · <strong>Extra key mass:</strong> <mark class="kw">Iron (Fe) = 56 u</mark>.'
      }
    ],

    derivations: [
      {
        title: "Derivation of Atomic Mass Unit (1 amu / 1 u)",
        goal: "Prove that 1 amu = 1.66 × 10⁻²⁴ g = 1.66 × 10⁻²⁷ kg from Carbon-12.",
        steps: [
          {
            label: "Start from the Carbon-12 definition",
            math: "\\[ \\text{Mass of } 1\\text{ atom of } \\ce{^{12}C} = 12\\text{ amu} \\]",
            note: "Carbon-12 is the universal reference standard."
          },
          {
            label: "Divide both sides by 12",
            math: "\\[ 1\\text{ amu} = \\frac{1}{12} \\times \\text{Mass of one } \\ce{^{12}C}\\text{ atom} \\]",
            note: "PYQ April & Oct 2025 direct 1-mark statement."
          },
          {
            label: "Use molar mass of 1 mole of Carbon-12",
            math: "\\[ \\text{Mass of } 1\\text{ mol } (6.022 \\times 10^{23}\\text{ atoms})\\text{ of } \\ce{^{12}C} = 12\\text{ g} \\]",
            note: "1 mole contains Avogadro's number of atoms."
          },
          {
            label: "Find mass of 1 single Carbon-12 atom in grams",
            math: "\\[ \\text{Mass of } 1\\text{ atom of } \\ce{^{12}C} = \\frac{12\\text{ g}}{6.022 \\times 10^{23}} \\]",
            note: "Divide 12 g by Avogadro's constant."
          },
          {
            label: "Substitute into Step 2",
            math: "\\[ 1\\text{ amu} = \\frac{1}{12} \\times \\frac{12\\text{ g}}{6.022 \\times 10^{23}} = \\frac{1}{6.022 \\times 10^{23}}\\text{ g} = 1.66 \\times 10^{-24}\\text{ g} = 1.66 \\times 10^{-27}\\text{ kg} \\]",
            note: "The 12s cancel cleanly!"
          }
        ],
        result: "\\(1\\text{ amu} = 1.66 \\times 10^{-24}\\text{ g} = 1.66 \\times 10^{-27}\\text{ kg}\\)."
      },
      {
        title: "Relationship Between Molecular Formula & Empirical Formula",
        goal: "Derive the integer multiplier n linking empirical and molecular formulas.",
        steps: [
          {
            label: "Express Molecular Formula as an integral multiple of Empirical Formula",
            math: "\\[ \\text{Molecular Formula} = n \\times \\text{Empirical Formula} \\]",
            note: "Where n is a positive integer (1, 2, 3, ...)."
          },
          {
            label: "Take molar mass on both sides",
            math: "\\[ \\text{Molecular Mass} = n \\times \\text{Empirical Formula Mass} \\]",
            note: "Each atom count scales by n, so total mass scales by n."
          },
          {
            label: "Solve for n",
            math: "\\[ n = \\frac{\\text{Molecular Mass}}{\\text{Empirical Formula Mass}} \\]",
            note: "Compute n first, then multiply every empirical subscript by n."
          }
        ],
        result: "\\(\\text{Molecular Formula} = n \\times \\text{Empirical Formula}\\), where \\(n = \\dfrac{\\text{Molecular Mass}}{\\text{Empirical Formula Mass}}\\)."
      },
      {
        title: "5-Step Procedure to Derive Empirical Formula from % Composition",
        goal: "Convert percentage composition data into an empirical formula in strict board format.",
        steps: [
          {
            label: "Convert % to mass (g)",
            math: "\\[ \\text{Assume } 100\\text{ g sample} \\implies \\text{Mass (g)} = \\% \\text{ value} \\]",
            note: "Turns percentages directly into grams."
          },
          {
            label: "Calculate moles of each element",
            math: "\\[ n = \\frac{\\text{Mass (g)}}{\\text{Atomic Mass}} \\]",
            note: "Converts mass ratio into atom/mole ratio."
          },
          {
            label: "Find relative (molar) ratio",
            math: "\\[ \\text{Relative Ratio} = \\frac{\\text{Moles of element}}{\\text{Smallest mole value}} \\]",
            note: "Scales the smallest element to 1."
          },
          {
            label: "Convert to simplest whole-number ratio",
            math: "\\[ \\text{If fractional (e.g., } 1.5\\text{), multiply ALL ratios by smallest integer (e.g., } \\times 2\\text{)} \\]",
            note: "Never round 1.5 up or down."
          },
          {
            label: "Write the Empirical Formula",
            math: "\\[ \\text{Place whole numbers as subscripts next to each element's symbol} \\]",
            note: "Present steps cleanly in a 5-column table for full marks."
          }
        ],
        result: "Use the 5-column table (Element | Mass | At. Mass | Moles | Relative/Whole Ratio) in the exam."
      },
      {
        title: "4-Step Board-Exam Method for Limiting Reagent & Maximum Product",
        goal: "Identify the limiting reagent and compute exact product yield for aA + bB → cC.",
        steps: [
          {
            label: "Write the Balanced Chemical Equation",
            math: "\\[ aA + bB \\longrightarrow cC \\]",
            note: "Never skip balancing—coefficients a, b, c control everything."
          },
          {
            label: "Find moles (n) for each reactant",
            math: "\\[ n_A = \\frac{m_A}{M_A}, \\qquad n_B = \\frac{m_B}{M_B} \\]",
            note: "Use molar mass of 1 mole of each substance—NEVER multiply M by its coefficient!"
          },
          {
            label: "Divide moles by stoichiometric coefficients",
            math: "\\[ \\text{Compare } \\frac{n_A}{a} \\text{ vs } \\frac{n_B}{b} \\]",
            note: "The reactant with the SMALLER ratio is the Limiting Reagent."
          },
          {
            label: "Equate limiting ratio to product ratio",
            math: "\\[ \\frac{n_C}{c} = \\frac{n_{\\text{limiting}}}{\\text{coeff.}_{\\text{limiting}}} \\implies n_C = c \\times \\frac{n_{\\text{limiting}}}{\\text{coeff.}_{\\text{limiting}}} \\]",
            note: "Convert moles of product to grams using m = n × M if asked."
          }
        ],
        result: "Always base product yield strictly on the Limiting Reagent."
      }
    ],

    numericals: [
      {
        title: "Combustion of Methane — Law of Conservation of Mass",
        difficulty: "Lecture Example",
        marks: "2 Marks",
        problem: "Show that the combustion of methane (\\(\\ce{CH4 + 2O2 -> CO2 + 2H2O}\\)) obeys the Law of Conservation of Mass. (Atomic masses: \\(\\text{C} = 12,\\ \\text{H} = 1,\\ \\text{O} = 16\\))",
        given: [
          "Balanced equation: \\(\\ce{CH4 + 2O2 -> CO2 + 2H2O}\\)",
          "\\(\\text{C} = 12,\\ \\text{H} = 1,\\ \\text{O} = 16\\)"
        ],
        formula: "\\[ \\sum m_{\\text{reactants}} = \\sum m_{\\text{products}} \\]",
        steps: [
          "Mass of reactants = \\(M(\\ce{CH4}) + 2M(\\ce{O2}) = [12 + 4(1)] + 2[2 \\times 16] = 16 + 64 = 80\\text{ g}\\).",
          "Mass of products = \\(M(\\ce{CO2}) + 2M(\\ce{H2O}) = [12 + 2(16)] + 2[2(1) + 16] = 44 + 36 = 80\\text{ g}\\)."
        ],
        answer: "Total mass of reactants (\\(80\\text{ g}\\)) = Total mass of products (\\(80\\text{ g}\\)) — Law obeyed."
      },
      {
        title: "Thermal Decomposition of Calcium Carbonate",
        difficulty: "PYQ Oct 2016",
        marks: "2 Marks",
        problem: "In an experiment, \\(5\\text{ g}\\) of \\(\\ce{CaCO3}\\) on heating gave \\(2.8\\text{ g}\\) of \\(\\ce{CaO}\\) and \\(2.2\\text{ g}\\) of \\(\\ce{CO2}\\). Show that these results are in accordance with the Law of Conservation of Mass.",
        given: [
          "\\(m(\\ce{CaCO3}) = 5.0\\text{ g}\\)",
          "\\(m(\\ce{CaO}) = 2.8\\text{ g}\\)",
          "\\(m(\\ce{CO2}) = 2.2\\text{ g}\\)"
        ],
        formula: "\\[ \\ce{CaCO3(s) ->[\\Delta] CaO(s) + CO2(g)}, \\qquad \\sum m_{\\text{reactants}} = \\sum m_{\\text{products}} \\]",
        steps: [
          "Total mass of reactants = \\(5.0\\text{ g}\\).",
          "Total mass of products = \\(2.8\\text{ g} + 2.2\\text{ g} = 5.0\\text{ g}\\)."
        ],
        answer: "Since \\(5.0\\text{ g} = 5.0\\text{ g}\\), the data obey the Law of Conservation of Mass."
      },
      {
        title: "Sodium Carbonate + Ethanoic Acid Reaction",
        difficulty: "Lecture Practice",
        marks: "2 Marks",
        problem: "\\(5.3\\text{ g}\\) of sodium carbonate (\\(\\ce{Na2CO3}\\)) reacted with \\(6.0\\text{ g}\\) of ethanoic acid (\\(\\ce{CH3COOH}\\)). The products were \\(2.2\\text{ g}\\) of \\(\\ce{CO2}\\), \\(0.9\\text{ g}\\) of \\(\\ce{H2O}\\), and \\(8.2\\text{ g}\\) of sodium ethanoate (\\(\\ce{CH3COONa}\\)). Show that this obeys the Law of Conservation of Mass.",
        given: [
          "Reactants: \\(m(\\ce{Na2CO3}) = 5.3\\text{ g},\\ m(\\ce{CH3COOH}) = 6.0\\text{ g}\\)",
          "Products: \\(m(\\ce{CO2}) = 2.2\\text{ g},\\ m(\\ce{H2O}) = 0.9\\text{ g},\\ m(\\ce{CH3COONa}) = 8.2\\text{ g}\\)"
        ],
        formula: "\\[ \\sum m_{\\text{reactants}} = \\sum m_{\\text{products}} \\]",
        steps: [
          "Total mass of reactants = \\(5.3\\text{ g} + 6.0\\text{ g} = 11.3\\text{ g}\\).",
          "Total mass of products = \\(2.2\\text{ g} + 0.9\\text{ g} + 8.2\\text{ g} = 11.3\\text{ g}\\)."
        ],
        answer: "Since \\(11.3\\text{ g} = 11.3\\text{ g}\\), the observation verifies the Law of Conservation of Mass."
      },
      {
        title: "Identifying Law from Hydrogen–Oxygen Data",
        difficulty: "Lecture Example",
        marks: "2 Marks",
        problem: "Hydrogen and oxygen react to form two compounds: Compound I (\\(2\\text{ g H} + 16\\text{ g O}\\)) and Compound II (\\(2\\text{ g H} + 32\\text{ g O}\\)). Which law of chemical combination is obeyed? State the law.",
        given: [
          "Fixed mass of hydrogen = \\(2\\text{ g}\\)",
          "Combining masses of oxygen = \\(16\\text{ g}\\) and \\(32\\text{ g}\\)"
        ],
        formula: "\\[ \\text{Ratio of O masses combining with fixed } 2\\text{ g H} = 16 : 32 \\]",
        steps: [
          "Compare the masses of oxygen combining with the fixed \\(2\\text{ g}\\) of hydrogen: \\(16 : 32 = 1 : 2\\).",
          "Because \\(1 : 2\\) is a simple whole-number ratio across two distinct compounds of H and O, this illustrates the Law of Multiple Proportions."
        ],
        answer: "Law of Multiple Proportions (masses of one element combining with a fixed mass of the other bear a simple whole-number ratio, 1:2)."
      },
      {
        title: "Number of Atoms in 0.05 g of Water",
        difficulty: "PYQ Oct 2025",
        marks: "2–3 Marks",
        problem: "Calculate the total number of atoms present in \\(0.05\\text{ g}\\) of water (\\(\\ce{H2O}\\)).",
        given: [
          "\\(m = 0.05\\text{ g}\\)",
          "\\(M(\\ce{H2O}) = 2(1) + 16 = 18\\text{ g mol}^{-1}\\)",
          "\\(N_A = 6.022 \\times 10^{23}\\text{ mol}^{-1}\\)",
          "Atomicity of \\(\\ce{H2O} = 2 + 1 = 3\\text{ atoms/molecule}\\)"
        ],
        formula: "\\[ n = \\frac{m}{M}, \\quad N_{\\text{molecules}} = n \\times N_A, \\quad N_{\\text{atoms}} = N_{\\text{molecules}} \\times \\text{atomicity} \\]",
        steps: [
          "Calculate moles: \\(n = \\dfrac{0.05}{18}\\text{ mol}\\).",
          "Calculate molecules: \\(N_{\\text{molecules}} = \\dfrac{0.05}{18} \\times 6.022 \\times 10^{23} = \\dfrac{5 \\times 6.022 \\times 10^{23}}{18 \\times 10^2} = \\dfrac{30.11}{18} \\times 10^{21} = 1.673 \\times 10^{21}\\text{ molecules}\\).",
          "Multiply by atomicity (3): \\(N_{\\text{atoms}} = 1.673 \\times 10^{21} \\times 3 = 5.018 \\times 10^{21} \\approx 5.02 \\times 10^{21}\\text{ atoms}\\)."
        ],
        answer: "\\(5.02 \\times 10^{21}\\text{ atoms}\\)"
      },
      {
        title: "Maximum Number of Atoms in Iron Samples",
        difficulty: "PYQ April 2025",
        marks: "1 Mark (MCQ)",
        problem: "Which of the following has the maximum number of atoms? (Atomic mass: \\(\\text{Fe} = 56\\text{ u}\\)) (A) \\(5.6\\text{ g Fe}\\) (B) \\(0.56\\text{ g Fe}\\) (C) \\(0.25\\text{ mol Fe}\\) (D) \\(1\\text{ g Fe}\\).",
        given: [
          "\\(M(\\text{Fe}) = 56\\text{ g mol}^{-1}\\)",
          "\\(N_A\\) is constant for all options"
        ],
        formula: "\\[ N = n \\times N_A \\quad (\\text{largest } n \\implies \\text{maximum atoms}), \\qquad n = \\frac{m}{M} \\]",
        steps: [
          "(A) \\(n = \\dfrac{5.6}{56} = 0.10\\text{ mol}\\)",
          "(B) \\(n = \\dfrac{0.56}{56} = 0.01\\text{ mol}\\)",
          "(C) \\(n = 0.25\\text{ mol}\\)",
          "(D) \\(n = \\dfrac{1}{56} \\approx 0.0179\\text{ mol}\\)",
          "Comparing moles: \\(0.25\\text{ mol}\\) is the largest (\\(0.25 \\times 6.022 \\times 10^{23} = 1.506 \\times 10^{23}\\text{ atoms}\\))."
        ],
        answer: "(C) \\(0.25\\text{ mol Fe}\\) (\\(1.506 \\times 10^{23}\\text{ atoms}\\))"
      },
      {
        title: "Empirical Formula of Sulphur–Oxygen Compound",
        difficulty: "Lecture Example",
        marks: "3 Marks",
        problem: "A compound contains \\(40\\%\\) sulphur and \\(60\\%\\) oxygen by mass. Determine its empirical formula. (Atomic masses: \\(\\text{S} = 32,\\ \\text{O} = 16\\))",
        given: [
          "Assume \\(100\\text{ g}\\) compound",
          "\\(m(\\text{S}) = 40\\text{ g}\\)",
          "\\(m(\\text{O}) = 60\\text{ g}\\)"
        ],
        formula: "\\[ \\text{Moles} = \\frac{m}{\\text{At. Mass}}, \\qquad \\text{Relative Ratio} = \\frac{\\text{Moles}}{\\text{Smallest Mole}} \\]",
        steps: [
          "Moles of S = \\(\\dfrac{40}{32} = 1.25\\); Moles of O = \\(\\dfrac{60}{16} = 3.75\\).",
          "Divide both by smallest mole value (\\(1.25\\)): S = \\(\\dfrac{1.25}{1.25} = 1\\); O = \\(\\dfrac{3.75}{1.25} = 3\\).",
          "Simplest whole-number ratio \\(\\text{S} : \\text{O} = 1 : 3\\)."
        ],
        answer: "Empirical Formula = \\(\\ce{SO3}\\)"
      },
      {
        title: "Empirical Formula of Inorganic Salt (Na, S, O)",
        difficulty: "Lecture Homework",
        marks: "3–4 Marks",
        problem: "An inorganic salt gave the percentage composition: \\(\\text{Na} = 29.11\\%,\\ \\text{S} = 40.51\\%,\\ \\text{O} = 30.38\\%\\). Calculate its empirical formula. (\\(\\text{Na} = 23,\\ \\text{S} = 32,\\ \\text{O} = 16\\))",
        given: [
          "In \\(100\\text{ g}\\) salt: \\(m(\\text{Na}) = 29.11\\text{ g}\\)",
          "\\(m(\\text{S}) = 40.51\\text{ g}\\)",
          "\\(m(\\text{O}) = 30.38\\text{ g}\\)"
        ],
        formula: "\\[ n = \\frac{m}{\\text{At. Mass}}, \\qquad \\text{Clear } 1.5 \\text{ by multiplying all ratios by } 2 \\]",
        steps: [
          "Moles: \\(\\text{Na} = \\dfrac{29.11}{23} = 1.266\\); \\(\\text{S} = \\dfrac{40.51}{32} = 1.266\\); \\(\\text{O} = \\dfrac{30.38}{16} = 1.899\\).",
          "Divide by smallest mole value (\\(1.266\\)): \\(\\text{Na} = 1.00\\), \\(\\text{S} = 1.00\\), \\(\\text{O} = 1.50\\).",
          "Multiply all ratios by 2 to get whole numbers: \\(\\text{Na} = 2\\), \\(\\text{S} = 2\\), \\(\\text{O} = 3\\)."
        ],
        answer: "Empirical Formula = \\(\\ce{Na2S2O3}\\)"
      },
      {
        title: "Stoichiometry Mass Calculations",
        difficulty: "PYQ Oct 2025",
        marks: "2 Marks",
        problem: "(i) In \\(\\ce{4Fe + 3O2 -> 2Fe2O3}\\), find the mass of \\(\\ce{O2}\\) reacting. (ii) In \\(\\ce{N2 + 3H2 -> 2NH3}\\), find the mass of \\(\\ce{NH3}\\) produced.",
        given: [
          "Atomic masses: \\(\\text{O} = 16,\\ \\text{N} = 14,\\ \\text{H} = 1\\)"
        ],
        formula: "\\[ \\text{Mass} = \\text{Stoichiometric Moles} \\times \\text{Molar Mass} \\]",
        steps: [
          "(i) Mass of \\(3\\text{ mol }\\ce{O2} = 3 \\times (2 \\times 16) = 3 \\times 32 = 96\\text{ g}\\).",
          "(ii) Mass of \\(2\\text{ mol }\\ce{NH3} = 2 \\times [14 + 3(1)] = 2 \\times 17 = 34\\text{ g}\\)."
        ],
        answer: "(i) \\(96\\text{ g of }\\ce{O2}\\) · (ii) \\(34\\text{ g of }\\ce{NH3}\\)"
      },
      {
        title: "Percentage Composition of Calcium Carbonate (CaCO₃)",
        difficulty: "Lecture Example",
        marks: "2–3 Marks",
        problem: "Calculate the percentage composition of carbon (and calcium, oxygen) in \\(\\ce{CaCO3}\\). (\\(\\text{Ca} = 40,\\ \\text{C} = 12,\\ \\text{O} = 16\\))",
        given: [
          "Formula: \\(\\ce{CaCO3}\\)",
          "Molar mass \\(M = 40 + 12 + 3(16) = 40 + 12 + 48 = 100\\text{ g mol}^{-1}\\)"
        ],
        formula: "\\[ \\%\\text{ Element} = \\frac{\\text{Mass of element in 1 mol}}{\\text{Molar mass}} \\times 100 \\]",
        steps: [
          "\\(\\%\\text{ C} = \\dfrac{12}{100} \\times 100 = 12\\%\\).",
          "\\(\\%\\text{ Ca} = \\dfrac{40}{100} \\times 100 = 40\\%\\).",
          "\\(\\%\\text{ O} = \\dfrac{48}{100} \\times 100 = 48\\%\\)."
        ],
        answer: "\\(\\ce{CaCO3}\\) contains \\(12\\%\\text{ C}\\), \\(40\\%\\text{ Ca}\\), and \\(48\\%\\text{ O}\\)."
      },
      {
        title: "Limiting Reagent — Formation of Water (H₂ + O₂)",
        difficulty: "High-Yield (Board-Corrected)",
        marks: "4 Marks",
        problem: "\\(3\\text{ g}\\) of \\(\\ce{H2}\\) reacts with \\(30\\text{ g}\\) of \\(\\ce{O2}\\) to form \\(\\ce{H2O}\\). Find (i) the limiting reagent, and (ii) the maximum amount of \\(\\ce{H2O}\\) formed.",
        given: [
          "\\(m(\\ce{H2}) = 3\\text{ g},\\ M(\\ce{H2}) = 2\\text{ g mol}^{-1}\\)",
          "\\(m(\\ce{O2}) = 30\\text{ g},\\ M(\\ce{O2}) = 32\\text{ g mol}^{-1}\\)",
          "\\(M(\\ce{H2O}) = 18\\text{ g mol}^{-1}\\)",
          "Balanced Equation: \\(\\ce{2H2(g) + O2(g) -> 2H2O(l)}\\)"
        ],
        formula: "\\[ n = \\frac{m}{M}, \\qquad \\text{Compare } \\frac{n(\\ce{H2})}{2} \\text{ vs } \\frac{n(\\ce{O2})}{1}, \\qquad \\frac{n(\\ce{H2O})}{2} = \\frac{n(\\ce{H2})}{2} \\]",
        steps: [
          "Moles: \\(n(\\ce{H2}) = \\dfrac{3}{2} = 1.5\\text{ mol}\\); \\(n(\\ce{O2}) = \\dfrac{30}{32} = 0.9375\\text{ mol}\\).",
          "Divide by coefficients: For \\(\\ce{H2}\\): \\(\\dfrac{1.5}{2} = 0.75\\); For \\(\\ce{O2}\\): \\(\\dfrac{0.9375}{1} = 0.9375\\).",
          "Since \\(0.75 < 0.9375\\), <strong>\\(\\ce{H2}\\) is the limiting reagent</strong>.",
          "Max \\(\\ce{H2O}\\): \\(\\dfrac{n(\\ce{H2O})}{2} = \\dfrac{n(\\ce{H2})}{2} \\implies n(\\ce{H2O}) = 1.5\\text{ mol}\\).",
          "Mass of \\(\\ce{H2O} = 1.5 \\times 18 = 27\\text{ g}\\)."
        ],
        answer: "(i) Limiting reagent = \\(\\ce{H2}\\) · (ii) Maximum \\(\\ce{H2O}\\) = \\(1.5\\text{ mol}\\) (\\(27\\text{ g}\\))"
      },
      {
        title: "Limiting Reagent — Formation of SO₃",
        difficulty: "Lecture Homework",
        marks: "3–4 Marks",
        problem: "\\(3\\text{ moles}\\) of \\(\\ce{SO2}\\) react with \\(2\\text{ moles}\\) of \\(\\ce{O2}\\) to form \\(\\ce{SO3}\\). Identify the limiting reagent and calculate the maximum amount of \\(\\ce{SO3}\\) formed. (\\(\\text{S} = 32,\\ \\text{O} = 16\\))",
        given: [
          "\\(n(\\ce{SO2}) = 3\\text{ mol},\\ n(\\ce{O2}) = 2\\text{ mol}\\)",
          "\\(M(\\ce{SO3}) = 32 + 3(16) = 80\\text{ g mol}^{-1}\\)",
          "Balanced Equation: \\(\\ce{2SO2(g) + O2(g) -> 2SO3(g)}\\)"
        ],
        formula: "\\[ \\text{Compare } \\frac{n(\\ce{SO2})}{2} \\text{ vs } \\frac{n(\\ce{O2})}{1}, \\qquad \\frac{n(\\ce{SO3})}{2} = \\frac{n(\\ce{SO2})}{2} \\]",
        steps: [
          "Ratio for \\(\\ce{SO2} = \\dfrac{3}{2} = 1.5\\); Ratio for \\(\\ce{O2} = \\dfrac{2}{1} = 2.0\\).",
          "Since \\(1.5 < 2.0\\), <strong>\\(\\ce{SO2}\\) is the limiting reagent</strong>.",
          "\\(\\dfrac{n(\\ce{SO3})}{2} = \\dfrac{n(\\ce{SO2})}{2} \\implies n(\\ce{SO3}) = 3\\text{ mol}\\).",
          "Mass of \\(\\ce{SO3} = 3 \\times 80 = 240\\text{ g}\\)."
        ],
        answer: "Limiting reagent = \\(\\ce{SO2}\\) · Maximum \\(\\ce{SO3}\\) = \\(3\\text{ mol}\\) (\\(240\\text{ g}\\))"
      }
    ],

    modelQAs: [
      {
        question: "State the Law of Definite Proportions and illustrate it with one example.",
        marks: "2 Marks",
        type: "Short Answer",
        keyPoints: ["Joseph Proust", "Fixed proportion by mass", "Independent of source/method", "Water H:O = 1:8"],
        answer:
          "<p>The <strong>Law of Definite (Constant) Proportions</strong>, proposed by Joseph Proust, states that a given chemical compound always contains the same elements combined together in the same fixed proportion by mass, irrespective of its source or method of preparation. <em>(1 Mark)</em></p><p><strong>Example:</strong> Pure water (\\(\\ce{H2O}\\)) collected from a river, rain, or sea always consists of hydrogen and oxygen in the fixed mass ratio \\(2 : 16 = \\mathbf{1 : 8}\\). <em>(1 Mark)</em></p>"
      },
      {
        question: "Define (a) 1 atomic mass unit (1 amu) and (b) 1 mole.",
        marks: "2 Marks",
        type: "Short Answer",
        keyPoints: ["1/12th mass of C-12 atom", "1.66 × 10⁻²⁴ g", "12 g (0.012 kg) of C-12", "6.022 × 10²³ entities"],
        answer:
          "<ul><li><strong>(a) 1 amu (1 u):</strong> It is defined as a mass exactly equal to \\(\\frac{1}{12}\\text{th}\\) of the mass of one atom of the carbon-12 (\\(\\ce{^{12}C}\\)) isotope (\\(1\\text{ amu} = 1.66 \\times 10^{-24}\\text{ g}\\)). <em>(1 Mark)</em></li><li><strong>(b) 1 mole:</strong> It is the amount of a substance that contains as many elementary entities (atoms, molecules, or ions) as there are atoms in exactly \\(12\\text{ g}\\) (\\(0.012\\text{ kg}\\)) of \\(\\ce{^{12}C}\\), which equals \\(6.022 \\times 10^{23}\\) entities. <em>(1 Mark)</em></li></ul>"
      },
      {
        question: "State any four postulates of Dalton's Atomic Theory. How does it explain the Law of Conservation of Mass?",
        marks: "4 Marks",
        type: "Long Answer",
        keyPoints: ["Indivisible atoms", "Identical within element", "Different across elements", "Whole-number ratios / rearrangement only"],
        answer:
          "<p><strong>Four postulates of Dalton's Atomic Theory:</strong></p><ol><li>Matter consists of extremely small, indivisible particles called atoms. <em>(0.5 Mark)</em></li><li>All atoms of a given element are identical in mass and chemical properties. <em>(0.5 Mark)</em></li><li>Atoms of different elements have different masses and properties. <em>(0.5 Mark)</em></li><li>Atoms combine in simple whole-number ratios to form compounds, and are neither created nor destroyed in chemical reactions. <em>(0.5 Mark)</em></li></ol><p><strong>Explanation of Law of Conservation of Mass:</strong> Since atoms are neither created nor destroyed during a chemical reaction and only undergo rearrangement, the total number of atoms of each element—and hence the total mass—remains unchanged from reactants to products. <em>(2 Marks)</em></p>"
      },
      {
        question: "A compound contains \\(40\\%\\) sulphur and \\(60\\%\\) oxygen by mass. Its molar mass is \\(80\\text{ g mol}^{-1}\\). Determine its empirical formula and molecular formula. (\\(\\text{S} = 32,\\ \\text{O} = 16\\))",
        marks: "4 Marks",
        type: "Numerical",
        keyPoints: ["Assume 100 g", "Moles: S=1.25, O=3.75", "EF = SO₃", "n = 80/80 = 1", "MF = SO₃"],
        answer:
          "<p>Assuming \\(100\\text{ g}\\) of compound: \\(m(\\text{S}) = 40\\text{ g}\\), \\(m(\\text{O}) = 60\\text{ g}\\).</p><ul><li><strong>S:</strong> Moles = \\(40/32 = 1.25\\) → Relative ratio (\\(\\div 1.25\\)) = \\(1\\)</li><li><strong>O:</strong> Moles = \\(60/16 = 3.75\\) → Relative ratio (\\(\\div 1.25\\)) = \\(3\\)</li></ul><p><strong>Empirical Formula = \\(\\ce{SO3}\\).</strong> <em>(2 Marks)</em></p><p>Empirical Formula Mass = \\(32 + 3(16) = 80\\text{ g mol}^{-1}\\).</p><p>\\[ n = \\frac{\\text{Molar Mass}}{\\text{Empirical Formula Mass}} = \\frac{80}{80} = 1 \\] <em>(1 Mark)</em></p><p><strong>Molecular Formula = \\(n \\times \\text{EF} = 1 \\times \\ce{SO3} = \\ce{SO3}\\).</strong> <em>(1 Mark)</em></p>"
      },
      {
        question: "(a) Define limiting reagent and excess reagent. (b) \\(3\\text{ g}\\) of \\(\\ce{H2}\\) reacts with \\(30\\text{ g}\\) of \\(\\ce{O2}\\) to yield \\(\\ce{H2O}\\). Identify the limiting reagent, calculate the maximum mass of \\(\\ce{H2O}\\) formed, and calculate the mass of unreacted excess reagent.",
        marks: "6 Marks",
        type: "Long Answer",
        keyPoints: ["Limiting/Excess definitions", "n(H₂)=1.5, n(O₂)=0.9375", "H₂ limiting (0.75 < 0.9375)", "27 g H₂O formed", "6 g unreacted O₂"],
        answer:
          "<p><strong>(a) Definitions:</strong> The <strong>limiting reagent</strong> is the reactant completely consumed first in a reaction, limiting the amount of product formed. The <strong>excess reagent</strong> is the reactant present in more than the stoichiometric amount, remaining partially unreacted. <em>(2 Marks)</em></p><p><strong>(b) Balanced Equation:</strong> \\(\\ce{2H2(g) + O2(g) -> 2H2O(l)}\\)</p><ul><li>Moles: \\(n(\\ce{H2}) = \\dfrac{3}{2} = 1.5\\text{ mol}\\); \\(n(\\ce{O2}) = \\dfrac{30}{32} = 0.9375\\text{ mol}\\). <em>(1 Mark)</em></li><li>Dividing by coefficients: \\(\\ce{H2} = \\dfrac{1.5}{2} = 0.75\\); \\(\\ce{O2} = \\dfrac{0.9375}{1} = 0.9375\\). Since \\(0.75 < 0.9375\\), <strong>\\(\\ce{H2}\\) is the limiting reagent</strong>. <em>(1 Mark)</em></li><li>Maximum \\(\\ce{H2O}\\) formed: \\(n(\\ce{H2O}) = n(\\ce{H2}) = 1.5\\text{ mol} \\implies m(\\ce{H2O}) = 1.5 \\times 18 = \\mathbf{27\\text{ g}}\\). <em>(1 Mark)</em></li><li>Unreacted \\(\\ce{O2}\\): Moles of \\(\\ce{O2}\\) consumed = \\(\\frac{1}{2} \\times n(\\ce{H2}) = 0.75\\text{ mol}\\) (\\(0.75 \\times 32 = 24\\text{ g}\\)). Mass of unreacted \\(\\ce{O2} = 30\\text{ g} - 24\\text{ g} = \\mathbf{6\\text{ g}}\\). <em>(1 Mark)</em></li></ul>"
      },
      {
        question: "(a) Calculate the total number of atoms in \\(0.05\\text{ g}\\) of \\(\\ce{H2O}\\). (b) Calculate the percentage composition of each element in \\(\\ce{CaCO3}\\). (c) Name the SI base units of luminous intensity and amount of substance.",
        marks: "6 Marks",
        type: "Long Answer",
        keyPoints: ["5.02 × 10²¹ atoms", "40% Ca, 12% C, 48% O", "candela (cd)", "mole (mol)"],
        answer:
          "<ul><li><strong>(a)</strong> \\(M(\\ce{H2O}) = 18\\text{ g mol}^{-1}\\); \\(n = \\dfrac{0.05}{18}\\text{ mol}\\). \\(N_{\\text{molecules}} = \\dfrac{0.05}{18} \\times 6.022 \\times 10^{23} = 1.673 \\times 10^{21}\\text{ molecules}\\). Since 1 molecule of \\(\\ce{H2O}\\) contains 3 atoms, \\(N_{\\text{atoms}} = 3 \\times 1.673 \\times 10^{21} = \\mathbf{5.02 \\times 10^{21}\\text{ atoms}}\\). <em>(2.5 Marks)</em></li><li><strong>(b)</strong> \\(M(\\ce{CaCO3}) = 40 + 12 + 3(16) = 100\\text{ g mol}^{-1}\\). \\(\\%\\text{Ca} = \\dfrac{40}{100} \\times 100 = \\mathbf{40\\%}\\); \\(\\%\\text{C} = \\dfrac{12}{100} \\times 100 = \\mathbf{12\\%}\\); \\(\\%\\text{O} = \\dfrac{48}{100} \\times 100 = \\mathbf{48\\%}\\). <em>(2.5 Marks)</em></li><li><strong>(c)</strong> Luminous intensity: <strong>candela (cd)</strong>; Amount of substance: <strong>mole (mol)</strong>. <em>(1 Mark)</em></li></ul>"
      }
    ]
  },

  /* ==========================================================================
     ACTIVE RECALL MINI-BAR: Fast Revision Takeaways & Flip Flashcards
     ========================================================================== */
  activeRecall: {
    takeaways: [
      "Three Laws: Conservation of Mass (Lavoisier, 1789), Definite Proportions (Proust, 1799), Multiple Proportions (Dalton, 1803).",
      "NIOS SI Favorites: Amount of substance = mole (mol), Luminous intensity = candela (cd), nano = 10⁻⁹, Mega (M) = 10⁶.",
      "1 amu = 1/12th mass of one ¹²C atom = 1.66 × 10⁻²⁴ g = 1.66 × 10⁻²⁷ kg; Nₐ = 6.022 × 10²³ mol⁻¹.",
      "Always cross the Mole Bridge: divide (÷) going IN to moles (÷M, ÷Nₐ, ÷22.4 L for gases only), multiply (×) going OUT.",
      "Molecule-vs-Atom Trap: for total atoms, always multiply molecules by atomicity (e.g., ×3 for H₂O).",
      "Empirical ratio trap: never round 1.5—multiply ALL ratios by 2 (e.g., 1 : 1 : 1.5 → Na₂S₂O₃).",
      "Limiting Reagent: NEVER multiply molar mass M by the equation coefficient; divide n by coefficient—smallest wins!"
    ],
    flashcards: [
      {
        tag: "PYQ Apr/Oct 2025",
        front: "How is 1 atomic mass unit (1 amu) defined, and what is its value in grams?",
        back: "\\(\\frac{1}{12}\\text{th}\\) of the mass of one \\(\\ce{^{12}C}\\) atom = \\(1.66 \\times 10^{-24}\\text{ g}\\) (\\(1.66 \\times 10^{-27}\\text{ kg}\\))."
      },
      {
        tag: "SI Units PYQ",
        front: "Name the SI base units for (a) Luminous intensity and (b) Amount of substance.",
        back: "(a) <strong>candela (cd)</strong> · (b) <strong>mole (mol)</strong>."
      },
      {
        tag: "SI Prefixes PYQ",
        front: "What powers of 10 do the prefixes 'nano (n)' and 'Mega (M)' represent?",
        back: "nano (n) = \\(10^{-9}\\) · Mega (M) = \\(10^{6}\\) (e.g., \\(1\\text{ Mm} = 10^6\\text{ m}\\))."
      },
      {
        tag: "Exam Trap PYQ",
        front: "In 0.05 g of \\(\\ce{H2O}\\), why is \\(1.673 \\times 10^{21}\\) the wrong answer for total atoms?",
        back: "That's the number of \\(\\ce{H2O}\\) molecules! Multiply by atomicity 3 → \\(5.02 \\times 10^{21}\\) atoms."
      },
      {
        tag: "Subatomic Mass",
        front: "State the charge and mass of an electron, proton, and neutron.",
        back: "\\(\\text{e}^-\\): \\(-1.6 \\times 10^{-19}\\text{ C}\\), \\(9.1 \\times 10^{-31}\\text{ kg}\\) · \\(\\text{p}^+\\): \\(+1.6 \\times 10^{-19}\\text{ C}\\), \\(1.67 \\times 10^{-27}\\text{ kg}\\) · \\(\\text{n}^0\\): \\(0\\text{ C}\\), \\(1.67 \\times 10^{-27}\\text{ kg}\\)."
      },
      {
        tag: "Laws",
        front: "Which scientist proposed (a) Conservation of Mass, (b) Definite Proportions, and (c) Multiple Proportions?",
        back: "(a) Antoine Lavoisier (1789) · (b) Joseph Proust (1799) · (c) John Dalton (1803)."
      },
      {
        tag: "Empirical Trap",
        front: "If your relative mole ratio is \\(\\text{Na}:\\text{S}:\\text{O} = 1 : 1 : 1.5\\), what is the empirical formula?",
        back: "Multiply all by 2 → \\(\\ce{Na2S2O3}\\) (never round 1.5!)."
      },
      {
        tag: "Stoichiometry Trap",
        front: "Does \\(1\\text{ mol} = 22.4\\text{ L}\\) at STP apply to solid iron \\(\\ce{Fe(s)}\\)?",
        back: "NO! \\(22.4\\text{ L/mol}\\) at STP applies ONLY to gases (like \\(\\ce{O2(g)}\\))."
      },
      {
        tag: "Limiting Trap",
        front: "In \\(\\ce{2H2 + O2 -> 2H2O}\\), what molar mass of \\(\\ce{H2}\\) do you use to find \\(n(\\ce{H2})\\) from \\(3\\text{ g}\\)?",
        back: "ALWAYS \\(M(\\ce{H2}) = 2\\text{ g mol}^{-1}\\) (never 4!). So \\(n = 3/2 = 1.5\\text{ mol}\\), yielding \\(27\\text{ g }\\ce{H2O}\\)."
      },
      {
        tag: "Quick Shortcut",
        front: "Among 5.6 g Fe, 0.56 g Fe, 0.25 mol Fe, and 1 g Fe (Fe = 56), which has the maximum atoms?",
        back: "\\(0.25\\text{ mol Fe}\\) — highest moles (0.25 vs 0.10, 0.01, 0.018) automatically means most atoms!"
      }
    ]
  }
});