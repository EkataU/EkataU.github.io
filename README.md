# Ekata Mitra — Academic Homepage

Live site: **https://ekatau.github.io**

A plain HTML/CSS/JavaScript site: no build step, no Jekyll. GitHub Pages serves the files as they are, so any change you commit is live in about a minute.

---

## Where everything lives

```
EkataU.github.io/
│
├── index.html              ← page skeleton (section order). Rarely edited.
│
├── content/                ← ✏️  YOUR WORDS — this is where you edit
│   ├── profile.js          name, title, bio, links, photo path, CV path
│   ├── research.js         research interest cards + topic tags
│   ├── lab.js              text of the interactive Lab Bench experiments
│   ├── news.js             news items (newest first)
│   ├── publications.js     papers + publication groups/filters
│   └── cv-sections.js      education, conferences & talks, teaching, service
│
├── images/                 ← 🖼️  photos
│   └── profile.jpg         your profile photo (add this file)
│
├── files/                  ← 📄 downloadable files
│   └── cv.pdf              your CV (add this file)
│
├── publications/           ← 📚 paper PDFs, posters, slides
│
└── assets/                 ← ⚙️  design and code (normally no need to edit)
    ├── css/style.css       colors, fonts, layout
    └── js/
        ├── render.js       builds each section from content/
        └── lab.js          the Lab Bench animations
```

**Rule of thumb:** to change *what the site says*, edit a file in `content/`. To add a *file* (photo, CV, PDF), drop it in `images/`, `files/` or `publications/`.

---

## How to edit on GitHub (no software needed)

1. Open the repo on github.com and click the file, e.g. `content/news.js`.
2. Click the **pencil icon** (Edit this file).
3. Make your change, then click **Commit changes**.
4. Wait about a minute and refresh https://ekatau.github.io.

To **upload** a file (photo, CV, PDF): open the folder on GitHub, then **Add file → Upload files**, drag the file in, and commit.

> ⚠️ The `content/` files are JavaScript. Keep the quotes `"..."`, the curly braces `{ }` and the **commas between items**. If the page goes blank after an edit, a missing comma or quote is almost always the reason. Undo the last commit or compare with the templates below.

---

## Common updates

### Add a news item → `content/news.js`
Paste a new line as the **first** item:
```js
{ date: "Jan 2027", text: "Paper accepted to <strong>ACL 2027</strong>!" },
```

### Add a publication → `content/publications.js`
1. (Optional) Upload the PDF to `publications/`, e.g. `publications/2027-shortname.pdf`.
2. Copy this block to the top of the list and fill it in:
```js
{
  title:   "Paper Title",
  url:     "https://arxiv.org/abs/XXXX.XXXXX",
  authors: "Ekata Mitra, Coauthor Name, Ameeta Agrawal",
  badge:   "ACL 2027",
  venue:   "Annual Meeting of the Association for Computational Linguistics",
  group:   "nlp",
  award:   "",
  links:   { arXiv: "https://arxiv.org/abs/XXXX.XXXXX", PDF: "publications/2027-shortname.pdf" }
},
```
- Your name is **bolded automatically**.
- `group` is `"nlp"`, `"vision"`, `"antenna"` or `"edu"` (to add a new group, edit `PUB_GROUPS` at the bottom of the file).
- `type` is `"Conference"`, `"Journal"` or `"Book Chapter"`: the **View by: Type** button groups papers this way, numbered [C1], [J1], [B1] like the CV.
- `rank` is an optional venue-rank tag, e.g. `"CORE A*"`.
- The publication count updates itself.
- Tip: add an `alphaXiv` link by swapping `arxiv.org` for `alphaxiv.org` in the arXiv URL.

### Change your photo → `images/profile.jpg`
Upload a square photo named exactly **`profile.jpg`** to `images/` (uploading a new one with the same name replaces the old). Until the file exists, the site shows your initials. Different name or format? Change `photo:` in `content/profile.js`.

### Update your CV → `files/cv.pdf`
Upload your CV named exactly **`cv.pdf`** to `files/`. Both CV links on the site point to it.

### Edit your bio or links → `content/profile.js`
Each item in `bio: [ ... ]` is one paragraph. Each line in `links: [ ... ]` is one link.

### Research interests → `content/research.js`
### Education, conferences, teaching, reviewing → `content/cv-sections.js`
- `EDUCATION`, `CONFERENCES` (talks, attended/presented), `TEACHING`, `SERVICE`.
- Labels in square brackets, e.g. `<strong>[Presented]</strong>`, show the role.
Add a reviewing venue to the right role, newest first:
```js
{ role: "Reviewer", venues: "ACL 2027, EMNLP 2026" },
```

### Lab Bench text → `content/lab.js`
You can edit any experiment's title, question, setup and effect text, reorder experiments, or delete one. Each experiment's `demo:` name must match an animation in `assets/js/lab.js`.

### Change the site's colors → `assets/css/style.css`
Section **A** at the top: change `--accent: #1a5fb4;` to any color.

---

## Lab Bench experiments

| Tab | Animation (`demo`) | Paper | What it shows |
|---|---|---|---|
| EXP 01 | `multilingual` | Findings of EMNLP 2026 | T / EN / TEN modes per language, then the reliability gate picks one |
| EXP 02 | `grips` | PACLIC 2026 | Direct SQL fails on grounding → GRIPS stages I–III fix it (illustrative table) |
| EXP 03 | `microscopy` | Optics Continuum 2022 | Scrambled cannula frame → network reconstruction while training (simulated) |
| (hidden) | `antenna` | iEECON 2017 | Particle-swarm antenna array optimization. Not shown; add its block back to `content/lab.js` to show it |

Adding a **new** experiment needs a new animation in `assets/js/lab.js` (follow the pattern of the existing ones). The text alone goes in `content/lab.js`.

---

## Preview on your own computer
Double-click `index.html` to open it in a browser. Everything works offline except the web fonts.
