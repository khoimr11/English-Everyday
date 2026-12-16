/* Cacao English — Duolingo-style lesson for a vocabulary topic.
   12–15 mixed exercises: picture, listen-and-pick, match pairs, build the sentence, listen-and-type, say it.
   5 hearts, combo, instant feedback sheet, crowns (5 levels per topic). */
(function(){
const A = window.App, {route,view,$,$$,esc} = A, ic = A.ic;
const V = () => window.VOCAB;
const pic = (w,size,fb) => window.Art ? Art.word(w[0], w[4], fb, size, "") : (w[4]||"");
const clean = s => String(s||"").toLowerCase().replace(/[’']/g,"'").replace(/[^a-z0-9' ]+/g," ").replace(/\s+/g," ").trim();
const crowns = id => ((A.state.flags.crowns||{})[id]||0);
A.crowns = crowns;

function tipFor(t){ const W=(window.VOCAB_WORLDS||[]); const w=W.find(x=>x.topics.some(tp=>tp[0]===t.id)); const tips=w&&(window.GRAMMAR_TIPS||{})[w.id]; if(!tips) return null;
  const k=w.topics.findIndex(tp=>tp[0]===t.id); return tips[(k+crowns(t.id))%tips.length]; }
function buildExercises(t){
  const all = t.branches.flatMap(b=>b.words.map(w=>({w,b})));
  const level = crowns(t.id);
  const st = w => { const c=A.state.cards[w[0].toLowerCase()]; return !c?0:c.reps; };
  // target words: 7 words, unseen first for low crowns, weakest first for higher crowns
  const sorted = A.shuffle(all.slice()).sort((a,b)=>st(a.w)-st(b.w));
  const target = sorted.slice(0, level>=3?8:7);
  const others = all.filter(x=>!target.includes(x));
  const distract = (x,n=3) => A.shuffle(all.filter(o=>o.w[0]!==x.w[0])).slice(0,n);
  const ex = [];
  const single = x => x.w[0].split(" ").length<=3;
  target.forEach((x,i)=>{ ex.push({type: i%2?"listen":"pic", x, opts:A.shuffle(distract(x).concat([x]))}); });
  ex.push({type:"match", pairs:A.shuffle(target.slice()).slice(0,5)});
  const withEx = A.shuffle(target.filter(x=>x.w[5] && x.w[5].split(" ").length<=9 && x.w[5].split(" ").length>=3)).slice(0,3);
  withEx.forEach(x=>ex.push({type:"build", x}));
  A.shuffle(target.filter(single)).slice(0, level>=2?3:2).forEach(x=>ex.push({type:"type", x}));
  if (Speech.srOK) A.shuffle(target).slice(0,2).forEach(x=>ex.push({type:"speak", x}));
  if (level>=1) A.shuffle(target).slice(0,2).forEach(x=>ex.push({type:"vi", x, opts:A.shuffle(distract(x).concat([x]))}));
  // keep pictures/listening early, harder production later
  const order = {pic:0,listen:0,vi:1,match:2,build:3,type:4,speak:5};
  const first = ex.filter(e=>order[e.type]<=1), rest = ex.filter(e=>order[e.type]>1);
  const tip = tipFor(t); const lst = A.shuffle(first).concat(tip?[{type:"tip",tip}]:[]).concat(rest.sort((a,b)=>order[a.type]-order[b.type]));
  return {list: lst, target, all};
}

function run(t){
  const v=view(); const {list, target} = buildExercises(t);
  let i=0, hearts=5, combo=0, best=0, ok=0, done=0; const t0=Date.now(); const mistakes=[];
  document.body.classList.add("lesson-mode");
  const quit=()=>{ document.body.classList.remove("lesson-mode"); A.go("/mindmap/"+t.id); };
  addEventListener("hashchange",()=>document.body.classList.remove("lesson-mode"),{once:true});
  function frame(inner, prompt){
    v.innerHTML=`<div class="ls" style="--c:${t.color}">
      <div class="ls-top"><button class="ls-x" id="lsx" aria-label="Thoát bài học">✕</button><div class="ls-bar"><i style="width:${Math.round(i/list.length*100)}%"></i>${combo>=3?`<b class="ls-combo">${combo} 🔥</b>`:""}</div><span class="ls-hearts" aria-label="${hearts} tim">❤️ ${hearts}</span></div>
      <h2 class="ls-q">${prompt}</h2><div class="ls-body">${inner}</div>
      <div class="ls-foot" id="foot"><button class="btn lg ls-check" id="chk" disabled>Kiểm tra</button></div></div>`;
    $("#lsx",v).onclick=()=>{ if (i===0 || confirm("Thoát bài học? Tiến độ bài này sẽ mất.")) quit(); };
  }
  function feedback(good, answer, extra=""){
    const foot=$("#foot",v); done++;
    if (good){ ok++; combo++; best=Math.max(best,combo); Fun.sfx(combo>=5&&combo%5===0?"combo":"right"); if(navigator.vibrate) navigator.vibrate(12); }
    else { combo=0; hearts--; Fun.sfx("wrong"); if(navigator.vibrate) navigator.vibrate([30,40,30]); }
    const cheers=["Tuyệt vời!","Chính xác!","Giỏi quá!","Quá đỉnh!","Hoàn hảo!"];
    foot.className="ls-foot "+(good?"good":"bad");
    foot.innerHTML=`<div class="ls-fb">${window.Fun?Fun.cat(good?"cheer":"sad",64,{}):""}<div><b>${good?cheers[Math.floor(Math.random()*cheers.length)]:"Chưa đúng rồi"}</b>${good?"":`<p>Đáp án: <span>${esc(answer)}</span></p>`}${extra}</div></div><button class="btn lg ls-next" id="nx">Tiếp tục</button>`;
    $("#nx",v).focus(); $("#nx",v).onclick=()=>{ i++; next(); };
  }
  function enable(on=true){ const b=$("#chk",v); if(b) b.disabled=!on; }
  function next(){
    if (hearts<=0) return out();
    if (i>=list.length) return finish();
    const e=list[i]; const x=e.x;
    if (e.type==="tip"){ const [ti,ex,e1,e2]=e.tip;
      frame(`<div class="ls-tip"><div class="ls-tip-h">${window.Art?Art.img("💡",54):"💡"}<div><small>Mẹo ngữ pháp</small><b>${esc(ti)}</b></div></div><p>${esc(ex)}</p>${[e1,e2].map(([en,vi])=>`<button class="ls-tip-ex" data-say="${esc(en)}"><span>🔊</span><span><b>${esc(en)}</b><small>${esc(vi)}</small></span></button>`).join("")}</div>`, "Ghi nhớ nhanh");
      $$(".ls-tip-ex",v).forEach(b=>b.onclick=()=>Speech.speak(b.dataset.say)); setTimeout(()=>Speech.speak(e1[0]),400);
      const c=$("#chk",v); c.disabled=false; c.textContent="Hiểu rồi"; c.classList.add("primary"); c.onclick=()=>{ Speech.stop(); i++; next(); }; return; }
    if (e.type==="pic" || e.type==="listen" || e.type==="vi"){
      const prompt = e.type==="pic" ? "Hình này là từ nào?" : e.type==="listen" ? "Nghe và chọn từ đúng" : `Chọn từ tiếng Anh nghĩa là “${esc(x.w[2])}”`;
      const head = e.type==="pic" ? `<div class="ls-pic">${pic(x.w,150,x.b.e)}</div>` : e.type==="listen" ? `<div class="ls-say"><button class="ls-spk" id="spk" aria-label="Nghe lại">🔊</button><button class="ls-spk sm" id="spk2" aria-label="Nghe chậm">🐢</button></div>` : "";
      frame(`${head}<div class="ls-opts ${e.type==="listen"?"withpic":""}">${e.opts.map(o=>`<button class="ls-opt" data-k="${esc(o.w[0])}">${e.type==="listen"?`<span class="ls-oi">${pic(o.w,56,o.b.e)}</span>`:""}<span>${esc(o.w[0])}</span></button>`).join("")}</div>`, prompt);
      if (e.type!=="pic"){ const say=s=>Speech.speak(x.w[0],{slow:s}); if($("#spk",v)) { $("#spk",v).onclick=()=>say(false); $("#spk2",v).onclick=()=>say(true); setTimeout(()=>say(false),250); } }
      let pick=null; $$(".ls-opt",v).forEach(b=>b.onclick=()=>{ $$(".ls-opt",v).forEach(y=>y.classList.remove("sel")); b.classList.add("sel"); pick=b.dataset.k; enable(); if(e.type!=="listen") Speech.speak(pick); });
      $("#chk",v).onclick=()=>{ const good=pick===x.w[0]; $$(".ls-opt",v).forEach(y=>{ y.disabled=true; if(y.dataset.k===x.w[0]) y.classList.add("right"); else if(y.dataset.k===pick) y.classList.add("wrong"); }); if(!good) mistakes.push(x); if(good&&e.type==="pic") Speech.speak(x.w[0]); feedback(good, x.w[0]+" · "+x.w[2]); };
    }
    else if (e.type==="match"){
      const L=A.shuffle(e.pairs.slice()), R=A.shuffle(e.pairs.slice()); let sel=null, left=e.pairs.length, errs=0;
      frame(`<div class="ls-match"><div>${L.map(p=>`<button class="ls-m" data-s="en" data-k="${esc(p.w[0])}">${esc(p.w[0])}</button>`).join("")}</div><div>${R.map(p=>`<button class="ls-m" data-s="vi" data-k="${esc(p.w[0])}">${esc(p.w[2])}</button>`).join("")}</div></div>`, "Ghép các cặp từ");
      $("#chk",v).style.visibility="hidden";
      $$(".ls-m",v).forEach(b=>b.onclick=()=>{ if(b.classList.contains("done")) return; if (b.dataset.s==="en") Speech.speak(b.dataset.k);
        if(!sel || sel.dataset.s===b.dataset.s){ $$(".ls-m",v).forEach(y=>y.classList.remove("sel")); b.classList.add("sel"); sel=b; return; }
        if (sel.dataset.k===b.dataset.k){ [sel,b].forEach(y=>{ y.classList.remove("sel"); y.classList.add("done"); }); Fun.sfx("tap"); left--; sel=null; if(!left){ $("#chk",v).style.visibility=""; feedback(errs===0,"",errs?`<p>Sai ${errs} lần</p>`:""); if(errs) { hearts++; } } }
        else { errs++; const a=sel, c=b; [a,c].forEach(y=>y.classList.add("shake")); Fun.sfx("wrong"); setTimeout(()=>[a,c].forEach(y=>y.classList.remove("shake","sel")),400); sel=null; } });
    }
    else if (e.type==="build"){
      const words=x.w[5].replace(/[.!?]$/,"").split(" "); const extra=A.shuffle(A.shuffle(list.filter(o=>o.x&&o.x!==x)).slice(0,2).map(o=>o.x.w[0].split(" ")[0])); const tiles=A.shuffle(words.concat(extra).map((w,k)=>({w,k})));
      let picked=[];
      frame(`<div class="ls-sent">${x.w[6]?`<p class="ls-vi">“${esc(x.w[6])}”</p>`:""}<div class="ls-line" id="line"></div><div class="ls-tiles" id="tiles">${tiles.map(tl=>`<button class="ls-tile" data-k="${tl.k}">${esc(tl.w)}</button>`).join("")}</div></div>`, "Xếp thành câu tiếng Anh");
      const line=$("#line",v);
      const draw=()=>{ line.innerHTML=picked.map(tl=>`<button class="ls-tile in" data-k="${tl.k}">${esc(tl.w)}</button>`).join(""); $$(".ls-tiles .ls-tile",v).forEach(b=>b.classList.toggle("used",picked.some(p=>String(p.k)===b.dataset.k))); enable(picked.length>0);
        $$(".ls-line .ls-tile",v).forEach(b=>b.onclick=()=>{ picked=picked.filter(p=>String(p.k)!==b.dataset.k); draw(); }); };
      $$(".ls-tiles .ls-tile",v).forEach(b=>b.onclick=()=>{ if(b.classList.contains("used")) return; const tl=tiles.find(z=>String(z.k)===b.dataset.k); picked.push(tl); Speech.speak(tl.w); draw(); });
      $("#chk",v).onclick=()=>{ const good=clean(picked.map(p=>p.w).join(" "))===clean(words.join(" ")); if(!good) mistakes.push(x); Speech.speak(x.w[5]); feedback(good, x.w[5]); };
    }
    else if (e.type==="type"){
      frame(`<div class="ls-say"><button class="ls-spk" id="spk" aria-label="Nghe">🔊</button><button class="ls-spk sm" id="spk2" aria-label="Nghe chậm">🐢</button></div><p class="ls-hint">${esc(x.w[2])}</p><input class="input ls-in" id="tin" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Gõ từ bạn nghe được">`, "Nghe và gõ lại");
      const say=s=>Speech.speak(x.w[0],{slow:s}); $("#spk",v).onclick=()=>say(false); $("#spk2",v).onclick=()=>say(true); setTimeout(()=>say(false),250);
      const inp=$("#tin",v); inp.oninput=()=>enable(inp.value.trim().length>0); inp.onkeydown=ev=>{ if(ev.key==="Enter"&&inp.value.trim()) $("#chk",v).click(); }; setTimeout(()=>inp.focus(),300);
      $("#chk",v).onclick=()=>{ const good=clean(inp.value)===clean(x.w[0]); inp.disabled=true; inp.classList.add(good?"ok":"no"); if(!good) mistakes.push(x); feedback(good, x.w[0]); };
    }
    else if (e.type==="speak"){
      const target = x.w[0];
      frame(`<div class="ls-pic sm">${pic(x.w,110,x.b.e)}</div><div class="ls-target">${esc(target)}</div>${(window.IPA||{})[target.toLowerCase()]?`<p class="ls-hint" style="font-family:ui-serif,Georgia,serif">/${esc(window.IPA[target.toLowerCase()])}/</p>`:""}<p class="ls-hint">${esc(x.w[2])}</p><div class="ls-say"><button class="ls-spk sm" id="spk" aria-label="Nghe mẫu">🔊</button><button class="ls-mic" id="mic" aria-label="Bấm để nói">🎙️</button></div><p class="small muted" id="heard" style="text-align:center;min-height:20px"></p><button class="btn ghost sm" id="skip" style="margin:6px auto 0;display:block">Không nói được lúc này</button>`, "Bấm mic và đọc to");
      $("#spk",v).onclick=()=>Speech.speak(target); setTimeout(()=>Speech.speak(target),250);
      let busy=false;
      $("#mic",v).onclick=async()=>{ if(busy) return; busy=true; const m=$("#mic",v); m.classList.add("rec"); const h=Speech.listen({}); const tm=setTimeout(()=>h.stop(),Math.max(3000,target.split(" ").length*900)); const r=await h.promise; clearTimeout(tm); m.classList.remove("rec"); busy=false;
        const sc=(Speech.score(target,r)||{heard:"",total:0,perWord:[]}); $("#heard",v).textContent=sc.heard?`Cacao nghe được: “${sc.heard}” · ${sc.total} điểm`:"Chưa nghe rõ, thử lại nhé"; if(!sc.heard) return; const good=sc.total>=65; if(!good) mistakes.push(x); feedback(good, target, `<p>${sc.total} điểm phát âm</p>`); };
      $("#skip",v).onclick=()=>{ i++; next(); };
      $("#chk",v).style.visibility="hidden";
    }
  }
  function out(){ v.innerHTML=`<div class="ls-end">${Fun.cat("sad",150,{})}<h2 class="display">Hết tim rồi!</h2><p class="sub">Đừng lo, sai là cách học nhanh nhất. Ôn lại rồi thử lần nữa nhé.</p>
      <div class="row wrap" style="justify-content:center;gap:8px;margin-top:16px"><a class="btn primary lg" href="#/mindmap/${t.id}/lesson">Làm lại</a>${(A.state.game&&A.state.game.fish>=20)?`<button class="btn lg" id="refill">❤️ Hồi tim · 20 🐟</button>`:""}<button class="btn ghost" id="q">Về chủ đề</button></div></div>`;
    $("#q",v).onclick=quit; const rf=$("#refill",v); if(rf) rf.onclick=()=>{ A.state.game.fish-=20; A.save(); hearts=3; next(); }; }
  function finish(){
    document.body.classList.remove("lesson-mode");
    const acc=Math.round(ok/Math.max(1,done)*100), secs=Math.round((Date.now()-t0)/1000); const xp=10+ok*2+(acc===100?10:0)+(best>=5?5:0);
    A.addXP(xp); const f=A.state.flags; f.crowns=f.crowns||{}; const before=f.crowns[t.id]||0; f.crowns[t.id]=Math.min(5,before+1); A.weekBump&&A.weekBump("lesson"); f.miss=(f.miss||[]).filter(m=>!mistakes.some(x=>x.w[0]===m[0])).concat([...new Set(mistakes)].map(x=>[x.w[0],x.w[2],x.w[4]||x.b.e])).slice(-40);
    const r=A.todayRec(); r.extras=r.extras||[]; if(!r.extras.includes("mm")) r.extras.push("mm");
    target.forEach(o=>{ const k=o.w[0].toLowerCase(); A.state.vdict=A.state.vdict||{}; A.state.vdict[k]={w:o.w[0],ipa:"",vi:o.w[2],ex:o.w[5],exvi:o.w[6],e:o.w[4]||"",src:"Từ vựng · "+t.name}; A.SRS.add(o.w[0],"mm-"+t.id,!mistakes.includes(o)); });
    A.save(); const lvl=f.crowns[t.id]; const up=lvl>before;
    v.innerHTML=`<div class="ls-end">${A.confetti?"":""}<div class="ls-crown ${lvl>=5?"gold":""}">${Art.img(lvl>=5?"🏆":"👑",120,"pop-in")}<b>${lvl}/5</b></div>
      <h2 class="display">${acc===100?"Hoàn hảo!":acc>=80?"Bài học hoàn thành!":"Xong rồi!"}</h2><p class="sub">${up?(lvl>=5?"Chủ đề đạt cấp Huyền thoại 🏆":`Vương miện chủ đề lên cấp ${lvl}`):"Đã ở cấp cao nhất"}</p>
      <div class="ls-stats"><div style="--k:#E2A23B"><small>Tổng XP</small><b>⚡ ${xp}</b></div><div style="--k:#5E8A5A"><small>Chính xác</small><b>🎯 ${acc}%</b></div><div style="--k:#5B7FA6"><small>Thời gian</small><b>⏱️ ${Math.floor(secs/60)}:${String(secs%60).padStart(2,"0")}</b></div></div>
      ${mistakes.length?`<div class="ls-miss"><b>Từ cần ôn lại</b>${[...new Set(mistakes)].map(o=>`<button class="chip" data-say="${esc(o.w[0])}">${esc(o.w[0])} · ${esc(o.w[2])}</button>`).join("")}</div>`:""}
      <div class="row wrap" style="justify-content:center;gap:8px;margin-top:18px"><a class="btn primary lg" href="#/mindmap/${t.id}/lesson">Học tiếp</a><a class="btn lg" href="#/mindmap/${t.id}">Về chủ đề</a></div></div>`;
    if (A.confetti) A.confetti(); Fun.sfx("level");
  }
  next();
}
route(/^\/mindmap\/(\w+)\/lesson$/, id=>{
  const v=view(); const go=t=>{ if(!t) return A.go("/mindmap"); run(t); };
  if (V().TOPICS[id]) return go(V().TOPICS[id]);
  v.innerHTML=`<div class="vw-loading"><div class="dots"><i></i><i></i><i></i></div></div>`; V().topic(id).then(t=>{ if(location.hash==="#/mindmap/"+id+"/lesson") go(t); });
});
})();

/* ---------- Speed match: 60 seconds, match as many pairs as you can ---------- */
(function(){
const A = window.App, {route,view,$,$$,esc} = A;
function pool(){ const out=[]; const seen=new Set();
  Object.values(A.state.cards).forEach(c=>{ const k=c.w.toLowerCase(); const d=A.DICT[k]; if(d&&d.vi&&!seen.has(k)&&c.w.length<=18){ seen.add(k); out.push([c.w, d.vi.split(" · ")[0].split(",")[0].slice(0,26)]); } });
  return out; }
route(/^\/speedmatch$/, ()=>{
  const v=view(); const start=list=>{
    if (list.length<8){ v.innerHTML=`${A.backLink("/train","Luyện tập")}<div class="ls-end">${Art.img("⏱️",110)}<h2 class="display">Ghép cặp tốc độ</h2><p class="sub">Cần ít nhất 8 từ đã học. Học một bài trong Thế giới từ vựng trước nhé.</p><a class="btn primary lg" href="#/mindmap">Mở Thế giới từ vựng</a></div>`; return; }
    let deck=A.shuffle(list.slice()), score=0, combo=0, time=60, timer=null, sel=null; const best=A.state.flags.speedBest||0;
    const slotsL=[], slotsR=[];
    v.innerHTML=`${A.backLink("/train","Luyện tập")}<div class="sm-wrap"><div class="sm-top"><span class="sm-time" id="tm">⏱️ 60</span><span class="sm-score" id="sc">0</span><span class="small muted">Kỷ lục ${best}</span></div>
      <div class="ls-match sm-grid"><div id="L"></div><div id="R"></div></div><p class="small muted" style="text-align:center">Chạm một từ tiếng Anh rồi chạm nghĩa của nó. Ghép càng nhanh, combo càng cao.</p></div>`;
    const L=$("#L",v), R=$("#R",v);
    const nextPair=()=>{ if(!deck.length) deck=A.shuffle(list.slice()); return deck.pop(); };
    const render=()=>{ L.innerHTML=slotsL.map((p,k)=>`<button class="ls-m" data-s="en" data-i="${k}">${esc(p[0])}</button>`).join(""); R.innerHTML=slotsR.map((p,k)=>`<button class="ls-m" data-s="vi" data-i="${k}">${esc(p[1])}</button>`).join("");
      $$(".ls-m",v).forEach(b=>b.onclick=()=>tap(b)); };
    for(let k=0;k<5;k++){ const p=nextPair(); slotsL.push(p); }
    A.shuffle(slotsL.slice()).forEach(p=>slotsR.push(p)); render();
    function tap(b){ if(time<=0) return; if(b.dataset.s==="en") Speech.speak(slotsL[+b.dataset.i][0]);
      if(!sel||sel.dataset.s===b.dataset.s){ $$(".ls-m",v).forEach(y=>y.classList.remove("sel")); b.classList.add("sel"); sel=b; return; }
      const en=sel.dataset.s==="en"?sel:b, vi=sel.dataset.s==="vi"?sel:b; const pe=slotsL[+en.dataset.i], pv=slotsR[+vi.dataset.i];
      if (pe===pv){ combo++; score+=10+Math.min(combo,10)*2; Fun.sfx(combo%5===0?"combo":"right"); $("#sc",v).textContent=score; [en,vi].forEach(y=>y.classList.add("pop"));
        const np=nextPair(); slotsL[+en.dataset.i]=np; const free=+vi.dataset.i; const ri=Math.floor(Math.random()*slotsR.length); slotsR[free]=slotsR[ri]; slotsR[ri]=np; if(ri===free) slotsR[free]=np; App.later(render,160); }
      else { combo=0; Fun.sfx("wrong"); [en,vi].forEach(y=>y.classList.add("shake")); setTimeout(()=>[en,vi].forEach(y=>y.classList.remove("shake","sel")),350); }
      sel=null; }
    timer=setInterval(()=>{ time--; const t=$("#tm",v); if(!t){ clearInterval(timer); return; } t.textContent="⏱️ "+time; t.classList.toggle("hot",time<=10); if(time<=0){ clearInterval(timer); end(); } },1000);
    function end(){ const rec=score>best; if(rec) A.state.flags.speedBest=score; A.addXP(Math.round(score/10)); A.save();
      v.innerHTML=`${A.backLink("/train","Luyện tập")}<div class="ls-end">${Art.img(rec?"🏆":"⏱️",120,"pop-in")}<h2 class="display">${rec?"Kỷ lục mới!":"Hết giờ!"}</h2><p class="sub">${score} điểm · kỷ lục ${Math.max(best,score)}</p><div class="row wrap" style="justify-content:center;gap:8px"><a class="btn primary lg" href="#/speedmatch" onclick="setTimeout(()=>App.render(),0)">Chơi lại</a><a class="btn lg" href="#/train">Xong</a></div></div>`; if(rec&&A.confetti) A.confetti(); }
    addEventListener("hashchange",()=>clearInterval(timer),{once:true});
  };
  const list=pool(); if(list.length>=8) return start(list);
  // not enough learned words yet: use the first world as a warm-up
  window.VOCAB.load("basics").then(()=>{ const t=Object.values(window.VOCAB.TOPICS).filter(x=>x.world==="basics"); const ws=t.flatMap(x=>x.branches.flatMap(b=>b.words)).filter(w=>w[0].length<=14).map(w=>[w[0],w[2].split(",")[0]]); start(A.shuffle(ws).slice(0,40)); });
});
})();

/* ---------- Hands-free listening (Pimsleur-style): word → pause → example → pause to repeat ---------- */
(function(){
const A = window.App, {route,view,$,$$,esc} = A;
route(/^\/mindmap\/(\w+)\/audio$/, id=>{
  const v=view(); const V=window.VOCAB;
  const go=t=>{ if(!t) return A.go("/mindmap");
    const words=t.branches.flatMap(b=>b.words.map(w=>({w,b}))); let i=0, playing=false, stopFlag=false, gap=1.6;
    v.innerHTML=`${A.backLink("/mindmap/"+id,t.name)}<div class="hf" style="--c:${t.color}"><div class="eyebrow">Nghe rảnh tay · ${words.length} từ</div><h1 class="display" style="margin:4px 0 2px">${esc(t.name)}</h1><p class="sub">Bật lên khi đi xe, nấu ăn hay tập thể dục. Nghe từ, đoán nghĩa, rồi nói lại theo câu ví dụ trong khoảng lặng.</p>
      <div class="hf-card" id="card"></div><div class="hf-bar"><i id="pb"></i></div>
      <div class="hf-ctl"><button class="hf-b" id="prev" aria-label="Từ trước">⏮</button><button class="hf-b big" id="pp" aria-label="Phát hoặc tạm dừng">▶</button><button class="hf-b" id="nxt" aria-label="Từ sau">⏭</button></div>
      <div class="row" style="justify-content:center;gap:8px;margin-top:10px"><span class="small muted">Khoảng lặng</span>${[1.2,1.6,2.5].map(g=>`<button class="chip ${g===gap?"on":""}" data-g="${g}">${g===1.2?"Ngắn":g===1.6?"Vừa":"Dài"}</button>`).join("")}</div></div>`;
    const card=$("#card",v), pp=$("#pp",v);
    const show=(phase)=>{ const {w,b}=words[i]; card.innerHTML=`<div class="hf-art">${Art.word(w[0],w[4],b.e,150,"pop-in")}</div><div class="hf-w">${esc(w[0])}</div>${(window.IPA||{})[w[0].toLowerCase()]?`<div class="lc-ipa">/${esc(IPA[w[0].toLowerCase()])}/</div>`:""}<div class="hf-vi ${phase>=1?"on":""}">${esc(w[2])}</div>${w[5]?`<div class="hf-ex ${phase>=2?"on":""}">“${esc(w[5])}”<small>${esc(w[6]||"")}</small></div>`:""}${phase===3?'<div class="hf-rep">🎙️ Nói lại theo nhé…</div>':""}`; $("#pb",v).style.width=((i+1)/words.length*100)+"%"; };
    const wait=s=>new Promise(r=>App.later(r,s*1000));
    async function loop(){ while(playing && i<words.length){ const {w}=words[i]; const me=i;
        show(0); await Speech.speak(w[0]); if(!playing||me!==i) continue; await wait(gap);
        show(1); await Speech.speak(w[0],{slow:true}); if(!playing||me!==i) continue; await wait(.6);
        if (w[5]){ show(2); await Speech.speak(w[5]); if(!playing||me!==i) continue; show(3); await wait(gap+w[5].split(" ").length*.35); if(!playing||me!==i) continue; }
        i++; }
      if (i>=words.length){ playing=false; pp.textContent="▶"; i=0; A.addXP(15); A.toast("Xong cả chủ đề! +15 XP"); } }
    const setMS=()=>{ if("mediaSession" in navigator){ try{ navigator.mediaSession.metadata=new MediaMetadata({title:t.name,artist:"Cacao English · Nghe rảnh tay"}); navigator.mediaSession.setActionHandler("play",()=>toggle(true)); navigator.mediaSession.setActionHandler("pause",()=>toggle(false)); navigator.mediaSession.setActionHandler("nexttrack",()=>{ i=Math.min(words.length-1,i+1); Speech.stop(); }); navigator.mediaSession.setActionHandler("previoustrack",()=>{ i=Math.max(0,i-1); Speech.stop(); }); }catch(e){} } };
    function toggle(on){ playing=on; pp.textContent=on?"⏸":"▶"; if(on){ setMS(); loop(); } else Speech.stop(); }
    pp.onclick=()=>toggle(!playing);
    $("#nxt",v).onclick=()=>{ i=Math.min(words.length-1,i+1); Speech.stop(); show(0); };
    $("#prev",v).onclick=()=>{ i=Math.max(0,i-1); Speech.stop(); show(0); };
    $$("[data-g]",v).forEach(b=>b.onclick=()=>{ gap=+b.dataset.g; $$("[data-g]",v).forEach(x=>x.classList.toggle("on",x===b)); });
    addEventListener("hashchange",()=>{ playing=false; Speech.stop(); },{once:true});
    show(0);
  };
  if (V.TOPICS[id]) go(V.TOPICS[id]); else V.topic(id).then(t=>{ if(location.hash==="#/mindmap/"+id+"/audio") go(t); });
});
})();
