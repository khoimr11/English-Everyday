/* Cacao English — weekly report + share card, word card album, stray-cat visitor. */
(function(){
const A = window.App, {route,view,$,$$,esc} = A, ic = A.ic;
const DAYMS = 864e5;
const ymdOf = d => { const x=new Date(d); x.setMinutes(x.getMinutes()-x.getTimezoneOffset()); return x.toISOString().slice(0,10); };
const SKN = {chat:["Nói","#5E8A5A"],dict:["Nghe","#5B7FA6"],write:["Viết","#8C6BA8"],read:["Đọc","#B8654A"],words:["Từ vựng","#6B7152"],sound:["Nói","#5E8A5A"],fluency:["Nói","#5E8A5A"],dialog:["Nói","#5E8A5A"],practice:["Ngữ pháp","#A88A5C"]};

/* ---------------- WEEKLY REPORT ---------------- */
function week(){
  const s=A.state; const days=[...Array(7)].map((_,i)=>{ const d=ymdOf(Date.now()-(6-i)*DAYMS); const r=s.days[d]||{xp:0,sec:0,extras:[],reviewed:0}; return {d, xp:r.xp||0, min:Math.round((r.sec||0)/60), ex:r.extras||[], rev:r.reviewed||0}; });
  const from=days[0].d; const newWords=Object.values(s.cards||{}).filter(c=>c.added>=from).length;
  const xp=days.reduce((a,x)=>a+x.xp,0), min=days.reduce((a,x)=>a+x.min,0), active=days.filter(x=>x.xp>0).length, rev=days.reduce((a,x)=>a+x.rev,0);
  const sk={}; days.forEach(x=>x.ex.forEach(e=>{ const k=SKN[e]; if(k) sk[k[0]]=(sk[k[0]]||0)+1; }));
  const best=days.reduce((m,x)=>x.xp>m.xp?x:m,days[0]);
  return {days,xp,min,active,rev,newWords,sk,best,streak:(s.streak&&s.streak.count)||0};
}
route(/^\/report$/, ()=>{
  const v=view(); const w=week(); const max=Math.max(30,...w.days.map(x=>x.xp)); const wd=["CN","T2","T3","T4","T5","T6","T7"];
  const verdict = w.active>=6?["love","Tuần tuyệt vời!","Bạn học gần như mỗi ngày. Đây chính là bí quyết để nói trôi chảy."]:w.active>=4?["cheer","Tuần rất ổn","Giữ nhịp này, tuần sau thử thêm 1 ngày nữa nhé."]:w.active>=1?["happy","Đã có khởi đầu","Mỗi ngày chỉ cần 10 phút, Cacao sẽ nhắc bạn."]:["sleepy","Tuần này hơi vắng","Cacao nhớ bạn. Học 3 phút ngay bây giờ nhé?"];
  v.innerHTML=`${A.backLink("/me","Tôi")}<section class="report-hero glass reveal"><div style="flex:1;min-width:0"><div class="eyebrow">Báo cáo 7 ngày qua</div><h1 class="display" style="margin:6px 0">${verdict[1]}</h1><p class="sub">${verdict[2]}</p>
      <button class="btn primary lg" id="share">${ic("send")} Tạo thẻ khoe thành tích</button></div><div>${Fun.mascot(verdict[0],140,"float")}</div></section>
    <section class="grid g4 section">${[["⚡",w.xp,"XP"],["⏱️",w.min,"phút học"],["📅",w.active+"/7","ngày có học"],["📚",w.newWords,"từ mới"]].map(([e,n,l])=>`<div class="glass card stat-c reveal"><span class="se">${e}</span><b>${n}</b><span>${l}</span></div>`).join("")}</section>
    <section class="glass card section reveal"><b>XP mỗi ngày</b><div class="wbars">${w.days.map(x=>`<div class="wb ${x.d===w.best.d&&x.xp?"best":""}"><span class="wv">${x.xp||""}</span><i style="height:${Math.max(4,x.xp/max*140)}px"></i><small>${wd[new Date(x.d+"T00:00").getDay()]}</small></div>`).join("")}</div>
      ${w.best.xp?`<p class="small muted">Ngày chăm nhất: ${w.best.d} với ${w.best.xp} XP.</p>`:""}</section>
    <section class="glass card section reveal"><b>Kỹ năng đã luyện</b><div class="row wrap" style="gap:8px;margin-top:10px">${Object.keys(w.sk).length?Object.entries(w.sk).map(([k,n])=>`<span class="skt" style="--c:${Object.values(SKN).find(x=>x[0]===k)[1]};font-size:13px;padding:5px 12px">${k} × ${n}</span>`).join(""):`<span class="muted small">Chưa có. Vào Luyện tập để bắt đầu.</span>`}</div>
      <p class="small muted" style="margin-top:10px">${w.rev} thẻ flashcard đã ôn · chuỗi hiện tại ${w.streak} ngày</p></section>`;
  $("#share",v).onclick=()=>shareCard(w);
});

async function svgImg(svg){ return new Promise(res=>{ const s=svg.replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" '); const img=new Image(); img.onload=()=>res(img); img.onerror=()=>res(null); img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s); }); }
async function shareCard(w){
  const c=document.createElement("canvas"); c.width=1080; c.height=1350; const x=c.getContext("2d");
  const g=x.createLinearGradient(0,0,0,1350); g.addColorStop(0,"#F7DDB8"); g.addColorStop(1,"#E9A57A"); x.fillStyle=g; x.fillRect(0,0,1080,1350);
  x.fillStyle="rgba(255,250,242,.92)"; roundRect(x,60,420,960,820,48); x.fill();
  const cat=await svgImg(Fun.cat("cheer",360,{})); if (cat) x.drawImage(cat,360,60,360,360);
  const F="-apple-system, 'SF Pro Display', Inter, Arial, sans-serif";
  x.fillStyle="#7A3E25"; x.font=`700 34px ${F}`; x.textAlign="center"; x.fillText("CACAO ENGLISH · 7 NGÀY QUA",540,500);
  x.fillStyle="#2A1A12"; x.font=`800 64px ${F}`; x.fillText(`${(A.state.profile.name||"Mình")} đã học ${w.active}/7 ngày`,540,590);
  const st=[["⚡",w.xp,"XP"],["⏱",w.min,"phút"],["📚",w.newWords,"từ mới"],["🔥",w.streak,"ngày liên tiếp"]];
  st.forEach(([e,n,l],i)=>{ const cx=180+(i%2)*720*0+((i%2)?720:0), cy=0; });
  st.forEach(([e,n,l],i)=>{ const col=i%2, row=Math.floor(i/2); const cx=310+col*460, cy=720+row*220;
    x.fillStyle="#FFF"; roundRect(x,cx-200,cy-80,400,180,32); x.fill(); x.fillStyle="#B05A3E"; x.font=`900 76px ${F}`; x.fillText(String(n),cx,cy+20); x.fillStyle="#6E5A4C"; x.font=`600 32px ${F}`; x.fillText(`${e} ${l}`,cx,cy+72); });
  x.fillStyle="#6E5A4C"; x.font=`600 34px ${F}`; x.fillText(`Trình độ: ${A.state.profile.level||"A1"} · Đang ở ${window.Game?WORLD.stops[Game.G().stop].city:"Hội An"}`,540,1180);
  x.fillStyle="#2A1A12"; x.font=`700 30px ${F}`; x.fillText("khoimr11.github.io/English-Everyday",540,1300);
  c.toBlob(async b=>{ const file=new File([b],"cacao-tuan-nay.png",{type:"image/png"});
    if (navigator.canShare && navigator.canShare({files:[file]})){ try{ await navigator.share({files:[file],title:"Cacao English",text:"Tuần này mình đã học cùng Cacao!"}); return; }catch(e){} }
    const a=document.createElement("a"); a.href=URL.createObjectURL(b); a.download="cacao-tuan-nay.png"; a.click(); A.toast("Đã tải ảnh thẻ thành tích về máy."); },"image/png");
}
function roundRect(x,X,Y,W,H,r){ x.beginPath(); x.moveTo(X+r,Y); x.arcTo(X+W,Y,X+W,Y+H,r); x.arcTo(X+W,Y+H,X,Y+H,r); x.arcTo(X,Y+H,X,Y,r); x.arcTo(X,Y,X+W,Y,r); x.closePath(); }

/* ---------------- WORD CARD ALBUM ---------------- */
const RAR = c => c.ivl>=21?["leg","Huyền thoại","Nhớ lâu, ôn cách 21+ ngày"]:c.ivl>=7?["rare","Hiếm","Ôn cách 7+ ngày"]:c.reps>=1?["com","Thường","Đã học"]:["new","Mới","Chưa học"];
route(/^\/cards$/, ()=>{
  const v=view(); const all=Object.values(A.state.cards||{}); const cnt={leg:0,rare:0,com:0,new:0}; all.forEach(c=>cnt[RAR(c)[0]]++);
  let f="all";
  const draw=()=>{ const list=all.filter(c=>f==="all"||RAR(c)[0]===f).sort((a,b)=>(b.ivl||0)-(a.ivl||0)).slice(0,240);
    $("#grid",v).innerHTML=list.length?list.map(c=>{ const [k,n]=RAR(c); const d=A.DICT[c.w.toLowerCase()]; return `<button class="wcard ${k}" data-say="${esc(c.w)}"><span class="wr">${n}</span><b>${esc(c.w)}</b><small>${d?esc(d.vi||d.m||""):""}</small></button>`; }).join(""):`<p class="muted">Chưa có thẻ nào ở mục này.</p>`; };
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<div class="eyebrow reveal">Album thẻ từ</div><h1 class="display reveal" style="margin:4px 0">Bộ sưu tập từ vựng</h1>
    <p class="sub reveal">Mỗi từ là một thẻ. Ôn đúng lịch thì thẻ lên hạng: Thường → Hiếm → Huyền thoại. Thẻ Huyền thoại là từ bạn đã thật sự nhớ lâu.</p>
    <div class="ptabs reveal" id="rf" style="margin:12px 0">${[["all",`Tất cả ${all.length}`],["leg",`✨ Huyền thoại ${cnt.leg}`],["rare",`💎 Hiếm ${cnt.rare}`],["com",`Thường ${cnt.com}`],["new",`Mới ${cnt.new}`]].map(([k,l])=>`<a href="javascript:void 0" data-f="${k}" class="${k==="all"?"on":""}">${l}</a>`).join("")}</div>
    <div class="wgrid" id="grid"></div>`;
  $$("#rf a",v).forEach(a=>a.onclick=()=>{ f=a.dataset.f; $$("#rf a",v).forEach(x=>x.classList.toggle("on",x===a)); draw(); }); draw();
});

/* ---------------- STRAY CAT VISITOR (home) ---------------- */
const VISIT = [
 {cat:"grey",n:"Mèo xám lang thang",q:"I'm lost! How do I ___ to the station?",o:["get","got","getting"],a:0},
 {cat:"black",n:"Mèo mun bí ẩn",q:"Yesterday I ___ a big fish in the river!",o:["caught","catch","catched"],a:0},
 {cat:"ginger",n:"Mèo cam đói bụng",q:"Can I ___ some of your food, please?",o:["have","has","having"],a:0},
 {cat:"calico",n:"Mèo tam thể du lịch",q:"I have ___ to Japan three times.",o:["been","gone","be"],a:0},
 {cat:"cream",n:"Mèo trắng ham học",q:"What does “purr” mean?",o:["tiếng mèo gừ gừ khi vui","tiếng mèo kêu đói","tiếng mèo giận"],a:0},
 {cat:"grey",n:"Mèo già thông thái",q:"If it ___ tomorrow, I will stay inside.",o:["rains","will rain","rained"],a:0},
 {cat:"ginger",n:"Mèo cam lém lỉnh",q:"Which word means the opposite of “brave”?",o:["afraid","strong","happy"],a:0}
];
A.strayVisit = function(root){
  if (!window.Game) return; const g=Game.G(); const d=A.ymd(); if (g.visit===d || g.visitSeen===d) return;
  const n=+d.replace(/-/g,""); if (n%3===1) { g.visitSeen=d; return; }
  const q=VISIT[n%VISIT.length]; const room=$(".room",root); if(!room || document.querySelector(".stray")) return;
  const el=document.createElement("button"); el.className="stray"; el.innerHTML=`${Fun.cat("wow",80,{fur:q.cat})}<span class="stray-b">Psst!</span>`; el.title="Một vị khách ghé thăm!"; room.appendChild(el);
  el.onclick=()=>{ const opts=q.o.map((o,i)=>({o,i})).sort(()=>Math.random()-.5);
    const box=document.createElement("div"); box.className="overlay in"; box.id="gameOv";
    box.innerHTML=`<div class="ov-back"></div><div class="ov-card"><div class="ov-cat">${Fun.cat("wow",110,{fur:q.cat})}</div><div class="eyebrow">Khách ghé nhà Cacao</div><h2 style="margin:6px 0">${esc(q.n)}</h2><p class="pc-en" style="font-size:20px">“${esc(q.q)}”</p><div class="opts">${opts.map(x=>`<button class="opt" data-i="${x.i}">${esc(x.o)}</button>`).join("")}</div><div id="sres"></div></div>`;
    document.body.appendChild(box); Speech.speak(q.q.replace("___","blank"));
    $$(".opt",box).forEach(b=>b.onclick=()=>{ const ok=+b.dataset.i===q.a; $$(".opt",box).forEach(x=>x.disabled=true); b.classList.add(ok?"right":"wrong"); g.visit=d; if(ok){ g.fish+=20; g.yarn+=2; A.confetti(); Fun.sfx("done"); } else Fun.sfx("wrong"); A.save();
      $("#sres",box).innerHTML=`<p>${ok?"Đúng rồi! Vị khách cảm ơn và để lại quà: <b>🐟 20 · 🧶 2</b>":`Chưa đúng. Đáp án: <b>${esc(q.o[q.a])}</b>. Mai lại có khách mới nhé!`}</p><button class="btn primary" id="sok">Tạm biệt</button>`;
      $("#sok",box).onclick=()=>{ box.remove(); el.remove(); }; });
    $(".ov-back",box).onclick=()=>box.remove(); };
};
})();
/* parallax: hero skylines drift with scroll and pointer */
(function(){
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let raf=0, px=0, py=0;
  const apply=()=>{ raf=0; const y=scrollY; document.querySelectorAll(".j-sky .skyline,.jc-sky .skyline,.ob-sky .skyline").forEach(s=>{ s.style.transform=`translate3d(${px*-8}px,${y*.25+py*-4}px,0) scale(1.08)`; }); document.querySelectorAll(".room .win .skyline").forEach(s=>{ s.style.transform=`translate3d(${px*-10}px,${py*-6}px,0) scale(1.12)`; }); };
  const req=()=>{ if(!raf) raf=requestAnimationFrame(apply); };
  addEventListener("scroll",req,{passive:true});
  addEventListener("pointermove",e=>{ px=e.clientX/innerWidth-.5; py=e.clientY/innerHeight-.5; req(); },{passive:true});
  addEventListener("hashchange",()=>setTimeout(req,60));
})();

/* Lời nhắn của Cacao: once a day, on the Today screen */
(function(){
const A=window.App;
const NOTES=[["Small steps every day add up to big changes.","Mỗi ngày một bước nhỏ, cộng lại thành thay đổi lớn."],
["Mistakes are proof that you are trying.","Mắc lỗi là bằng chứng bạn đang cố gắng."],
["Speak slowly. Clear beats fast.","Nói chậm thôi. Rõ ràng quan trọng hơn nhanh."],
["Today is a good day to learn one new word.","Hôm nay là ngày đẹp để học thêm một từ mới."],
["You don't have to be perfect to be understood.","Bạn không cần hoàn hảo mới được người khác hiểu."],
["Read it, say it, use it.","Đọc nó, nói nó, dùng nó."],
["Confidence comes from practice, not from waiting.","Tự tin đến từ luyện tập, không phải từ chờ đợi."],
["Every expert was once a beginner.","Chuyên gia nào cũng từng là người mới bắt đầu."],
["Ten minutes is better than zero minutes.","Mười phút vẫn hơn không phút nào."],
["Ask questions. That's how we learn.","Cứ hỏi đi. Đó là cách chúng ta học."],
["Your voice deserves to be heard.","Giọng nói của bạn xứng đáng được lắng nghe."],
["Keep going. London is waiting for us.","Đi tiếp nào. London đang đợi chúng ta."],
["A cup of tea and a little English, please.","Cho mình một tách trà và chút tiếng Anh nhé."],
["Learning a language opens a new window on the world.","Học một ngôn ngữ là mở thêm một ô cửa nhìn ra thế giới."],
["Don't translate every word. Feel the sentence.","Đừng dịch từng chữ. Hãy cảm câu."],
["Practice makes progress.","Luyện tập tạo nên tiến bộ."],
["Be proud of how far you have come.","Hãy tự hào vì bạn đã đi được xa thế này."],
["Listen first, then speak.","Nghe trước, rồi hãy nói."],
["Rest if you need to, but don't quit.","Mệt thì nghỉ, nhưng đừng bỏ cuộc."],
["Every conversation is a little adventure.","Mỗi cuộc trò chuyện là một chuyến phiêu lưu nhỏ."],
["Good things take time.","Điều tốt đẹp cần có thời gian."]];
function maybe(){
  const st=A.state; if (!st||!st.profile||!st.profile.onboarded) return;
  const h=location.hash||"#/"; if (h!=="#/" && h!=="" && h!=="#") return;
  const today=A.ymd(); st.flags=st.flags||{}; if (st.flags.note===today) return;
  if (document.querySelector(".overlay,.celebrate,.tr-wrap,.travel,.cutscene,.vn")) return setTimeout(maybe,4000);
  const day=Math.floor(Date.now()/864e5), [en,vi]=NOTES[day%NOTES.length];
  st.flags.note=today; const g=st.game; if (g) g.fish=(g.fish||0)+5; A.save();
  const el=document.createElement("div"); el.className="overlay"; el.id="noteOv";
  el.innerHTML=`<div class="ov-card note-card" role="dialog" aria-label="Lời nhắn của Cacao"><div class="note-cat">${Fun.cat("love",110,{})}</div>
   <div class="eyebrow">Lời nhắn của Cacao hôm nay</div><p class="note-en">${A.esc(en)}</p><p class="note-vi">${A.esc(vi)}</p>
   <div class="row" style="gap:10px;justify-content:center;flex-wrap:wrap"><button class="btn" id="noteListen">🔊 Nghe</button><button class="btn primary" id="noteOk">Nhận 5 🐟 và học tiếp</button></div></div>`;
  document.body.appendChild(el); requestAnimationFrame(()=>el.classList.add("in"));
  const close=()=>{ el.classList.remove("in"); setTimeout(()=>el.remove(),260); };
  el.querySelector("#noteListen").onclick=()=>{ try{ Speech.speak(en,{}); }catch(e){} };
  el.querySelector("#noteOk").onclick=close; addEventListener("hashchange",()=>el.remove(),{once:true}); el.addEventListener("click",e=>{ if(e.target===el) close(); });
}
addEventListener("hashchange",()=>setTimeout(maybe,1200));
addEventListener("DOMContentLoaded",()=>setTimeout(maybe,1800));
})();
