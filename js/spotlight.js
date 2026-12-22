/* Cacao English: "Có gì mới" spotlight. One-time showcase on home; flag A.state.flags.spot.
   API: window.Spotlight.open(), window.Spotlight.pill() (returns a button, not inserted anywhere). */
(function(){
"use strict";
try{
var A = window.App; if (!A || window.Spotlight) return;

var SPOT_VER = "dec26";
var FIRST_DELAY = 1200, RETRY = 1500;
/* anything here means another layer owns the screen */
var BLOCKERS = "#introOv,.intro-ov,.tour,.overlay,.celebrate,.travel,.pop,.vn,.vn-ov,.tr-wrap,.cutscene,.ob-hero,.ob-card,[aria-modal='true'],dialog[open]";

var SLIDES = [
  {id:"london",  e:"🇬🇧", href:"/story/london",  c:["#3F5C8C","#A8524A"], t:"Truyện “Cacao ở London”", p:"Theo chân Cacao qua 5 chương ở London, vừa đọc truyện vừa nhặt câu nói đời thường."},
  {id:"wordle",  e:"🟩",  href:"/game/wordle",   c:["#5F7A4C","#2F4A3A"], t:"Đoán chữ Cacao", p:"Mỗi ngày một từ 5 chữ cái. Đoán trúng, nhớ luôn nghĩa."},
  {id:"runner",  e:"🏃",  href:"/game/runner",   c:["#C98A45","#9A4E36"], t:"Cacao chạy đua", p:"Chạy, nhảy và chọn đúng từ. Ôn bài mà tim vẫn đập nhanh."},
  {id:"grammar", e:"🎬",  href:"/anim-grammar",  c:["#7A5480","#B8654A"], t:"Ngữ pháp hoạt hình", p:"Xem thì và cấu trúc chuyển động trước mắt, hiểu nhanh hơn đọc bảng công thức."},
  {id:"core",    e:"📗",  href:"/core-words",    c:["#3E7A6B","#6B7152"], t:"1400 từ cốt lõi", p:"Bộ từ nền tảng từ A1 đến B2, chia theo chủ đề để học từng chút một."},
  {id:"ending",  e:"👂",  href:"/pron-ending",   c:["#B8654A","#8A3F55"], t:"Âm cuối & nối âm", p:"Luyện đúng chỗ người Việt hay nuốt âm, để nói rõ và nghe kịp."},
  {id:"gist",    e:"🎧",  href:"/listen-gist",   c:["#3B6478","#43355C"], t:"Nghe ý chính", p:"Không cần bắt từng chữ. Tập nghe cả đoạn và nắm được người ta muốn nói gì."}
];

var cur = null;      /* open sheet state */
var timer = 0, tries = 0;

function reduced(){ try{ return matchMedia("(prefers-reduced-motion: reduce)").matches; }catch(e){ return false; } }
function isHome(){ var h = location.hash; return h === "" || h === "#" || h === "#/"; }
function seen(){ return !!(A.state && A.state.flags && A.state.flags.spot === SPOT_VER); }
function markSeen(){ try{ A.state.flags = A.state.flags || {}; A.state.flags.spot = SPOT_VER; if (A.save) A.save(); }catch(e){} }
function eligible(){ return !!(A.state && A.state.profile && A.state.profile.onboarded) && !seen() && isHome(); }
function blocked(){
  if (document.hidden) return true;
  if (document.body.classList.contains("intro-open")) return true;
  return !!document.querySelector(BLOCKERS);
}
function homeReady(){ var v = document.getElementById("view"); return !!(v && v.querySelector("#tourPlan, :scope > .hero")); }

function schedule(ms){
  clearTimeout(timer);
  timer = setTimeout(function(){
    try{
      if (cur || !eligible()) return;
      tries++;
      /* let the daily Cacao note (extras.js) go first, but do not wait for it forever */
      var noteDue = false;
      try{ noteDue = A.state.flags.note !== A.ymd() && tries <= 3; }catch(e){}
      if (noteDue || !homeReady() || blocked()){ if (tries < 80) schedule(RETRY); return; }
      open();
    }catch(e){}
  }, ms);
}

function css(){
  if (document.getElementById("spot-style")) return;
  var s = document.createElement("style"); s.id = "spot-style";
  s.textContent = [
  ".spot-ov{position:fixed;inset:0;z-index:140;display:flex;align-items:flex-end;justify-content:center}",
  ".spot-ov *{box-sizing:border-box}",
  ".spot-back{position:absolute;inset:0;background:rgba(38,22,12,.46);-webkit-backdrop-filter:blur(10px) saturate(1.1);backdrop-filter:blur(10px) saturate(1.1);opacity:0;transition:opacity .35s}",
  "[data-theme=dark] .spot-back{background:rgba(8,5,3,.64)}",
  ".spot-sheet{position:relative;width:100%;max-width:480px;max-height:calc(100vh - 16px);max-height:calc(100dvh - env(safe-area-inset-top) - 12px);overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;",
    "border-radius:32px 32px 0 0;padding:10px 0 calc(env(safe-area-inset-bottom) + 10px);color:var(--ink);background:linear-gradient(180deg,var(--surface-hi),var(--surface));",
    "border:1px solid var(--stroke);border-bottom:0;box-shadow:inset 0 1px 0 var(--stroke-hi),0 -24px 70px -24px rgba(30,15,5,.6);transform:translateY(105%);transition:transform .62s cubic-bezier(.22,1.22,.36,1);outline:none}",
  ".spot-ov.in .spot-back{opacity:1}.spot-ov.in .spot-sheet{transform:none}",
  ".spot-ov.out .spot-sheet{transition:transform .26s ease-in}.spot-ov.out{pointer-events:none}",
  ".spot-grab{width:40px;height:5px;border-radius:9px;background:var(--ink3);opacity:.35;margin:0 auto 8px}",
  ".spot-top{display:flex;align-items:center;justify-content:space-between;padding:0 14px 8px 20px}",
  ".spot-kicker{margin:0;font-size:13px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--accent2)}",
  ".spot-x{width:40px;height:40px;border:0;border-radius:50%;background:rgba(128,110,90,.14);color:var(--ink2);font-size:16px;line-height:1;cursor:pointer}",
  ".spot-vp{overflow:hidden;touch-action:pan-y;cursor:grab;user-select:none;-webkit-user-select:none}.spot-vp.drag{cursor:grabbing}",
  ".spot-track{display:flex;transition:transform .55s cubic-bezier(.22,1,.36,1);will-change:transform}.spot-vp.drag .spot-track,.spot-vp.drag .spot-slide *{transition:none}",
  ".spot-slide{flex:0 0 100%;min-width:0;display:flex;flex-direction:column;padding:0 16px 18px;text-align:center}",
  ".spot-stage{position:relative;overflow:hidden;isolation:isolate;border-radius:26px;height:clamp(150px,34vh,252px);color:#fff;",
    "background:radial-gradient(120% 90% at 15% 0%,rgba(255,255,255,.34),transparent 55%),linear-gradient(150deg,var(--a),var(--b));box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 18px 30px -20px var(--b)}",
  "[data-theme=dark] .spot-stage{filter:saturate(.9) brightness(.92)}",
  ".spot-par{position:absolute;inset:0;transform:translate3d(calc(var(--p,0) * var(--d,40px)),0,0);transition:transform .7s cubic-bezier(.22,1,.36,1),opacity .5s;pointer-events:none}",
  ".spot-hero{display:flex;align-items:center;justify-content:center}",
  ".spot-big{display:block;font-size:92px;line-height:1;filter:drop-shadow(0 16px 14px rgba(20,8,0,.38));opacity:0;transform:translateY(22px) scale(.6) rotate(-10deg);transition:transform .7s cubic-bezier(.3,1.6,.5,1),opacity .3s}",
  ".spot-big img{display:block;width:clamp(84px,16vh,124px);height:auto;aspect-ratio:1;margin:0}",
  ".spot-slide.on .spot-big{opacity:1;transform:none}.spot-slide.on .spot-big>*{animation:spotBob 3.6s ease-in-out infinite}",
  ".spot-ring{position:absolute;left:50%;top:50%;width:190px;height:190px;margin:-95px 0 0 -95px;border-radius:50%;border:1.5px solid rgba(255,255,255,.22)}",
  ".spot-ring+.spot-ring{width:290px;height:290px;margin:-145px 0 0 -145px;border-style:dashed;opacity:.7}",
  ".spot-slide.on .spot-ring+.spot-ring{animation:spotSpin 40s linear infinite}",
  ".spot-fx{position:absolute;inset:0}.spot-fx i,.spot-fx b,.spot-fx svg{position:absolute;font-style:normal}",
  /* london: skyline and clouds */
  ".spot-fx svg.sky{left:0;bottom:-2px;width:100%;height:46%;fill:rgba(20,16,38,.42)}",
  ".spot-fx .cloud{width:74px;height:22px;border-radius:30px;background:rgba(255,255,255,.3);left:8%;top:18%}.spot-fx .cloud+.cloud{left:66%;top:34%;width:56px;height:16px;animation-delay:-3s}",
  ".spot-slide.on .cloud{animation:spotDrift 7s ease-in-out infinite alternate}",
  /* wordle: tiles */
  ".spot-fx .tiles{position:absolute;left:0;right:0;bottom:14px;display:flex;gap:6px;justify-content:center}.spot-fx .tiles b{position:static;width:32px;height:32px;display:grid;place-items:center;border-radius:8px;font-size:17px;font-weight:800;background:rgba(255,255,255,.2);border:1px solid rgba(255,255,255,.4)}",
  ".spot-fx .tiles b.g{background:#8DB56A;border-color:#B9DA9A}.spot-fx .tiles b.y{background:#D9A93A;border-color:#F0CE78}",
  ".spot-slide.on .tiles b{animation:spotFlip 4.2s ease-in-out infinite;animation-delay:calc(var(--i) * .14s)}",
  /* runner: road and speed lines */
  ".spot-fx .sp-road{left:-48px;right:-48px;bottom:26px;height:5px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.75) 0 26px,transparent 26px 48px)}",
  ".spot-fx .spd{height:3px;width:52px;border-radius:3px;left:9%;top:34%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.8))}.spot-fx .spd:nth-of-type(2){left:3%;top:52%;width:70px;animation-delay:-.3s}.spot-fx .spd:nth-of-type(3){left:14%;top:68%;width:40px;animation-delay:-.6s}",
  ".spot-slide.on .sp-road{animation:spotRoad .55s linear infinite}.spot-slide.on .spd{animation:spotSpeed .9s linear infinite}",
  /* grammar: timeline */
  ".spot-fx .line{left:10%;right:10%;bottom:30px;height:3px;border-radius:3px;background:rgba(255,255,255,.4)}",
  ".spot-fx .pt{bottom:25px;width:13px;height:13px;margin-left:-6px;border-radius:50%;background:#fff}.spot-fx .sp-lb{bottom:6px;width:70px;margin-left:-35px;font-size:11px;font-weight:700;text-align:center;opacity:.9}",
  ".spot-fx .run{bottom:24px;left:18%;width:15px;height:15px;margin-left:-7px;border-radius:50%;background:#FFD36B;box-shadow:0 0 0 6px rgba(255,211,107,.3)}",
  ".spot-slide.on .run{animation:spotRun 3.4s ease-in-out infinite}",
  /* core words + endings: floating chips */
  ".spot-fx .sp-w{padding:6px 11px;border-radius:12px;font-size:13px;font-weight:700;background:rgba(255,255,255,.2);border:1px solid rgba(255,255,255,.34)}",
  ".spot-fx .sp-w:nth-of-type(1){left:7%;top:14%}.spot-fx .sp-w:nth-of-type(2){right:7%;top:20%;animation-delay:-1.1s}.spot-fx .sp-w:nth-of-type(3){left:10%;bottom:16%;animation-delay:-2.2s}.spot-fx .sp-w:nth-of-type(4){right:9%;bottom:12%;animation-delay:-3s}",
  ".spot-slide.on .sp-w{animation-name:spotBob;animation-duration:4s;animation-timing-function:ease-in-out;animation-iteration-count:infinite}",
  /* listening: equalizer */
  ".spot-fx .eq{position:absolute;left:0;right:0;bottom:12px;height:44px;display:flex;gap:5px;align-items:flex-end;justify-content:center}.spot-fx .eq b{position:static;width:6px;height:100%;border-radius:6px;background:rgba(255,255,255,.62);transform-origin:bottom;transform:scaleY(var(--h))}",
  ".spot-slide.on .eq b{animation:spotEq 1.1s ease-in-out infinite alternate;animation-delay:calc(var(--i) * -.17s)}",
  ".spot-h{margin:16px 4px 6px;font-size:23px;line-height:1.22;font-weight:800;letter-spacing:-.01em;color:var(--ink)}",
  ".spot-p{margin:0 auto 14px;max-width:34ch;min-height:3em;flex:1;font-size:15px;line-height:1.5;color:var(--ink2);text-wrap:balance}",
  ".spot-h,.spot-p{transform:translate3d(calc(var(--p,0) * 46px),0,0);transition:transform .65s cubic-bezier(.22,1,.36,1),opacity .45s;opacity:0}",
  ".spot-slide.on .spot-h,.spot-slide.on .spot-p{opacity:1}",
  ".spot-ov .spot-try{width:100%;min-height:50px;font-size:16px;font-weight:700}",
  ".spot-nav{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:0 16px}",
  ".spot-arrow{flex:none;width:44px;height:44px;border-radius:50%;border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font-size:20px;line-height:1;cursor:pointer;transition:opacity .2s,transform .2s}",
  ".spot-arrow:active{transform:scale(.92)}.spot-arrow:disabled{opacity:.3;cursor:default}",
  ".spot-dots{display:flex;justify-content:center}.spot-dot{width:22px;height:32px;padding:0;border:0;background:none;cursor:pointer;display:grid;place-items:center}",
  ".spot-dot::before{content:'';width:7px;height:7px;border-radius:9px;background:var(--ink3);opacity:.4;transition:transform .35s cubic-bezier(.3,1.5,.5,1),opacity .3s}",
  ".spot-dot[aria-current=step]::before{opacity:1;background:var(--accent);transform:scale(1.55)}",
  ".spot-later{display:block;margin:2px auto 0;min-height:44px;padding:0 24px;border:0;background:none;color:var(--ink2);font:600 14px/1 var(--font,inherit);cursor:pointer}",
  ".spot-ov button:focus-visible{outline:2px solid var(--accent);outline-offset:2px}",
  ".spot-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}",
  ".spot-pill{display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:0 15px;border-radius:999px;border:1px solid rgba(255,245,230,.4);cursor:pointer;font:700 13.5px/1 var(--font,inherit);color:#FFF6EE;background:linear-gradient(120deg,#A9781F,#A9495F);box-shadow:0 10px 20px -12px rgba(120,50,30,.8)}",
  "@media (min-width:640px){.spot-ov{align-items:center;padding:20px}.spot-sheet{border-radius:32px;border-bottom:1px solid var(--stroke);max-height:calc(100vh - 40px);transform:translateY(46px) scale(.9);opacity:0;transition:transform .55s cubic-bezier(.3,1.45,.5,1),opacity .25s}.spot-ov.in .spot-sheet{opacity:1}.spot-ov.out .spot-sheet{transition:transform .22s ease-in,opacity .22s}.spot-grab{display:none}.spot-sheet{padding-top:16px}}",
  "@media (max-height:620px){.spot-h{margin-top:10px;font-size:20px}.spot-p{margin-bottom:8px}.spot-big{font-size:68px}}",
  "@keyframes spotBob{0%,100%{transform:translateY(-5px)}50%{transform:translateY(5px)}}",
  "@keyframes spotSpin{to{transform:rotate(360deg)}}",
  "@keyframes spotDrift{from{transform:translateX(-10px)}to{transform:translateX(18px)}}",
  "@keyframes spotFlip{0%,70%,100%{transform:none}78%{transform:rotateX(90deg)}86%{transform:translateY(-5px)}}",
  "@keyframes spotRoad{to{transform:translateX(-48px)}}",
  "@keyframes spotSpeed{0%{transform:translateX(34px);opacity:0}30%{opacity:1}100%{transform:translateX(-40px);opacity:0}}",
  "@keyframes spotRun{0%,10%{transform:translateX(0)}90%,100%{transform:translateX(var(--run,240px))}}",
  "@keyframes spotEq{from{transform:scaleY(.18)}to{transform:scaleY(1)}}",
  "@media (prefers-reduced-motion:reduce){.spot-ov *{animation:none!important;transition:none!important}.spot-par,.spot-h,.spot-p{transform:none!important}}"
  ].join("");
  document.head.appendChild(s);
}

function chips(list){ return list.map(function(w){ return '<i class="sp-w">' + w + "</i>"; }).join(""); }
function fx(id){
  if (id === "london") return '<i class="cloud"></i><i class="cloud"></i><svg class="sky" viewBox="0 0 400 100" preserveAspectRatio="none"><path d="M0 100V72h26V56h18v16h20V44h6V22l8-18 8 18v22h6v56h22V66h30V52l20-14 20 14v14h24V78h30V40h8l4-14 4 14h8v38h22V62h34v14h20V58h26v22h36v20z"/></svg>';
  if (id === "wordle") return '<span class="tiles">' + ["C","A","C","A","O"].map(function(l, i){ return '<b class="' + ["g","","y","g","g"][i] + '" style="--i:' + i + '">' + l + "</b>"; }).join("") + "</span>";
  if (id === "runner") return '<i class="spd"></i><i class="spd"></i><i class="spd"></i><i class="sp-road"></i>';
  if (id === "grammar") return '<i class="line"></i><i class="pt" style="left:18%"></i><i class="pt" style="left:50%"></i><i class="pt" style="left:82%"></i><i class="run"></i><i class="sp-lb" style="left:18%">Past</i><i class="sp-lb" style="left:50%">Now</i><i class="sp-lb" style="left:82%">Future</i>';
  if (id === "core") return chips(["apple · A1","journey · A2","improve · B1","achieve · B2"]);
  if (id === "ending") return chips(["/t/ cat","/s/ rice","look‿at","/d/ road"]);
  var h = "", hs = [.4,.7,.5,.9,.6,1,.55,.8,.35,.65,.95,.45,.7,.5,.3];
  for (var i = 0; i < hs.length; i++) h += '<b style="--i:' + i + ";--h:" + hs[i] + '"></b>';
  return '<span class="eq">' + h + "</span>";
}
function hero(g){
  try{ if (window.Art && window.Art.slug(g)) return window.Art.img(g, 124).replace('loading="lazy"', ""); }catch(e){}
  return "<span aria-hidden=\"true\">" + g + "</span>";
}
function slideHTML(s, i){
  return '<div class="spot-slide" role="group" aria-roledescription="slide" aria-label="' + (i + 1) + " / " + SLIDES.length + '">'
    + '<div class="spot-stage" aria-hidden="true" style="--a:' + s.c[0] + ";--b:" + s.c[1] + '">'
    + '<div class="spot-par" style="--d:24px"><i class="spot-ring"></i><i class="spot-ring"></i></div>'
    + '<div class="spot-par no-art" style="--d:-60px"><div class="spot-fx">' + fx(s.id) + "</div></div>"
    + '<div class="spot-par spot-hero" style="--d:110px"><span class="spot-big">' + hero(s.e) + "</span></div></div>"
    + '<h2 class="spot-h">' + s.t + '</h2><p class="spot-p">' + s.p + "</p>"
    + '<button type="button" class="btn primary spot-try" data-go="' + s.href + '" aria-label="Thử ngay: ' + s.t + '">Thử ngay →</button></div>';
}

function open(){
  try{
    if (cur) return true;
    css();
    var root = document.createElement("div"); root.className = "spot-ov";
    root.innerHTML = '<div class="spot-back"></div>'
      + '<section class="spot-sheet" role="dialog" aria-modal="true" aria-label="Có gì mới ở Cacao" tabindex="-1">'
      + '<div class="spot-grab" aria-hidden="true"></div>'
      + '<div class="spot-top"><p class="spot-kicker">✨ Có gì mới</p><button type="button" class="spot-x" aria-label="Đóng">✕</button></div>'
      + '<div class="spot-vp" aria-roledescription="carousel"><div class="spot-track">' + SLIDES.map(slideHTML).join("") + "</div></div>"
      + '<div class="spot-nav"><button type="button" class="spot-arrow" data-step="-1" aria-label="Tính năng trước">‹</button><div class="spot-dots">'
      + SLIDES.map(function(s, i){ return '<button type="button" class="spot-dot" data-i="' + i + '" aria-label="Tính năng ' + (i + 1) + ": " + s.t + '"></button>'; }).join("")
      + '</div><button type="button" class="spot-arrow" data-step="1" aria-label="Tính năng tiếp theo">›</button></div>'
      + '<button type="button" class="spot-later">Để sau</button><span class="spot-sr" aria-live="polite"></span></section>';

    var sheet = root.querySelector(".spot-sheet"), vp = root.querySelector(".spot-vp"), track = root.querySelector(".spot-track");
    var st = cur = { root:root, i:0, prevFocus:document.activeElement, inerted:[], overflow:document.body.style.overflow };
    document.body.appendChild(root);
    var slides = root.querySelectorAll(".spot-slide"), dots = root.querySelectorAll(".spot-dot"), arrows = root.querySelectorAll(".spot-arrow");

    function place(frac){ /* frac: live drag offset in slide widths */
      track.style.transform = "translate3d(" + ((frac || 0) - st.i) * 100 + "%,0,0)";
      for (var k = 0; k < slides.length; k++) slides[k].style.setProperty("--p", Math.max(-1, Math.min(1, k - st.i + (frac || 0))));
    }
    function go(i, silent){
      i = Math.max(0, Math.min(SLIDES.length - 1, i));
      var hadFocus = slides[st.i].contains(document.activeElement);
      st.i = i; place(0);
      for (var k = 0; k < slides.length; k++){
        var on = k === i;
        slides[k].classList.toggle("on", on);
        if (on){ slides[k].removeAttribute("inert"); slides[k].removeAttribute("aria-hidden"); dots[k].setAttribute("aria-current", "step"); }
        else { slides[k].setAttribute("inert", ""); slides[k].setAttribute("aria-hidden", "true"); dots[k].removeAttribute("aria-current"); }
      }
      var run = slides[i].querySelector(".spot-stage"); run.style.setProperty("--run", Math.round(run.clientWidth * .64) + "px");
      var a = document.activeElement;
      arrows[0].disabled = i === 0; arrows[1].disabled = i === SLIDES.length - 1;
      if (hadFocus || (a && a.disabled)) sheet.focus({preventScroll:true});
      if (!silent) root.querySelector(".spot-sr").textContent = (i + 1) + " / " + SLIDES.length + ": " + SLIDES[i].t;
    }

    /* swipe / drag */
    var drag = null, swallow = false;
    vp.addEventListener("pointerdown", function(e){ if (e.button) return; swallow = false; drag = {x:e.clientX, y:e.clientY, t:e.timeStamp, id:e.pointerId, on:false, dx:0}; });
    vp.addEventListener("pointermove", function(e){
      if (!drag || e.pointerId !== drag.id) return;
      var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.on){
        if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy)) return;
        drag.on = true; vp.classList.add("drag"); try{ vp.setPointerCapture(e.pointerId); }catch(err){}
      }
      if ((st.i === 0 && dx > 0) || (st.i === SLIDES.length - 1 && dx < 0)) dx *= .3;
      drag.dx = dx; place(dx / (vp.clientWidth || 1));
    });
    function end(e){
      if (!drag || e.pointerId !== drag.id) return;
      var d = drag; drag = null; if (!d.on) return;
      vp.classList.remove("drag"); swallow = true;
      var flick = Math.abs(d.dx) > 30 && Math.abs(d.dx) / Math.max(1, e.timeStamp - d.t) > .4;
      go(e.type !== "pointercancel" && (flick || Math.abs(d.dx) > vp.clientWidth * .22) ? st.i + (d.dx < 0 ? 1 : -1) : st.i);
    }
    vp.addEventListener("pointerup", end); vp.addEventListener("pointercancel", end);
    vp.addEventListener("click", function(e){ if (swallow){ swallow = false; e.preventDefault(); e.stopPropagation(); } }, true);
    /* focusing an off-screen control must never scroll the carousel */
    vp.addEventListener("scroll", function(){ vp.scrollLeft = 0; });

    root.addEventListener("click", function(e){
      try{
        var t = e.target.closest ? e.target.closest("button,.spot-back") : null; if (!t) return;
        if (t.classList.contains("spot-try")){ var href = t.getAttribute("data-go"); close(true); if (A.go) A.go(href); else location.hash = "#" + href; }
        else if (t.classList.contains("spot-arrow")) go(st.i + Number(t.getAttribute("data-step")));
        else if (t.classList.contains("spot-dot")) go(Number(t.getAttribute("data-i")));
        else close();
      }catch(err){ close(); }
    });

    st.key = function(e){
      try{
        if (e.key === "Escape"){ e.preventDefault(); e.stopPropagation(); close(); }
        else if (e.key === "ArrowRight"){ e.preventDefault(); go(st.i + 1); }
        else if (e.key === "ArrowLeft"){ e.preventDefault(); go(st.i - 1); }
        else if (e.key === "Tab"){
          var f = Array.prototype.filter.call(sheet.querySelectorAll("button"), function(b){ return !b.disabled && !b.closest("[inert]"); });
          if (!f.length) return;
          var n = f.indexOf(document.activeElement);
          if (e.shiftKey ? n <= 0 : (n < 0 || n === f.length - 1)){ e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); }
        }
      }catch(err){}
    };
    document.addEventListener("keydown", st.key, true);

    Array.prototype.forEach.call(document.querySelectorAll("body > .app, body > .tabbar, body > .skip"), function(n){ if (!n.hasAttribute("inert")){ n.setAttribute("inert", ""); st.inerted.push(n); } });
    document.body.style.overflow = "hidden";
    place(0);
    void root.offsetWidth;
    root.classList.add("in");
    go(0, true);
    sheet.focus({preventScroll:true});
    return true;
  }catch(e){ try{ teardown(true); }catch(x){} return false; }
}

