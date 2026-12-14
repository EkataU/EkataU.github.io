/* ============================================================================
   EDUCATION, TALKS and PROFESSIONAL SERVICE
   ----------------------------------------------------------------------------
   Each item: { what: "...", detail: "...", when: "..." }
     what   = main line (simple HTML allowed, e.g. <strong>)
     detail = optional small gray second line ("" for none)
     when   = dates shown on the right
   ============================================================================ */

window.EDUCATION = [
  {
    what:   "<strong>Portland State University</strong> — Ph.D. in Computer Science",
    detail: "Advisor: Dr. Ameeta Agrawal · Committee: Dr. Yao Li, Dr. Wu-Chang Feng, Dr. Vivek Gupta",
    when:   "2023 – 2027 (expected)"
  },
  {
    what:   "<strong>University of Utah</strong> — M.S.",
    detail: "Deep learning for computational imaging and deep-brain fluorescence microscopy",
    when:   "2020 – 2022"
  }
  // Add your bachelor's degree here (copy a block above, keep the comma between blocks)
];

window.TALKS = [
  {
    what:   "<strong>[Guest Lecture]</strong> <em>AI Agents and Autonomy</em>, Ethics in AI course (instructor: Dr. Ameeta Agrawal), Portland State University",
    detail: "",
    when:   "Nov 2026"
  },
  {
    what:   "<strong>[Proposal Defense]</strong> Ph.D. Dissertation Proposal, Portland State University",
    detail: "",
    when:   "Nov 2026"
  },
  {
    what:   "<strong>[Guest Lecture]</strong> Social, Ethical and Legal Implications of Computing, Portland State University",
    detail: "",
    when:   "Fall 2025"
  }
];

/* PROFESSIONAL SERVICE
   profiles: links shown at the top of the section
   roles:    one line per role; list venues newest first */
window.SERVICE = {
  profiles: [
    { label: "OpenReview", url: "https://openreview.net/profile?id=~Ekata_Mitra1" }
  ],
  roles: [
    { role: "Conference Reviewer", venues: "ACL Rolling Review (ARR), May 2026" },
    { role: "Journal Reviewer",    venues: "Frontiers in Cardiovascular Medicine (2026) · Computational Intelligence, Wiley (2025)" }
  ]
};
