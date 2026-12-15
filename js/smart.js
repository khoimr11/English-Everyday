/* Cacao English — "Ôn tập thông minh": one 5-minute session mixing due SRS words, recent lesson mistakes and clinic minimal pairs */
(function(){
const A = window.App, {route,view,$,$$,esc} = A;
const vi1 = s => String(s||"").split(" · ")[0].split(/[,;]/)[0].trim().slice(0,40);
function pool(){
  const D=A.DICT, out=[], seen=new Set();
  const add=(w,vi,e,src,card)=>{ const k=String(w).toLowerCase(); if(!w||seen.has(k)||!vi) return; seen.add(k); out.push({w,vi:vi1(vi),e:e||(D[k]&&D[k].e)||"",src,card}); };
  (A.state.flags.miss||[]).slice().reverse().forEach(m=>add(m[0],m[1],m[2],"miss"));
  A.SRS.due().forEach(c=>{ const d=D[c.w.toLowerCase()]; if(d) add(c.w,d.vi,d.e,"due",c); });
  Object.values(A.state.cards).filter(c=>!c.isNew).sort((a,b)=>a.due-b.due).forEach(c=>{ const d=D[c.w.toLowerCase()]; if(d) add(c.w,d.vi,d.e,"old",c); });
  return out;
}
function distract(x, n=3){ const D=A.DICT; const ks=Object.keys(D).filter(k=>k!==x.w.toLowerCase()&&D[k].vi&&k.split(" ").length<=2); return A.shuffle(ks).slice(0,n).map(k=>({w:D[k].w||k,vi:vi1(D[k].vi),e:D[k].e})); }
function build(){
  const p=pool().slice(0,10); const qs=[];
  p.forEach((x,i)=>qs.push({t:i%2?"mean":"listen",x,opts:A.shuffle(distract(x).concat([x]))}));
  const C=window.CLINIC||[]; A.shuffle(C.slice()).slice(0,2).forEach(c=>{ const pr=c.pairs[Math.floor(Math.random()*c.pairs.length)]; const ans=pr[Math.random()<.5?0:1]; qs.push({t:"pair",c,pr,ans}); });
  return {qs:A.shuffle(qs.slice(0,Math.min(qs.length,4))).concat(qs.slice(4)), n:p.length};
}
const pic = x => x.e&&window.Art ? Art.img(x.e,44) : "";
route(/^\/smart$/, ()=>{
  const v=view(); const {qs,n}=build();
  if (!n){ v.innerHTML=`${A.backLink("/train","Luyện tập")}<div class="sm-empty glass reveal">${Fun.mascot("think",110,"float")}<h2>Chưa có gì để ôn</h2><p class="muted">Học vài chủ đề từ vựng trước nhé. Từ bạn học và từ bạn làm sai sẽ tự vào đây.</p><a class="btn primary lg" href="#/mindmap">Vào Thế giới từ vựng</a></div>`; return; }
  let i=0, ok=0; const wrong=[]; document.body.classList.add("lesson-mode"); addEventListener("hashchange",()=>document.body.classList.remove("lesson-mode"),{once:true});
  const draw=()=>{
    if (i>=qs.length) return end();
    const q=qs[i]; let head="", opts="";
    if (q.t==="listen"){ head=`<h2 class="ls-q">Nghe và chọn từ đúng</h2><div class="ls-say"><button class="ls-spk" id="spk">🔊</button><button class="ls-spk sm" id="spk2">🐢</button></div>`; opts=q.opts.map(o=>`<button class="ls-opt" data-k="${esc(o.w)}">${pic(o)}<span>${esc(o.w)}</span></button>`).join(""); }
    else if (q.t==="mean"){ head=`<h2 class="ls-q">“${esc(q.x.w)}” nghĩa là gì?</h2><div class="ls-say">${pic(q.x)}<button class="ls-spk sm" id="spk">🔊</button></div>`; opts=q.opts.map(o=>`<button class="ls-opt" data-k="${esc(o.w)}"><span>${esc(o.vi)}</span></button>`).join(""); }
    else { head=`<h2 class="ls-q">${esc(q.c.name)}: bạn nghe thấy từ nào?</h2><div class="ls-say"><button class="ls-spk" id="spk">🔊</button><button class="ls-spk sm" id="spk2">🐢</button></div>`; opts=q.pr.map(w=>`<button class="ls-opt" data-k="${esc(w)}"><span>${esc(w)}</span><small class="lc-ipa">${(window.IPA||{})[w]?"/"+esc(IPA[w])+"/":""}</small></button>`).join(""); }
    const target = q.t==="pair"?q.ans:q.x.w;
    v.innerHTML=`<div class="ls sm-s"><div class="ls-top"><a class="ls-x" href="#/train">✕</a><div class="ls-bar"><i style="width:${Math.round(i/qs.length*100)}%"></i></div><span class="small"><b>${i+1}</b>/${qs.length}</span></div>${head}<div class="ls-body"><div class="ls-opts">${opts}</div></div><div class="ls-foot" id="foot"></div></div>`;
    const say=s=>Speech.speak(target,{slow:s}); if($("#spk",v)) $("#spk",v).onclick=()=>say(false); if($("#spk2",v)) $("#spk2",v).onclick=()=>say(true);
    if (q.t!=="mean") setTimeout(()=>say(false),300);
    $$(".ls-opt",v).forEach(b=>b.onclick=()=>{ const good=b.dataset.k===target; $$(".ls-opt",v).forEach(y=>{ y.disabled=true; if(y.dataset.k===target) y.classList.add("right"); else if(y===b) y.classList.add("wrong"); });
      if(good) ok++; else wrong.push(q.t==="pair"?`${q.pr[0]} / ${q.pr[1]}`:`${q.x.w} · ${q.x.vi}`);
      if (q.x&&q.x.card) A.SRS.grade(q.x.card, good?2:0);
      if (q.x&&q.x.src==="miss"&&good){ const f=A.state.flags; f.miss=(f.miss||[]).filter(m=>m[0]!==q.x.w); }
      Fun.sfx(good?"right":"wrong"); if(navigator.vibrate) navigator.vibrate(good?12:[30,40,30]); if(q.t==="mean"||!good) Speech.speak(target);
      const foot=$("#foot",v); foot.className="ls-foot "+(good?"good":"bad"); foot.innerHTML=`<div class="ls-fb"><div><b>${good?"Chuẩn rồi!":"Chưa đúng"}</b>${good?"":`<p>Đáp án: <span>${esc(target)}${q.x?" · "+esc(q.x.vi):""}</span></p>`}</div></div><button class="btn lg ls-next" id="nx">Tiếp tục</button>`;
      A.save(); $("#nx",v).onclick=()=>{ i++; draw(); }; });
  };
  const end=()=>{ document.body.classList.remove("lesson-mode"); const acc=Math.round(ok/qs.length*100); A.addXP(10+ok); A.save(); A.confetti&&acc>=80&&A.confetti(); Fun.sfx("level");
    v.innerHTML=`<div class="ls-end">${Fun.mascot(acc>=80?"cheer":"happy",120,"bounce")}<h1 class="display">Ôn xong rồi!</h1><p class="sub">Đúng ${ok}/${qs.length} câu · +${10+ok} XP</p>${wrong.length?`<div class="ls-miss"><b>Cần ôn thêm</b>${wrong.map(w=>`<span class="chip">${esc(w)}</span>`).join("")}</div>`:""}<div class="row wrap" style="justify-content:center;gap:8px;margin-top:18px"><a class="btn primary lg" href="#/smart">Ôn thêm lượt nữa</a><a class="btn lg" href="#/">Về Hôm nay</a></div></div>`; };
  draw();
});
})();