/* removes listeners and locks; the node fades out unless now === true */
function teardown(now, keepFocus){
  var st = cur; if (!st) return; cur = null;
  if (st.key) document.removeEventListener("keydown", st.key, true);
  st.inerted.forEach(function(n){ n.removeAttribute("inert"); });
  document.body.style.overflow = st.overflow;
  if (!keepFocus){ try{ if (st.prevFocus && st.prevFocus.isConnected && st.prevFocus !== document.body) st.prevFocus.focus({preventScroll:true}); }catch(e){} }
  var r = st.root;
  if (now || reduced()){ r.remove(); return; }
  r.classList.add("out"); r.classList.remove("in");
  r.querySelector(".spot-sheet").removeAttribute("aria-modal");
  setTimeout(function(){ r.remove(); }, 320);
}
/* every way of closing counts as seen; "now" is used when leaving for another page */
function close(leaving){ try{ markSeen(); teardown(!!leaving, !!leaving); }catch(e){} }

function pill(){
  try{
    css();
    var b = document.createElement("button"); b.type = "button"; b.className = "spot-pill"; b.textContent = "✨ Có gì mới";
    b.onclick = function(){ open(); };
    return b;
  }catch(e){ return null; }
}

window.Spotlight = { open:open, close:function(){ close(); }, pill:pill, version:SPOT_VER };

addEventListener("hashchange", function(){
  try{
    if (cur) close(true);
    clearTimeout(timer); tries = 0;
    if (isHome()) schedule(FIRST_DELAY);
  }catch(e){}
});
if (document.readyState === "complete") schedule(FIRST_DELAY);
else addEventListener("load", function(){ schedule(FIRST_DELAY); });
}catch(e){}
})();
