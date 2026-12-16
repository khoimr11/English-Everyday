/* Cacao English - home entry card "Hôm nay học gì?". No route. Inserts #htCard after the hero on the home view. */
(function(){
"use strict";
try{
var A = window.App; if (!A) return;
var esc = A.esc || function(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); };
function today(){ try{ return A.ymd(); }catch(e){ return new Date().toISOString().slice(0,10); } }

if (!document.getElementById("ht-style")){
  var s = document.createElement("style"); s.id = "ht-style";
  s.textContent = "#htCard{position:relative;box-sizing:border-box;max-width:100%;margin:14px 0 0;padding:14px 40px 14px 16px;border-radius:20px;border:1px solid rgba(128,128,128,.22);background:rgba(255,255,255,.62);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);color:var(--ink,#222);overflow:hidden}"
  + "[data-theme=dark] .ht-go{color:#fff}[data-theme=dark] #htCard{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.14);color:var(--ink,#eee)}"
  + "#htCard *{box-sizing:border-box}#htCard .ht-k{font-size:12px;font-weight:700;letter-spacing:.04em;opacity:.7;margin:0 0 6px}"
  + "#htCard .ht-t{display:block;font-size:17px;font-weight:700;line-height:1.25;overflow-wrap:anywhere}"
  + "#htCard .ht-r{display:block;margin-top:3px;font-size:13.5px;line-height:1.35;opacity:.75;overflow-wrap:anywhere}"
  + "#htCard .ht-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;margin-top:12px}"
  + "#htCard .ht-go{display:inline-flex;align-items:center;justify-content:center;min-height:40px;padding:0 18px;border-radius:999px;background:var(--accent,#c2663f);color:#fff;font-weight:700;font-size:14px;text-decoration:none}"
  + "#htCard .ht-more{font-size:13.5px;color:var(--accent2,var(--accent,#c2663f));text-decoration:underline;padding:8px 2px}"
  + "#htCard .ht-x{position:absolute;top:6px;right:6px;width:32px;height:32px;border:0;border-radius:50%;background:transparent;color:inherit;opacity:.55;font-size:15px;line-height:1;cursor:pointer}"
  + "#htCard .ht-x:hover{opacity:1;background:rgba(128,128,128,.18)}";
  document.head.appendChild(s);
}

function isHome(){ var h = location.hash; return h === "" || h === "#" || h === "#/" || h === "#/today"; }

function top(){
  var st = A.state || {}, r = null;
  try{ if (typeof A._todayPick === "function"){ r = A._todayPick(); if (r && r.list && r.list[0]) return r.list[0]; } }catch(e){}
  var prof = st.profile || {}, goal = Math.max(1, +prof.goalMin || 30);
  var rec = (st.days || {})[today()] || {}, min = Math.round((+rec.sec || 0) / 60);
  var due = 0; try{ due = A.SRS.due().length; }catch(e){}
  if (due > 0) return {e:"🧠", title:"Ôn " + due + " thẻ đến hạn", why:"Ôn đúng lúc sắp quên thì nhớ lâu hơn.", href:"/review"};
  if (min < goal) return {e:"⏱️", title:"Học thêm 5 phút", why:"Còn " + (goal - min) + " phút nữa là đạt mục tiêu hôm nay.", href:"/smart"};
  var mix = false; try{ mix = !!(st.flags && st.flags.dailyMix && st.flags.dailyMix[today()]); }catch(e){}
  if (!mix) return {e:"🎲", title:"Bài trộn hôm nay", why:"Một bộ bài ngắn, trộn đủ kỹ năng.", href:"/daily-mix"};
  return {e:"🧭", title:"Xem gợi ý cho hôm nay", why:"Bạn đã đạt mục tiêu. Chọn thêm một hoạt động nhẹ.", href:"/today-pick"};
}

var busy = false, obs = null;
function ensure(){
  if (busy) return; busy = true;
  try{
    var v = A.view ? A.view() : document.getElementById("view");
    if (!v) return;
    var ex = document.getElementById("htCard");
    if (!isHome() || (A.state && A.state.flags && A.state.flags.homeTodayHide === today())){ if (ex) ex.remove(); return; }
    var hero = v.querySelector(":scope > .hero"); if (!hero || !v.querySelector("#tourPlan")) return;
    if (ex && ex.previousElementSibling === hero && v.contains(ex)) return;
    if (obs) obs.disconnect();
    try{
      document.querySelectorAll("#htCard").forEach(function(n){ n.remove(); });
      var t = top();
      var d = document.createElement("section"); d.id = "htCard";
      d.innerHTML = '<p class="ht-k">🧭 Hôm nay học gì?</p><span class="ht-t">' + esc(t.e || "") + " " + esc(t.title) + '</span><span class="ht-r">' + esc(t.why || "") + '</span>'
        + '<div class="ht-row"><a class="ht-go" href="#' + esc(t.href) + '">Bắt đầu</a><a class="ht-more" href="#/today-pick">Xem 3 gợi ý</a></div>'
        + '<button type="button" class="ht-x" aria-label="Ẩn hôm nay" title="Ẩn hôm nay">✕</button>';
      d.querySelector(".ht-x").onclick = function(){
        try{ A.state.flags = A.state.flags || {}; A.state.flags.homeTodayHide = today(); A.save && A.save(); }catch(e){}
        d.remove();
      };
      hero.insertAdjacentElement("afterend", d);
    } finally { attach(); }
  }catch(e){} finally { busy = false; }
}
function attach(){
  try{
    var v = A.view ? A.view() : document.getElementById("view"); if (!v) return;
    if (!obs) obs = new MutationObserver(function(){ requestAnimationFrame(ensure); });
    obs.observe(v, {childList:true});
  }catch(e){}
}
attach();
addEventListener("hashchange", function(){ requestAnimationFrame(function(){ requestAnimationFrame(ensure); }); });
if (document.readyState !== "loading") requestAnimationFrame(ensure); else addEventListener("DOMContentLoaded", function(){ requestAnimationFrame(ensure); });
}catch(e){}
})();
