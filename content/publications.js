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
        "edu"     → AI in Education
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
     links:   { arXiv: "https://arxiv.org/abs/XXXX.XXXXX", Code: "https://github.com/..." },
     type:    "Conference",                            // "Conference", "Journal" or "Book Chapter"
     rank:    "CORE A*"                                // venue rank tag, or "" for none
   },
   ============================================================================ */

window.PUBLICATIONS = [

  // ---------------- NLP & Large Language Models ----------------
  {
    title:   "GRIPS: An Empirical Study of Pre-SQL Grounding Information for SQL Generation",
    url:     "https://arxiv.org/abs/2611.02314",
    authors: "Ekata Mitra, Yufei Tao, Kamalamalini Nagasundaram, Ameeta Agrawal",
    badge:   "PACLIC 2026",
    venue:   "The 40th Pacific Asia Conference on Language, Information and Computation, Taipei, Taiwan · Accepted, to appear",
    group:   "nlp", type: "Conference", rank: "ICORE C",
    links:   { arXiv: "https://doi.org/10.48550/arXiv.2611.02314", alphaXiv: "https://www.alphaxiv.org/abs/2611.02314" }
  },
  {
    title:   "Choosing the Right Language Mode at Inference Time for Multilingual Reliability",
    url:     "https://aclanthology.org/2026.findings-emnlp.89/",
    authors: "Ekata Mitra, Ameeta Agrawal",
    badge:   "EMNLP 2026",
    venue:   "Findings of the Association for Computational Linguistics: EMNLP 2026, pp. 1821–1839",
    group:   "nlp", type: "Conference", rank: "EMNLP: CORE A*",
    links:   { "ACL Anthology": "https://aclanthology.org/2026.findings-emnlp.89/" }
  },
  {
    title:   "ThreadSumm: Summarization of Nested Discourse Threads Using Tree of Thoughts",
    url:     "https://doi.org/10.18653/v1/2026.acl-long.1486",
    authors: "Olubusayo Olabisi, Ekata Mitra, Ameeta Agrawal",
    badge:   "ACL 2026",
    venue:   "Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (Long Papers), pp. 32225–32240",
    group:   "nlp", type: "Conference", rank: "CORE A*",
    links:   { DOI: "https://doi.org/10.18653/v1/2026.acl-long.1486" }
  },
  {
    title:   "Engagingness in Open-Domain Dialogue Systems: A Systematic Survey of Datasets, Metrics and Methods",
    url:     "https://doi.org/10.5772/acrt.20250081",
    authors: "Ekata Mitra, Amila Ferron, Ameeta Agrawal",
    badge:   "Journal 2026",
    venue:   "AI, Computer Science and Robotics Technology, 5, 1–27",
    group:   "nlp", type: "Journal",
    award:   "ACRT Rising Star 2025 · Shortlisted",
    links:   { DOI: "https://doi.org/10.5772/acrt.20250081" }
  },
  {
    title:   "MEEP: Is This Engaging? Prompting Large Language Models for Dialogue Evaluation in Multilingual Settings",
    url:     "https://doi.org/10.18653/v1/2023.findings-emnlp.137",
    authors: "Amila Ferron, Amber Shore, Ekata Mitra, Ameeta Agrawal",
    badge:   "EMNLP 2023",
    venue:   "Findings of the Association for Computational Linguistics: EMNLP 2023, pp. 2078–2100",
    group:   "nlp", type: "Conference", rank: "EMNLP: CORE A*",
    links:   { DOI: "https://doi.org/10.18653/v1/2023.findings-emnlp.137" }
  },
  {
    title:   "Usage of Library Resources Supporting Informal Learning in Constructing Information Resilient Society: A Pedagogical Approach",
    url:     "https://doi.org/10.1201/9781003559511-3",
    authors: "D. Mukherjee, A. Deyasi, P. Debnath, S. Mukherjee, Ekata Mitra, S. Dolai",
    badge:   "Book Chapter 2026",
    venue:   "Machine Learning based Approaches for Pedagogical Data Analysis (CRC Press), pp. 60–77",
    group:   "edu", type: "Book Chapter",
    links:   { DOI: "https://doi.org/10.1201/9781003559511-3" }
  },

  // ---------------- Computer Vision & Imaging ----------------
  {
    title:   "Optimizing Medical Image Analysis: Leveraging Efficient Hardware and AI Algorithms",
    url:     "https://doi.org/10.1109/VLSID60093.2024.00039",
    authors: "Subhadeep Dolai, Ekata Mitra",
    badge:   "VLSID 2024",
    venue:   "37th Int'l Conference on VLSI Design & 23rd Int'l Conference on Embedded Systems, pp. 198–203",
    group:   "vision", type: "Conference",
    links:   { DOI: "https://doi.org/10.1109/VLSID60093.2024.00039" }
  },
  {
    title:   "Computational Microscopy for Fast Widefield Deep-Tissue Fluorescence Imaging Using a Commercial Dual-Cannula Probe",
    url:     "https://doi.org/10.1364/OPTCON.469219",
    authors: "Ekata Mitra, Ruipeng Guo, Soren Nelson, N. Nagarajan, Rajesh Menon",
    badge:   "Optics Continuum 2022",
    venue:   "Optics Continuum 1(9), 2091–2099",
    group:   "vision", type: "Journal", rank: "Scopus Q3 · WoS ESCI",
    award:   "Editors' Pick",
    links:   { DOI: "https://doi.org/10.1364/OPTCON.469219" }
  },
  {
    title:   "Needle-Based Deep-Neural-Network Imaging Method",
    url:     "https://doi.org/10.1364/ISA.2021.ITh5D.3",
    authors: "Ruipeng Guo, Soren Nelson, Ekata Mitra, Rajesh Menon",
    badge:   "OSA 2021",
    venue:   "OSA Imaging and Applied Optics Congress 2021, paper ITh5D.3",
    group:   "vision", type: "Conference",
    links:   { DOI: "https://doi.org/10.1364/ISA.2021.ITh5D.3" }
  },
  {
    title:   "Super Achromatic Multi-Level Diffractive Lens: A New Era Flat Lenses",
    url:     "https://doi.org/10.1201/9781003047193-12",
    authors: "Ekata Mitra, Subhashish Dolai",
    badge:   "Book Chapter 2021",
    venue:   "Photonics, Plasmonics and Information Optics: Research and Technological Advances (CRC Press), pp. 323–342",
    group:   "vision", type: "Book Chapter",
    links:   {
      DOI: "https://doi.org/10.1201/9781003047193-12",
      PDF: "https://api.taylorfrancis.com/content/chapters/edit/download?identifierName=doi&identifierValue=10.1201/9781003047193-12&type=chapterpdf"
    }
  },

  // ---------------- AI for Antenna Design ----------------
  {
    title:   "Side Lobe Level Control in Mutually Coupled Linear Dipole Antenna Array Synthesis with Craziness-Based Particle Swarm Optimization",
    url:     "https://doi.org/10.1109/IEECON.2017.8075846",
    authors: "Ekata Mitra, P. Kumari, D. Mandal",
    badge:   "iEECON 2017",
    venue:   "International Electrical Engineering Congress (IEEE), Pattaya, Thailand, pp. 1–4",
    group:   "antenna", type: "Conference",
    links:   { DOI: "https://doi.org/10.1109/IEECON.2017.8075846" }
  },
  {
    title:   "Wide Null Control of Compact Multiple Antenna Terminals Using PSO",
    url:     "https://doi.org/10.1109/IEECON.2017.8075847",
    authors: "P. Kumari, Ekata Mitra, D. Mandal",
    badge:   "iEECON 2017",
    venue:   "International Electrical Engineering Congress (IEEE), Pattaya, Thailand, pp. 1–5",
    group:   "antenna", type: "Conference",
    links:   { DOI: "https://doi.org/10.1109/IEECON.2017.8075847" }
  }
];

/* The filter buttons and group headings, in display order.
   key   = the "group" value used on each paper above
   label = the button text,  heading = the heading above that group */
window.PUB_GROUPS = [
  { key: "nlp",     label: "NLP & LLMs",                  heading: "NLP & Large Language Models" },
  { key: "vision",  label: "Computer Vision & Imaging",   heading: "Computer Vision, Image Processing & Computational Imaging" },
  { key: "antenna", label: "AI for Antenna Design",       heading: "AI & Optimization for Antenna Array Design" },
  { key: "edu",     label: "AI in Education",             heading: "Machine Learning for Education" }
];
