/* ============================================================================
   RESEARCH LAB — the interactive experiments ("Lab Bench" section)
   ----------------------------------------------------------------------------
   Each experiment has TEXT (here) and an ANIMATION (in assets/js/lab.js).
   You can freely edit the text below: titles, descriptions, the "effect" line.

   "demo" must match one of the animations that exist in assets/js/lab.js:
       "multilingual", "grips", "microscopy", "antenna"
   To remove an experiment, delete its block. To reorder, move blocks.
   ============================================================================ */

window.LAB = [
  {
    demo:     "multilingual",
    label:    "Multilingual QA",
    title:    "Which language should the model read?",
    paper:    "Choosing the Right Language Mode at Inference Time for Multilingual Reliability",
    badge:    "Findings of EMNLP 2026",
    question: "If a question arrives in Hindi, should the model see the Hindi text, an English translation, or both?",
    setup:    "The same multiple-choice question is given to a language model in three modes: target language only (T), English only (EN), or both (TEN). Pick a language, then press Play.",
    effect:   "No single mode wins everywhere: English helps some languages and interferes in others. A reliability signal from the model's middle layers decides when English help is worth adding, so extra cost is spent only on high-risk inputs."
  },
  {
    demo:     "grips",
    label:    "Text-to-SQL",
    title:    "Ground the question before writing SQL",
    paper:    "GRIPS: An Empirical Study of Pre-SQL Grounding Information for SQL Generation",
    badge:    "PACLIC 2026",
    url:      "https://arxiv.org/abs/2611.02314",
    question: "Why does an LLM write SQL that runs, but returns the wrong answer?",
    setup:    "A question is asked about a small table. First the model writes SQL directly; then GRIPS adds a rule-based grounding record before the model writes SQL. The table and names are an illustrative example.",
    effect:   "Most failures happen before any computation, when the question is linked to the wrong rows or fields. Grounding first raised accuracy by 11.8 points on average while using 47.8% fewer LLM tokens."
  },
  {
    demo:     "microscopy",
    label:    "Deep-Tissue Imaging",
    title:    "Seeing through a needle with deep learning",
    paper:    "Computational Microscopy for Fast Widefield Deep-Tissue Fluorescence Imaging Using a Commercial Dual-Cannula Probe",
    badge:    "Optics Continuum 2022 · Editor's Pick",
    question: "A glass cannula can carry light deep into tissue, but the image that comes out is scrambled. Can a neural network unscramble it?",
    setup:    "The cannula delivers light and collects fluorescence, but the camera sees only a scrambled intensity pattern. A separate deep network per cannula learns to map that pattern back to the image. Press Play to watch training. (Simulated pattern for illustration.)",
    effect:   "Once trained, the network reconstructs a widefield image from a single camera frame, so imaging speed is limited mainly by fluorophore brightness and camera frame rate, not by scanning."
  },
  {
    demo:     "antenna",
    label:    "Antenna Arrays",
    title:    "A particle swarm that shapes radio beams",
    paper:    "Side Lobe Level Control in Linear Dipole Antenna Array Synthesis with Craziness-Based PSO · Wide Null Control Using PSO",
    badge:    "IEEE iEECON 2017",
    question: "How should 12 antenna elements be weighted so the beam is strong where we want it and quiet everywhere else?",
    setup:    "A swarm of 30 candidate solutions searches over the element amplitudes. Each iteration the pattern is recomputed and the best design so far is drawn. This one is a real optimization running in your browser (simplified array model).",
    effect:   "Starting from a uniform array (side lobes around −13 dB), the swarm pushes side lobes far lower, or carves a deep wide null in a chosen direction, without moving the main beam."
  }
];
