/* Cacao English — "Thử thách tuần": a themed weekly challenge with a limited-edition collectible card */
(function(){
const A = window.App, {route,$,esc} = A;
// rotating themes: [name, card glyph, card title, colour, blurb]
const THEMES = [
 ["Tuần lễ ẩm thực","🍜","Đầu bếp Cacao","#C9683A","Cacao đội mũ đầu bếp, nấu phở cho cả xóm."],
 ["Tuần lễ du lịch","🧳","Cacao xách vali","#5B7FA6","Cacao kéo vali đi khắp châu Á."],
 ["Tuần lễ công sở","💼","Cacao trưởng phòng","#7B5E3A","Cacao thắt cà vạt, chủ trì cuộc họp đầu tiên."],
 ["Tuần lễ âm nhạc","🎸","Cacao rock star","#8B5CA8","Cacao chơi guitar trên sân khấu lớn."],
 ["Tuần lễ thiên nhiên","🌿","Cacao kiểm lâm","#4E8A63","Cacao trồng cây và giữ rừng xanh."],
 ["Tuần lễ thể thao","⚽","Cacao cầu thủ","#2F6F6A","Cacao ghi bàn phút cuối."],
 ["Tuần lễ lễ hội","🏮","Cacao rước đèn","#C2566E","Cacao cầm đèn lồng dạo phố cổ."],
 ["Tuần lễ khoa học","🔭","Cacao nhà thiên văn","#3E6E8E","Cacao ngắm sao qua kính viễn vọng."]
];
const GOALS = [["lesson","Bài học từ vựng",5,"#/mindmap"],["chat","Hội thoại với Cacao",1,"#/chat"],["read","Bài đọc",1,"#/library"],["clinic","Luyện phòng khám phát âm",1,"#/clinic"]];
function isoWeek(d=new Date()){ const t=new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())); const day=t.getUTCDay()||7; t.setUTCDate(t.getUTCDate()+4-day); const y=t.getUTCFullYear(); const w=Math.ceil(((t-Date.UTC(y,0,1))/864e5+1)/7); return `${y}-W${String(w).padStart(2,"0")}`; }
const themeOf = wk => { const n=parseInt(wk.slice(-2),10)+parseInt(wk.slice(0,4),10)*53; return THEMES[n%THEMES.length]; };
function W(){ const f=A.state.flags; const wk=isoWeek(); if(!f.wk||f.wk.id!==wk) f.wk={id:wk,lesson:0,chat:0,read:0,clinic:0,claimed:0}; return f.wk; }
A.weekBump = function(kind){ try{ const w=W(); w[kind]=(w[kind]||0)+1; A.save(); }catch(e){} };
const done = w => GOALS.every(([k,,n])=>(w[k]||0)>=n);
function daysLeft(){ const d=new Date(); const day=d.getDay()||7; return 8-day; }
A.weeklyCard = function(){
  const w=W(), th=themeOf(w.id), ok=done(w);
  return `<section class="wk reveal" style="--c:${th[3]}"><div class="wk-h"><div><small>Thử thách tuần · còn ${daysLeft()} ngày</small><h3>${esc(th[0])}</h3></div><span class="wk-card ${w.claimed?"got":""}">${window.Art?Art.img(th[1],54,"floaty"):th[1]}</span></div>
   <div class="wk-goals">${GOALS.map(([k,l,n,h])=>{ const c=Math.min(n,w[k]||0); return `<a class="wk-g ${c>=n?"ok":""}" href="${h}"><span class="wk-ring" style="--p:${c/n*100}">${c>=n?"✓":`${c}/${n}`}</span><span>${l}</span></a>`; }).join("")}</div>
   ${w.claimed?`<p class="wk-msg">🎉 Đã nhận thẻ <b>${esc(th[2])}</b>. Thẻ mới sẽ có vào thứ Hai.</p>`:ok?`<button class="btn lg wk-claim" onclick="App.weekClaim()">🎁 Nhận thẻ sự kiện + 60 🐟</button>`:`<p class="wk-msg">Hoàn thành cả 4 mục để nhận thẻ giới hạn <b>${esc(th[2])}</b>. Hết tuần là không còn nữa!</p>`}</section>`;
};
A.weekClaim = function(){ const w=W(); if(!done(w)||w.claimed) return; const th=themeOf(w.id); w.claimed=1; const f=A.state.flags; f.evCards=f.evCards||{}; f.evCards[w.id]=1; if(A.state.game) A.state.game.fish+=60; A.save(); A.confetti&&A.confetti(); Fun.sfx&&Fun.sfx("level"); A.toast(`Thẻ sự kiện mới: ${th[2]}!`); A.go("/friends"); };
A.eventCards = function(){ const got=Object.keys(A.state.flags.evCards||{}).sort().reverse(); const cur=W();
  const list = got.includes(cur.id)?got:[cur.id,...got];
  return `<h2 style="margin:22px 0 4px">Thẻ sự kiện</h2><p class="small muted" style="margin:0 0 10px">Mỗi tuần một thẻ, chỉ nhận được trong tuần đó.</p><div class="sc-grid">${list.map(wk=>{ const th=themeOf(wk), has=got.includes(wk);
    return `<div class="sc ${has?"r3 ev":""}" style="--c:${th[3]}"><span class="sc-shine"></span><span class="sc-art">${Art.img(has?th[1]:"🔒",has?76:48)}</span><b>${has?esc(th[2]):"Thẻ tuần này"}</b><small>${has?esc(th[4]):esc(th[0])+": hoàn thành thử thách tuần để nhận"}</small><i class="sc-r">${wk.replace("-W"," · tuần ")}</i></div>`; }).join("")}</div>`; };
})();

