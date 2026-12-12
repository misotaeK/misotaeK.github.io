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
})();

/* kart içi görsel okları + 5 sn otomatik geçiş */
document.querySelectorAll('[data-car]').forEach(function(t){var im=t.querySelectorAll('img'),n=im.length,k=0,c=t.querySelector('.cn'),T,hov=0,vis=0,
rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function go(d){im[k].hidden=true;k=(k+d+n)%n;im[k].hidden=false;c.textContent=(k+1)+'/'+n}
function play(){clearInterval(T);if(!rm&&vis&&!hov)T=setInterval(function(){go(1)},5000)}
function btn(s,d){t.querySelector(s).onclick=function(e){e.preventDefault();e.stopPropagation();go(d);play()}}
btn('.cl',-1);btn('.cr',1);c.textContent='1/'+n;
t.onmouseenter=function(){hov=1;play()};t.onmouseleave=function(){hov=0;play()};
new IntersectionObserver(function(e){vis=e[0].isIntersecting;play()}).observe(t)});
