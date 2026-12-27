/**
 * NIOS Class 12 Public Examination (60%) Syllabus Map
 * ---------------------------------------------------
 * TMA lessons are intentionally excluded.
 *
 * To activate a new chapter:
 * 1. Create its data file at the path listed in `file` (copy `data/CHAPTER_TEMPLATE.js`).
 * 2. Flip `status` from "pending" to "ready" below.
 */

window.NIOS_SYLLABUS = {
  meta: {
    board: "NIOS Class 12",
    examTrack: "Public Examination (60% Syllabus)",
    totalSubjects: 4,
    totalLessons: 77
  },
  subjects: [
    {
      id: "physics",
      name: "Physics",
      code: "312",
      accent: "#60a5fa",
      description: "Mechanics, thermal physics, waves, electromagnetism, optics, modern physics, and semiconductors.",
      modules: [
        {
          name: "Module 1: Force and Energy",
          lessons: [
            { id: "physics/ch-03", lessonNumber: "L-3", title: "Laws of Motion", status: "pending", file: "data/physics/ch-03.js" },
            { id: "physics/ch-06", lessonNumber: "L-6", title: "Work, Energy and Power", status: "pending", file: "data/physics/ch-06.js" }
          ]
        },
        {
          name: "Module 2: Mechanics of Solids and Fluids",
          lessons: [
            { id: "physics/ch-09", lessonNumber: "L-9", title: "Properties of Fluids", status: "pending", file: "data/physics/ch-09.js" }
          ]
        },
        {
          name: "Module 3: Thermal Physics",
          lessons: [
            { id: "physics/ch-11", lessonNumber: "L-11", title: "Thermodynamics", status: "pending", file: "data/physics/ch-11.js" }
          ]
        },
        {
          name: "Module 4: Oscillations and Waves",
          lessons: [
            { id: "physics/ch-14", lessonNumber: "L-14", title: "Wave Phenomena", status: "pending", file: "data/physics/ch-14.js" }
          ]
        },
        {
          name: "Module 5: Electricity and Magnetism",
          lessons: [
            { id: "physics/ch-15", lessonNumber: "L-15", title: "Electric Charge and Electric Field", status: "pending", file: "data/physics/ch-15.js" },
            { id: "physics/ch-16", lessonNumber: "L-16", title: "Electric Potential and Capacitors", status: "pending", file: "data/physics/ch-16.js" },
            { id: "physics/ch-17", lessonNumber: "L-17", title: "Electric Current", status: "pending", file: "data/physics/ch-17.js" },
            { id: "physics/ch-18", lessonNumber: "L-18", title: "Magnetism and Magnetic Effect of Electric Current", status: "pending", file: "data/physics/ch-18.js" },
            { id: "physics/ch-19", lessonNumber: "L-19", title: "Electromagnetic Induction and Alternating Current", status: "pending", file: "data/physics/ch-19.js" }
          ]
        },
        {
          name: "Module 6: Optics and Optical Instruments",
          lessons: [
            { id: "physics/ch-21", lessonNumber: "L-21", title: "Dispersion and Scattering of Light", status: "pending", file: "data/physics/ch-21.js" },
            { id: "physics/ch-22", lessonNumber: "L-22", title: "Wave Phenomena and Light", status: "pending", file: "data/physics/ch-22.js" }
          ]
        },
        {
          name: "Module 7: Atoms and Nuclei",
          lessons: [
            { id: "physics/ch-24", lessonNumber: "L-24", title: "Structure of Atoms", status: "pending", file: "data/physics/ch-24.js" },
            { id: "physics/ch-25", lessonNumber: "L-25", title: "Dual Nature of Radiation and Matter", status: "pending", file: "data/physics/ch-25.js" },
            { id: "physics/ch-26", lessonNumber: "L-26", title: "Nuclei and Radioactivity", status: "pending", file: "data/physics/ch-26.js" },
            { id: "physics/ch-27", lessonNumber: "L-27", title: "Nuclear Fission and Fusion", status: "pending", file: "data/physics/ch-27.js" }
          ]
        },
        {
          name: "Module 8: Semiconductor Devices and Communication",
          lessons: [
            { id: "physics/ch-28", lessonNumber: "L-28", title: "Semiconductors and Semiconducting Devices", status: "pending", file: "data/physics/ch-28.js" },
            { id: "physics/ch-29", lessonNumber: "L-29", title: "Applications of Semiconductor Devices", status: "pending", file: "data/physics/ch-29.js" }
          ]
        }
      ]
    },
    {
      id: "chemistry",
      name: "Chemistry",
      code: "313",
      accent: "#34d399",
      description: "Physical, inorganic, and organic chemistry essentials for full-mark board preparation.",
      modules: [
        {
          name: "Module I: Some Basic Concepts of Chemistry",
          lessons: [
            { id: "chemistry/ch-01", lessonNumber: "L-1", title: "Atoms, Molecules and Chemical Arithmetic", status: "ready", file: "data/chemistry/ch-01.js" }
          ]
        },
        {
          name: "Module II: Atomic Structure and Chemical Bonding",
          lessons: [
            { id: "chemistry/ch-02", lessonNumber: "L-2", title: "Atomic Structure", status: "pending", file: "data/chemistry/ch-02.js" },
            { id: "chemistry/ch-04", lessonNumber: "L-4", title: "Chemical Bonding", status: "pending", file: "data/chemistry/ch-04.js" }
          ]
        },
        {
          name: "Module III: States of Matter",
          lessons: [
            { id: "chemistry/ch-07", lessonNumber: "L-7", title: "Solutions", status: "pending", file: "data/chemistry/ch-07.js" }
          ]
        },
        {
          name: "Module IV: Chemical Energetics",
          lessons: [
            { id: "chemistry/ch-09", lessonNumber: "L-9", title: "Chemical Thermodynamics", status: "pending", file: "data/chemistry/ch-09.js" }
          ]
        },
        {
          name: "Module V: Chemical Dynamics",
          lessons: [
            { id: "chemistry/ch-12", lessonNumber: "L-12", title: "Ionic Equilibrium", status: "pending", file: "data/chemistry/ch-12.js" },
            { id: "chemistry/ch-13", lessonNumber: "L-13", title: "Electrochemistry", status: "pending", file: "data/chemistry/ch-13.js" }
          ]
        },
        {
          name: "Module VI: Chemistry of Elements",
          lessons: [
            { id: "chemistry/ch-17", lessonNumber: "L-17", title: "Hydrogen and s-Block Elements", status: "pending", file: "data/chemistry/ch-17.js" },
            { id: "chemistry/ch-18", lessonNumber: "L-18", title: "General Characteristics of p-Block Elements", status: "pending", file: "data/chemistry/ch-18.js" },
            { id: "chemistry/ch-20", lessonNumber: "L-20", title: "p-Block Elements and their Compounds-II", status: "pending", file: "data/chemistry/ch-20.js" },
            { id: "chemistry/ch-21", lessonNumber: "L-21", title: "d-Block and f-Block Elements", status: "pending", file: "data/chemistry/ch-21.js" },
            { id: "chemistry/ch-22", lessonNumber: "L-22", title: "Coordination Compounds", status: "pending", file: "data/chemistry/ch-22.js" }
          ]
        },
        {
          name: "Module VII: Chemistry of Organic Compounds",
          lessons: [
            { id: "chemistry/ch-23", lessonNumber: "L-23", title: "Nomenclature and General Principles", status: "pending", file: "data/chemistry/ch-23.js" },
            { id: "chemistry/ch-24", lessonNumber: "L-24", title: "Hydrocarbons", status: "pending", file: "data/chemistry/ch-24.js" },
            { id: "chemistry/ch-25", lessonNumber: "L-25", title: "Compounds of Carbon Containing Halogens", status: "pending", file: "data/chemistry/ch-25.js" },
            { id: "chemistry/ch-26", lessonNumber: "L-26", title: "Alcohols, Phenols and Ethers", status: "pending", file: "data/chemistry/ch-26.js" },
            { id: "chemistry/ch-27", lessonNumber: "L-27", title: "Aldehydes, Ketones and Carboxylic Acids", status: "pending", file: "data/chemistry/ch-27.js" },
            { id: "chemistry/ch-28", lessonNumber: "L-28", title: "Compounds of Carbon Containing Nitrogen", status: "pending", file: "data/chemistry/ch-28.js" },
            { id: "chemistry/ch-29", lessonNumber: "L-29", title: "Biomolecules", status: "pending", file: "data/chemistry/ch-29.js" }
          ]
        },
        {
          name: "Module VIII: Chemistry in Everyday Life",
          lessons: [
            { id: "chemistry/ch-31", lessonNumber: "L-31", title: "Soaps, Detergents and Polymers", status: "pending", file: "data/chemistry/ch-31.js" }
          ]
        }
      ]
    },
    {
      id: "mathematics",
      name: "Mathematics",
      code: "311",
      accent: "#a78bfa",
      description: "Coordinate geometry, matrices & determinants, calculus, 3D vectors, linear programming, and reasoning.",
      modules: [
        {
          name: "Module IV: Co-ordinate Geometry",
          lessons: [
            { id: "mathematics/ch-13", lessonNumber: "L-13", title: "Cartesian System of Rectangular Co-ordinates", status: "pending", file: "data/mathematics/ch-13.js" },
            { id: "mathematics/ch-14", lessonNumber: "L-14", title: "Straight Lines", status: "pending", file: "data/mathematics/ch-14.js" },
            { id: "mathematics/ch-15", lessonNumber: "L-15", title: "Circles", status: "pending", file: "data/mathematics/ch-15.js" },
            { id: "mathematics/ch-16", lessonNumber: "L-16", title: "Conic Sections", status: "pending", file: "data/mathematics/ch-16.js" }
          ]
        },
        {
          name: "Module VI: Algebra-II",
          lessons: [
            { id: "mathematics/ch-20", lessonNumber: "L-20", title: "Matrices", status: "pending", file: "data/mathematics/ch-20.js" },
            { id: "mathematics/ch-21", lessonNumber: "L-21", title: "Determinants", status: "pending", file: "data/mathematics/ch-21.js" },
            { id: "mathematics/ch-22", lessonNumber: "L-22", title: "Inverse of a Matrix and its Applications", status: "pending", file: "data/mathematics/ch-22.js" }
          ]
        },
        {
          name: "Module VII: Relations and Functions",
          lessons: [
            { id: "mathematics/ch-23", lessonNumber: "L-23", title: "Relations and Functions-II", status: "pending", file: "data/mathematics/ch-23.js" },
            { id: "mathematics/ch-24", lessonNumber: "L-24", title: "Inverse Trigonometric Functions", status: "pending", file: "data/mathematics/ch-24.js" }
          ]
        },
        {
          name: "Module VIII: Calculus",
          lessons: [
            { id: "mathematics/ch-25", lessonNumber: "L-25", title: "Limits and Continuity", status: "pending", file: "data/mathematics/ch-25.js" },
            { id: "mathematics/ch-26", lessonNumber: "L-26", title: "Differentiation", status: "pending", file: "data/mathematics/ch-26.js" },
            { id: "mathematics/ch-27", lessonNumber: "L-27", title: "Differentiation of Trigonometric Functions", status: "pending", file: "data/mathematics/ch-27.js" },
            { id: "mathematics/ch-28", lessonNumber: "L-28", title: "Differentiation of Exponential and Logarithmic Functions", status: "pending", file: "data/mathematics/ch-28.js" },
            { id: "mathematics/ch-29", lessonNumber: "L-29", title: "Application of Derivatives", status: "pending", file: "data/mathematics/ch-29.js" },
            { id: "mathematics/ch-30", lessonNumber: "L-30", title: "Integration", status: "pending", file: "data/mathematics/ch-30.js" },
            { id: "mathematics/ch-31", lessonNumber: "L-31", title: "Definite Integrals", status: "pending", file: "data/mathematics/ch-31.js" },
            { id: "mathematics/ch-32", lessonNumber: "L-32", title: "Differential Equations", status: "pending", file: "data/mathematics/ch-32.js" }
          ]
        },
        {
          name: "Module IX: Vectors and Three Dimensional Geometry",
          lessons: [
            { id: "mathematics/ch-33", lessonNumber: "L-33", title: "Introduction to Three Dimensional Geometry", status: "pending", file: "data/mathematics/ch-33.js" },
            { id: "mathematics/ch-34", lessonNumber: "L-34", title: "Vectors", status: "pending", file: "data/mathematics/ch-34.js" },
            { id: "mathematics/ch-35", lessonNumber: "L-35", title: "Plane", status: "pending", file: "data/mathematics/ch-35.js" },
            { id: "mathematics/ch-36", lessonNumber: "L-36", title: "Straight Line", status: "pending", file: "data/mathematics/ch-36.js" }
          ]
        },
        {
          name: "Module X: Linear Programming and Mathematical Reasoning",
          lessons: [
            { id: "mathematics/ch-37", lessonNumber: "L-37", title: "Linear Programming", status: "pending", file: "data/mathematics/ch-37.js" },
            { id: "mathematics/ch-38", lessonNumber: "L-38", title: "Mathematical Reasoning", status: "pending", file: "data/mathematics/ch-38.js" }
          ]
        }
      ]
    },
    {
      id: "english",
      name: "English",
      code: "302",
      accent: "#fbbf24",
      description: "Prose, poetry, reading comprehension passages, and structured board writing formats.",
      modules: [
        {
          name: "Prose, Poetry & Reading",
          lessons: [
            { id: "english/ch-03", lessonNumber: "L-3", title: "An Astrologer's Day", status: "pending", file: "data/english/ch-03.js" },
            { id: "english/ch-04", lessonNumber: "L-4", title: "Bholi", status: "pending", file: "data/english/ch-04.js" },
            { id: "english/ch-07", lessonNumber: "L-7", title: "After Twenty Years", status: "pending", file: "data/english/ch-07.js" },
            { id: "english/ch-08", lessonNumber: "L-8", title: "The Necklace", status: "pending", file: "data/english/ch-08.js" },
            { id: "english/ch-09", lessonNumber: "L-9", title: "Three Questions", status: "pending", file: "data/english/ch-09.js" },
            { id: "english/ch-10", lessonNumber: "L-10", title: "Of Studies", status: "pending", file: "data/english/ch-10.js" },
            { id: "english/ch-12", lessonNumber: "L-12", title: "Where the Mind is Without Fear", status: "pending", file: "data/english/ch-12.js" },
            { id: "english/ch-13", lessonNumber: "L-13", title: "If", status: "pending", file: "data/english/ch-13.js" },
            { id: "english/ch-16", lessonNumber: "L-16", title: "Reading with Understanding (Stress before Examination)", status: "pending", file: "data/english/ch-16.js" },
            { id: "english/ch-17", lessonNumber: "L-17", title: "Kabir and Thirvalluvar", status: "pending", file: "data/english/ch-17.js" },
            { id: "english/ch-18", lessonNumber: "L-18", title: "Reading with Understanding (Nation Builders of India)", status: "pending", file: "data/english/ch-18.js" },
            { id: "english/ch-19", lessonNumber: "L-19", title: "Reading with Understanding (International Fight Against Drug Abuse and Illicit Trafficking)", status: "pending", file: "data/english/ch-19.js" }
          ]
        },
        {
          name: "Writing Skills",
          lessons: [
            { id: "english/ch-23", lessonNumber: "L-23", title: "Writing Letters", status: "pending", file: "data/english/ch-23.js" },
            { id: "english/ch-24", lessonNumber: "L-24", title: "Writing Emails", status: "pending", file: "data/english/ch-24.js" },
            { id: "english/ch-25", lessonNumber: "L-25", title: "Writing Reports", status: "pending", file: "data/english/ch-25.js" },
            { id: "english/ch-26", lessonNumber: "L-26", title: "Writing Job Applications", status: "pending", file: "data/english/ch-26.js" }
          ]
        }
      ]
    }
  ]
};
