/* Cacao English — Luyện nhanh từ vựng: 10 câu / chủ đề, 3 kiểu hỏi */
(function(){
const A = window.App; if (!A || !window.VOCAB) return;
const {route,view,$,$$,esc} = A;
if (!document.querySelector('link[href*="css/drill.css"]')){ const l=document.createElement("link"); l.rel="stylesheet"; l.href="css/drill.css"; document.head.appendChild(l); }
const N = 10;
const shuffle = a => { a=a.slice(); for (let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const words = t => { const seen=new Set(); const out=[]; t.branches.forEach(b=>b.words.forEach(w=>{ const k=w[0].toLowerCase(); if(!seen.has(k)&&w[2]){ seen.add(k); out.push({w:w[0],vi:w[2],e:w[4]||b.e||t.e||"",key:k}); } })); return out; };
const best = id => ((A.state.flags.drill||{})[id]);
const canHear = w => !!(window.Speech && Speech.hasClip && Speech.hasClip(w));

route(/^\/drill$/, ()=>{
  const v=view(); const W=window.VOCAB_WORLDS||[];
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<div class="eyebrow">Luyện nhanh</div><h1 class="display">Từ vựng, 10 câu</h1><p class="sub">Chọn một chủ đề, trả lời 10 câu trắc nghiệm trong khoảng 2 phút. Sai thì thêm luôn vào ôn tập.</p><div id="drl"><p class="muted small">Đang tải danh sách…</p></div>`;
  const draw=()=>{ if(location.hash!=="#/drill") return; $("#drl",v).innerHTML=W.map(w=>`<div class="dr-world">${w.e||""} ${esc(w.name)} <small>${esc(w.en||"")}</small></div><div class="dr-list">${w.topics.map(([id,name,e])=>{ const t=VOCAB.TOPICS[id]; const n=t?words(t).length:((A.state.flags.mmn||{})[id]||0); const b=best(id); return `<a class="dr-row" href="#/drill/${id}"><span class="e">${e||""}</span><span class="t"><b>${esc(name)}</b><span>${t&&t.en?esc(t.en)+" · ":""}${n?n+" từ":"Chạm để bắt đầu"}</span></span><span class="dr-best ${b==null?"none":""}">${b==null?"Chưa làm":"Tốt nhất "+b+"/"+N}</span></a>`; }).join("")}</div>`).join(""); };
  draw();
  W.reduce((p,w)=>p.then(()=>VOCAB.load(w.id)),Promise.resolve()).then(draw);
});

function build(t){
  const ws=words(t); const pool=shuffle(ws).slice(0,N); const modes=["vi2en","en2vi","listen"];
  return pool.map((x,i)=>{
    let m=modes[i%3]; if(m==="listen"&&!canHear(x.w)) m=i%2?"en2vi":"vi2en";
    const others=shuffle(ws.filter(o=>o.key!==x.key));
    const dis = m==="en2vi" ? others.filter(o=>o.vi!==x.vi) : others.filter(o=>o.w.toLowerCase()!==x.key);
    const opts=shuffle([x,...dis.slice(0,3)]).map(o=>m==="en2vi"?o.vi:o.w);
    return {x,m,opts,ans:m==="en2vi"?x.vi:x.w};
  });
}

route(/^\/drill\/([\w-]+)$/, id=>{
  const v=view(); v.innerHTML=`<p class="muted small" style="padding:30px 0;text-align:center">Đang mở chủ đề…</p>`;
  VOCAB.topic(id).then(t=>{
    if(location.hash!=="#/drill/"+id) return;
    if(!t||words(t).length<4){ v.innerHTML=`${A.backLink("/drill","Luyện nhanh")}<p class="sub">Chủ đề này chưa đủ từ để luyện.</p>`; return; }
    const qs=build(t); let i=0, score=0; const missed=[];
    const q=()=>{
      const c=qs[i];
      const head = c.m==="vi2en" ? `<div class="dr-mode">Nghĩa sang từ</div><div class="dr-big">${esc(c.x.e)}</div><div class="dr-vi">${esc(c.x.vi)}</div>`
        : c.m==="en2vi" ? `<div class="dr-mode">Từ sang nghĩa</div><div class="dr-word">${esc(c.x.w)}</div>`
        : `<div class="dr-mode">Nghe và chọn</div><button class="dr-ear" aria-label="Nghe lại">🔊</button>`;
      v.innerHTML=`${A.backLink("/drill","Luyện nhanh")}<div class="dr-top"><div class="dr-bar"><i style="width:${i/N*100}%"></i></div><div class="dr-n">${i+1}/${qs.length}</div></div>
        <div class="dr-q">${head}</div><div class="dr-opts">${c.opts.map(o=>`<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
      requestAnimationFrame(()=>{ const b=$(".dr-bar i",v); if(b) b.style.width=(i/N*100)+"%"; });
      const say=()=>{ try{ Speech.speak(c.x.w); }catch(e){} };
      const ear=$(".dr-ear",v); if(ear){ ear.onclick=say; A.later(say,250); }
      $$(".opt",v).forEach(b=>b.onclick=()=>{
        const ok=b.dataset.o===c.ans; $$(".opt",v).forEach(o=>{ o.disabled=true; if(o.dataset.o===c.ans) o.classList.add("right"); });
        if(ok){ score++; } else { b.classList.add("wrong"); missed.push(c.x); }
        try{ Fun.sfx(ok?"right":"wrong"); }catch(e){}
        if(c.m!=="listen"&&ok) say();
        A.later(()=>{ i++; i<qs.length?q():end(); }, ok?800:1500);
      });
    };
    const end=()=>{
      const f=A.state.flags; f.drill=f.drill||{}; const prev=f.drill[id]; const isBest=prev==null||score>prev; if(isBest) f.drill[id]=score;
      A.addXP(5+score); A.save();
      if(score>=8){ try{ A.confetti(); Fun.sfx("level"); }catch(e){} }
      const msg=score===N?"Trọn điểm, quá đỉnh!":score>=8?"Rất tốt!":score>=5?"Khá ổn, thêm một lượt nữa nhé.":"Chưa chắc lắm, ôn lại các từ bên dưới nhé.";
      v.innerHTML=`${A.backLink("/drill","Luyện nhanh")}<div class="dr-end"><div class="dr-big">${score>=8?"🎉":score>=5?"👍":"💪"}</div><div class="dr-score">${score}/${qs.length}</div><p class="sub">${msg}${isBest&&prev!=null?" Kỷ lục mới của chủ đề này.":""}</p><p class="muted small">+${5+score} XP</p>
        ${missed.length?`<h3 style="text-align:left;margin:18px 0 0">Từ cần ôn (${missed.length})</h3><div class="dr-miss">${missed.map(m=>`<div><b>${esc(m.e)} ${esc(m.w)}</b><span>${esc(m.vi)}</span></div>`).join("")}</div>`:`<p class="muted">Không sai từ nào.</p>`}
        <div class="dr-acts">${missed.length?`<button class="btn primary" id="drAdd">Thêm từ sai vào ôn tập</button>`:""}<button class="btn" id="drAgain">Làm lại chủ đề này</button><a class="btn" href="#/drill">Chọn chủ đề khác</a></div></div>`;
      const add=$("#drAdd",v); if(add) add.onclick=()=>{ let n=0; missed.forEach(m=>{ if(A.SRS.add(m.w,t.name,false)) n++; }); A.save(); add.disabled=true; add.textContent=n?`Đã thêm ${n} từ`:"Các từ này đã có trong ôn tập"; A.toast(n?`Đã thêm ${n} từ vào ôn tập`:"Các từ này đã có sẵn"); };
      $("#drAgain",v).onclick=()=>{ location.hash="#/drill"; A.later(()=>{ location.hash="#/drill/"+id; },30); };
    };
    q();
  });
});
})();
