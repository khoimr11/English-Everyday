/* Cacao English: "Cacao câu cá" listening game, route /game/fishing.
   Nghe một từ rồi chạm con cá mang từ đó. Từ vựng: js/data-core-a.js, data-core-b.js (tải khi cần).
   Kỷ lục: state.flags.fishing = {A1:điểm, A2:điểm, B1:điểm} */
(function(){
const A=window.App; if(!A||!A.route) return;
const {route,view,$,$$,esc}=A;
const cur=(document.currentScript&&document.currentScript.src)||"";
const VER=(cur.match(/[?&]v=(\d+)/)||[])[1]||"";

const ROUNDS=12, FISH=4;
/* cross: số giây để cá bơi hết bề ngang; time: số giây cho mỗi lượt */
const LV={A1:{vi:"Nhập môn",cross:10,time:15},A2:{vi:"Cơ bản",cross:8.5,time:13},B1:{vi:"Trung cấp",cross:7,time:11}};
/* từ phát âm giống nhau: không bao giờ cho bơi cùng một lượt */
const HOMO="ate eight,be bee,buy by bye,cell sell,dear deer,eye i,fair fare,flour flower,for four,hear here,hour our,knew new,know no,mail male,meat meet,one won,pair pear,peace piece,plain plane,right write,road rode,sea see,son sun,some sum,tail tale,their there,threw through,to too two,wait weight,way weigh,weak week,wear where,which witch,whole hole,wood would,break brake,bored board,red read,blue blew,passed past,allowed aloud,higher hire,court caught,sight site,steal steel,waist waste,principal principle"
  .split(",").map(s=>s.split(" "));
const sameSound=(a,b)=>HOMO.some(g=>g.includes(a)&&g.includes(b));
const COLORS=["#B8654A","#5E7F6B","#A87422","#7E5A78","#4F7C91","#8C4F3D"];

const rnd=(a,b)=>a+Math.random()*(b-a);
const sfx=n=>{ try{ window.Fun&&Fun.sfx&&Fun.sfx(n); }catch(e){} };
const buzz=p=>{ try{ window.Fun&&Fun.buzz&&Fun.buzz(p); }catch(e){} };
const mascot=(m,s,c)=>window.Fun&&Fun.mascot?Fun.mascot(m,s,c):"";
const speak=(w,slow)=>{ try{ window.Speech&&Speech.speak(w,slow?{slow:true}:{}); }catch(e){} };
const reduceMQ=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
const bests=()=>(A.state.flags&&A.state.flags.fishing)||{};
const best=l=>+bests()[l]||0;
const heart=on=>`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 21l-8.3-8.1a5.3 5.3 0 0 1 8.3-6.6 5.3 5.3 0 0 1 8.3 6.6z" fill="${on?"#E4505A":"none"}" stroke="${on?"#E4505A":"currentColor"}" stroke-width="2" opacity="${on?1:.4}"/></svg>`;

/* ---------- từ vựng ---------- */
function pool(level){
  const seen=new Set(), out=[];
  (window.CORE_WORDS||[]).forEach(x=>{
    if(!x||x.lv!==level||!x.vi||!/^[a-z]{2,10}$/.test(x.w)||seen.has(x.w)) return;
    const vi=String(x.vi).split(/[,;(/]/)[0].trim(); if(!vi) return;
    seen.add(x.w); out.push({w:x.w,vi});
  });
  return out;
}
const ready=()=>Object.keys(LV).every(l=>pool(l).length>=50);
function loadOne(f){
  return new Promise(res=>{
    const s=document.createElement("script");
    s.src="js/"+f+(VER?"?v="+VER:""); s.async=false;
    s.onload=()=>res(); s.onerror=()=>{ s.remove(); res(); };
    document.head.appendChild(s);
  });
}
let loading=null;
function load(){
  if(ready()) return Promise.resolve();
  if(!loading) loading=Promise.all(["data-core-a.js","data-core-b.js"].map(loadOne)).then(()=>{ loading=null; });
  return loading;
}

function css(){
  if(document.getElementById("cfCss")) return;
  const s=document.createElement("style"); s.id="cfCss"; s.textContent=`
.cf-wrap{max-width:620px;margin:0 auto}
.cf-hud{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}
.cf-hearts{display:flex;gap:2px;min-width:72px;color:var(--ink)}
.cf-bar{display:flex;gap:8px;justify-content:center;margin-bottom:8px}
.cf-bar .btn{min-height:44px}
.cf-msg{min-height:44px;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:700;font-size:15px;line-height:1.35;color:var(--ink2);overflow-wrap:anywhere}
.cf-msg.good{color:#3F7A4E}
.cf-msg.bad{color:#B5463A}
[data-theme="dark"] .cf-msg.good{color:#9ED0A8}
[data-theme="dark"] .cf-msg.bad{color:#FF9C8C}
.cf-stage{position:relative;overflow:hidden;border-radius:var(--r-xl);border:1px solid var(--stroke);box-shadow:var(--shadow);background:linear-gradient(180deg,#F4E6CF 0,#D9B58F 9%,#B98A68 55%,#7A5443 100%);height:380px;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
[data-theme="dark"] .cf-stage{background:linear-gradient(180deg,#6B5142 0,#4A362C 9%,#35261F 55%,#201713 100%)}
.cf-bubble{position:absolute;bottom:-20px;width:10px;height:10px;border-radius:50%;border:1.5px solid rgba(255,246,234,.55);animation:cfUp 7s linear infinite;pointer-events:none}
.cf-weed{position:absolute;bottom:-6px;width:14px;border-radius:14px 14px 0 0;background:rgba(84,104,66,.55);transform-origin:bottom;animation:cfSway 4s ease-in-out infinite alternate;pointer-events:none}
.cf-fish{position:absolute;left:0;top:0;display:flex;align-items:center;min-height:56px;padding:0;margin:0;border:0;background:none;cursor:pointer;touch-action:manipulation;font:inherit;will-change:transform;color:#FFF9F0;--c:#B8654A}
.cf-fish.left{flex-direction:row-reverse}
.cf-tail{width:22px;height:34px;background:var(--c);filter:brightness(.85);clip-path:polygon(0 0,100% 50%,0 100%,28% 50%);margin-right:-5px}
.cf-fish.left .cf-tail{transform:scaleX(-1);margin:0 0 0 -5px}
.cf-body{position:relative;display:block;min-width:84px;padding:13px 26px 13px 18px;border-radius:46% 50% 50% 46%/60% 60% 60% 60%;background:var(--c);box-shadow:inset 0 -7px 0 rgba(0,0,0,.14),inset 0 5px 0 rgba(255,255,255,.18),0 8px 16px -8px rgba(30,14,6,.7);font-weight:800;font-size:18px;line-height:1.3;white-space:nowrap;text-align:center}
.cf-fish.left .cf-body{padding:13px 18px 13px 26px;border-radius:50% 46% 46% 50%/60% 60% 60% 60%}
.cf-body::after{content:"";position:absolute;top:13px;right:11px;width:7px;height:7px;border-radius:50%;background:#2A1A12;box-shadow:0 0 0 2.5px #FFF9F0}
.cf-fish.left .cf-body::after{right:auto;left:11px}
.cf-fish:focus-visible .cf-body{outline:3px solid #FFF9F0;outline-offset:2px}
.cf-fish.good{--c:#4C8A5B;z-index:2}
.cf-fish.bad{--c:#B5463A}
.cf-fish.good,.cf-fish.bad{cursor:default}
.cf-fish.out{opacity:0;transition:opacity .45s .35s}
.cf-pause{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:rgba(20,12,8,.62);color:#FFF6EA;z-index:3;text-align:center;padding:16px}
.cf-pause.on{display:flex}
.cf-levels{display:grid;gap:8px;margin:14px auto 0;max-width:360px}
.cf-levels .btn{min-height:52px;justify-content:space-between;display:flex;align-items:center;gap:10px;width:100%}
.cf-check{display:inline-flex;align-items:center;gap:8px;min-height:44px;font-size:14px;color:var(--ink2);cursor:pointer;margin-top:8px}
.cf-row{display:flex;justify-content:space-between;gap:10px;padding:9px 12px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font-size:14px;text-align:left}
.cf-row span{color:var(--ink2);text-align:right}
@keyframes cfUp{to{transform:translateY(-640px)}}
@keyframes cfSway{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}
@media (prefers-reduced-motion:reduce){.cf-bubble,.cf-weed{animation:none}}`;
  document.head.appendChild(s);
}

/* ---------- màn hình ---------- */
let stopGame=null;
route(/^\/game\/fishing$/, ()=>{
  if(stopGame) stopGame();
  css(); menu(view(),reduceMQ());
});

function menu(v,slow){
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end cf-wrap">${mascot("happy",110,"float")}
  <h1 class="display">Cacao câu cá</h1><p>Nghe một từ rồi chạm vào con cá mang đúng từ đó. ${ROUNDS} lượt, 3 tim, đúng liên tiếp được nhân điểm (tối đa x5).</p>
  <div class="cf-levels">${Object.keys(LV).map((l,i)=>`<button class="btn ${i?"ghost":"primary"}" data-lv="${l}"><b>${l} · ${LV[l].vi}</b><span>Kỷ lục ${best(l)}</span></button>`).join("")}</div>
  <label class="cf-check"><input type="checkbox" id="cfSlow" ${slow?"checked":""}> Chế độ chậm, cá bơi thong thả</label></section>`;
  $$("[data-lv]",v).forEach(b=>b.onclick=()=>{
    const lv=b.dataset.lv, sl=$("#cfSlow",v).checked, gen=A._gen;
    $$("[data-lv]",v).forEach(x=>x.disabled=true);
    load().then(()=>{
      if(A._gen!==gen||!b.isConnected) return;
      if(pool(lv).length<FISH){ A.toast&&A.toast("Chưa tải được từ vựng, hãy kiểm tra mạng rồi thử lại."); $$("[data-lv]",v).forEach(x=>x.disabled=false); return; }
      play(v,lv,sl);
    });
  });
}

function play(v,level,slow){
  if(stopGame) stopGame();
  const gen=A._gen, hash=location.hash, cfg=LV[level];
  /* ưu tiên từ có sẵn file âm thanh */
  let words=pool(level);
  const clips=words.filter(x=>window.Speech&&Speech.hasClip&&Speech.hasClip(x.w));
  if(clips.length>=40) words=clips;
  const targets=A.shuffle(words).slice(0,ROUNDS), total=targets.length;
  v.innerHTML=`<div class="cf-wrap">${A.backLink("/train","Thoát")}<div class="cf-hud"><div class="cf-hearts" id="cfH" role="img"></div>
  <div class="gm-stat" style="text-align:center"><small>Lượt</small><span id="cfR"></span></div>
  <div class="gm-stat" style="text-align:center"><small>Combo</small><span id="cfC">x1</span></div>
  <div class="gm-stat" style="text-align:right;min-width:56px"><small>Điểm</small><span id="cfS">0</span></div></div>
  <div class="gm-bar"><i id="cfT"></i></div>
  <div class="cf-bar"><button class="btn primary" id="cfSay">🔊 Nghe lại</button><button class="btn ghost" id="cfSaySlow">🐢 Đọc chậm</button></div>
  <div class="cf-msg" id="cfM" aria-live="polite"></div>
  <div class="cf-stage" id="cfStage"><div id="cfFish"></div>
  <div class="cf-pause" id="cfPz"><b style="font-size:22px">Tạm dừng</b><button class="btn primary" id="cfRes">Câu tiếp</button></div></div></div>`;
  const stage=$("#cfStage",v), layer=$("#cfFish",v), bar=$("#cfT",v), msg=$("#cfM",v);
  [8,22,47,68,88].forEach((x,i)=>stage.insertAdjacentHTML("afterbegin",`<i class="cf-bubble" style="left:${x}%;animation-delay:-${i*1.7}s"></i>`));
  [[4,70],[9,44],[84,56],[92,88]].forEach(([x,h],i)=>stage.insertAdjacentHTML("afterbegin",`<i class="cf-weed" style="left:${x}%;height:${h}px;animation-delay:-${i}s"></i>`));

  let W=0,H=0,fish=[],r=0,score=0,combo=0,bestCombo=0,hits=0,hearts=3;
  let phase="play",left=0,wait=0,sayIn=0,t=0,raf=0,last=0,paused=false,stopped=false;
  const missed=new Map();
  const T=cfg.time*(slow?1.4:1);
  const mult=()=>Math.min(1+Math.floor(combo/3),5);

  function hud(){
    $("#cfS",v).textContent=score; $("#cfC",v).textContent="x"+mult(); $("#cfR",v).textContent=Math.min(r+1,total)+"/"+total;
    const h=$("#cfH",v); h.innerHTML=[0,1,2].map(i=>heart(i<hearts)).join(""); h.setAttribute("aria-label",`Còn ${hearts} tim`);
  }
  const tell=(html,cls)=>{ msg.className="cf-msg"+(cls?" "+cls:""); msg.innerHTML=html; };

  function size(){
    const w=stage.clientWidth; if(!w) return;
    /* chừa chỗ cho thanh tab dưới cùng */
    const tb=document.querySelector(".tabbar"), tr=tb&&tb.getBoundingClientRect();
    const floor=tr&&tr.height&&tr.top>innerHeight/2?tr.top:innerHeight;
    const h=Math.round(Math.max(300,Math.min(480,floor-(stage.getBoundingClientRect().top+scrollY)-8)));
    if(w===W&&h===H) return;
    const k=W?w/W:1; fish.forEach(f=>f.x*=k);
    W=w; H=h; stage.style.height=h+"px";
  }
  function place(f){
    const lh=(H-24)/FISH, bob=slow?0:Math.sin(t*2+f.seed)*4;
    f.el.style.transform=`translate3d(${f.x.toFixed(1)}px,${(16+f.lane*lh+(lh-56)/2+bob).toFixed(1)}px,0)`;
  }

  function round(){
    const target=targets[r];
    const others=[];
    for(const x of A.shuffle(words)){
      if(others.length>=FISH-1) break;
      if(x.w!==target.w&&!sameSound(x.w,target.w)) others.push(x);
    }
    const lanes=A.shuffle([0,1,2,3]), firstDir=Math.random()<.5?1:-1, cols=A.shuffle(COLORS), slots=A.shuffle([0,1,2,3]);
    layer.innerHTML="";
    fish=A.shuffle([target,...others]).map((d,i)=>{
      const lane=lanes[i], dir=lane%2?-firstDir:firstDir;
      const el=document.createElement("button"); el.type="button"; el.className="cf-fish"+(dir<0?" left":""); el.style.setProperty("--c",cols[i]);
      el.innerHTML=`<span class="cf-tail" aria-hidden="true"></span><span class="cf-body">${esc(d.w)}</span>`;
      layer.appendChild(el);
      const w=el.offsetWidth;
      /* mọi con cá đều thấy được ngay từ đầu lượt */
      const f={el,d,lane,dir,w,x:Math.max(0,W-w)*(slots[i]+.5)/FISH,v:rnd(.85,1.15),seed:rnd(0,7),done:false,good:d===target};
      el.addEventListener("pointerdown",e=>{ e.preventDefault(); tap(f); });
      el.addEventListener("click",e=>{ if(e.detail===0) tap(f); });   // bàn phím
      place(f); return f;
    });
    phase="play"; left=T; sayIn=.35; bar.style.transform="scaleX(1)";
    hud(); tell("Nghe rồi chạm vào con cá đúng");
  }

  function tap(f){
    if(stopped||paused||phase!=="play"||f.done) return;
    const target=targets[r]; f.done=true;
    if(f.good){
      combo++; bestCombo=Math.max(bestCombo,combo); hits++; const g=10*mult(); score+=g;
      f.el.classList.add("good"); sfx(combo%5===0?"combo":"right"); buzz(12);
      tell(`${esc(f.d.w)} = ${esc(f.d.vi)} &nbsp;·&nbsp; +${g}`,"good");
      fish.forEach(x=>{ if(x!==f) x.el.classList.add("out"); });
      phase="next"; wait=1.5;
    } else {
      f.el.classList.add("bad"); missed.set(target.w,target.vi); lose();
      tell(`Con đó là ${esc(f.d.w)} = ${esc(f.d.vi)}`,"bad");
      const el=f.el; A.later(()=>el.classList.add("out"),600);
      if(hearts<=0) reveal(); else sayIn=1;
    }
    hud();
  }
  function lose(){ hearts--; combo=0; sfx("wrong"); buzz([40,30,40]); }
  function reveal(){
    const target=targets[r];
    fish.forEach(f=>{ if(f.good){ f.done=true; f.el.classList.add("good"); f.x=Math.max(0,Math.min(W-f.w,f.x)); } else f.el.classList.add("out"); });
    tell(`Đáp án: ${esc(target.w)} = ${esc(target.vi)}`,"bad");
    phase="next"; wait=2; sayIn=0;
  }

  /* ----- vòng lặp ----- */
  function update(dt){
    t+=dt;
    if(sayIn>0){ sayIn-=dt; if(sayIn<=0&&phase==="play") speak(targets[r].w); }
    for(const f of fish){
      if(f.done) continue;
      f.x+=f.dir*f.v*(W/cfg.cross)*(slow?.6:1)*dt;
      /* bơi khuất hẳn thì quay lại từ phía bên kia */
      if(f.dir>0&&f.x>W) f.x=-f.w; else if(f.dir<0&&f.x<-f.w) f.x=W;
    }
    fish.forEach(place);
    if(phase==="play"){
      left-=dt; bar.style.transform=`scaleX(${Math.max(0,left/T).toFixed(3)})`;
      if(left<=0){ missed.set(targets[r].w,targets[r].vi); lose(); reveal(); hud(); }
    } else {
      wait-=dt;
      if(wait<=0){ if(hearts<=0||r+1>=total) end(); else { r++; round(); } }
    }
  }
  const gone=()=>A._gen!==gen||location.hash!==hash||!stage.isConnected;
  function frame(now){
    raf=0; if(stopped||paused) return; if(gone()){ cleanup(); return; }
    const dt=Math.min(.066,Math.max(0,(now-(last||now))/1000)); last=now;
    size(); update(dt);
    if(!stopped) raf=requestAnimationFrame(frame);
  }
  function pause(){ if(stopped||paused) return; paused=true; if(raf){ cancelAnimationFrame(raf); raf=0; } try{ Speech.stop(); }catch(e){} $("#cfPz",v).classList.add("on"); }
  function resume(){ if(stopped||!paused) return; paused=false; last=0; $("#cfPz",v).classList.remove("on"); if(phase==="play") sayIn=.2; raf=requestAnimationFrame(frame); }
  const onVis=()=>{ if(document.hidden) pause(); };
  const onHash=()=>{ if(location.hash!==hash) cleanup(); };
  const onKey=e=>{ if(gone()){ cleanup(); return; } if(e.key==="Escape") paused?resume():pause(); };
  function cleanup(){
    if(stopped) return; stopped=true; if(raf) cancelAnimationFrame(raf); raf=0;
    removeEventListener("hashchange",onHash); removeEventListener("keydown",onKey); document.removeEventListener("visibilitychange",onVis);
    fish=[]; if(stopGame===cleanup) stopGame=null;
  }
  function end(){
    cleanup();
    const prev=best(level), nb=score>prev;
    if(nb) A.state.flags.fishing={...bests(),[level]:score};
    const xp=5+Math.min(35,hits*2); A.addXP&&A.addXP(xp); A.save&&A.save(); sfx("level"); if(nb&&A.confetti) A.confetti();
    const list=[...missed];
    v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end cf-wrap">${mascot(hits>=10?"cheer":hits>=6?"happy":"think",110,"float")}
    <div class="big">${score}</div><p>${nb?"Kỷ lục mới!":"Kỷ lục "+level+": "+prev}</p><p>Câu được ${hits}/${total} con cá · Combo cao nhất ${bestCombo} · +${xp} XP</p>
    ${list.length?`<h2 style="font-size:16px;margin:18px 0 8px;color:var(--ink)">Từ cần nghe lại (${list.length})</h2>
    <div style="display:grid;gap:6px">${list.map(([w,vi])=>`<button class="cf-row" data-w="${esc(w)}" style="min-height:44px;font:inherit;cursor:pointer"><b>🔊 ${esc(w)}</b><span>${esc(vi)}</span></button>`).join("")}</div>`:""}
    <div class="gm-row"><button class="btn primary" id="gmAgain">Chơi lại</button><button class="btn ghost" id="cfLv">Đổi cấp độ</button><a class="btn ghost" href="#/train">Xong</a></div></section>`;
    $$("[data-w]",v).forEach(b=>b.onclick=()=>speak(b.dataset.w));
    $("#gmAgain",v).onclick=()=>play(v,level,slow);
    $("#cfLv",v).onclick=()=>menu(v,slow);
    window.scrollTo(0,0);
  }

  stopGame=cleanup;
  addEventListener("hashchange",onHash); addEventListener("keydown",onKey); document.addEventListener("visibilitychange",onVis);
  $("#cfSay",v).onclick=()=>{ if(!paused&&r<total) speak(targets[r].w); };
  $("#cfSaySlow",v).onclick=()=>{ if(!paused&&r<total) speak(targets[r].w,true); };
  $("#cfRes",v).onclick=resume;
  window.scrollTo(0,0);
  size(); round();
  if(document.hidden) pause(); else raf=requestAnimationFrame(frame);
}
})();
