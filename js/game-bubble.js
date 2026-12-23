/* Cacao English: "Bong bóng âm thanh" (Bubble Pop) listening game, route /game/bubble.
   Nghe một từ, chạm đúng bong bóng đang bay lên. Kỷ lục: A.state.flags.bubble */
(function(){
const A=window.App; if(!A||!A.route) return;
const {route,view,$,esc,shuffle}=A;

/* Cặp/nhóm từ dễ nghe nhầm, dùng làm bong bóng "bẫy" khi có trong từ điển */
const CONFUSE=`ship sheep|slip sleep|sit seat|bit beat|fill feel|hill heal|live leave|light right|long wrong|collect correct|lock rock|glass grass|fly fry|play pray|three tree|thin tin|thank tank|thick tick|think sink|theme seem|pass path|mouth mouse|fan van|fine vine|safe save|fast vast|bed bet|cap cab|rope robe|back bag|sea she|sip ship|save shave|sell shell|bad bed|man men|pan pen|sad said|cat cut|hat hot|cup cop|luck lock|full fool|pull pool|walk work|word world|law low|coat caught|boat bought|price prize|rice rise|place plays|cloth clothes|work walk|year ear|wet vet|west vest|wine vine|bike pike|pear bear|pack back|dog dock|gold cold|goal coal|desk disk|fifteen fifty|thirteen thirty|march match|watch wash|chair share|cheap sheep|chip ship|jump chump|joke choke|card cart|need neat|ride write|hard heart`;
/* Từ đồng âm: không bao giờ đặt chung một lượt (nghe giống hệt nhau) */
const HOMO=`right write rite|there their|to too two|for four|by buy bye|hear here|know no|knew new|meet meat|see sea|sun son|wait weight|week weak|one won|our hour|eye i|road rode|night knight|pair pear|peace piece|whole hole|flower flour|mail male|sale sail|tail tale|wear where|which witch|weather whether|plain plane|steal steel|break brake|cell sell|dear deer|blue blew|made maid|great grate|be bee|not knot|red read|so sew|son sun|way weigh|aloud allowed|bare bear|fair fare|hair hare|hi high|role roll|rain reign|toe tow|threw through|wood would|scene seen|sight site|stair stare`;
const group=s=>{ const m=new Map(); s.split("|").forEach(g=>{ const ws=g.split(" "); ws.forEach(w=>{ const set=m.get(w)||new Set(); ws.forEach(x=>x!==w&&set.add(x)); m.set(w,set); }); }); return m; };
const CONF=group(CONFUSE), HOM=group(HOMO);

const reduceMQ=()=>{ try{ return matchMedia("(prefers-reduced-motion: reduce)").matches; }catch(e){ return false; } };
const sfx=n=>{ try{ window.Fun&&Fun.sfx&&Fun.sfx(n); }catch(e){} };
const buzz=p=>{ try{ window.Fun&&Fun.buzz&&Fun.buzz(p); }catch(e){} };
const mascot=(m,s,c)=>{ try{ return window.Fun&&Fun.mascot?Fun.mascot(m,s,c):""; }catch(e){ return ""; } };
const say=w=>{ try{ return window.Speech&&Speech.speak?Speech.speak(w):Promise.resolve(); }catch(e){ return Promise.resolve(); } };
const best=()=>(A.state&&A.state.flags&&+A.state.flags.bubble)||0;
const rnd=(a,b)=>a+Math.random()*(b-a);
const heart=on=>`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 21l-8.3-8.1a5.3 5.3 0 0 1 8.3-6.6 5.3 5.3 0 0 1 8.3 6.6z" fill="${on?"#E4505A":"none"}" stroke="${on?"#E4505A":"currentColor"}" stroke-width="2" opacity="${on?1:.4}"/></svg>`;
const SPK=`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`;

/* ---------- word pool: App.DICT, ưu tiên từ có sẵn file giọng đọc ---------- */
let POOL=null;
function pool(){
  if(POOL&&POOL.length) return POOL;
  const all=[], clip=[];
  for(const [k,d] of Object.entries(A.DICT||{})){
    if(!d||!/^[a-z]{3,9}$/.test(k)) continue;
    all.push(k); if(window.Speech&&Speech.hasClip&&Speech.hasClip(k)) clip.push(k);
  }
  POOL=clip.length>=120?clip:all;
  return POOL;
}
const vi=w=>{ const d=(A.DICT||{})[w]; return d&&d.vi?String(d.vi).split(/[;(]/)[0].trim():""; };
function similar(w,W){
  const sc=x=>{ let s=0; if(x[0]===w[0]) s+=2; if(x.slice(0,2)===w.slice(0,2)) s+=3; if(x.slice(0,3)===w.slice(0,3)) s+=2; if(x.slice(-2)===w.slice(-2)) s+=2; if(x.slice(-3)===w.slice(-3)) s+=2; s-=Math.abs(x.length-w.length)*.7; return s+Math.random()*1.5; };
  return W.filter(x=>x!==w).map(x=>[sc(x),x]).sort((a,b)=>b[0]-a[0]).slice(0,10).map(a=>a[1]);
}
function makeRound(n,recent){
  const W=pool(), dict=A.DICT||{};
  /* khoảng 1/3 lượt chọn từ có cặp dễ nhầm trong từ điển */
  const trap=[...CONF.keys()].filter(w=>dict[w]&&[...CONF.get(w)].some(x=>dict[x])&&!recent.includes(w));
  let target;
  if(trap.length&&Math.random()<.35) target=trap[Math.floor(Math.random()*trap.length)];
  else { for(let i=0;i<20;i++){ target=W[Math.floor(Math.random()*W.length)]; if(!recent.includes(target)) break; } }
  const bad=HOM.get(target)||new Set();
  const ok=x=>x&&x!==target&&!bad.has(x)&&!(HOM.get(x)&&HOM.get(x).has(target));
  const opts=new Set();
  [...(CONF.get(target)||[])].filter(x=>dict[x]&&ok(x)).forEach(x=>opts.size<n-1&&opts.add(x));
  const nSim=Math.ceil((n-1)*.7);   /* phần lớn là từ trông/nghe gần giống, còn lại ngẫu nhiên */
  shuffle(similar(target,W)).forEach(x=>{ if(opts.size<nSim&&ok(x)) opts.add(x); });
  while(opts.size<n-1){ const x=W[Math.floor(Math.random()*W.length)]; if(ok(x)) opts.add(x); }
  return {target, words:shuffle([target,...opts])};
}

/* ---------- start screen ---------- */
let stopGame=null;
route(/^\/game\/bubble$/, ()=>{
  if(stopGame) stopGame();
  const v=view();
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end bb-intro">
  <div class="bb-hero" aria-hidden="true"><i style="--s:46px;--x:6%;--d:0s"></i><i style="--s:28px;--x:78%;--d:-1.4s"></i><i style="--s:36px;--x:88%;--d:-2.6s"></i><i style="--s:22px;--x:18%;--d:-3.3s"></i>${mascot("happy",118,"float")}</div>
  <h1 class="display">Bong bóng âm thanh</h1>
  <p>Cacao đọc một từ, bong bóng chở chữ bay lên. Chạm thật nhanh vào bong bóng có đúng từ vừa nghe.</p>
  <ul class="bb-how">
   <li>Bấm <b>🔊</b> để nghe lại bất cứ lúc nào.</li>
   <li>Cẩn thận với từ na ná: <b>ship</b> hay <b>sheep</b>, <b>light</b> hay <b>right</b>?</li>
   <li>Đúng liên tiếp để nhân điểm, tối đa <b>x5</b>. Bóng bay nhanh dần.</li>
   <li>Có <b>3 tim</b>: chạm sai hoặc để bóng đúng bay mất sẽ mất 1 tim.</li></ul>
  <p>Kỷ lục: <b>${best()}</b></p>
  <label class="bb-check"><input type="checkbox" id="bbSlow" ${reduceMQ()?"checked":""}> Chế độ chậm, ít chuyển động</label>
  <div class="gm-row"><button class="btn primary" id="bbGo">Bắt đầu</button></div></section>`;
  $("#bbGo",v).onclick=()=>{ try{ window.Fun&&Fun.audioUnlock&&Fun.audioUnlock(); }catch(e){} play(v,$("#bbSlow",v).checked); };
});

/* ---------- game ---------- */
function play(v,slow){
  if(stopGame) stopGame();
  const calm=slow||reduceMQ();
  v.innerHTML=`${A.backLink("/train","Thoát")}<div class="bb-wrap">
  <div class="bb-hud"><div class="bb-hearts" id="bbH" role="img"></div>
   <div class="gm-stat bb-mid"><small>Combo</small><span id="bbC">x1</span></div>
   <div class="gm-stat bb-right"><small>Điểm</small><span id="bbS">0</span></div></div>
  <div class="bb-stage${calm?" calm":""}" id="bbStage" aria-label="Khu bong bóng">
   <div class="bb-sky" aria-hidden="true"><i></i><i></i><i></i></div>
   <div class="bb-lv" id="bbLv" aria-live="polite"></div>
   <div class="bb-msg" id="bbMsg" aria-live="polite"></div>
   <div class="bb-cat" aria-hidden="true">${mascot("happy",64,"")}</div>
   <div class="bb-pause" id="bbPz"><b>Tạm dừng</b><button class="btn primary" id="bbRes">Chơi tiếp</button></div>
  </div>
  <div class="bb-bar"><button class="bb-say" id="bbSay" aria-label="Nghe lại từ">${SPK}<span>Nghe lại</span></button><span class="bb-tip small">Chạm bong bóng có từ bạn nghe được</span></div></div>`;
  const stage=$("#bbStage",v), msg=$("#bbMsg",v), lvEl=$("#bbLv",v), cat=$(".bb-cat",stage);
  const hash=location.hash;
  let score=0,combo=0,bestCombo=0,hits=0,hearts=3,round=0,level=1;
  let cur=null,timers=[],stopped=false,paused=false,locked=false;
  const recent=[], missed=new Map();

  const mult=()=>Math.min(5,1+Math.floor(combo/3));
  const dur=()=>Math.max(calm?6.5:4.2,(calm?12:9.5)-hits*(calm?.12:.22));          /* giây để bay hết màn hình */
  const count=()=>Math.min(6,4+Math.floor(hits/6));
  const T=(fn,ms)=>{ const id=setTimeout(()=>{ timers=timers.filter(x=>x!==id); if(!stopped&&!paused) fn(); },ms); timers.push(id); return id; };
  function hud(){
    $("#bbH",v).innerHTML=[0,1,2].map(i=>heart(i<hearts)).join(""); $("#bbH",v).setAttribute("aria-label",`Còn ${hearts} tim`);
    const c=$("#bbC",v); c.textContent="x"+mult(); c.parentNode.classList.toggle("hot",mult()>1);
    $("#bbS",v).textContent=score;
  }
  function mood(m){ cat.innerHTML=mascot(m,64,""); cat.classList.remove("hop"); void cat.offsetWidth; cat.classList.add("hop"); }
  function flash(t,cls){ msg.className="bb-msg"; msg.innerHTML=t; void msg.offsetWidth; msg.className="bb-msg on "+(cls||""); }

  function spawn(){
    if(stopped) return;
    round++; locked=false;
    const n=count(), R=makeRound(n,recent); recent.push(R.target); if(recent.length>12) recent.shift();
    const W=stage.clientWidth, H=stage.clientHeight, D=dur();
    const size=W<420?Math.min(104,Math.floor((W-24)/3.3)):112;
    const cols=Math.max(3,Math.min(n,Math.floor((W-16)/(size+10))));
    const colW=(W-size-24)/Math.max(1,cols-1);
    const order=shuffle([...Array(cols).keys()]);
    const els=R.words.map((w,i)=>{
      const col=order[i%cols], rowN=Math.floor(i/cols);
      const amp=rnd(4,9), x=Math.min(W-size-amp-4,Math.max(amp+4,12+col*colW+rnd(-6,6))), delay=rowN*D*.3+rnd(0,.5)+(i%cols)*.12;
      const b=document.createElement("button");
      b.className="bb"; b.type="button"; b.dataset.w=w;
      b.style.cssText=`--x:${x.toFixed(1)}px;--sz:${size}px;--rise:${-(H+size+20)}px;--dur:${D.toFixed(2)}s;--del:${delay.toFixed(2)}s;--sw:${rnd(1.8,3.2).toFixed(2)}s;--amp:${amp.toFixed(1)}px`;
      b.dataset.hue=i%6;
      b.innerHTML=`<span class="bb-sway"><span class="bb-face"><span class="bb-w" style="font-size:${w.length>7?15:w.length>5?17:19}px">${esc(w)}</span></span></span>`;
      b.setAttribute("aria-label",w);
      b.addEventListener("pointerdown",e=>{ e.preventDefault(); tap(b); });
      b.addEventListener("keydown",e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); tap(b); } });
      stage.appendChild(b);
      if(w===R.target) b.addEventListener("animationend",e=>{ if(e.target===b&&cur&&cur.round===round&&!b.classList.contains("gone")) escaped(b); });
      else b.addEventListener("animationend",e=>{ if(e.target===b) b.remove(); });
      return b;
    });
    cur={round,target:R.target,els};
    if(hits&&hits%6===0&&round>1){ level=1+Math.floor(hits/6); lvEl.textContent=`Cấp ${level} · bóng nhanh hơn`; lvEl.classList.remove("on"); void lvEl.offsetWidth; lvEl.classList.add("on"); }
    window.__bbLast=R.target; T(()=>say(R.target),350);
  }
  function burst(b,good){
    const sr=stage.getBoundingClientRect(), r=b.getBoundingClientRect();
    const cx=r.left-sr.left+r.width/2, cy=r.top-sr.top+r.height/2;
    if(calm) return;
    const box=document.createElement("div"); box.className="bb-burst"+(good?"":" bad"); box.style.cssText=`left:${cx}px;top:${cy}px`;
    let h=""; const N=good?12:7;
    for(let i=0;i<N;i++){ const a=i/N*Math.PI*2+rnd(-.2,.2), d=rnd(36,64)*(good?1:.7);
      h+=`<i style="--dx:${(Math.cos(a)*d).toFixed(1)}px;--dy:${(Math.sin(a)*d).toFixed(1)}px;--ps:${rnd(.6,1.2).toFixed(2)}"></i>`; }
    box.innerHTML=h+(good?`<b class="bb-ring"></b>`:"");
    stage.appendChild(box); setTimeout(()=>box.remove(),700);
  }
  function floatText(b,t,cls){
    const sr=stage.getBoundingClientRect(), r=b.getBoundingClientRect();
    const f=document.createElement("div"); f.className="bb-float "+(cls||"");
    f.style.cssText=`left:${Math.min(Math.max(r.left-sr.left+r.width/2,70),sr.width-70)}px;top:${r.top-sr.top+r.height/2}px`;
    f.innerHTML=t; stage.appendChild(f); setTimeout(()=>f.remove(),1100);
  }
  function freeze(b){
    /* giữ bóng tại vị trí hiện tại rồi nổ (chỉ dùng transform) */
    const st=getComputedStyle(b).transform; b.style.transform=st==="none"?"":st; b.style.animation="none";
  }
  function tap(b){
    if(stopped||paused||locked||!cur||b.classList.contains("gone")) return;
    const w=b.dataset.w;
    if(w===cur.target){
      locked=true; freeze(b); b.classList.add("gone","pop"); burst(b,true);
      combo++; hits++; bestCombo=Math.max(bestCombo,combo);
      const g=10*mult()+Math.max(0,Math.round(D_bonus())); score+=g;
      floatText(b,`+${g}<small>${esc(vi(w))}</small>`,"good");
      sfx(combo>0&&combo%3===0?"combo":"right"); buzz(12); mood(mult()>=3?"cheer":"happy");
      clearRound(b); hud(); T(spawn,calm?900:650);
    } else {
      freeze(b); b.classList.add("gone","miss"); burst(b,false);
      combo=0; hearts--; addMiss(cur.target); floatText(b,`${esc(w)} <small>≠ từ bạn nghe</small>`,"bad");
      sfx("wrong"); buzz([30,40,30]); mood("sad"); stage.classList.remove("shake"); void stage.offsetWidth; if(!calm) stage.classList.add("shake");
      hud(); if(hearts<=0){ locked=true; reveal(); T(end,1300); } else T(()=>say(cur.target),450);
    }
  }
  function D_bonus(){ return Math.min(10,Math.floor(hits/6)*2); }
  function addMiss(w){ missed.set(w,vi(w)); }
  function clearRound(keep){
    if(!cur) return;
    cur.els.forEach(e=>{ if(e!==keep&&!e.classList.contains("gone")){ freeze(e); e.classList.add("gone","fade"); setTimeout(()=>e.remove(),400); } });
    const k=keep; if(k) setTimeout(()=>k.remove(),450);
    cur=null;
  }
  function reveal(){
    if(!cur) return; const t=cur.els.find(e=>e.dataset.w===cur.target);
    if(t&&t.isConnected){ freeze(t); t.classList.add("gone","show"); }
    flash(`Từ đúng: <b>${esc(cur.target)}</b>${vi(cur.target)?` · ${esc(vi(cur.target))}`:""}`,"bad");
    const keep=cur; setTimeout(()=>keep.els.forEach(e=>e.remove()),1200); cur=null;
  }
  function escaped(b){
    if(stopped||locked) return;
    locked=true; combo=0; hearts--; addMiss(cur.target); sfx("wrong"); buzz([30,40,30]); mood("sad");
    const target=cur.target; cur.els.forEach(e=>{ if(e!==b){ freeze(e); e.classList.add("gone","fade"); } });
    const keep=cur.els; cur=null; setTimeout(()=>keep.forEach(e=>e.remove()),450);
    flash(`Bóng bay mất rồi! Từ đúng: <b>${esc(target)}</b>${vi(target)?` · ${esc(vi(target))}`:""}`,"bad"); say(target);
    hud(); T(hearts<=0?end:spawn,hearts<=0?1400:1700);
  }

  function pause(){ if(stopped||paused) return; paused=true; stage.classList.add("paused"); $("#bbPz",v).classList.add("on"); timers.forEach(clearTimeout); timers=[]; }
  function resume(){ if(stopped||!paused) return; paused=false; stage.classList.remove("paused"); $("#bbPz",v).classList.remove("on");
    if(!cur&&hearts>0) T(spawn,300); else if(cur) T(()=>say(cur.target),200); else if(hearts<=0) T(end,300); }
  const onVis=()=>{ if(document.hidden) pause(); };
  const onHash=()=>{ if(location.hash!==hash) cleanup(); };
  const onKey=e=>{ if(e.key==="Escape"){ paused?resume():pause(); } else if((e.key==="r"||e.key==="R")&&cur&&!paused) say(cur.target); };
  function cleanup(){
    if(stopped) return; stopped=true; timers.forEach(clearTimeout); timers=[];
    document.removeEventListener("visibilitychange",onVis); removeEventListener("hashchange",onHash); removeEventListener("keydown",onKey);
    try{ window.Speech&&Speech.stop&&Speech.stop(); }catch(e){}
    if(stopGame===cleanup) stopGame=null;
  }
  function end(){
    if(stopped) return;
    cleanup();
    const f=A.state.flags=A.state.flags||{}, prev=best(), nb=score>prev; if(nb) f.bubble=score;
    f.bubblePlays=(+f.bubblePlays||0)+1;
    const xp=5+Math.min(35,hits*2); A.addXP&&A.addXP(xp); A.save&&A.save();
    sfx(nb&&score>0?"level":"done"); if(nb&&score>0&&A.confetti) A.confetti();
    const list=[...missed].slice(0,20);
    v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end bb-intro">${mascot(nb&&score>0?"cheer":score>=100?"happy":"think",110,"float")}
    <div class="big">${score}</div><p>${nb&&score>0?"🎉 Kỷ lục mới!":"Kỷ lục: "+prev}</p>
    <p>Nghe đúng ${hits} từ · Combo cao nhất ${bestCombo} · +${xp} XP</p>
    ${list.length?`<h2 class="bb-h2">Từ cần nghe lại (${list.length})</h2><div class="bb-miss">${list.map(([w,m])=>`<button class="bb-mi" data-say="${esc(w)}">${SPK}<b>${esc(w)}</b><span>${esc(m)}</span></button>`).join("")}</div>`:(hits?`<p>Không sót từ nào, tai thính quá!</p>`:"")}
    <div class="gm-row"><button class="btn primary" id="bbAgain">Chơi lại</button><a class="btn ghost" href="#/train">Xong</a></div></section>`;
    $("#bbAgain",v).onclick=()=>play(v,slow);
    window.scrollTo(0,0);
  }

  stopGame=cleanup;
  document.addEventListener("visibilitychange",onVis); addEventListener("hashchange",onHash); addEventListener("keydown",onKey);
  $("#bbSay",v).onclick=()=>{ if(cur&&!paused) say(cur.target); const s=$("#bbSay",v); s.classList.remove("ping"); void s.offsetWidth; s.classList.add("ping"); };
  $("#bbRes",v).onclick=resume;
  hud();
  if(!pool().length){ stage.insertAdjacentHTML("beforeend",`<p class="bb-empty">Chưa tải được từ vựng. Thử mở lại trang nhé.</p>`); return; }
  flash("Sẵn sàng… nghe nhé!",""); T(spawn,700);
}
window.__bubble={makeRound,pool};
})();
