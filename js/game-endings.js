/* Cacao English: "Đuôi -ed và -s", route #/game/endings
   Thẻ từ rơi xuống, chạm đúng rổ âm cuối: /t/ /d/ /ɪd/ (-ed) hoặc /s/ /z/ /ɪz/ (-s/-es).
   20 thẻ, 3 tim, mỗi vòng 5 thẻ, đổi qua lại giữa -ed và -s.
   Kỷ lục: state.flags.endingsBest = điểm */
(function(){
const A=window.App; if(!A||!A.route) return;
const {route,view,$,$$,esc}=A;
const CARDS=20, LIVES=3, PER=5, FALL0=7, FALL1=3.4, HOLD=.9;

/* mỗi dòng: âm cuối của từ GỐC (trước khi thêm đuôi):các từ.
   Đáp án được suy ra từ âm cuối theo quy tắc chuẩn. Không thêm ngoại lệ (houses, mouths),
   tính từ đuôi -ed đọc /ɪd/ (naked, wicked...) hay từ có hai cách đọc. */
const RAW={
ed:`p:helped stopped hoped jumped shopped dropped typed
k:looked worked cooked talked walked liked asked thanked
f:laughed coughed
s:missed kissed passed danced fixed
ʃ:washed finished brushed pushed
tʃ:watched reached touched matched
b:robbed rubbed grabbed
g:hugged begged jogged
v:lived loved moved arrived
z:closed sneezed
dʒ:changed arranged
m:climbed seemed
n:opened cleaned rained listened
l:called filled smiled
r:shared stirred
eɪ:played stayed
ɔɪ:enjoyed
oʊ:showed followed
aɪ:cried tried
t:wanted waited visited started painted counted invited shouted rested tasted acted collected planted lifted lasted hated
d:needed ended decided added landed folded mended sounded attended recorded guided included provided pretended`,

s:`p:stops cups maps helps sleeps ships lamps
t:cats hats wants sits students tickets writes boats gifts
k:books looks ducks likes cooks parks drinks
f:laughs coughs chefs cliffs
θ:myths months
b:cabs jobs crabs
d:beds birds rides
g:dogs bags legs eggs
v:loves gloves drives
m:comes rooms swims
n:pens runs phones trains
ŋ:sings songs
l:calls balls
r:cars chairs doors
eɪ:plays days
oʊ:goes shows
aɪ:flies
i:trees keys
ɔɪ:boys
s:buses classes kisses glasses boxes faces places dances
z:roses noses prizes sizes quizzes
ʃ:washes brushes dishes wishes finishes
tʃ:watches teaches matches catches beaches peaches
dʒ:pages bridges changes oranges judges
ʒ:massages`
};

const SIB=["s","z","ʃ","ʒ","tʃ","dʒ"], VOICELESS=["p","t","k","f","θ","s","ʃ","tʃ"], VOWEL=["eɪ","ɔɪ","oʊ","aɪ","i"];
const BUCKETS={ed:["t","d","ɪd"], s:["s","z","ɪz"]};
const TITLE={ed:"Đuôi -ed",s:"Đuôi -s / -es"};
const answerOf=(type,end)=>type==="ed"
  ? (end==="t"||end==="d"?"ɪd":VOICELESS.includes(end)?"t":"d")
  : (SIB.includes(end)?"ɪz":VOICELESS.includes(end)?"s":"z");
function reason(it){
  const e=`/${it.end}/`, a=`/${it.ans}/`;
  if(it.ans==="ɪd"||it.ans==="ɪz") return `âm cuối ${e} → ${a}`;
  if(VOWEL.includes(it.end)) return `kết thúc bằng nguyên âm ${e} → ${a}`;
  return `âm cuối ${e} ${VOICELESS.includes(it.end)?"vô thanh":"hữu thanh"} → ${a}`;
}

const DATA={};
for(const type in RAW) DATA[type]=RAW[type].split("\n").flatMap(line=>{
  const [end,list]=line.split(":");
  return list.split(" ").map(w=>({w,type,end,ans:answerOf(type,end)}));
});

const mascot=(n,s,c)=>window.Fun&&Fun.mascot?Fun.mascot(n,s,c):"";
const sfx=n=>{ try{ window.Fun&&Fun.sfx&&Fun.sfx(n); }catch(e){} };
const buzz=p=>{ try{ window.Fun&&Fun.buzz&&Fun.buzz(p); }catch(e){} };
const speak=t=>{ try{ if(window.Speech) Speech.speak(t,{}); }catch(e){} };
const hush=()=>{ try{ window.Speech&&Speech.stop&&Speech.stop(); }catch(e){} };
const best=()=>+((A.state.flags&&A.state.flags.endingsBest)||0);
const mult=c=>Math.min(3,1+Math.floor(c/4));
const heart=on=>`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 21l-8.3-8.1a5.3 5.3 0 0 1 8.3-6.6 5.3 5.3 0 0 1 8.3 6.6z" fill="${on?"#B5463A":"none"}" stroke="${on?"#B5463A":"currentColor"}" stroke-width="2" opacity="${on?1:.4}"/></svg>`;

function css(){
  if(document.getElementById("edCss")) return;
  const s=document.createElement("style"); s.id="edCss"; s.textContent=`
.ed-wrap{max-width:560px;margin:0 auto}
.ed-wrap .btn{min-height:44px}
.ed-hud{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}
.ed-hearts{display:flex;gap:2px;min-width:72px;color:var(--ink)}
.ed-round{text-align:center;font-weight:800;font-size:16px;color:#8A4B2D;margin-bottom:6px}
[data-theme="dark"] .ed-round{color:#F0C49C}
.ed-stage{position:relative;height:clamp(150px,30vh,300px);overflow:hidden;border-radius:var(--r-xl);border:1px solid var(--stroke);background:linear-gradient(180deg,#F8ECD8,#E6C6A0)}
[data-theme="dark"] .ed-stage{background:linear-gradient(180deg,#2B1D17,#56392A)}
.ed-card{position:absolute;left:0;right:0;top:0;width:max-content;max-width:90%;margin:0 auto;padding:14px 26px;border-radius:var(--r-lg);border-bottom:6px solid #6E412E;background:#FFF6EA;color:#4A2E22;font-size:clamp(26px,8vw,36px);font-weight:800;text-align:center;box-shadow:var(--shadow);will-change:transform}
.ed-card.good{background:#DCEBD2;color:#20401F;border-color:#4F7A4A}
.ed-card.bad{background:#F4D5CD;color:#6A2318;border-color:#A6493A}
.ed-pick{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}
.ed-btn{min-width:0;min-height:72px;border-radius:var(--r-lg);border:0;border-bottom:5px solid rgba(0,0,0,.28);background:#8C5A43;color:#FFF9F0;font:inherit;font-size:24px;font-weight:800;cursor:pointer;touch-action:manipulation}
.ed-btn:active{transform:translateY(2px)}
.ed-btn:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.ed-btn:disabled{cursor:default;opacity:.45}
.ed-btn.good{background:#4F7A4A;opacity:1}
.ed-btn.bad{background:#A6493A;opacity:1}
.ed-fb{margin-top:10px;text-align:center;font-weight:700;font-size:15px;color:var(--ink2);min-height:24px}
.ed-why{margin-top:6px;padding:10px 12px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font-size:15px;line-height:1.5}
#edNext{width:100%;min-height:50px;margin-top:8px;scroll-margin-bottom:110px}
.ed-rules{text-align:left;max-width:400px;margin:12px auto;font-size:14px;line-height:1.6;color:var(--ink)}
.ed-res{display:block;width:100%;text-align:left;padding:9px 12px;border-radius:12px;border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font:inherit;font-size:14px;line-height:1.45;cursor:pointer;overflow-wrap:anywhere}
.ed-res span{display:block;color:var(--ink2)}`;
  document.head.appendChild(s);
}

let stopGame=null;
route(/^\/game\/endings$/, ()=>{ if(stopGame) stopGame(); css(); menu(view()); });

function menu(v){
  v.innerHTML=`<div class="ed-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot("happy",110,"float")}
  <h1 class="display">Đuôi -ed và -s</h1><p>Thẻ từ đang rơi, chạm đúng âm cuối trước khi thẻ chạm đáy. ${CARDS} thẻ, ${LIVES} tim, càng về sau rơi càng nhanh.</p>
  <div class="ed-rules"><b>-ed:</b> sau /t/, /d/ đọc /ɪd/; sau âm vô thanh đọc /t/; còn lại đọc /d/.<br><b>-s/-es:</b> sau âm gió /s z ʃ ʒ tʃ dʒ/ đọc /ɪz/; sau âm vô thanh /p t k f θ/ đọc /s/; còn lại đọc /z/.</div>
  <p>Kỷ lục ${best()}</p><div class="gm-row"><button class="btn primary" id="edGo">Bắt đầu</button></div></section></div>`;
  $("#edGo",v).onclick=()=>{ sfx("tap"); play(v); };
}

const seen=new Set();   /* tránh lặp từ giữa các lượt trong cùng phiên */
/* mỗi vòng 5 thẻ: đủ cả 3 rổ, 2 thẻ còn lại ngẫu nhiên */
function dealRound(type,used){
  const extra=A.shuffle([...BUCKETS[type],...BUCKETS[type]]).slice(0,PER-3);
  return A.shuffle([...BUCKETS[type],...extra]).map(ans=>{
    const pool=DATA[type].filter(x=>x.ans===ans&&!used.has(x));
    let free=pool.filter(x=>!seen.has(x));
    if(!free.length){ pool.forEach(x=>seen.delete(x)); free=pool; }
    const it=A.shuffle(free)[0]; used.add(it); seen.add(it); return it;
  });
}

function play(v){
  if(stopGame) stopGame();
  const gen=A._gen, hash=location.hash, first=Math.random()<.5?0:1;
  const used=new Set(), missed=[];
  let queue=[], q=null, n=0, score=0, right=0, lives=LIVES, combo=0, top=0, p=0, dur=FALL0, raf=0, last=0, turn=0, shown=0;
  let locked=true, stopped=false;

  v.innerHTML=`<div class="ed-wrap">${A.backLink("/train","Thoát")}<div class="ed-hud"><div class="ed-hearts" id="edH" role="img"></div>
  <div class="gm-stat" style="text-align:center"><small>Điểm</small><span id="edS">0</span></div>
  <div class="gm-stat" style="text-align:right;min-width:72px"><small>Thẻ</small><span id="edN"></span></div></div>
  <div class="ed-round" id="edR" aria-live="polite"></div>
  <div class="ed-stage" id="edStage"><div class="ed-card" id="edCard" lang="en" aria-live="assertive"></div></div>
  <div class="ed-pick" id="edO"></div><div class="ed-fb" id="edF" aria-live="polite"></div></div>`;
  const stage=$("#edStage",v), card=$("#edCard",v), opts=$("#edO",v), fb=$("#edF",v);

  const gone=()=>A._gen!==gen||location.hash!==hash||!stage.isConnected;
  function cleanup(){
    if(stopped) return; stopped=true; if(raf) cancelAnimationFrame(raf); raf=0;
    removeEventListener("hashchange",onHash); removeEventListener("keydown",onKey);
    if(stopGame===cleanup) stopGame=null;
  }
  const onHash=()=>{ if(location.hash!==hash) cleanup(); };
  const place=()=>{ const room=Math.max(0,stage.clientHeight-card.offsetHeight); card.style.transform=`translateY(${Math.max(0,Math.min(1,p))*room}px)`; };
  /* dt bị chặn trên nên chuyển sang tab khác thẻ không rơi */
  function frame(now){
    raf=0; if(stopped) return; if(gone()){ cleanup(); return; }
    const dt=document.hidden?0:Math.min(.1,Math.max(0,(now-(last||now))/1000)); last=now;
    if(!locked){
      p+=dt/dur; place();
      if(p>=1) answer(null);
    }
    raf=requestAnimationFrame(frame);
  }

  function hud(){
    $("#edS",v).textContent=score; $("#edN",v).textContent=Math.min(n,CARDS)+"/"+CARDS;
    const h=$("#edH",v); h.innerHTML=[...Array(LIVES)].map((_,i)=>heart(i<lives)).join(""); h.setAttribute("aria-label",`Còn ${lives} tim`);
  }

  function round(){
    const r=Math.floor(n/PER), type=(r+first)%2?"s":"ed", fresh=n%PER===0;
    if(fresh) queue=dealRound(type,used);
    q=queue.pop(); n++; turn++; shown=Date.now();
    dur=FALL0-(FALL0-FALL1)*(n-1)/(CARDS-1);
    p=fresh?-HOLD/dur:0;   /* đầu vòng cho một nhịp để nhìn rổ mới */
    $("#edR",v).textContent=`Vòng ${r+1}/${CARDS/PER} · ${TITLE[type]}`;
    card.className="ed-card"; card.textContent=q.w; fb.innerHTML="";
    opts.innerHTML=BUCKETS[type].map(b=>`<button type="button" class="ed-btn" data-a="${b}">/${b}/</button>`).join("");
    $$(".ed-btn",opts).forEach(b=>b.onclick=()=>answer(b.dataset.a));
    hud(); place(); locked=false;
  }

  /* val = null khi thẻ chạm đáy */
  function answer(val){
    /* bỏ qua cú chạm đúp lọt sang thẻ mới */
    if(locked||stopped||gone()||(val!==null&&Date.now()-shown<300)) return;
    locked=true; const it=q, my=turn, ok=val===it.ans;
    $$(".ed-btn",opts).forEach(b=>{ b.disabled=true; if(b.dataset.a===it.ans) b.classList.add("good"); else if(b.dataset.a===val) b.classList.add("bad"); });
    card.classList.add(ok?"good":"bad");
    hush(); speak(it.w);
    const why=`<div class="ed-why"><b lang="en">${esc(it.w)}</b> /${it.ans}/ · ${esc(reason(it))}</div>`;
    const done=n>=CARDS;
    if(ok){
      right++; combo++; top=Math.max(top,combo);
      const gain=10*mult(combo); score+=gain; sfx(combo%4===0?"combo":"right"); buzz(12);
      fb.innerHTML=`Chính xác! +${gain}${combo>1?` · 🔥 ${combo}`:""}${why}`;
      hud();
      A.later(()=>{ if(my===turn&&!stopped&&!gone()){ if(done) end(); else round(); } },1600);
    } else {
      combo=0; lives--; missed.push(it); sfx("wrong"); buzz([40,30,40]); hud();
      const over=lives<=0||done;
      fb.innerHTML=`${val===null?"Hết giờ!":"Chưa đúng."} Mất 1 tim.${why}<button type="button" class="btn primary" id="edNext">${over?"Xem kết quả":"Thẻ tiếp ▶"}</button>`;
      const at=Date.now(), nx=$("#edNext",v);
      nx.onclick=()=>{ if(stopped||gone()||my!==turn||Date.now()-at<400) return; hush(); if(over) end(); else { round(); window.scrollTo(0,0); } };
      nx.scrollIntoView({block:"nearest"});
    }
  }

  function onKey(e){
    if(gone()){ cleanup(); return; }
    if(e.repeat||e.ctrlKey||e.metaKey||e.altKey) return;
    const i=["1","2","3"].indexOf(e.key);
    if(i>=0){ const b=$$(".ed-btn",opts)[i]; if(b) answer(b.dataset.a); }
    else if(e.key==="Enter"&&locked&&!e.target.closest("button,a")){ const nx=$("#edNext",v); if(nx){ e.preventDefault(); nx.click(); } }
  }

  function end(){
    cleanup(); turn++; hush();
    const won=lives>0, bonus=won?lives*10:0; score+=bonus;
    const prev=best(), nb=score>prev;
    if(nb){ A.state.flags=A.state.flags||{}; A.state.flags.endingsBest=score; }
    /* trả lời sai bị trừ để bấm bừa không lời XP */
    const xp=right?Math.max(2,Math.min(40,3+right*2-missed.length)):0;
    if(xp&&A.addXP) A.addXP(xp); A.save&&A.save(); sfx("level"); if(nb&&A.confetti) A.confetti();
    v.innerHTML=`<div class="ed-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot(won&&right>=15?"cheer":right>=8?"happy":"think",110,"float")}
    <div class="big">${score}</div><p>${nb?"Kỷ lục mới!":"Kỷ lục: "+prev}</p><p>Đúng ${right}/${n} thẻ · Combo dài nhất ${top}${bonus?` · Thưởng tim +${bonus}`:""} · +${xp} XP</p>
    ${missed.length?`<h2 style="font-size:16px;margin:18px 0 8px;color:var(--ink)">Từ nên nghe lại (${missed.length})</h2><div style="display:grid;gap:6px">${missed.map((m,i)=>`<button type="button" class="ed-res" data-m="${i}"><b lang="en">🔊 ${esc(m.w)}</b> /${m.ans}/<span>${esc(reason(m))}</span></button>`).join("")}</div>`:""}
    <div class="gm-row"><button class="btn primary" id="gmAgain">Chơi lại</button><a class="btn ghost" href="#/train">Xong</a></div></section></div>`;
    $$("[data-m]",v).forEach(b=>b.onclick=()=>speak(missed[+b.dataset.m].w));
    $("#gmAgain",v).onclick=()=>play(v);
    window.scrollTo(0,0);
  }

  stopGame=cleanup; addEventListener("hashchange",onHash); addEventListener("keydown",onKey);
  window.scrollTo(0,0);
  round(); raf=requestAnimationFrame(frame);
}
window.__endingsData=DATA;
})();
