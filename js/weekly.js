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
