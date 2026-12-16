/* Cacao English: "Xếp câu tốc độ" sentence-building game, route /game/build */
(function(){
const A=window.App, {route,view,$,$$,esc}=A;
const N=8;
function pool(){
  const out=[], seen=new Set();
  const ok=s=>{ const n=s.trim().split(/\s+/).length; return n>=4&&n<=9&&!seen.has(s)&&window.Speech&&Speech.hasClip(s); };
  (window.TRANSLATE||[]).forEach(t=>{ const s=t.en&&t.en[0]; if(s&&ok(s)){ seen.add(s); out.push({en:s,ctx:t.vi,kind:"vi"}); } });
  (window.CHATS||[]).forEach(c=>(c.turns||[]).forEach(t=>(t.s||[]).forEach(s=>{ if(ok(s)){ seen.add(s); out.push({en:s,ctx:t.vi,kind:"chat"}); } })));
  return out;
}
route(/^\/game\/build$/, ()=>{
  const v=view(), best=A.state.flags.buildBest||0;
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end reveal">${Fun.mascot("think",110,"float")}
  <h1 class="display">Xếp câu tốc độ</h1><p>Chạm các từ theo đúng thứ tự để ghép thành câu tiếng Anh trước khi hết giờ. ${N} câu mỗi lượt, đúng liên tiếp được thưởng thêm.</p>
  <p>Kỷ lục: <b>${best}</b></p><div class="gm-row"><button class="btn primary" id="gmGo">Bắt đầu</button></div></section>`;
  $("#gmGo").onclick=()=>play(v);
});
function play(v){
  const P=A.shuffle(pool()).slice(0,N);
  if(P.length<N){ v.innerHTML=`${A.backLink("/train","Luyện tập")}<p class="muted">Chưa đủ câu để chơi.</p>`; return; }
  let idx=0, score=0, streak=0, bestStreak=0, right=0, tmr=null, ended=false;
  const gen=A._gen, hash=location.hash;
  const alive=()=>!ended&&A._gen===gen&&location.hash===hash;
  v.innerHTML=`${A.backLink("/train","Thoát")}<div class="gm-top"><div class="gm-stat"><small>Điểm</small><span id="bdS">0</span></div>
  <div class="gm-stat" style="text-align:center"><small>Câu</small><span id="bdN">1/${N}</span></div><div class="gm-stat" style="text-align:right"><small>Còn lại</small><span id="bdT"></span></div></div>
  <div class="gm-bar"><i id="bdB"></i></div><div id="bdQ"></div>`;
  function stop(){ if(tmr){ clearInterval(tmr); tmr=null; } }
  function round(){
    stop(); const q=P[idx], words=q.en.split(/\s+/), total=7+words.length*2; let left=total, built=[], locked=false;
    const chips=A.shuffle(words.map((w,i)=>({w,i}))); let guard=0;
    while(guard++<6&&chips.every((c,k)=>c.i===k)) A.shuffle(chips);
    $("#bdN").textContent=(idx+1)+"/"+N; $("#bdS").textContent=score;
    $("#bdQ").innerHTML=`<section class="glass bd-card"><div class="bd-cat" id="bdCat">${Fun.mascot("think",64)}</div>
    <div class="bd-say" id="bdSay"></div>
    <div class="bd-lab">${q.kind==="vi"?"Dịch sang tiếng Anh":"Coach hỏi, bạn trả lời"}</div><div class="bd-vi">${esc(q.ctx||"")}</div>
    <div class="bd-ans" id="bdA"></div><div class="bd-pool" id="bdP">${chips.map(c=>`<button class="bd-chip" data-i="${c.i}">${esc(c.w)}</button>`).join("")}</div>
    <div class="gm-row"><button class="btn ghost" id="bdUndo">Xóa từ cuối</button></div></section>`;
    const say=(m,t)=>{ const c=$("#bdCat"); if(c) c.innerHTML=Fun.mascot(m,64); const s=$("#bdSay"); if(s) s.textContent=t||""; };
    const draw=()=>{ const a=$("#bdA"); a.innerHTML=built.length?built.map(c=>`<span class="bd-tok">${esc(c.w)}</span>`).join(""):`<span class="bd-ph">Chạm từ bên dưới</span>`;
      $$(".bd-chip").forEach(b=>b.classList.toggle("used",built.some(c=>c.i===+b.dataset.i))); };
    const tick=()=>{ $("#bdT").textContent=Math.max(0,Math.ceil(left))+"s"; $("#bdB").style.transform=`scaleX(${Math.max(0,left/total)})`; };
    function finish(ok){
      if(locked) return; locked=true; stop(); const clip=$$(".bd-chip"); clip.forEach(b=>b.disabled=true);
      if(ok){ streak++; bestStreak=Math.max(bestStreak,streak); right++; const g=10+Math.round(left)+Math.min(15,(streak-1)*5); score+=g; Fun.sfx&&Fun.sfx("right");
        say(streak>=3?"cheer":"happy", streak>=2?`Chuỗi ${streak}! +${g}`:`+${g}`); $("#bdA").classList.add("ok"); Speech.speak(q.en); }
      else { streak=0; Fun.sfx&&Fun.sfx("wrong"); say(left<=0?"sad":"worried",left<=0?"Hết giờ rồi":"Chưa đúng"); $("#bdA").classList.add("bad");
        $("#bdA").innerHTML+=`<div class="bd-key">${esc(q.en)}</div>`; }
      $("#bdS").textContent=score;
      A.later(()=>{ if(!alive()) return; idx++; if(idx>=N) end(); else round(); }, ok?1700:2300);
    }
    $$(".bd-chip").forEach(b=>b.onclick=()=>{ if(locked) return; const i=+b.dataset.i; if(built.some(c=>c.i===i)) return;
      built.push({i,w:words[i]}); Fun.sfx&&Fun.sfx("tap"); draw();
      if(built.length===words.length) finish(built.map(c=>c.w).join(" ")===q.en); });
    $("#bdUndo").onclick=()=>{ if(locked) return; built.pop(); draw(); };
    draw(); tick();
    tmr=setInterval(()=>{ if(!alive()){ stop(); return; } left-=0.25; tick(); if(left<=0) finish(false); },250);
  }
  function end(){
    if(ended) return; ended=true; stop(); const f=A.state.flags, prev=f.buildBest||0, nb=score>prev; if(nb) f.buildBest=score;
    const xp=Math.min(40,right*4+(nb?5:0)); A.addXP(xp); A.save(); Fun.sfx&&Fun.sfx("level"); if(nb&&score>0) A.confetti&&A.confetti();
    v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${Fun.mascot(right>=7?"cheer":right>=4?"happy":"think",110,"float")}
    <div class="big">${score}</div><p>${nb&&score>0?"Kỷ lục mới!":"Kỷ lục: "+prev}</p><p>Đúng ${right}/${N} câu · Chuỗi dài nhất ${bestStreak}</p><p>+${xp} XP</p>
    <div class="gm-row"><button class="btn primary" id="gmAgain">Chơi lại</button><a class="btn ghost" href="#/train">Xong</a></div></section>`;
    $("#gmAgain").onclick=()=>play(v);
  }
  round();
}
})();
