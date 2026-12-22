/* motion-pro: staggered entrance, tap ripple, number count-up. Route transitions are CSS only
   (app.js owns startViewTransition), so render() is not wrapped. Disable: MotionPro.off() */
(() => {
  "use strict";
  const root = document.documentElement, view = document.getElementById("view");
  const mq = matchMedia("(prefers-reduced-motion: reduce)");
  const ITEMS = ".tile,.task,.unit,.card,.opt,.lb li,.ex-line,a.glass,.glass,.train-cta";
  const COUNT = ".card.stat>b,.dash b";
  let obs = null, lastHash = null, stopped = false;
  const counting = new Set();

  function stagger() {
    let n = 0;
    for (const el of view.querySelectorAll(ITEMS)) {
      if (n >= 14) break;
      // .reveal is animated by app.js; never touch it, or anything nested in an item already chosen
      if (el.matches(".reveal,.seg") || el.closest(".mp-in,.gm-field")) continue;
      const r = el.getBoundingClientRect();
      if (!r.height || r.top > innerHeight) continue;
      if (getComputedStyle(el).animationName !== "none") continue;
      el.style.setProperty("--mp-d", Math.min(n++ * 45, 405) + "ms");
      el.classList.add("mp-in");
      const done = e => {
        if (e && e.target !== el) return;
        el.classList.remove("mp-in"); el.style.removeProperty("--mp-d");
        el.removeEventListener("animationend", done); clearTimeout(t);
      };
      el.addEventListener("animationend", done);
      const t = setTimeout(done, 1400); // safety net if animationend never fires
    }
  }

  // counts only a text node that is a plain integer; stops if the app rewrites it
  function countUp(el) {
    const node = [...el.childNodes].find(c => c.nodeType === 3 && /^\s*\d{1,6}\s*$/.test(c.nodeValue));
    if (!node) return;
    const full = node.nodeValue, to = +full;
    if (to < 3) return;
    let last = full, raf = 0, t0 = 0;
    const set = s => { if (node.nodeValue !== last) return false; node.nodeValue = last = s; return true; };
    const finish = () => { cancelAnimationFrame(raf); clearTimeout(timer); set(full); counting.delete(finish); };
    const step = ts => {
      t0 = t0 || ts;
      const p = Math.min(1, (ts - t0) / 700);
      if (p < 1 && set(String(Math.round(to * (1 - Math.pow(1 - p, 3)))))) raf = requestAnimationFrame(step);
      else finish();
    };
    const timer = setTimeout(finish, 1200);
    counting.add(finish);
    raf = requestAnimationFrame(step);
  }

  function decorate() {
    // only on a real route change: games and same-hash re-renders rewrite #view and must not replay
    const h = location.hash || "#/";
    if (stopped || mq.matches || h === lastHash || !view.firstElementChild || view.querySelector(".need-wait")) return;
    lastHash = h;
    try { stagger(); view.querySelectorAll(COUNT).forEach(countUp); } catch (e) { console.warn("motion-pro", e); }
  }

  function ripple(e) {
    if (mq.matches || !e.target.closest) return;
    const b = e.target.closest(".btn");
    if (!b || b.disabled) return;
    const r = b.getBoundingClientRect();
    if (!r.width) return;
    const x = e.clientX || e.clientY ? e.clientX - r.left : r.width / 2;
    const y = e.clientX || e.clientY ? e.clientY - r.top : r.height / 2;
    const size = 2 * Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y));
    const box = document.createElement("span"), dot = document.createElement("i"), cs = getComputedStyle(b);
    box.className = "mp-rip"; box.setAttribute("aria-hidden", "true");
    box.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;border-radius:${cs.borderRadius};color:${cs.color}`;
    dot.style.cssText = `width:${size}px;height:${size}px;left:${x - size / 2}px;top:${y - size / 2}px`;
    box.appendChild(dot); document.body.appendChild(box);
    setTimeout(() => box.remove(), 600);
  }

  function off() {
    stopped = true; api.enabled = false;
    root.classList.remove("mp-on");
    if (obs) obs.disconnect();
    document.removeEventListener("click", ripple, true);
    counting.forEach(f => f());
    document.querySelectorAll(".mp-rip").forEach(n => n.remove());
    document.querySelectorAll(".mp-in").forEach(n => n.classList.remove("mp-in"));
  }

  const api = window.MotionPro = { enabled: false, off };
  if (!view || !("MutationObserver" in window)) return;
  const sync = () => { if (stopped) return; api.enabled = !mq.matches; root.classList.toggle("mp-on", api.enabled); };
  sync();
  if (mq.addEventListener) mq.addEventListener("change", sync);
  obs = new MutationObserver(decorate);
  obs.observe(view, { childList: true });
  document.addEventListener("click", ripple, true);
  // chips (streak, XP) count once on first load
  if (!mq.matches) document.querySelectorAll("#chips .chip").forEach(countUp);
  decorate();
})();
