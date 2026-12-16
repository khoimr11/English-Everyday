/* Cacao English - "Hôm nay học gì?" smart daily picker. Route: /today-pick. Read-only apart from flags.todayPickSeen. */
(function(){
"use strict";
var A = window.App; if (!A || !A.route) return;
var esc = A.esc || function(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); };

if (!document.getElementById("tp-style")){
  var s = document.createElement("style"); s.id = "tp-style";
  s.textContent = ".tp{max-width:640px;margin:0 auto;overflow-x:hidden}.tp *{box-sizing:border-box}"
  + ".tp-head{display:flex;align-items:center;gap:16px;margin:4px 0 16px}.tp-head h1{font-size:clamp(24px,6vw,34px);margin:0 0 4px;font-weight:800}.tp-head p{margin:0;color:var(--muted,var(--ink2));font-size:14px}"
  + ".tp-ring{position:relative;flex:none;width:84px;height:84px}.tp-ring svg{width:84px;height:84px;transform:rotate(-90deg)}.tp-ring circle{fill:none;stroke-width:9;stroke-linecap:round}"
  + ".tp-ring .bg{stroke:var(--ink3,rgba(128,128,128,.3));opacity:.35}.tp-ring .fg{stroke:var(--accent,#c2663f);transition:stroke-dashoffset .6s}"
  + ".tp-ring b{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:17px;line-height:1.1;color:var(--ink)}.tp-ring b small{font-size:10px;font-weight:500;color:var(--ink3)}"
  + ".tp-card{display:flex;gap:14px;align-items:flex-start;padding:16px;margin:0 0 12px;border-radius:20px;color:var(--ink);text-decoration:none;border:1px solid rgba(128,128,128,.22);background:rgba(255,255,255,.35);backdrop-filter:blur(8px)}"
  + "[data-theme=dark] .tp-card{background:rgba(255,255,255,.06)}[data-theme=dark] .tp-go{color:#fff}.tp-card .e{font-size:30px;line-height:1;flex:none;width:44px;height:44px;display:flex;align-items:center;justify-content:center;border-radius:14px;background:rgba(128,128,128,.14)}"
  + ".tp-card .t{min-width:0;flex:1}.tp-card b{display:block;font-size:17px;line-height:1.25;overflow-wrap:anywhere}.tp-card span.r{display:block;margin-top:3px;font-size:13.5px;color:var(--ink2);overflow-wrap:anywhere}"
  + ".tp-card.first{flex-wrap:wrap;border-color:var(--accent,#c2663f);box-shadow:0 6px 24px rgba(194,102,63,.18)}.tp-card.first b{font-size:20px}.tp-card .tp-go{flex:1 0 100%;margin-top:6px;display:block;text-align:center;padding:13px 16px;border-radius:14px;background:var(--accent,#c2663f);color:var(--accent-ink,#fff);font-weight:700;font-size:16px}"
  + ".tp-n{position:static;font-size:11px;font-weight:700;color:var(--ink3);text-transform:uppercase;letter-spacing:.06em;margin-bottom:2px;display:block}"
  + ".tp-more{display:block;margin:6px auto 18px;background:none;border:0;color:var(--accent2,var(--accent));font:inherit;font-size:14px;text-decoration:underline;padding:10px;cursor:pointer}.tp-empty{padding:18px;text-align:center;color:var(--ink2)}";
  document.head.appendChild(s);
}

function safe(fn, dflt){ try{ var r = fn(); return r == null ? dflt : r; }catch(e){ return dflt; } }
var DAY = 864e5;
function dayKey(off){ var d = new Date(Date.now() - off * DAY); return safe(function(){ return A.ymd(d); }, d.toISOString().slice(0,10)); }

var SKILLS = {
  listening:{ name:"Nghe", e:"🎧", href:"/dictation", parts:["listen"], extras:["sound"] },
  speaking:{ name:"Nói", e:"🎙️", href:"/speak-role", parts:["speak"], extras:["dialog","fluency","travel","chat"] },
  reading:{ name:"Đọc", e:"📖", href:"/library", parts:["read"], extras:["read"] },
  writing:{ name:"Viết", e:"✍️", href:"/writecheck", parts:["write"], extras:["write"] }
};
var SK_KEYS = ["listening","speaking","reading","writing"];

function weekCounts(days){
  var c = {listening:0,speaking:0,reading:0,writing:0}, any = 0;
  for (var i = 0; i < 7; i++){
    var r = days[dayKey(i)]; if (!r) continue;
    var parts = Array.isArray(r.parts) ? r.parts : [], extras = Array.isArray(r.extras) ? r.extras : [];
    SK_KEYS.forEach(function(k){
      var sk = SKILLS[k];
      parts.forEach(function(p){ if (sk.parts.indexOf(String(p).split(":")[1]) >= 0){ c[k]++; any++; } });
      extras.forEach(function(x){ if (sk.extras.indexOf(x) >= 0){ c[k]++; any++; } });
    });
  }
  return {c:c, any:any};
}

function buildCandidates(){
  var st = A.state || {}, days = st.days || {}, flags = st.flags || {}, prof = st.profile || {};
  var goal = Math.max(1, +prof.goalMin || 30);
  var today = days[dayKey(0)] || {};
  var min = Math.round((+today.sec || 0) / 60);
  var out = [];
  function add(id, pri, e, title, why, href){ out.push({id:id, pri:pri, e:e, title:title, why:why, href:href}); }

  var due = safe(function(){ return A.SRS.due().length; }, 0);
  if (due > 0) add("srs", due >= 30 ? 100 : due >= 15 ? 90 : due >= 5 ? 75 : 60, "🧠", "Ôn " + due + " thẻ đến hạn",
    due >= 15 ? "Thẻ đang dồn lại. Ôn ngay để không quên." : "Ôn đúng lúc sắp quên thì nhớ lâu hơn.", "/review");

  if (min < goal){
    var left = goal - min;
    add("goal", min === 0 ? 85 : 70, "⏱️", min === 0 ? "Khởi động 5 phút" : "Thêm 5 phút nữa",
      min === 0 ? "Hôm nay chưa học phút nào. Chỉ cần 5 phút để bắt đầu." : "Còn " + left + " phút nữa là đạt mục tiêu hôm nay.", "/smart");
  }

  var mixDone = safe(function(){ return !!(flags.dailyMix && flags.dailyMix[dayKey(0)]); }, false);
  if (!mixDone) add("mix", 80, "🎲", "Bài trộn hôm nay", "Một bộ bài ngắn, trộn đủ kỹ năng. Hôm nay chưa làm.", "/daily-mix");

  var wk = weekCounts(days), weak, why;
  if (wk.any > 0){
    weak = SK_KEYS.slice().sort(function(a, b){ return wk.c[a] - wk.c[b]; })[0];
    why = "7 ngày qua bạn luyện " + SKILLS[weak].name.toLowerCase() + " ít nhất (" + wk.c[weak] + " lần).";
  } else {
    weak = SK_KEYS[new Date().getDay() % 4];
    why = "Hôm nay thử luyện " + SKILLS[weak].name.toLowerCase() + " để cân bằng các kỹ năng.";
  }
  add("weak", 72, SKILLS[weak].e, "Luyện " + SKILLS[weak].name.toLowerCase(), why, SKILLS[weak].href);

  safe(function(){
    var lib = window.LIBRARY; if (!Array.isArray(lib) || !lib.length) return;
    var read = st.library || {}, lvl = prof.level || "A1";
    var order = ["A1","A2","A2+","B1","B1+","B2","C1"], li = Math.max(0, order.indexOf(lvl));
    var unread = lib.filter(function(r){ return r && r.id != null && read[r.id] == null; });
    var pick = unread.filter(function(r){ return r.level === lvl; })[0]
      || unread.slice().sort(function(a, b){ return Math.abs(order.indexOf(a.level) - li) - Math.abs(order.indexOf(b.level) - li); })[0];
    if (pick) add("read", 60, "📖", "Đọc: " + pick.title, "Bài chưa đọc, trình độ " + (pick.level || lvl) + ".", "/read/" + pick.id);
  }, 0);

  safe(function(){
    var keys = ["storyOffice","storyOffice2","storyOffice3","storyOffice4","storyOffice5","storyOffice6","storyOffice7","storyOffice8","storyOffice9","storyOffice10"];
    for (var i = 0; i < keys.length; i++){
      var tot = i < 3 ? 5 : 8, p = +flags[keys[i]] || 0, prev = i === 0 ? 5 : (+flags[keys[i-1]] || 0);
      if (prev >= 5 && p < tot){
        add("story", p > 0 ? 68 : 55, "📚", "Truyện Cacao đi làm, chương " + (i + 1),
          p > 0 ? "Đang đọc dở: xong " + p + "/" + tot + " cảnh. Đọc tiếp nhé." : "Chương mới đã mở khóa, " + tot + " cảnh ngắn.", "/story/office" + (i === 0 ? "" : i + 1));
        return;
      }
    }
  }, 0);

  var weekWrite = false;
  for (var d = 0; d < 7; d++){ var r = days[dayKey(d)]; if (r && ((r.extras || []).indexOf("write") >= 0 || (r.parts || []).some(function(p){ return /:write$/.test(p); }))) weekWrite = true; }
  if (!weekWrite) add("write", 65, "✉️", "Luyện viết tuần này", "Tuần này bạn chưa viết bài nào. Thử một email ngắn.", new Date().getDate() % 2 ? "/email-task" : "/writecheck");

  out.sort(function(a, b){ return b.pri - a.pri; });
  return {list:out, min:min, goal:goal};
}

function ring(min, goal){
  var pct = Math.min(1, min / goal), C = 2 * Math.PI * 36;
  return '<div class="tp-ring"><svg viewBox="0 0 84 84"><circle class="bg" cx="42" cy="42" r="36"/><circle class="fg" cx="42" cy="42" r="36" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + (C * (1 - pct)).toFixed(1) + '"/></svg><b>' + min + '<small>/ ' + goal + ' phút</small></b></div>';
}
function card(c, i, first){
  return '<a class="tp-card' + (first ? " first" : "") + '" href="#' + esc(c.href) + '"><span class="e">' + c.e + '</span><span class="t"><span class="tp-n">' + (first ? "Nên làm trước" : "Gợi ý " + (i + 1)) + '</span><b>' + esc(c.title) + '</b><span class="r">' + esc(c.why) + '</span></span>' + (first ? '<span class="tp-go">Bắt đầu</span>' : "") + '</a>';
}

A.route(/^\/today-pick$/, function(){
  var v = A.view(); if (!v) return;
  var res;
  try{ res = buildCandidates(); }catch(e){ res = {list:[], min:0, goal:30}; }
  var list = res.list, top = list.slice(0, 3), more = list.slice(3, 6);
  var back = safe(function(){ return A.backLink("/train", "Luyện tập"); }, "");
  var done = res.min >= res.goal;
  v.innerHTML = '<div class="tp">' + back
    + '<div class="tp-head">' + ring(res.min, res.goal) + '<div><h1>Hôm nay học gì?</h1><p>' + (done ? "Bạn đã đạt mục tiêu hôm nay. Học thêm là điểm cộng." : "Cacao chọn sẵn vài việc hợp với bạn lúc này.") + '</p></div></div>'
    + (top.length ? top.map(function(c, i){ return card(c, i, i === 0); }).join("") : '<div class="tp-empty">Hôm nay bạn đã làm đủ rồi. Nghỉ ngơi nhé!</div>')
    + (more.length ? '<button type="button" class="tp-more" id="tpMore">Gợi ý khác</button><div id="tpMoreBox" hidden></div>' : "")
    + '</div>';
  var btn = v.querySelector("#tpMore");
  if (btn) btn.onclick = function(){ var b = v.querySelector("#tpMoreBox"); b.innerHTML = more.map(function(c, i){ return card(c, i + 3, false); }).join(""); b.hidden = false; btn.remove(); };
  try{ if (A.state && A.state.flags && !A.state.flags.todayPickSeen){ A.state.flags.todayPickSeen = Date.now(); A.save && A.save(); } }catch(e){}
});
A._todayPick = buildCandidates;
})();
