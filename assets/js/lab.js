/* ============================================================================
   lab.js — the interactive "Lab Bench" experiments
   ----------------------------------------------------------------------------
   The TEXT of each experiment lives in content/lab.js. This file holds the
   ANIMATIONS. Each experiment is one entry in DEMOS below:

       DEMOS.multilingual  → language-mode experiment (EMNLP Findings 2026)
       DEMOS.grips         → text-to-SQL grounding experiment (PACLIC 2026)
       DEMOS.microscopy    → deep-learning cannula imaging (Optics Continuum 2022)
       DEMOS.antenna       → particle-swarm antenna array design (iEECON 2017)

   Every demo gets a "ctx" toolbox and returns { play, reset }:
       ctx.stage            the box where the demo draws
       ctx.options(...)     adds option buttons (e.g. language choice)
       ctx.status(text)     the small status text next to Play
       ctx.after(ms, fn)    run fn later (cleaned up automatically)
       ctx.loop(fn)         run fn every animation frame until it returns false
       ctx.done()           call at the end of a run: shows the "Effect" box
   ============================================================================ */

(function () {
  var LAB = window.LAB || [];
  var root = document.getElementById("lab");
  if (!root || !LAB.length) { if (root) root.style.display = "none"; return; }

  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var SPEED = reduce ? 0.25 : 1;            // shorter waits if the visitor prefers less motion

  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function cssVar(name) { return getComputedStyle(document.documentElement).getPropertyValue(name).trim(); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  /* ---------- section skeleton: heading, tabs, bench ---------- */
  root.innerHTML =
    '<h2>Lab Bench</h2>' +
    '<p class="lab-intro">Snapshots of my research as small experiments you can run. Pick an experiment and press <strong>Play</strong>.</p>';
  var tabs = el("div", "lab-tabs");
  var bench = el("div", "bench");
  root.appendChild(tabs); root.appendChild(bench);

  LAB.forEach(function (exp, i) {
    var b = el("button", "lab-tab", '<span class="num">EXP ' + pad(i + 1) + '</span>' + esc(exp.label));
    b.onclick = function () { select(i); };
    tabs.appendChild(b);
  });

  var current = null;   // { ctx, api }

  function select(i) {
    if (current) current.ctx._clear();
    [].forEach.call(tabs.children, function (t, k) { t.classList.toggle("active", k === i); });
    var exp = LAB[i];

    bench.innerHTML =
      '<div class="exp-head"><span class="exp-id">EXP ' + pad(i + 1) + ' · ' + esc(exp.label.toUpperCase()) + '</span>' +
        '<span class="exp-badge">' + esc(exp.badge) + '</span></div>' +
      '<div class="exp-title">' + esc(exp.title) + '</div>' +
      '<p class="exp-q">' + esc(exp.question) + '</p>' +
      '<p class="exp-setup">' + esc(exp.setup) + '</p>';
    var stage = el("div", "stage");
    var controls = el("div", "controls");
    var play = el("button", "btn-play", "▶ Play");
    var reset = el("button", "btn-reset", "↺ Reset");
    var optWrap = el("div", "opt-group");
    var status = el("span", "status", "ready");
    controls.appendChild(play); controls.appendChild(reset); controls.appendChild(optWrap); controls.appendChild(status);
    var effect = el("div", "effect", "<b>Effect</b>" + esc(exp.effect));
    var paper = el("p", "exp-paper", "Paper: " + (exp.url
      ? '<a href="' + esc(exp.url) + '" target="_blank" rel="noopener">' + esc(exp.paper) + '</a>'
      : esc(exp.paper)) + ' — see <a href="#publications">Publications</a>');
    bench.appendChild(stage); bench.appendChild(controls); bench.appendChild(effect); bench.appendChild(paper);

    var timers = [], loops = [];
    var ctx = {
      stage: stage,
      status: function (t) { status.textContent = t; },
      after: function (ms, fn) { timers.push(setTimeout(fn, ms * SPEED)); },
      loop: function (fn) {
        var alive = true, id;
        function tick(t) { if (!alive) return; if (fn(t) === false) { alive = false; return; } id = requestAnimationFrame(tick); }
        id = requestAnimationFrame(tick);
        loops.push(function () { alive = false; cancelAnimationFrame(id); });
      },
      options: function (label, list, initial, onPick) {
        optWrap.innerHTML = '<span class="opt-label">' + esc(label) + '</span>';
        list.forEach(function (o) {
          var b = el("button", "opt" + (o.key === initial ? " active" : ""), esc(o.label));
          b.onclick = function () {
            [].forEach.call(optWrap.querySelectorAll(".opt"), function (x) { x.classList.remove("active"); });
            b.classList.add("active"); onPick(o.key);
          };
          optWrap.appendChild(b);
        });
      },
      done: function () { effect.classList.add("show"); play.disabled = false; play.textContent = "▶ Play again"; },
      _clear: function () { timers.forEach(clearTimeout); timers = []; loops.forEach(function (s) { s(); }); loops = []; }
    };

    var demo = DEMOS[exp.demo];
    if (!demo) { stage.textContent = 'No animation named "' + exp.demo + '" in assets/js/lab.js'; return; }
    var api = demo(ctx);

    function doReset() {
      ctx._clear(); effect.classList.remove("show");
      play.disabled = false; play.textContent = "▶ Play"; ctx.status("ready");
      api.reset();
    }
    play.onclick = function () { doReset(); play.disabled = true; play.textContent = "Running…"; api.play(); };
    reset.onclick = doReset;
    ctx.reset = doReset;
    current = { ctx: ctx, api: api };
    api.reset();
  }

  /* ==========================================================================
     DEMOS
     ========================================================================== */
  var DEMOS = {};

  /* --------------------------------------------------------------------------
     EXP: MULTILINGUAL — T vs EN vs TEN, then a reliability gate picks a mode
     Example outcomes from the proposal talk (question about what sight depends on).
     -------------------------------------------------------------------------- */
  DEMOS.multilingual = function (ctx) {
    var LANGS = {
      hi: { label: "Hindi",   native: "देखने की क्षमता किस पर निर्भर करती है?",
            res: { T: false, EN: true,  TEN: false }, rel: 0.34, pick: "EN",
            why: "Low reliability in Hindi alone → route to <b>English</b>." },
      bn: { label: "Bengali", native: "দেখার ক্ষমতা কিসের উপর নির্ভর করে?",
            res: { T: true,  EN: false, TEN: true  }, rel: 0.82, pick: "T",
            why: "High reliability → keep <b>Bengali only</b>, no extra cost." },
      yo: { label: "Yoruba",  native: "[ question shown in Yoruba ]",
            res: { T: false, EN: false, TEN: true  }, rel: 0.18, pick: "TEN",
            why: "Very low reliability → give <b>both</b> versions." }
    };
    var MODES = [
      { key: "T",   name: "T",   desc: "target language only" },
      { key: "EN",  name: "EN",  desc: "English translation only" },
      { key: "TEN", name: "TEN", desc: "target + English" }
    ];
    var lang = "hi";

    ctx.options("Language", [{ key: "hi", label: "Hindi" }, { key: "bn", label: "Bengali" }, { key: "yo", label: "Yoruba" }],
      lang, function (k) { lang = k; ctx.reset(); });

    function draw() {
      var L = LANGS[lang];
      ctx.stage.innerHTML =
        '<div class="card ml-q"><h4>Input question · ' + L.label + '</h4>' +
          '<div class="native">' + L.native + '</div>' +
          '<div class="sub">“What is the ability to see dependent upon?” · multiple choice, correct answer = A</div></div>' +
        '<div class="ml-lanes">' + MODES.map(function (m) {
          return '<div class="card lane" data-m="' + m.key + '"><div class="mode">' + m.name + '</div>' +
                 '<div class="sub">' + m.desc + '</div><div class="bar"><i></i></div><div class="ans sub">waiting…</div></div>';
        }).join("") + '</div>' +
        '<div class="ml-gate dim" id="ml-gate"><span class="opt-label">Reliability gate</span>' +
          '<div class="meter"><i></i></div><span class="gate-txt sub"></span></div>';
    }

    return {
      reset: draw,
      play: function () {
        var L = LANGS[lang];
        ctx.status("step 1/2 · running the model in 3 modes");
        MODES.forEach(function (m, i) {
          ctx.after(200 + i * 700, function () {
            var lane = ctx.stage.querySelector('[data-m="' + m.key + '"]');
            lane.querySelector(".bar i").style.width = "100%";
            ctx.after(900, function () {
              var ok = L.res[m.key];
              lane.querySelector(".ans").innerHTML = ok
                ? '<span class="ok">✓ answers A (correct)</span>'
                : '<span class="no">✗ blank / invalid answer</span>';
            });
          });
        });
        ctx.after(3200, function () {
          ctx.status("step 2/2 · middle-layer reliability signal");
          var g = ctx.stage.querySelector("#ml-gate"); g.className = "ml-gate lit";
          g.querySelector(".meter i").style.width = Math.round(L.rel * 100) + "%";
          ctx.after(1100, function () {
            g.querySelector(".gate-txt").innerHTML = L.why;
            ctx.stage.querySelector('[data-m="' + L.pick + '"]').classList.add("pick");
            ctx.status("routed to " + L.pick + " · try another language");
            ctx.done();
          });
        });
      }
    };
  };

  /* --------------------------------------------------------------------------
     EXP: GRIPS — direct SQL fails on grounding; rule-based grounding fixes it
     Illustrative table and names (not from the datasets).
     -------------------------------------------------------------------------- */
  DEMOS.grips = function (ctx) {
    var ROWS = [
      ["Mara Lind", "rowing",  2012, 1],
      ["Mara Lind", "rowing",  2016, 2],
      ["Mara Lind", "rowing",  2020, 1],
      ["Mara Lind", "cycling", 2024, 2],
      ["Jon Arvid", "rowing",  2020, 3]
    ];
    var Q = "How many medals did Mara Lind win after 2016?";
    var SQL_DIRECT = "SELECT medals FROM athletes\nWHERE athlete = 'Mara Lind'\nLIMIT 1;";
    var SQL_GRIPS  = "SELECT SUM(medals) FROM athletes\nWHERE athlete = 'Mara Lind'\n  AND year > 2016;";

    function draw() {
      ctx.stage.innerHTML =
        '<div class="pipe"><span data-s="0">Direct LLM → SQL</span><span data-s="1">Stage I · rules ground the question</span>' +
          '<span data-s="2">Stage II · LLM writes SQL</span><span data-s="3">Stage III · execute</span></div>' +
        '<div class="card" style="margin-bottom:10px"><h4>Question</h4>' + esc(Q) + '</div>' +
        '<div class="sql-grid">' +
          '<div class="card"><h4>Table: athletes</h4><table class="mini-table"><tr><th>athlete</th><th>sport</th><th>year</th><th>medals</th></tr>' +
            ROWS.map(function (r, i) { return '<tr data-r="' + i + '"><td>' + r.join("</td><td>") + '</td></tr>'; }).join("") +
          '</table><div id="g-rec" style="margin-top:10px"></div></div>' +
          '<div class="card"><h4 id="g-sql-h">Generated SQL</h4><div class="code" id="g-sql">—</div>' +
            '<div id="g-out" style="margin-top:10px"></div></div>' +
        '</div>' +
        '<div class="stats dim" id="g-stats">' +
          '<div><div class="big-num ok" id="g-acc">+0.0</div><div class="sub">accuracy points vs. SQL baseline (avg.)</div></div>' +
          '<div><div class="big-num ok" id="g-tok">−0.0%</div><div class="sub">LLM tokens per query</div></div></div>';
    }
    function stageOn(n) { [].forEach.call(ctx.stage.querySelectorAll(".pipe span"), function (s) { s.classList.toggle("on", +s.dataset.s === n); }); }
    function rows(cls, idx) {
      [].forEach.call(ctx.stage.querySelectorAll(".mini-table tr[data-r]"), function (tr) {
        tr.classList.remove("hit", "miss"); if (idx.indexOf(+tr.dataset.r) >= 0) tr.classList.add(cls);
      });
    }
    function type(target, text, ms, then) {
      var i = 0, box = ctx.stage.querySelector(target); box.textContent = "";
      (function step() { i += 2; box.textContent = text.slice(0, i); if (i < text.length) ctx.after(ms, step); else if (then) then(); })();
    }
    function count(id, to, suffix, prefix) {
      var t0 = null, box = ctx.stage.querySelector(id);
      ctx.loop(function (t) { if (!t0) t0 = t; var p = Math.min(1, (t - t0) / (900 * SPEED || 1));
        box.textContent = prefix + (to * p).toFixed(1) + suffix; return p < 1; });
    }

    return {
      reset: draw,
      play: function () {
        stageOn(0); ctx.status("baseline · LLM writes SQL directly");
        type("#g-sql", SQL_DIRECT, 25, function () {
          ctx.after(400, function () {
            rows("miss", [0]);
            ctx.stage.querySelector("#g-out").innerHTML = 'Result: <b>1</b> <span class="no">✗ wrong (expected 3)</span>' +
              '<div class="sub">Grounding error: LIMIT 1 keeps one row, and “after 2016” was never mapped to <code>year</code>.</div>';
            ctx.after(2200, grips);
          });
        });
        function grips() {
          stageOn(1); ctx.status("GRIPS stage I · deterministic grounding (no LLM)"); rows("", []);
          ctx.stage.querySelector("#g-out").innerHTML = "";
          ctx.stage.querySelector("#g-sql").textContent = "—";
          ctx.stage.querySelector("#g-rec").innerHTML =
            '<h4>Stage I record</h4>' +
            '<div><span class="sub">Matches:</span> <span class="chip">“Mara Lind” → athlete</span><span class="chip">“medals” → medals</span>' +
            '<span class="chip">“after 2016” → year &gt; 2016</span><span class="chip">“how many” → SUM</span></div>' +
            '<div><span class="sub">Profile:</span> <span class="chip">tables: 1</span><span class="chip">candidate rows: 2</span><span class="chip">difficulty: medium</span></div>';
          ctx.after(2000, function () {
            stageOn(2); ctx.status("GRIPS stage II · LLM writes SQL using the record");
            type("#g-sql", SQL_GRIPS, 25, function () {
              ctx.after(400, function () {
                stageOn(3); ctx.status("GRIPS stage III · execute in SQLite");
                rows("hit", [2, 3]);
                ctx.stage.querySelector("#g-out").innerHTML = 'Result: <b>3</b> <span class="ok">✓ correct</span>';
                ctx.after(900, function () {
                  ctx.stage.querySelector("#g-stats").className = "stats lit";
                  count("#g-acc", 11.8, "", "+"); count("#g-tok", 47.8, "%", "−");
                  ctx.status("done · results reported in the paper");
                  ctx.done();
                });
              });
            });
          });
        }
      }
    };
  };

  /* --------------------------------------------------------------------------
     EXP: MICROSCOPY — scrambled cannula image → DNN reconstruction (simulated)
     -------------------------------------------------------------------------- */
  DEMOS.microscopy = function (ctx) {
    var S = 128, EPOCHS = 40, cannula = "left";
    var truth, raw, blurs = [];

    function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
    function boxBlur(src, r, passes) {
      var a = Float32Array.from(src), b = new Float32Array(S * S), x, y, k, s;
      for (var p = 0; p < passes; p++) {
        for (y = 0; y < S; y++) for (x = 0; x < S; x++) { s = 0; for (k = -r; k <= r; k++) s += a[y * S + Math.min(S - 1, Math.max(0, x + k))]; b[y * S + x] = s / (2 * r + 1); }
        for (y = 0; y < S; y++) for (x = 0; x < S; x++) { s = 0; for (k = -r; k <= r; k++) s += b[Math.min(S - 1, Math.max(0, y + k)) * S + x]; a[y * S + x] = s / (2 * r + 1); }
      }
      return a;
    }
    function normalize(a) { var m = 0; for (var i = 0; i < a.length; i++) m = Math.max(m, a[i]); for (i = 0; i < a.length; i++) a[i] /= (m || 1); return a; }

    function build() {
      var R = rng(cannula === "left" ? 7 : 29);
      truth = new Float32Array(S * S);
      // fluorescent beads / cell bodies
      for (var n = 0; n < 14; n++) {
        var cx = 14 + R() * 100, cy = 14 + R() * 100, rad = 2.5 + R() * 4, amp = 0.5 + R() * 0.5;
        for (var y = 0; y < S; y++) for (var x = 0; x < S; x++) {
          var d2 = (x - cx) * (x - cx) + (y - cy) * (y - cy);
          truth[y * S + x] += amp * Math.exp(-d2 / (2 * rad * rad));
        }
      }
      // a few neurite-like filaments
      for (var f = 0; f < 4; f++) {
        var px = R() * S, py = R() * S, ang = R() * 6.28;
        for (var t = 0; t < 90; t++) {
          ang += (R() - 0.5) * 0.4; px += Math.cos(ang); py += Math.sin(ang);
          var ix = px | 0, iy = py | 0;
          if (ix > 0 && iy > 0 && ix < S - 1 && iy < S - 1) truth[iy * S + ix] += 0.45;
        }
      }
      truth = normalize(boxBlur(truth, 1, 1));
      // the scrambled camera frame: heavy blur × speckle, inside a circular cannula face
      var speck = new Float32Array(S * S);
      for (var i = 0; i < S * S; i++) speck[i] = R();
      speck = boxBlur(speck, 2, 2);
      var lo = 1, hi = 0; for (i = 0; i < S * S; i++) { lo = Math.min(lo, speck[i]); hi = Math.max(hi, speck[i]); }
      var wide = boxBlur(truth, 9, 3);
      raw = new Float32Array(S * S);
      for (y = 0; y < S; y++) for (x = 0; x < S; x++) {
        i = y * S + x;
        var sp = (speck[i] - lo) / (hi - lo); sp = sp * sp * 2.2;
        var r2 = (x - 64) * (x - 64) + (y - 64) * (y - 64);
        var mask = r2 < 60 * 60 ? 1 : Math.max(0, 1 - (Math.sqrt(r2) - 60) / 4);
        raw[i] = mask * (0.25 + wide[i] * 1.6) * sp;
      }
      normalize(raw);
      blurs = [truth, boxBlur(truth, 1, 2), boxBlur(truth, 2, 2), boxBlur(truth, 4, 2), boxBlur(truth, 7, 2)];
    }

    function paint(canvas, data) {
      var c = canvas.getContext("2d"), img = c.createImageData(S, S);
      for (var i = 0; i < S * S; i++) {
        var v = Math.max(0, Math.min(1, data[i]));
        img.data[i * 4] = 40 * v; img.data[i * 4 + 1] = 255 * Math.pow(v, 0.8); img.data[i * 4 + 2] = 90 * v; img.data[i * 4 + 3] = 255;
      }
      c.putImageData(img, 0, 0);
    }
    function reconAt(e) {               // what the network outputs after e epochs
      var p = e / EPOCHS, q = Math.pow(p, 0.7);
      var bi = Math.min(blurs.length - 1, Math.round((1 - p) * (blurs.length - 1)));
      var tgt = blurs[bi], out = new Float32Array(S * S), R = rng(100 + e);
      for (var i = 0; i < S * S; i++) out[i] = (1 - q) * raw[i] + q * tgt[i] + (1 - p) * 0.12 * (R() - 0.5);
      return out;
    }
    var cv = {}, lossC;
    function draw() {
      build();
      ctx.stage.innerHTML =
        '<div class="canvas-row">' +
          '<figure><canvas width="128" height="128" id="m-raw"></canvas><figcaption>Camera frame through the cannula</figcaption></figure>' +
          '<figure><canvas width="128" height="128" id="m-rec"></canvas><figcaption id="m-cap">Network output · epoch 0</figcaption></figure>' +
          '<figure><canvas width="128" height="128" id="m-gt"></canvas><figcaption>Reference microscope image</figcaption></figure>' +
        '</div>' +
        '<div class="card" style="margin-top:10px"><h4>Training loss</h4><canvas id="m-loss" width="600" height="70" style="width:100%;height:70px"></canvas></div>';
      cv.raw = ctx.stage.querySelector("#m-raw"); cv.rec = ctx.stage.querySelector("#m-rec"); cv.gt = ctx.stage.querySelector("#m-gt");
      lossC = ctx.stage.querySelector("#m-loss");
      paint(cv.raw, raw); paint(cv.rec, new Float32Array(S * S)); paint(cv.gt, truth);
    }
    function plotLoss(hist) {
      var c = lossC.getContext("2d"), W = lossC.width, H = lossC.height;
      c.clearRect(0, 0, W, H); c.strokeStyle = cssVar("--accent"); c.lineWidth = 2; c.beginPath();
      hist.forEach(function (v, i) { var x = 4 + (W - 8) * i / EPOCHS, y = H - 6 - (H - 12) * v; i ? c.lineTo(x, y) : c.moveTo(x, y); });
      c.stroke();
    }
    ctx.options("Cannula", [{ key: "left", label: "Left" }, { key: "right", label: "Right" }], cannula,
      function (k) { cannula = k; ctx.reset(); });

    return {
      reset: draw,
      play: function () {
        var e = 0, hist = [];
        function step() {
          var out = reconAt(e); paint(cv.rec, out);
          var mse = 0; for (var i = 0; i < S * S; i += 7) mse += (out[i] - truth[i]) * (out[i] - truth[i]);
          hist.push(Math.min(1, mse / (S * S / 7) * 9)); plotLoss(hist);
          ctx.stage.querySelector("#m-cap").textContent = "Network output · epoch " + e;
          ctx.status("training " + cannula + "-cannula network · epoch " + e + "/" + EPOCHS + " · loss " + (mse / (S * S / 7)).toFixed(4));
          if (e++ < EPOCHS) ctx.after(110, step);
          else { ctx.status("trained · one camera frame → one widefield image"); ctx.done(); }
        }
        step();
      }
    };
  };

  /* --------------------------------------------------------------------------
     EXP: ANTENNA — a real particle swarm optimizing a 12-element linear array
     Isotropic elements, λ/2 spacing, symmetric amplitude weights (simplified;
     no mutual coupling). Two goals: low side lobes, or a wide null.
     -------------------------------------------------------------------------- */
  DEMOS.antenna = function (ctx) {
    var N = 12, H = N / 2, STEP = 0.5, ANG = [], COS = [];
    for (var a = 0; a <= 180; a += STEP) { ANG.push(a); COS.push(Math.cos(a * Math.PI / 180)); }
    var MAINLOBE = 14;                       // degrees each side of broadside treated as the main beam
    var NULL_BAND = [[50, 60], [120, 130]];  // where the null goal wants silence (pattern is symmetric)
    var ITERS = 120, SWARM = 30, goal = "sll";

    function pattern(w) {                    // array factor in dB, normalized to its peak
      var out = new Float64Array(ANG.length), peak = 0, i, n, s;
      for (i = 0; i < ANG.length; i++) {
        s = 0; for (n = 0; n < H; n++) s += w[n] * Math.cos((n + 0.5) * Math.PI * COS[i]);
        out[i] = Math.abs(s); if (out[i] > peak) peak = out[i];
      }
      for (i = 0; i < ANG.length; i++) out[i] = 20 * Math.log10(out[i] / peak + 1e-6);
      return out;
    }
    function inNull(t) { return NULL_BAND.some(function (b) { return t >= b[0] && t <= b[1]; }); }
    function measure(p) {
      var sll = -200, nul = -200;
      for (var i = 0; i < ANG.length; i++) {
        if (Math.abs(ANG[i] - 90) <= MAINLOBE) continue;
        if (inNull(ANG[i])) nul = Math.max(nul, p[i]); else sll = Math.max(sll, p[i]);
      }
      return { sll: Math.max(sll, goal === "sll" ? nul : -200), nul: nul };
    }
    function fitness(w) {
      var m = measure(pattern(w));
      return goal === "sll" ? m.sll : m.nul + 3 * Math.max(0, m.sll + 13);
    }

    var cvP, cvC, cvA, uniform = [], best, hist = [];
    function draw() {
      ctx.stage.innerHTML =
        '<div class="ant-grid">' +
          '<div><canvas id="a-pat" height="230"></canvas></div>' +
          '<div style="display:grid;gap:10px">' +
            '<div class="card"><h4>Best score per iteration</h4><canvas id="a-conv" height="80"></canvas></div>' +
            '<div class="card"><h4>Element amplitudes</h4><canvas id="a-amp" height="80"></canvas></div>' +
          '</div></div>';
      cvP = ctx.stage.querySelector("#a-pat"); cvC = ctx.stage.querySelector("#a-conv"); cvA = ctx.stage.querySelector("#a-amp");
      [cvP, cvC, cvA].forEach(fit);
      uniform = []; for (var n = 0; n < H; n++) uniform.push(1);
      best = uniform.slice(); hist = [];
      render(0);
    }
    function fit(c) {                       // sharp canvases on high-DPI screens
      var r = window.devicePixelRatio || 1, w = c.parentNode.clientWidth || 300, h = +c.getAttribute("height");
      c.width = w * r; c.height = h * r; c.style.height = h + "px"; c.getContext("2d").setTransform(r, 0, 0, r, 0, 0); c._w = w; c._h = h;
    }
    function render(it) {
      var col = { acc: cssVar("--accent"), mut: cssVar("--muted"), line: cssVar("--line"), bad: cssVar("--bad"), good: cssVar("--good"), txt: cssVar("--text") };
      var c = cvP.getContext("2d"), W = cvP._w, Hh = cvP._h, L = 38, B = 22, T = 10, R = 20;
      var X = function (t) { return L + (W - L - R) * t / 180; }, Y = function (db) { return T + (Hh - T - B) * (-Math.max(-60, db)) / 60; };
      c.clearRect(0, 0, W, Hh);
      c.font = "11px Inter, sans-serif"; c.fillStyle = col.mut; c.strokeStyle = col.line; c.lineWidth = 1;
      [0, -20, -40, -60].forEach(function (d) { c.beginPath(); c.moveTo(L, Y(d)); c.lineTo(W - R, Y(d)); c.stroke(); c.fillText(d + " dB", 0, Y(d) + 4); });
      [0, 45, 90, 135, 180].forEach(function (t) { c.fillText(t + "°", X(t) - 8, Hh - 6); });
      // shaded regions
      c.fillStyle = "rgba(127,127,127,0.10)"; c.fillRect(X(90 - MAINLOBE), T, X(90 + MAINLOBE) - X(90 - MAINLOBE), Hh - T - B);
      if (goal === "null") { c.fillStyle = "rgba(192,57,43,0.12)"; NULL_BAND.forEach(function (b) { c.fillRect(X(b[0]), T, X(b[1]) - X(b[0]), Hh - T - B); }); }
      function curve(p, color, dash, width) {
        c.strokeStyle = color; c.setLineDash(dash); c.lineWidth = width; c.beginPath();
        for (var i = 0; i < p.length; i++) { var x = X(ANG[i]), y = Y(p[i]); i ? c.lineTo(x, y) : c.moveTo(x, y); }
        c.stroke(); c.setLineDash([]);
      }
      curve(pattern(uniform), col.mut, [4, 4], 1.2);
      var pb = pattern(best), m = measure(pb); curve(pb, col.acc, [], 2);
      var lvl = goal === "sll" ? m.sll : m.nul;
      c.strokeStyle = col.bad; c.setLineDash([2, 3]); c.beginPath(); c.moveTo(L, Y(lvl)); c.lineTo(W - R, Y(lvl)); c.stroke(); c.setLineDash([]);
      c.fillStyle = col.bad; c.font = "600 11px Inter, sans-serif";
      c.fillText((goal === "sll" ? "side-lobe level " : "null depth ") + lvl.toFixed(1) + " dB", W - R - 150, Math.max(T + 10, Y(lvl) - 4));
      c.fillStyle = col.mut; c.font = "11px Inter, sans-serif";
      c.fillText("— — uniform array      ——  swarm's best design", L + 44, T + 10);

      // convergence
      var cc = cvC.getContext("2d"), w2 = cvC._w, h2 = cvC._h; cc.clearRect(0, 0, w2, h2);
      if (hist.length > 1) {
        var lo = Math.min.apply(null, hist), hi = Math.max.apply(null, hist) + 0.01;
        cc.strokeStyle = col.good; cc.lineWidth = 2; cc.beginPath();
        hist.forEach(function (v, i) { var x = 4 + (w2 - 8) * i / ITERS, y = 6 + (h2 - 12) * (hi - v) / (hi - lo); i ? cc.lineTo(x, y) : cc.moveTo(x, y); });
        cc.stroke();
      }
      // amplitudes (mirror the symmetric half)
      var ca = cvA.getContext("2d"), w3 = cvA._w, h3 = cvA._h; ca.clearRect(0, 0, w3, h3);
      var full = best.slice().reverse().concat(best), bw = (w3 - 8) / N;
      ca.fillStyle = col.acc;
      full.forEach(function (v, i) { var bh = (h3 - 8) * v; ca.fillRect(4 + i * bw + 2, h3 - 4 - bh, bw - 4, bh); });

      ctx.status("iteration " + it + "/" + ITERS + " · " + (goal === "sll" ? "side lobes " + m.sll.toFixed(1) : "null " + m.nul.toFixed(1) + " · side lobes " + m.sll.toFixed(1)) + " dB");
    }

    ctx.options("Goal", [{ key: "sll", label: "Lower side lobes" }, { key: "null", label: "Wide null" }], goal,
      function (k) { goal = k; ctx.reset(); });

    return {
      reset: draw,
      play: function () {
        // particle swarm with "craziness": occasionally scramble a particle's velocity
        var P = [], seed = 12345, rnd = function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
        for (var s = 0; s < SWARM; s++) {
          var x = [], v = []; for (var d = 0; d < H; d++) { x.push(0.05 + 0.95 * rnd()); v.push((rnd() - 0.5) * 0.2); }
          if (s === 0) x = uniform.slice();
          P.push({ x: x, v: v, bx: x.slice(), bf: fitness(x) });
        }
        var g = P.reduce(function (a, b) { return b.bf < a.bf ? b : a; }); best = g.bx.slice(); var gf = g.bf;
        hist = [gf]; var it = 0;
        function iterate() {
          var w = 0.9 - 0.5 * it / ITERS;
          P.forEach(function (p) {
            var crazy = rnd() < 0.08;
            for (var d = 0; d < H; d++) {
              p.v[d] = crazy ? (rnd() - 0.5) * 0.4
                : w * p.v[d] + 1.6 * rnd() * (p.bx[d] - p.x[d]) + 1.6 * rnd() * (best[d] - p.x[d]);
              p.v[d] = Math.max(-0.25, Math.min(0.25, p.v[d]));
              p.x[d] = Math.max(0.02, Math.min(1, p.x[d] + p.v[d]));
            }
            var f = fitness(p.x);
            if (f < p.bf) { p.bf = f; p.bx = p.x.slice(); }
            if (f < gf) { gf = f; best = p.x.slice(); }
          });
          var mx = Math.max.apply(null, best); best = best.map(function (b) { return b / mx; });
          hist.push(gf); it++; render(it);
          if (it < ITERS) ctx.after(45, iterate);
          else {
            var m = measure(pattern(best)), m0 = measure(pattern(uniform));
            ctx.status("converged · " + (goal === "sll"
              ? "side lobes " + m0.sll.toFixed(1) + " → " + m.sll.toFixed(1) + " dB"
              : "null " + m0.nul.toFixed(1) + " → " + m.nul.toFixed(1) + " dB"));
            ctx.done();
          }
        }
        iterate();
      }
    };
  };

  select(0);
})();
