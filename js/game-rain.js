/* Cacao English: "Mưa từ" falling-words game, route /game/rain */
(function(){
const A=window.App, {route,view,$,$$,esc}=A;
const DUR=60;
function pool(){
  const out=[], seen=new Set();
  for (const [k,d] of Object.entries(A.DICT||{})){
    if(!d||!d.vi||!/^[a-z]{3,9}$/.test(k)) continue;
    const vi=String(d.vi).split(/[,;(/]/)[0].trim();
    if(!vi||vi.length>16||seen.has(vi)) continue;
    out.push({w:k,vi,clip:!!(window.Speech&&Speech.hasClip&&Speech.hasClip(k))}); seen.add(vi);
  }
  const c=A.shuffle(out.filter(x=>x.clip)), n=A.shuffle(out.filter(x=>!x.clip));
  return c.slice(0,260).concat(n.slice(0,Math.max(0,60-Math.min(c.length,60))));
}
route(/^\/game\/rain$/, ()=>{
  const v=view(), best=A.state.flags.rainBest||0;
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end reveal">${Fun.mascot("happy",110,"float")}
  <h1 class="display">Mưa từ</h1><p>Từ tiếng Anh rơi xuống. Chọn nghĩa tiếng Việt trước khi chúng chạm đất. Đúng liên tiếp để nhân điểm.</p>
  <p>Kỷ lục: <b>${best}</b></p><div class="gm-row"><button class="btn primary" id="gmGo">Bắt đầu (60 giây)</button></div></section>`;
  $("#gmGo").onclick=()=>play(v);
});
function play(v){
  const P=pool();
  if(P.length<8){ v.innerHTML=`<p class="muted">Chưa đủ từ vựng để chơi.</p>`; return; }
  const gen=A._gen, hash=location.hash;
  v.innerHTML=`${A.backLink("/train","Thoát")}<div class="gm-top"><div class="gm-stat"><small>Điểm</small><span id="gmS">0</span></div>
  <div class="gm-stat" style="text-align:center"><small>Combo</small><span id="gmC">x1</span></div><div class="gm-stat" style="text-align:right"><small>Thời gian</small><span id="gmT">${DUR}</span></div></div>
  <div class="gm-bar"><i id="gmB"></i></div><div class="gm-field" id="gmF"><div class="gm-ground"></div><div class="gm-cat" id="gmCat">${Fun.mascot("happy",64)}</div><div class="gm-say" id="gmSay"></div></div><div class="gm-opts" id="gmO"></div>`;
  const F=$("#gmF"), O=$("#gmO"); let items=[], score=0, combo=0, hits=0, miss=0, t0=performance.now(), last=t0, nextSpawn=t0+300, done=false, cur=null, bestCombo=0, ended=false;
  const mult=()=>Math.min(1+Math.floor(combo/3),5);
  const say=(m,t)=>{ $("#gmCat").innerHTML=Fun.mascot(m,64); const s=$("#gmSay"); s.textContent=t||""; A.later(()=>{ if(s)s.textContent=""; },1200); };
  const pop=(txt,x,y,bad)=>{ const p=document.createElement("div"); p.className="gm-pop"+(bad?" bad":""); p.textContent=txt; p.style.left=Math.max(4,x)+"px"; p.style.top=y+"px"; F.appendChild(p); A.later(()=>p.remove(),700); };
  function hud(){ $("#gmS").textContent=score; $("#gmC").textContent="x"+mult(); }
  function setCur(){
    const live=items.filter(i=>!i.dead).sort((a,b)=>b.y-a.y); const n=live[0];
    if(n===cur&&O.children.length) return; cur=n||null; items.forEach(i=>i.el.classList.toggle("cur",i===cur));
    if(!cur){ O.innerHTML=""; return; }
    const wrong=A.shuffle(P.filter(p=>p.vi!==cur.d.vi)).slice(0,2), opts=A.shuffle([cur.d,...wrong]);
    O.innerHTML=opts.map(o=>`<button class="gm-opt" data-v="${esc(o.vi)}">${esc(o.vi)}</button>`).join("");
    $$(".gm-opt",O).forEach(b=>b.onclick=()=>answer(b));
  }
  function answer(b){
    if(!cur||done) return; const ok=b.dataset.v===cur.d.vi, it=cur;
    if(ok){ combo++; bestCombo=Math.max(bestCombo,combo); hits++; const g=10*mult(); score+=g; it.dead=true; it.el.classList.add("ok"); pop("+"+g,it.x,it.y,false); Fun.sfx&&Fun.sfx("right");
      if(window.Speech&&it.d.clip) Speech.speak(it.d.w);
      if(combo%5===0) say("cheer","Combo "+combo+"!"); else say("happy");
      A.later(()=>it.el.remove(),300); cur=null; setCur(); }
    else { combo=0; score=Math.max(0,score-3); b.classList.add("bad"); Fun.sfx&&Fun.sfx("wrong"); say("worried","Ôi!"); }
    hud();
  }
  function spawn(now){
    const d=P[Math.floor(Math.random()*P.length)]; if(items.some(i=>!i.dead&&i.d.w===d.w)) return;
    const el=document.createElement("div"); el.className="gm-w"; el.textContent=d.w; F.appendChild(el);
    const w=el.offsetWidth, W=F.clientWidth, el_t=(now-t0)/1000;
    items.push({d,el,x:4+Math.random()*Math.max(1,W-w-8),y:-40,vy:(F.clientHeight)/(7.5-Math.min(3,el_t/20)),dead:false});
  }
  function loop(now){
    if(done||A._gen!==gen||location.hash!==hash){ done=true; return; }
    const dt=Math.min(.05,(now-last)/1000); last=now; const el=(now-t0)/1000, H=F.clientHeight-34;
    if(el>=DUR){ return end(); }
    if(now>=nextSpawn && items.filter(i=>!i.dead).length<4){ spawn(now); nextSpawn=now+(2300-Math.min(900,el*15)); }
    for(const it of items){ if(it.dead) continue; it.y+=it.vy*dt; it.el.style.transform=`translate(${it.x}px,${it.y}px)`;
      if(it.y>H-30){ it.dead=true; miss++; combo=0; it.el.classList.add("miss"); pop("Rơi mất",it.x,H-30,true); say("sad","Tiếc quá"); Fun.sfx&&Fun.sfx("wrong"); hud(); const e=it.el; A.later(()=>e.remove(),300); if(cur===it){ cur=null; } } }
    items=items.filter(i=>!i.dead||i.el.isConnected); setCur();
    $("#gmT").textContent=Math.ceil(DUR-el); $("#gmB").style.transform=`scaleX(${1-el/DUR})`;
    requestAnimationFrame(loop);
  }
  function end(){
    if(ended) return; ended=true; done=true; const f=A.state.flags, prev=f.rainBest||0, nb=score>prev; if(nb) f.rainBest=score;
    const xp=Math.min(40,5+Math.round(score/20)); A.addXP(xp); A.save(); Fun.sfx&&Fun.sfx("level"); if(nb&&score>0) A.confetti&&A.confetti();
    v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end reveal">${Fun.mascot(score>=150?"cheer":score>=60?"happy":"think",110,"float")}
    <div class="big">${score}</div><p>${nb&&score>0?"Kỷ lục mới!":"Kỷ lục: "+prev}</p><p>Đúng ${hits} · Rơi mất ${miss} · Combo cao nhất ${bestCombo}</p><p>+${xp} XP</p>
    <div class="gm-row"><button class="btn primary" id="gmAgain">Chơi lại</button><a class="btn ghost" href="#/train">Xong</a></div></section>`;
    $("#gmAgain").onclick=()=>play(v);
  }
  hud(); requestAnimationFrame(t=>{ t0=last=t; nextSpawn=t+300; loop(t); });
}
})();
