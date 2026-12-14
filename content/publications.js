/* ============================================================================
   PUBLICATIONS
   ----------------------------------------------------------------------------
   HOW TO ADD A NEW PAPER
   1. (Optional) Put the paper's PDF, poster or slides in the  publications/
      folder, e.g.  publications/2027-myshortname.pdf
   2. Copy the TEMPLATE block below, paste it at the top of the list, and fill
      it in. Your name is highlighted automatically.
   3. "group" decides which filter it appears under:
        "nlp"     → NLP & Large Language Models
        "vision"  → Computer Vision & Imaging
        "antenna" → AI for Antenna Design
      (To make a new group, add it to window.PUB_GROUPS at the bottom.)
   4. "links": any buttons you want. Leave {} if none.
      Local files work too:  PDF: "publications/2027-myshortname.pdf"

   TEMPLATE — copy from { to },
   {
     title:   "Paper Title",
     url:     "https://arxiv.org/abs/XXXX.XXXXX",      // title link, or "" for none
     authors: "Ekata Mitra, Coauthor Name, Ameeta Agrawal",
     badge:   "ACL 2027",                              // small colored label
     venue:   "Annual Meeting of the Association for Computational Linguistics",
     group:   "nlp",
     award:   "",                                      // e.g. "Best Paper", or ""
     links:   { arXiv: "https://arxiv.org/abs/XXXX.XXXXX", Code: "https://github.com/..." }
   },
   ============================================================================ */

window.PUBLICATIONS = [

  // ---------------- NLP & Large Language Models ----------------
  {
    title:   "GRIPS: An Empirical Study of Pre-SQL Grounding Information for SQL Generation",
    url:     "https://arxiv.org/abs/2611.02314",
    authors: "Ekata Mitra, Yufei Tao, Kamalamalini Nagasundaram, Ameeta Agrawal",
    badge:   "PACLIC 2026",
    venue:   "Pacific Asia Conference on Language, Information and Computation",
    group:   "nlp",
    links:   { arXiv: "https://arxiv.org/abs/2611.02314", alphaXiv: "https://www.alphaxiv.org/abs/2611.02314" }
  },
  {
    title:   "Choosing the Right Language Mode at Inference Time for Multilingual Reliability",
    url:     "",
    authors: "Ekata Mitra, Ameeta Agrawal",
    badge:   "EMNLP 2026",
    venue:   "Findings of the Association for Computational Linguistics: EMNLP",
    group:   "nlp",
    links:   {}
  },
  {
    title:   "ThreadSumm: Summarization of Nested Discourse Threads Using Tree of Thoughts",
    url:     "",
    authors: "Olubusayo Olabisi, Ekata Mitra, Ameeta Agrawal",
    badge:   "ACL 2026",
    venue:   "Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (Long Papers)",
    group:   "nlp",
    links:   {}
  },
  {
    title:   "Engagingness in Open-Domain Dialogue Systems: A Systematic Survey of Datasets, Metrics and Methods",
    url:     "",
    authors: "Ekata Mitra, Amila Ferron, Ameeta Agrawal",
    badge:   "Journal 2026",
    venue:   "AI, Computer Science and Robotics Technology",
    group:   "nlp",
    award:   "ACRT Rising Star 2025 · Shortlisted",
    links:   {}
  },
  {
    title:   "MEEP: Is This Engaging? Prompting Large Language Models for Dialogue Evaluation in Multilingual Settings",
    url:     "",
    authors: "Amila Ferron, Amber Shore, Ekata Mitra, Ameeta Agrawal",
    badge:   "EMNLP 2023",
    venue:   "Findings of the Association for Computational Linguistics: EMNLP, pp. 2078–2100",
    group:   "nlp",
    links:   {}
  },

  // ---------------- Computer Vision & Imaging ----------------
  {
    title:   "Optimizing Medical Image Analysis: Leveraging Efficient Hardware and AI Algorithms",
    url:     "",
    authors: "Subhadeep Dolai, Ekata Mitra",
    badge:   "VLSID 2024",
    venue:   "37th Int'l Conference on VLSI Design & 23rd Int'l Conference on Embedded Systems, pp. 198–203",
    group:   "vision",
    links:   {}
  },
  {
    title:   "Computational Microscopy for Fast Widefield Deep-Tissue Fluorescence Imaging Using a Commercial Dual-Cannula Probe",
    url:     "",
    authors: "Ekata Mitra, Ruipeng Guo, Soren Nelson, N. Nagarajan, Rajesh Menon",
    badge:   "Optics Continuum 2022",
    venue:   "Optics Continuum 1(9), 2091–2099",
    group:   "vision",
    award:   "Editor's Pick",
    links:   {}
  },
  {
    title:   "Needle-Based Deep-Neural-Network Imaging Method",
    url:     "",
    authors: "Ruipeng Guo, Soren Nelson, Ekata Mitra, Rajesh Menon",
    badge:   "OSA 2021",
    venue:   "OSA Imaging and Applied Optics Congress: Imaging Systems and Applications, ITh5D.3",
    group:   "vision",
    links:   {}
  },
  {
    title:   "Super Achromatic Multi-Level Diffractive Lens: A New Era Flat Lenses",
    url:     "https://doi.org/10.1201/9781003047193-12",
    authors: "Ekata Mitra, Subhashish Dolai",
    badge:   "Book Chapter 2021",
    venue:   "Photonics, Plasmonics and Information Optics (CRC Press / Taylor & Francis), pp. 323–342",
    group:   "vision",
    links:   {
      DOI: "https://doi.org/10.1201/9781003047193-12",
      PDF: "https://api.taylorfrancis.com/content/chapters/edit/download?identifierName=doi&identifierValue=10.1201/9781003047193-12&type=chapterpdf"
    }
  },

  // ---------------- AI for Antenna Design ----------------
  {
    title:   "Side Lobe Level Control in Mutually Coupled Linear Dipole Antenna Array Synthesis with Craziness-Based Particle Swarm Optimization",
    url:     "",
    authors: "Ekata Mitra, P. Kumari, D. Mandal",
    badge:   "iEECON 2017",
    venue:   "International Electrical Engineering Congress (IEEE), pp. 1–4",
    group:   "antenna",
    links:   {}
  },
  {
    title:   "Wide Null Control of Compact Multiple Antenna Terminals Using PSO",
    url:     "",
    authors: "P. Kumari, Ekata Mitra, D. Mandal",
    badge:   "iEECON 2017",
    venue:   "International Electrical Engineering Congress (IEEE), pp. 1–5",
    group:   "antenna",
    links:   {}
  }
];

/* The filter buttons and group headings, in display order.
   key   = the "group" value used on each paper above
   label = the button text,  heading = the heading above that group */
window.PUB_GROUPS = [
  { key: "nlp",     label: "NLP & LLMs",                  heading: "NLP & Large Language Models" },
  { key: "vision",  label: "Computer Vision & Imaging",   heading: "Computer Vision, Image Processing & Computational Imaging" },
  { key: "antenna", label: "AI for Antenna Design",       heading: "AI & Optimization for Antenna Array Design" }
];
