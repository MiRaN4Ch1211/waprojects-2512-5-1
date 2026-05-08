/* ===============================================================
   Capybara House — site interactions
   - Theme toggle (light/dark) with localStorage
   - Accent toggle (lagoon green / mango gold)
   - Capybara profile viewer with 5 transition effects
   - Auto-play, keyboard nav, progress bar
   - Animated starfield (ambient background)
   =============================================================== */

(() => {
  "use strict";

  /* ---------- Slides data ---------- */
  const SLIDES = [
    {
      title: "Мандаринка",
      text: "Спокійна капібара для сімейного знайомства, фотосесій і м’якої адаптації до нового дому.",
      img: "https://images.unsplash.com/photo-1577049205905-e4d91edc0a00?auto=format&fit=crop&w=2000&q=80"
    },
    {
      title: "Бублик",
      text: "Соціальний самець для оренди на камерні події: любить воду, салат і неквапливі знайомства.",
      img: "https://images.unsplash.com/photo-1712743586807-93f857693f3f?auto=format&fit=crop&w=2000&q=80"
    },
    {
      title: "Лагуна",
      text: "Найкраща для брендових фото: позує поруч із доглядачем і спокійно реагує на камеру.",
      img: "https://images.unsplash.com/photo-1752206493974-4d46980d6521?auto=format&fit=crop&w=2000&q=80"
    },
    {
      title: "Карамель",
      text: "Молода капібара з пакета Starter Capy — лагідна, допитлива і добре соціалізована.",
      img: "https://images.unsplash.com/photo-1683479452479-21a4f12672d2?auto=format&fit=crop&w=2000&q=80"
    },
    {
      title: "Тихон",
      text: "Ідеальний компаньйон для Family Duo: спокійний характер, любить басейн і стабільний режим.",
      img: "https://images.unsplash.com/photo-1692618041289-37bc71dc789b?auto=format&fit=crop&w=2000&q=80"
    },
    {
      title: "Мокко",
      text: "Преміальний профіль для приватних консультацій: розкажемо про простір, раціон і щоденний догляд.",
      img: "https://images.unsplash.com/photo-1701772165288-39c9ef3775c0?auto=format&fit=crop&w=2000&q=80"
    }
  ];

  const EFFECTS = [
    { id: "liquid-morph", name: "Lagoon Morph", duration: 1400 },
    { id: "glass-wipe", name: "Glass Wipe", duration: 1400 },
    { id: "cosmic-portal", name: "Spa Portal", duration: 1400 },
    { id: "refraction-slide", name: "River Slide", duration: 1300 },
    { id: "liquify-pixels", name: "Mango Liquify", duration: 1500 }
  ];

  const ACCENTS = {
    cosmic: { id: "cosmic", label: "Lagoon Green" },
    sky:    { id: "sky",    label: "Mango Gold" }
  };

  const AUTO_INTERVAL = 4500;

  /* ---------- DOM ---------- */
  const root = document.documentElement;
  const stage = document.getElementById("viewerStage");
  const slideCurrent = stage.querySelector(".slide--current");
  const slideNext = stage.querySelector(".slide--next");
  const slideCurrentImg = slideCurrent.querySelector(".slide__img");
  const slideNextImg = slideNext.querySelector(".slide__img");
  const eyebrow = document.getElementById("slideEyebrow");
  const titleEl = document.getElementById("slideTitle");
  const textEl = document.getElementById("slideText");
  const effectName = document.getElementById("slideEffectName");
  const effectList = document.getElementById("effectList");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const playBtn = document.getElementById("playBtn");
  const progressBar = document.getElementById("progressBar");
  const counterCurrent = document.getElementById("counterCurrent");
  const counterTotal = document.getElementById("counterTotal");
  const themeToggle = document.getElementById("themeToggle");
  const accentToggle = document.getElementById("accentToggle");
  const accentLabel = accentToggle.querySelector("[data-accent-label]");
  const swatchButtons = document.querySelectorAll("[data-set-accent]");

  /* ---------- State ---------- */
  let currentIndex = 0;
  let effectIndex = 0;
  let isAnimating = false;
  let autoPlay = false;
  let autoTimer = null;
  let progressTimer = null;
  let progressStart = 0;

  /* ---------- Init ---------- */
  function preloadImages() {
    SLIDES.forEach((s) => { const i = new Image(); i.src = s.img; });
  }

  function initTheme() {
    const saved = localStorage.getItem("lg-theme");
    if (saved === "light" || saved === "dark") {
      root.setAttribute("data-theme", saved);
    } else {
      const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
      root.setAttribute("data-theme", prefersLight ? "light" : "dark");
    }
  }

  function initAccent() {
    const saved = localStorage.getItem("lg-accent");
    const accent = saved && ACCENTS[saved] ? saved : "cosmic";
    setAccent(accent);
  }

  function setAccent(id) {
    if (!ACCENTS[id]) return;
    root.setAttribute("data-accent", id);
    accentLabel.textContent = ACCENTS[id].label;
    accentToggle.setAttribute("aria-pressed", id === "sky" ? "true" : "false");
    localStorage.setItem("lg-accent", id);
  }

  function toggleTheme() {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("lg-theme", next);
  }

  function toggleAccent() {
    const cur = root.getAttribute("data-accent") || "cosmic";
    setAccent(cur === "cosmic" ? "sky" : "cosmic");
  }

  /* ---------- Slide rendering ---------- */
  function applySlide(target, index) {
    target.style.backgroundImage = `url("${SLIDES[index].img}")`;
  }
  function paintInfo(index) {
    eyebrow.textContent = `Профіль ${String(index + 1).padStart(2, "0")}`;
    titleEl.textContent = SLIDES[index].title;
    textEl.textContent = SLIDES[index].text;
    counterCurrent.textContent = String(index + 1).padStart(2, "0");
  }

  function setEffect(idx) {
    effectIndex = (idx + EFFECTS.length) % EFFECTS.length;
    const eff = EFFECTS[effectIndex];
    effectName.textContent = eff.name;
    [...effectList.querySelectorAll(".effect")].forEach((el, i) => {
      el.setAttribute("aria-selected", i === effectIndex ? "true" : "false");
    });
  }

  function selectEffectByName(name) {
    const idx = EFFECTS.findIndex(e => e.id === name);
    if (idx >= 0) setEffect(idx);
  }

  /* ---------- Transition core ---------- */
  function go(direction) {
    if (isAnimating) return;
    isAnimating = true;

    const nextIndex = (currentIndex + direction + SLIDES.length) % SLIDES.length;
    const eff = EFFECTS[effectIndex];

    // paint next layer
    applySlide(slideNextImg, nextIndex);

    // force reflow then trigger transition by setting data attribute
    void stage.offsetWidth;
    stage.setAttribute("data-transition", eff.id);

    // animate ripple displacement scale (for morph + liquify)
    animateRipple(eff.id, eff.duration);

    setTimeout(() => {
      // commit: swap layers
      currentIndex = nextIndex;
      applySlide(slideCurrentImg, currentIndex);
      paintInfo(currentIndex);
      stage.removeAttribute("data-transition");
      slideNextImg.style.backgroundImage = "";
      isAnimating = false;

      if (autoPlay) {
        startProgress();
        autoTimer = setTimeout(() => go(1), AUTO_INTERVAL);
      }
    }, eff.duration);
  }

  function animateRipple(effectId, duration) {
    const map = document.getElementById("lg-ripple-map");
    if (!map) return;
    const heavy = effectId === "liquid-morph" || effectId === "liquify-pixels";
    if (!heavy) {
      map.setAttribute("scale", "0");
      return;
    }
    const peak = effectId === "liquify-pixels" ? 90 : 60;
    const start = performance.now();
    function step(now) {
      const t = Math.min(1, (now - start) / duration);
      // bell curve: peaks at 0.5
      const v = peak * Math.sin(t * Math.PI);
      map.setAttribute("scale", String(v));
      if (t < 1) requestAnimationFrame(step);
      else map.setAttribute("scale", "0");
    }
    requestAnimationFrame(step);
  }

  /* ---------- Auto-play ---------- */
  function setAutoPlay(on) {
    autoPlay = on;
    playBtn.setAttribute("aria-pressed", on ? "true" : "false");
    clearTimeout(autoTimer);
    stopProgress();
    if (on) {
      startProgress();
      autoTimer = setTimeout(() => go(1), AUTO_INTERVAL);
    } else {
      progressBar.style.width = "0%";
    }
  }

  function startProgress() {
    stopProgress();
    progressStart = performance.now();
    progressTimer = setInterval(() => {
      const t = (performance.now() - progressStart) / AUTO_INTERVAL;
      progressBar.style.width = `${Math.min(100, t * 100)}%`;
    }, 60);
  }
  function stopProgress() {
    clearInterval(progressTimer);
    progressTimer = null;
  }

  /* ---------- Starfield ---------- */
  function initStars() {
    const canvas = document.getElementById("starfield");
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let stars = [];
    let raf = null;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      const count = Math.round((canvas.width * canvas.height) / (16000));
      stars = new Array(count).fill(0).map(() => makeStar());
    }
    function makeStar() {
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.4 * dpr + 0.2 * dpr,
        a: Math.random() * 0.7 + 0.2,
        s: (Math.random() * 0.4 + 0.05) * dpr,
        tw: Math.random() * Math.PI * 2,
        tws: Math.random() * 0.02 + 0.005
      };
    }
    function render() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const isLight = root.getAttribute("data-theme") === "light";
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.tw += s.tws;
        s.y += s.s;
        if (s.y > canvas.height + 4) { s.y = -4; s.x = Math.random() * canvas.width; }
        const tw = (Math.sin(s.tw) + 1) * 0.5;
        const alpha = s.a * (0.5 + 0.5 * tw);
        ctx.beginPath();
        ctx.fillStyle = isLight
          ? `rgba(10, 31, 122, ${alpha * 0.45})`
          : `rgba(220, 235, 255, ${alpha})`;
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(render);
    }
    resize();
    render();
    window.addEventListener("resize", () => {
      cancelAnimationFrame(raf);
      resize();
      render();
    });
  }

  /* ---------- Bindings ---------- */
  function bind() {
    prevBtn.addEventListener("click", () => { setAutoPlay(false); go(-1); });
    nextBtn.addEventListener("click", () => { setAutoPlay(false); go(1); });
    playBtn.addEventListener("click", () => setAutoPlay(!autoPlay));

    effectList.addEventListener("click", (e) => {
      const btn = e.target.closest(".effect");
      if (!btn) return;
      const name = btn.getAttribute("data-effect");
      selectEffectByName(name);
      // Trigger preview transition immediately
      setAutoPlay(false);
      go(1);
    });

    themeToggle.addEventListener("click", toggleTheme);
    accentToggle.addEventListener("click", toggleAccent);
    swatchButtons.forEach((b) => {
      b.addEventListener("click", () => setAccent(b.getAttribute("data-set-accent")));
    });

    // Keyboard
    document.addEventListener("keydown", (e) => {
      if (e.target.matches("input, textarea")) return;
      if (e.key === "ArrowRight") { setAutoPlay(false); go(1); }
      else if (e.key === "ArrowLeft") { setAutoPlay(false); go(-1); }
      else if (e.key === " ") { e.preventDefault(); setAutoPlay(!autoPlay); }
      else if (/^[1-5]$/.test(e.key)) { setEffect(Number(e.key) - 1); }
      else if (e.key.toLowerCase() === "t") { toggleTheme(); }
      else if (e.key.toLowerCase() === "c") { toggleAccent(); }
    });

    // Touch swipe
    let touchStartX = null;
    stage.addEventListener("touchstart", (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener("touchend", (e) => {
      if (touchStartX === null) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) { setAutoPlay(false); go(dx < 0 ? 1 : -1); }
      touchStartX = null;
    });
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initAccent();
    counterTotal.textContent = String(SLIDES.length).padStart(2, "0");
    applySlide(slideCurrentImg, 0);
    paintInfo(0);
    setEffect(0);
    preloadImages();
    initStars();
    bind();
  });
})();
