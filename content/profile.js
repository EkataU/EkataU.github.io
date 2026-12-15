/* ============================================================================
   PROFILE — the top of the page: name, title, photo, bio, links
   ----------------------------------------------------------------------------
   PHOTO: put your picture in the  images/  folder and name it  profile.jpg
          (or change the "photo" path below). Until that file exists, the site
          shows a circle with your initials instead.
   CV:    put your CV in the  files/  folder and name it  cv.pdf
   AWARDS: see the awards list below (shown under your photo).
   BIO:   each "..." in the bio list is one paragraph. You can use simple HTML
          inside: <strong>bold</strong>, <em>italic</em>, <a href="URL">link</a>
   ============================================================================ */

window.PROFILE = {
  name: "Ekata Mitra",
  initials: "EM",
  role: "Ph.D. Student in Computer Science · Portland State University",

  photo: "images/Ekata_Mitra.jpg",
  cv: "files/cv.pdf",

  bio: [
    `I am a Ph.D. student in Computer Science at
     <a href="https://www.pdx.edu/computer-science/" target="_blank" rel="noopener">Portland State University</a>,
     advised by <strong>Dr. Ameeta Agrawal</strong> in the PortNLP Lab.
     My research studies <strong>why large language models fail at reasoning</strong>, and how to fix
     those failures <strong>at inference time, without retraining</strong>.`,

    `The way information is presented can change a model's answer: the language a question is asked in,
     whether the facts sit in a table or a database, or how far apart they are in a long document.
     Rather than assuming that more context or more computation always helps, I first diagnose the specific
     bottleneck a model runs into, then design a targeted, training-free intervention for it, spending
     extra computation only where it is needed.`,

    `Before NLP, I worked across AI and engineering: I received my M.S. from the
     <strong>University of Utah</strong>, where I used deep neural networks for computational imaging and
     deep-tissue fluorescence microscopy, and earlier applied swarm-intelligence optimization to antenna array design.`
  ],

  // The row of links under your bio. Add, remove or reorder lines freely.
  links: [
    { label: "Email",          url: "mailto:ekata@pdx.edu" },
    { label: "CV",             url: "files/cv.pdf" },
    { label: "Google Scholar", url: "https://scholar.google.com/citations?user=iphXOPIAAAAJ&hl=en" },
    { label: "OpenReview",     url: "https://openreview.net/profile?id=~Ekata_Mitra1" },
    { label: "GitHub",         url: "https://github.com/EkataU" },
    { label: "LinkedIn",       url: "https://www.linkedin.com/in/ekatamitra/" }
  ],

  // HONORS & AWARDS: shown in a small box under your photo.
  // One { title, year } per award, newest first. Delete all lines to hide the box.
  awards: [
    { title: "ACRT Rising Star 2025 (shortlisted): survey on engagingness in dialogue systems", year: "2026" },
    { title: "Certificate of Academic Excellence, Portland State University (Fall 2025, Winter 2026, Spring 2026)", year: "2025–26" },
    { title: "Editors' Pick, Optics Continuum (deep-tissue fluorescence imaging paper)", year: "2022" },
    { title: "Ranked second, M.Tech., National Institute of Technology Durgapur", year: "2017" }
  ],

  // Email written out as text (some browsers block "mailto" links)
  emailText: "ekata [at] pdx [dot] edu",

  // Shown in the footer
  lastUpdated: "Dec 2026"
};
