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