/* Shadowing: listen to each sentence of a reading, then repeat it in the pause */
(function(){
const A=window.App, {route,view,$,$$,esc}=A;
route(/^\/shadow\/(\w+)$/, id=>{
  const r=(window.LIBRARY||[]).find(x=>x.id===id); if(!r) return A.go("/library"); const v=view();
  const S=(r.text.match(/[^.!?]+[.!?]+["”]?/g)||[r.text]).map(s=>s.trim()).filter(s=>s.split(" ").length>=2);
  let i=0, playing=false, scores=[], token=0;
  document.body.classList.add("lesson-mode"); addEventListener("hashchange",()=>{ document.body.classList.remove("lesson-mode"); token++; Speech.stop(); },{once:true});
  v.innerHTML=`<div class="sh"><div class="ls-top"><a class="ls-x" href="#/read/${id}">✕</a><div class="ls-bar"><i id="shb"></i></div><span class="small" id="shn"></span></div>
    <div class="eyebrow" style="text-align:center;margin-top:8px">Shadowing · ${esc(r.title)}</div>
    <div class="sh-card"><div class="sh-state" id="sst"></div><p class="sh-en" id="sen"></p><div id="sres"></div></div>
    <div class="hf-ctl"><button class="hf-b" id="pv" aria-label="Câu trước">⏮</button><button class="hf-b big" id="pp" style="--c:#B8654A" aria-label="Phát">▶</button><button class="hf-b" id="nx" aria-label="Câu sau">⏭</button></div>
    <div class="row" style="justify-content:center;gap:8px;margin-top:12px"><button class="chip" id="rep">🔁 Nghe lại câu này</button>${Speech.srOK?`<button class="chip" id="mic">🎙️ Chấm điểm câu này</button>`:""}</div>
    <p class="small muted" style="text-align:center;margin-top:14px">Nghe câu mẫu, rồi nói theo trong khoảng lặng. Bắt chước cả nhịp và ngữ điệu, không chỉ từ ngữ.</p></div>`;
  const ui=(state)=>{ $("#shb",v).style.width=(i/S.length*100)+"%"; $("#shn",v).textContent=`${Math.min(i+1,S.length)}/${S.length}`; $("#sen",v).textContent=S[i]||""; $("#sst",v).innerHTML=state==="listen"?"🔊 Nghe…":state==="you"?'<b class="sh-you">🎙️ Đến lượt bạn nói</b>':"⏸ Tạm dừng"; $("#pp",v).textContent=playing?"⏸":"▶"; };
  const wait=ms=>new Promise(res=>setTimeout(res,ms));
  async function loop(){ const my=++token; while(playing && i<S.length && my===token){ $("#sres",v).innerHTML=""; ui("listen"); await Speech.speak(S[i]); if(my!==token||!playing) return; ui("you"); await wait(900+S[i].split(" ").length*420); if(my!==token||!playing) return; i++; }
    if(i>=S.length) finish(); }
  function finish(){ playing=false; document.body.classList.remove("lesson-mode"); A.addXP(15); A.weekBump&&A.weekBump("read"); A.save(); A.confetti&&A.confetti(); Fun.sfx("level"); const avg=scores.length?Math.round(scores.reduce((a,b)=>a+b,0)/scores.length):null;
    v.innerHTML=`<div class="ls-end">${Fun.mascot("cheer",120,"bounce")}<h1 class="display">Shadowing xong!</h1><p class="sub">${S.length} câu · +15 XP${avg!=null?` · phát âm trung bình ${avg}`:""}</p><div class="row wrap" style="justify-content:center;gap:8px;margin-top:18px"><a class="btn primary lg" href="#/shadow/${id}">Làm lại</a><a class="btn lg" href="#/read/${id}">Về bài đọc</a></div></div>`; }
  $("#pp",v).onclick=()=>{ playing=!playing; if(playing) loop(); else { token++; Speech.stop(); ui("pause"); } };
  $("#nx",v).onclick=()=>{ token++; Speech.stop(); i=Math.min(S.length-1,i+1); playing?loop():ui("pause"); };
  $("#pv",v).onclick=()=>{ token++; Speech.stop(); i=Math.max(0,i-1); playing?loop():ui("pause"); };
  $("#rep",v).onclick=()=>{ token++; playing=false; Speech.speak(S[i]); ui("pause"); };
  const mic=$("#mic",v); if(mic) mic.onclick=async()=>{ token++; playing=false; Speech.stop(); ui("you"); mic.textContent="⏺ Đang nghe…"; const h=Speech.listen({}); const tm=setTimeout(()=>h.stop(),Math.max(3000,S[i].split(" ").length*650)); const res=await h.promise; clearTimeout(tm); mic.textContent="🎙️ Chấm điểm câu này";
    const sc=Speech.score(S[i],res); if(sc.heard){ scores.push(sc.total); $("#sres",v).innerHTML=`<div class="cl-res"><div class="cl-score" style="--s:${sc.total}">${sc.total}</div><div class="cl-words">${(sc.perWord||[]).map(p=>`<span class="${p.s==="ok"?"ok":"bad"}">${esc(p.w)}</span>`).join(" ")}</div></div>`; Fun.sfx(sc.total>=80?"right":"tap"); } else $("#sres",v).innerHTML='<p class="small muted">Chưa nghe rõ, thử lại nhé.</p>'; ui("pause"); };
  ui("pause");
});
})();

/* Phản xạ nói: see the Vietnamese, say it in English before time runs out */
(function(){
const A=window.App, {route,view,$,$$,esc}=A;
route(/^\/reflex(?:\/(\w+))?$/, wid=>{
  const v=view(); const W=window.VOCAB_WORLDS||[]; const lvl=(A.state.profile.level||"A1").slice(0,2);
  const world = wid ? W.find(w=>w.id===wid) : (W.find(w=>w.level===lvl)||W[0]);
  v.innerHTML=`<div class="vw-loading"><div class="dots"><i></i><i></i><i></i></div></div>`;
  window.VOCAB.load(world.id).then(()=>{
    const T=window.VOCAB.TOPICS; const items=[];
    world.topics.forEach(([id])=>{ const t=T[id]; if(!t) return; t.branches.forEach(b=>b.words.forEach(w=>{ if(w[5]&&w[6]&&w[5].split(" ").length<=9&&w[5].split(" ").length>=3) items.push({en:w[5],vi:w[6],w:w[0],e:w[4]||b.e}); })); });
    const qs=A.shuffle(items).slice(0,8); let i=0, ok=0, timer=null;
    document.body.classList.add("lesson-mode"); addEventListener("hashchange",()=>{ document.body.classList.remove("lesson-mode"); clearInterval(timer); Speech.stop(); },{once:true});
    const show=()=>{ if(i>=qs.length) return end(); const q=qs[i]; let left=Math.max(6,q.en.split(" ").length+3);
      v.innerHTML=`<div class="sh"><div class="ls-top"><a class="ls-x" href="#/train">✕</a><div class="ls-bar"><i style="width:${i/qs.length*100}%"></i></div><span class="small">${i+1}/${qs.length}</span></div>
      <div class="eyebrow" style="text-align:center;margin-top:8px">Phản xạ nói · ${esc(world.name)}</div>
      <div class="sh-card"><div class="rf-t" id="tm">${left}</div><div>${window.Art?Art.img(q.e,64):""}</div><p class="sh-en" style="font-size:21px">${esc(q.vi)}</p><small class="muted">Gợi ý: dùng từ <b>${esc(q.w)}</b></small><div id="ans"></div></div>
      <div class="row wrap" style="justify-content:center;gap:8px">${Speech.srOK?`<button class="btn primary lg" id="say">🎙️ Nói ngay</button>`:""}<button class="btn lg" id="rv">👀 Xem đáp án</button></div></div>`;
      const reveal=(sc)=>{ clearInterval(timer); $("#tm",v).textContent="✓"; $("#ans",v).innerHTML=`<p class="rf-en">${esc(q.en)}</p>${sc?`<div class="cl-res" style="justify-content:center"><div class="cl-score" style="--s:${sc.total}">${sc.total}</div><div class="cl-words">${(sc.perWord||[]).map(p=>`<span class="${p.s==="ok"?"ok":"bad"}">${esc(p.w)}</span>`).join(" ")}</div></div>`:""}`; Speech.speak(q.en);
        const row=v.querySelector(".row"); row.innerHTML=`<button class="btn lg" id="again">🔊 Nghe lại</button><button class="btn primary lg" id="nx">Tiếp</button>`; $("#again",v).onclick=()=>Speech.speak(q.en); $("#nx",v).onclick=()=>{ i++; show(); }; };
      timer=setInterval(()=>{ left--; const t=$("#tm",v); if(t) t.textContent=Math.max(0,left); if(left<=0){ clearInterval(timer); reveal(null); } },1000);
      $("#rv",v).onclick=()=>reveal(null);
      const s=$("#say",v); if(s) s.onclick=async()=>{ clearInterval(timer); s.textContent="⏺ Đang nghe…"; const h=Speech.listen({}); const tm=setTimeout(()=>h.stop(),Math.max(3500,q.en.split(" ").length*700)); const r=await h.promise; clearTimeout(tm); const sc=Speech.score(q.en,r); if(sc.heard&&sc.total>=70) ok++; Fun.sfx(sc.heard&&sc.total>=70?"right":"wrong"); reveal(sc.heard?sc:null); };
    };
    const end=()=>{ document.body.classList.remove("lesson-mode"); A.addXP(10+ok*2); A.save(); Fun.sfx("level");
      v.innerHTML=`<div class="ls-end">${Fun.mascot("cheer",120,"bounce")}<h1 class="display">Phản xạ tốt lắm!</h1><p class="sub">${qs.length} câu${Speech.srOK?` · nói đạt ${ok}`:""} · +${10+ok*2} XP</p><div class="row wrap" style="justify-content:center;gap:8px;margin-top:16px"><a class="btn primary lg" href="#/reflex/${world.id}">Làm lượt nữa</a><a class="btn lg" href="#/train">Luyện tập</a></div><div class="rf-w">${W.map(w=>`<a class="chip ${w.id===world.id?"on":""}" href="#/reflex/${w.id}">${esc(w.name)}</a>`).join("")}</div></div>`; };
    show();
  });
});
})();

/* Numbers listening drill: prices, phone numbers, times, years, quantities, dates */
(function(){
const A=window.App, {route,view,$,$$,esc}=A;
const TYPES={all:"Tất cả",price:"Giá tiền",phone:"Số điện thoại",time:"Giờ giấc",date:"Ngày tháng",year:"Năm",num:"Số lượng"};
const clean=(s,t)=>{ s=String(s).trim().replace(/[$đ\s,]/g,"").replace(/h/,":"); if(t==="price") s=s.replace(/\.00$/,""); if(t==="time") s=s.replace(/^0(\d)/,"$1"); if(t==="date") s=s.replace(/^0/,"").replace(/\/0/,"/"); return s; };
route(/^\/numbers(?:\/(\w+))?$/, kind=>{
  kind=kind||"all"; const v=view(); const pool=(window.NUMBERS||[]).filter(x=>kind==="all"||x.t===kind);
  const qs=A.shuffle(pool.slice()).slice(0,10); let i=0, ok=0;
  document.body.classList.add("lesson-mode"); addEventListener("hashchange",()=>{ document.body.classList.remove("lesson-mode"); Speech.stop(); },{once:true});
  const show=()=>{ if(i>=qs.length) return end(); const q=qs[i];
    v.innerHTML=`<div class="sh"><div class="ls-top"><a class="ls-x" href="#/train">✕</a><div class="ls-bar"><i style="width:${i/qs.length*100}%"></i></div><span class="small">${i+1}/${qs.length}</span></div>
     <div class="row wrap nm-k">${Object.entries(TYPES).map(([k,l])=>`<a class="chip ${k===kind?"on":""}" href="#/numbers/${k==="all"?"":k}">${l}</a>`).join("")}</div>
     <div class="sh-card"><div class="sh-state">🔢 ${TYPES[q.t]}</div><div class="ls-say"><button class="ls-spk" id="spk">🔊</button><button class="ls-spk sm" id="spk2">🐢</button></div>
     <input class="input nm-in" id="inp" inputmode="${q.t==="time"||q.t==="date"?"text":"decimal"}" autocomplete="off" placeholder="${esc(q.hint)}"><div id="fb"></div></div>
     <div class="row" style="justify-content:center"><button class="btn primary lg" id="chk">Kiểm tra</button></div></div>`;
    const say=s=>Speech.speak(q.say,{slow:s}); $("#spk",v).onclick=()=>say(false); $("#spk2",v).onclick=()=>say(true); setTimeout(()=>say(false),300);
    const inp=$("#inp",v); inp.focus(); inp.onkeydown=e=>{ if(e.key==="Enter") $("#chk",v).click(); };
    $("#chk",v).onclick=()=>{ const good=clean(inp.value,q.t)===clean(q.ans,q.t); if(good) ok++; Fun.sfx(good?"right":"wrong"); inp.disabled=true; inp.classList.add(good?"ok":"no");
      $("#fb",v).innerHTML=`<p class="${good?"rf-en":""}" style="margin:6px 0"><b>${good?"Chính xác!":"Đáp án: "+esc(q.ans)}</b></p><p class="small muted" style="margin:0">“${esc(q.say)}”</p>`;
      const r=v.querySelector(".row:last-child"); r.innerHTML=`<button class="btn lg" id="again">🔊 Nghe lại</button><button class="btn primary lg" id="nx">Tiếp</button>`; $("#again",v).onclick=()=>say(false); $("#nx",v).onclick=()=>{ i++; show(); }; $("#nx",v).focus(); };
  };
  const end=()=>{ document.body.classList.remove("lesson-mode"); A.addXP(8+ok*2); A.save(); Fun.sfx("level");
    v.innerHTML=`<div class="ls-end">${Fun.mascot(ok>=8?"cheer":"happy",120,"bounce")}<h1 class="display">${ok}/${qs.length} đúng</h1><p class="sub">Nghe số là kỹ năng khó nhất khi đi du lịch và làm việc. Luyện 2 lượt mỗi ngày là quen tai.</p><div class="row wrap" style="justify-content:center;gap:8px;margin-top:16px"><a class="btn primary lg" href="#/numbers/${kind==="all"?"":kind}">Lượt nữa</a><a class="btn lg" href="#/train">Luyện tập</a></div></div>`; };
  show();
});
})();
