(() => {
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  let lang = "tr";
  try { lang = localStorage.getItem("lang") || (/^tr/i.test(navigator.language) ? "tr" : "en"); } catch (e) { lang = /^tr/i.test(navigator.language) ? "tr" : "en"; }

  function apply() {
    document.documentElement.lang = lang;
    $$("[data-en]").forEach(el => {
      if (el.dataset.tr === undefined) el.dataset.tr = el.innerHTML;
      el.innerHTML = lang === "en" ? el.dataset.en : el.dataset.tr;
    });
    ["alt", "aria-label"].forEach(a => $$(`[data-en-${a}]`).forEach(el => {
      const k = "tr" + a.replace("-", "");
      if (el.dataset[k] === undefined) el.dataset[k] = el.getAttribute(a) || "";
      el.setAttribute(a, lang === "en" ? el.getAttribute("data-en-" + a) : el.dataset[k]);
    }));
    $$(".lang button").forEach(b => b.setAttribute("aria-pressed", b.dataset.l === lang));
  }
  $$(".lang button").forEach(b => b.addEventListener("click", () => {
    if (b.dataset.l === lang) return;
    lang = b.dataset.l;
    try { localStorage.setItem("lang", lang); } catch (e) {}
    document.startViewTransition ? document.startViewTransition(apply) : apply();
  }));
  apply();

  // deneyim ızgarasının hücre numaraları
  const xg = document.querySelector(".xg");
  if (xg) {
    const cols = matchMedia("(max-width:860px)").matches ? 3 : 6, rows = 6;
    for (let n = 0; n < cols * rows; n++) {
      const i = document.createElement("i");
      i.setAttribute("aria-hidden", "true");
      i.style.cssText = `--c:${n % cols + 1};--r:${Math.floor(n / cols) + 1}`;
      i.textContent = String(n + 1).padStart(2, "0");
      xg.prepend(i);
    }
  }

  // belirme animasyonu
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: .15 });
  $$(".rv").forEach((el, i) => { el.style.transitionDelay = (i % 3) * 90 + "ms"; io.observe(el); });

  // menüde bulunulan bölüm
  const links = new Map($$("[data-nav]").map(a => [a.dataset.nav, a]));
  const so = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach((a, k) => a.classList.toggle("on", k === e.target.id));
  }), { rootMargin: "-45% 0px -50% 0px" });
  const hero = document.querySelector(".hero");
  if (hero) new IntersectionObserver(es => es.forEach(e => e.isIntersecting && links.forEach(a => a.classList.remove("on")))).observe(hero);
  links.forEach((a, k) => { const s = document.getElementById(k); if (s) so.observe(s); });

  // koşan tavşan: scroll ettikçe kareler döner, sağa ilerler
  const hare = document.querySelector(".hare");
  if (hare) {
    const secs = [...document.querySelectorAll("main > .hero, main > section")];
    const upd = () => {
      const y = scrollY, max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      let f = 0;
      secs.forEach((s, i) => { if (s.getBoundingClientRect().top <= innerHeight * .6) f = i; });
      hare.style.backgroundPositionX = -(f % 4) * 100 + "px";
      hare.style.transform = `translateX(${(y / max) * (innerWidth - 100)}px)`;
    };
    addEventListener("scroll", upd, { passive: true });
    addEventListener("resize", upd);
    upd();
  }

  // yumuşak kaydırma (Lenis), kısa ve sakin
  if (window.Lenis && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
    const lenis = new Lenis({ duration: .9, wheelMultiplier: 1, easing: t => 1 - Math.pow(1 - t, 3) });
    document.documentElement.classList.add("lenis");
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    $$('a[href^="#"]').forEach(a => a.addEventListener("click", e => {
      const t = document.querySelector(a.getAttribute("href"));
      if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -72, duration: 1.1 }); }
    }));
  }
})();
