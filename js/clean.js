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
document.querySelectorAll('[data-car]').forEach(function(t){var im=t.querySelectorAll('img'),n=im.length,k=0,c=t.querySelector('.cn'),T,hov=0,vis=0;
function go(d){im[k].hidden=true;k=(k+d+n)%n;im[k].hidden=false;c.textContent=(k+1)+'/'+n}
function play(){clearInterval(T);if(vis&&!hov)T=setInterval(function(){go(1)},5000)}
function btn(s,d){t.querySelector(s).onclick=function(e){e.preventDefault();e.stopPropagation();go(d);play()}}
btn('.cl',-1);btn('.cr',1);c.textContent='1/'+n;
t.onmouseenter=function(){hov=1;play()};t.onmouseleave=function(){hov=0;play()};
new IntersectionObserver(function(e){vis=e[0].isIntersecting;play()}).observe(t)});

/* görsele basınca büyüt (filigranlı) */
(function(){var d=document.createElement('dialog');d.className='lb';
d.innerHTML='<figure><img alt=""><span class="wm" aria-hidden="true">misotaeK</span></figure><button type="button" class="car cl">‹</button><button type="button" class="car cr">›</button><button type="button" class="lx">×</button>';
document.body.appendChild(d);
var big=d.querySelector('img'),list=[],k=0;
function show(i){k=(i+list.length)%list.length;big.src=list[k].getAttribute('src');big.alt=list[k].alt}
function open(t){list=[].slice.call(t.querySelectorAll('img'));var en=document.documentElement.lang==='en';
d.querySelector('.cl').setAttribute('aria-label',en?'Previous':'Önceki');d.querySelector('.cr').setAttribute('aria-label',en?'Next':'Sonraki');d.querySelector('.lx').setAttribute('aria-label',en?'Close':'Kapat');
d.querySelector('.cl').hidden=d.querySelector('.cr').hidden=list.length<2;
show(Math.max(0,list.findIndex(function(i){return !i.hidden})));d.showModal()}
document.querySelectorAll('.card .th').forEach(function(t){t.tabIndex=0;t.setAttribute('role','button');
t.addEventListener('click',function(e){e.preventDefault();open(t)});
t.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target===t){e.preventDefault();open(t)}})});
d.querySelector('.cl').onclick=function(){show(k-1)};d.querySelector('.cr').onclick=function(){show(k+1)};
d.querySelector('.lx').onclick=function(){d.close()};
d.addEventListener('click',function(e){if(e.target===d)d.close()});
d.addEventListener('keydown',function(e){if(list.length>1&&e.key==='ArrowLeft')show(k-1);if(list.length>1&&e.key==='ArrowRight')show(k+1)});
d.addEventListener('contextmenu',function(e){e.preventDefault()});
})();
