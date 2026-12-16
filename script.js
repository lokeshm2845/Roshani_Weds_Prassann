/* ===========================================================
   रोशनी ❤ प्रसन्न — शुभविवाह निमंत्रण : script
   =========================================================== */
(function () {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const mrDigits = (n) => String(n).replace(/\d/g, (d) => "०१२३४५६७८९"[d]);

  /* ---------------- Toast ---------------- */
  let toastT;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove("show"), 2800);
  }

  /* ---------------- Music ---------------- */
  const audio = $("#bgm");
  const musicBtn = $("#musicBtn");
  let musicMissing = false;
  audio.volume = 0.6;
  audio.addEventListener("error", () => { musicMissing = true; }, true);
  $("source", audio).addEventListener("error", () => { musicMissing = true; });

  function setPlaying(on) { musicBtn.classList.toggle("playing", on); }
  function playMusic() {
    if (musicMissing) { toast("🎵 assets/music/jashn-e-bahara.mp3 फाईल जोडा"); return; }
    const p = audio.play();
    if (p && p.then) p.then(() => setPlaying(true)).catch(() => setPlaying(false));
  }
  musicBtn.addEventListener("click", () => {
    if (audio.paused) playMusic(); else { audio.pause(); setPlaying(false); }
  });
  audio.addEventListener("pause", () => setPlaying(false));
  audio.addEventListener("play", () => setPlaying(true));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && !audio.paused) { audio.pause(); audio.dataset.resume = "1"; }
    else if (!document.hidden && audio.dataset.resume) { delete audio.dataset.resume; playMusic(); }
  });

  /* ---------------- Gate ---------------- */
  $("#openBtn").addEventListener("click", () => {
    const gate = $("#gate");
    if (gate.classList.contains("open")) return;
    playMusic();
    gate.classList.add("open");
    document.body.classList.remove("locked");
    document.body.classList.add("ready");
    requestAnimationFrame(() => burst(window.innerWidth / 2, window.innerHeight / 2, 36));
    setTimeout(() => gate.classList.add("gone"), 950);
  });

  /* ---------------- Gallery lightbox ---------------- */
  function initLightbox() {
    const lb = $("#lightbox");
    const img = $("img", lb);
    const items = $$(".g-item");
    let idx = 0;
    const show = (i) => { idx = (i + items.length) % items.length; img.src = items[idx].dataset.full; };
    items.forEach((it, i) => it.addEventListener("click", () => { show(i); lb.classList.add("show"); lb.setAttribute("aria-hidden", "false"); }));
    const close = () => { lb.classList.remove("show"); lb.setAttribute("aria-hidden", "true"); };
    $(".lb-close", lb).addEventListener("click", close);
    $(".lb-prev", lb).addEventListener("click", (e) => { e.stopPropagation(); show(idx - 1); });
    $(".lb-next", lb).addEventListener("click", (e) => { e.stopPropagation(); show(idx + 1); });
    lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
    addEventListener("keydown", (e) => {
      if (!lb.classList.contains("show")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(idx - 1);
      if (e.key === "ArrowRight") show(idx + 1);
    });
    let x0 = null;
    lb.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  /* ---------------- Reveal on scroll ---------------- */
  function initReveal() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    $$(".reveal").forEach((el) => io.observe(el));
  }

  /* ---------------- Pause off-screen animations ---------------- */
  function initPause() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.target.classList.toggle("paused", !e.isIntersecting));
    }, { rootMargin: "100px 0px" });
    $$("main > section, .footer").forEach((s) => io.observe(s));
  }

  /* ---------------- Active dock link ---------------- */
  function initDock() {
    const links = $$(".dock a");
    const map = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          links.forEach((l) => l.classList.remove("active"));
          const a = map.get(e.target.id);
          if (a) a.classList.add("active");
        }
      });
    }, { threshold: 0.35 });
    map.forEach((_, id) => { const s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ---------------- Countdown ---------------- */
  // 1 Jan 2027, 11:04 IST (UTC+5:30)
  const MUHURAT = new Date("2027-01-01T11:04:00+05:30").getTime();
  const pad = (n) => mrDigits(String(n).padStart(2, "0"));
  function tick() {
    const diff = MUHURAT - Date.now();
    if (diff <= 0) {
      ["d", "h", "m", "s"].forEach((k) => ($("#cd-" + k).textContent = "००"));
      $("#cd-note").textContent = "🎉 शुभमंगल सावधान! वधू-वरास हार्दिक शुभेच्छा 🎉";
      return;
    }
    const s = Math.floor(diff / 1000);
    $("#cd-d").textContent = pad(Math.floor(s / 86400));
    $("#cd-h").textContent = pad(Math.floor((s % 86400) / 3600));
    $("#cd-m").textContent = pad(Math.floor((s % 3600) / 60));
    $("#cd-s").textContent = pad(s % 60);
  }

  /* ---------------- Share ---------------- */
  $("#shareBtn").addEventListener("click", async () => {
    const data = {
      title: "रोशनी ❤ प्रसन्न — शुभविवाह निमंत्रण",
      text: "चि.सौ.कां. रोशनी आणि चि. प्रसन्न यांच्या शुभविवाहास आपण सहकुटुंब उपस्थित राहावे. शुक्रवार, दि. १/१/२०२७, सकाळी ११.०४ वाजता, पिंपळी, ता. अमळनेर.",
      url: location.href
    };
    try {
      if (navigator.share) await navigator.share(data);
      else { await navigator.clipboard.writeText(data.text + "\n" + data.url); toast("✅ निमंत्रणाची लिंक कॉपी झाली"); }
    } catch (_) { /* cancelled */ }
  });

  /* ---------------- Petals & sparkles canvas ---------------- */
  const cv = $("#petals");
  const ctx = cv.getContext("2d");
  let W, H, DPR;
  const petals = [];
  const sparks = [];
  const COLORS = ["#ff8a80", "#ff5252", "#ffb74d", "#ffd54f", "#f48fb1", "#ffffff"];
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 1.25);
    W = cv.width = innerWidth * DPR;
    H = cv.height = innerHeight * DPR;
  }
  function newPetal(top) {
    return {
      x: Math.random() * W, y: top ? -20 * DPR : Math.random() * H,
      r: (6 + Math.random() * 8) * DPR, vy: (0.5 + Math.random() * 1.1) * DPR,
      vx: (Math.random() - 0.5) * 0.6 * DPR, a: Math.random() * Math.PI * 2,
      va: (Math.random() - 0.5) * 0.04, sw: Math.random() * 100,
      c: COLORS[(Math.random() * COLORS.length) | 0], o: 0.55 + Math.random() * 0.4
    };
  }
  function burst(x, y, n) {
    for (let i = 0; i < n; i++) {
      const ang = Math.random() * Math.PI * 2, sp = (2 + Math.random() * 7) * DPR;
      sparks.push({ x: x * DPR, y: y * DPR, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, life: 1, c: COLORS[(Math.random() * COLORS.length) | 0], r: (2 + Math.random() * 3) * DPR });
    }
  }
  function drawPetal(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.a);
    ctx.globalAlpha = p.o;
    ctx.fillStyle = p.c;
    ctx.beginPath();
    ctx.moveTo(0, -p.r);
    ctx.bezierCurveTo(p.r, -p.r * 0.6, p.r * 0.6, p.r * 0.8, 0, p.r);
    ctx.bezierCurveTo(-p.r * 0.6, p.r * 0.8, -p.r, -p.r * 0.6, 0, -p.r);
    ctx.fill();
    ctx.restore();
  }
  function loop() {
    requestAnimationFrame(loop);
    if (document.hidden) return;
    ctx.clearRect(0, 0, W, H);
    for (const p of petals) {
      p.sw += 0.02;
      p.y += p.vy; p.x += p.vx + Math.sin(p.sw) * 0.6 * DPR; p.a += p.va;
      if (p.y > H + 30 * DPR) Object.assign(p, newPetal(true));
      drawPetal(p);
    }
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx; s.y += s.vy; s.vy += 0.12 * DPR; s.vx *= 0.98; s.life -= 0.012;
      if (s.life <= 0) { sparks.splice(i, 1); continue; }
      ctx.globalAlpha = s.life;
      ctx.fillStyle = s.c;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  function initCanvas() {
    resize();
    let rz; addEventListener("resize", () => { clearTimeout(rz); rz = setTimeout(resize, 150); });
    const count = reduce ? 0 : innerWidth < 600 ? 14 : 26;
    for (let i = 0; i < count; i++) petals.push(newPetal(false));
    requestAnimationFrame(loop);
    // tap anywhere for a little flower burst
    addEventListener("pointerdown", (e) => {
      if (document.body.classList.contains("ready") && !e.target.closest("a,button,summary,iframe,figure,#lightbox")) burst(e.clientX, e.clientY, 18);
    });
  }

  /* ---------------- Init ---------------- */
  initReveal();
  initLightbox();
  initPause();
  initDock();
  initCanvas();
  tick();
  setInterval(tick, 1000);
})();