/* First-run tour: 3 coach marks on Today */
(function(){
const A=window.App;
const STEPS=[
 ["#tourPlan","Mỗi ngày Cacao xếp sẵn vài việc nhỏ cho bạn. Làm lần lượt từ trên xuống là đủ chỉ tiêu hôm nay."],
 [".wk","Đây là Thử thách tuần. Xong 4 mục trước Chủ nhật để nhận thẻ sự kiện chỉ có trong tuần này."],
 [".fs-card","Vuốt dải này để khám phá: bản đồ A1 → B2, bạn bè của Cacao, phòng khám phát âm, nghe rảnh tay…"]
];
A.tour=function(){
  const f=A.state.flags; if(f.tour||navigator.webdriver||location.hash.replace("#","")>"/"||!document.querySelector("#tourPlan")) return;
  let i=0; const ov=document.createElement("div"); ov.className="tour"; ov.innerHTML=`<div class="tour-hole"></div><div class="tour-bub"><div class="tour-cat">${Fun.mascot("happy",64,"bounce")}</div><p></p><div class="row between" style="margin-top:10px"><button class="btn ghost sm" data-x>Bỏ qua</button><button class="btn primary sm" data-n>Tiếp</button></div><div class="tour-dots"></div></div>`;
  document.body.appendChild(ov);
  const end=()=>{ f.tour=1; A.save(); ov.remove(); };
  function show(){ const [sel,txt]=STEPS[i]; let el=document.querySelector(sel); if(el&&sel==="#tourPlan") el=el.closest("section")||el; if(!el){ if(++i<STEPS.length) return show(); return end(); }
    el.scrollIntoView({block:"center"}); setTimeout(()=>{ const r=el.getBoundingClientRect(); const h=ov.querySelector(".tour-hole"); const pad=8;
      Object.assign(h.style,{left:(r.left-pad)+"px",top:(r.top-pad)+"px",width:(r.width+pad*2)+"px",height:(Math.min(r.height,320)+pad*2)+"px"});
      const b=ov.querySelector(".tour-bub"); b.querySelector("p").textContent=txt; const below=r.top<innerHeight/2; b.style.top=below?Math.min(innerHeight-230,r.top+Math.min(r.height,320)+20)+"px":"auto"; b.style.bottom=below?"auto":(innerHeight-r.top+20)+"px";
      ov.querySelector(".tour-dots").innerHTML=STEPS.map((_,k)=>`<i class="${k===i?"on":""}"></i>`).join(""); ov.querySelector("[data-n]").textContent=i===STEPS.length-1?"Bắt đầu học":"Tiếp"; },350); }
  ov.querySelector("[data-x]").onclick=end; ov.querySelector("[data-n]").onclick=()=>{ if(++i>=STEPS.length) end(); else show(); };
  addEventListener("hashchange",()=>ov.isConnected&&ov.remove(),{once:true});
  show();
};
})();

/* Phrase of the day card on Today */
(function(){
const A=window.App;
A.dailyPhrase=function(){ const P=window.DAILY_PHRASES||[]; if(!P.length) return ""; const d=Math.floor((Date.now()+7*36e5)/864e5); const [ph,me,ex,tr]=P[d%P.length]; const e=s=>A.esc(s);
  return `<section class="dp reveal"><div class="dp-h"><small>Câu nói của ngày</small><button class="dp-play" onclick="Speech.speak('${e(ph).replace(/'/g,"\\'")}')" aria-label="Nghe">🔊</button></div><h3>${e(ph)}</h3><p class="dp-m">${e(me)}</p><button class="dp-ex" onclick="Speech.speak(this.dataset.s)" data-s="${e(ex)}"><b>“${e(ex)}”</b><small>${e(tr)}</small></button></section>`; };
})();
