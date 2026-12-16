/* Cacao English: "Ôn lại lỗi sai" — quiz on weak SRS words. Route /mistakes-review */
(function(){
const A=window.App; if(!A||!A.route) return;
const {route,view,$,$$,esc}=A;
if(!document.querySelector('link[href*="css/drill.css"]')){ const l=document.createElement("link"); l.rel="stylesheet"; l.href="css/drill.css"; document.head.appendChild(l); }
if(!document.getElementById("mr-style")){
  const s=document.createElement("style"); s.id="mr-style";
  s.textContent=`
.mr-wrap{padding-bottom:110px}
.mr-hear{margin:6px auto 4px}
.mr-hint{font-size:13px;color:var(--ink3);margin-top:6px}
.mr-fb{margin-top:12px}
.mr-fb .feedback{padding:12px 14px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);overflow-wrap:anywhere}
.mr-fb .feedback.ok{border-color:var(--good)}.mr-fb .feedback.no{border-color:var(--bad)}
.mr-acts{display:grid;gap:8px;margin-top:10px}
.mr-in{width:100%;box-sizing:border-box;font-size:20px;text-align:center;padding:12px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);margin-top:10px}
.mr-opts .opt{overflow-wrap:anywhere}
.dr-opts.mr-opts .opt.right{border-color:var(--good);background-color:color-mix(in oklab,var(--good) 30%,var(--surface-hi))}
.mr-miss div{justify-content:space-between}
.mr-miss .mr-t{border:0;padding:0;background:none;text-align:left;flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.mr-miss .mr-t span{overflow-wrap:anywhere}
.mr-say{flex:0 0 auto;width:40px;height:40px;border-radius:50%;border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font-size:18px;cursor:pointer}
.mr-empty{text-align:center;padding:28px 16px}
.mr-empty .dr-big{margin-bottom:6px}
`;
  document.head.appendChild(s);
}
const N=10, DAY=864e5;
const say=t=>{ try{ window.Speech&&Speech.speak(t); }catch(e){} };
const sfx=n=>{ try{ window.Fun&&Fun.sfx&&Fun.sfx(n); }catch(e){} };
const lev=(a,b)=>{ const m=a.length,n=b.length; let p=Array.from({length:n+1},(_,j)=>j); for(let i=1;i<=m;i++){ const c=[i]; for(let j=1;j<=n;j++) c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1)); p=c; } return p[n]; };
const norm=s=>String(s).toLowerCase().replace(/\s+/g," ").trim();

/* meaning lookup + distractor pool: DICT, VocabIndustry packs */
function meaningMap(){
  const m=new Map(), add=(w,vi)=>{ w=(w||"").trim(); vi=(vi||"").trim(); if(w&&vi&&!m.has(w.toLowerCase())) m.set(w.toLowerCase(),{w,vi}); };
  try{ const D=A.DICT||{}; Object.keys(D).forEach(k=>{ const d=D[k]; if(d) add(d.w||k,d.vi); }); }catch(e){}
  try{ const P=window.VocabIndustry&&VocabIndustry.packs; if(P) Object.keys(P).forEach(k=>(P[k].d||[]).forEach(r=>add(r.en,r.vi))); }catch(e){}
  return m;
}

/* weak pool: cards with lapses>0 or ease<2.3 or most overdue; best first */
function weakPool(mm){
  const now=Date.now(), cards=Object.values((A.state&&A.state.cards)||{}).filter(c=>c&&c.w&&!c.isNew);
  const weak=cards.filter(c=>(c.lapses||0)>0||(c.ease||2.5)<2.3);
  const wk=new Set(weak.map(c=>c.w.toLowerCase()));
  const late=cards.filter(c=>!wk.has(c.w.toLowerCase())&&c.due&&c.due<now).sort((a,b)=>a.due-b.due).slice(0,10);
  const rank=[...weak.sort((a,b)=>(b.lapses||0)-(a.lapses||0)||(a.ease||2.5)-(b.ease||2.5)||(a.due||0)-(b.due||0)),...late];
  const seen=new Set(), out=[];
  for(const c of rank){
    const k=c.w.toLowerCase(); if(seen.has(k)) continue;
    const d=mm.get(k); const vi=(d&&d.vi)||(c.vi&&String(c.vi).trim())||"";
    if(!vi) continue; seen.add(k); out.push({w:c.w,vi,card:c});
  }
  return out;
}
const shuf=a=>{ a=[...a]; try{ return A.shuffle(a); }catch(e){} for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };

function makeQs(words,all){
  const types=["meaning","listen","spelling"]; const picks=shuf(words).slice(0,N);
  const qs=[]; let ti=Math.floor(Math.random()*3);
  const distract=(x,sim)=>{
    let c=all.filter(y=>y.w.toLowerCase()!==x.w.toLowerCase()&&y.vi!==x.vi);
    if(sim){ c=c.map(y=>[lev(x.w.toLowerCase(),y.w.toLowerCase())+Math.random()*.5,y]).sort((a,b)=>a[0]-b[0]).slice(0,14).map(a=>a[1]); }
    const out=[],seen=new Set([x.w.toLowerCase()]);
    for(const y of shuf(c)){ const k=sim?y.w.toLowerCase():y.vi; if(!seen.has(k)){ seen.add(k); out.push(y); if(out.length>=3) break; } }
    return out;
  };
  picks.forEach(x=>{
    let t=types[ti++%3];
    if((t==="listen"||t==="spelling")&&!window.Speech) t="meaning";
    if(t==="meaning"){ const d=distract(x,false); if(d.length<3) return; const o=shuf([x.vi,...d.map(y=>y.vi)]); qs.push({t,x,o,a:o.indexOf(x.vi)}); }
    else if(t==="listen"){ const d=distract(x,true); if(d.length<3) return; const o=shuf([x.w,...d.map(y=>y.w)]); qs.push({t,x,o,a:o.indexOf(x.w)}); }
    else qs.push({t,x});
  });
  return qs;
}

route(/^\/mistakes-review$/, ()=>{
  const v=view(); const back=()=>A.backLink("/train","Luyện tập");
  const mm=meaningMap(); const pool=weakPool(mm); const all=[...mm.values()];
  if(pool.length<4||all.length<8){
    v.innerHTML=`<div class="mr-wrap">${back()}<h1 class="display">Ôn lại lỗi sai</h1><section class="glass mr-empty"><div class="dr-big">🌱</div><h3>Chưa có từ nào cần ôn lại</h3><p class="sub">Bạn đang làm rất tốt. Khi học thêm từ mới và có vài từ hay quên, chúng sẽ hiện ở đây để bạn ôn riêng.</p><div class="dr-acts"><a class="btn primary" href="#/drill">Luyện từ vựng</a><a class="btn" href="#/review">Ôn tập thẻ từ</a></div></section></div>`;
    return;
  }
  const qs=makeQs(pool,all);
  if(qs.length<4){ v.innerHTML=`<div class="mr-wrap">${back()}<h1 class="display">Ôn lại lỗi sai</h1><section class="glass mr-empty"><p class="sub">Chưa đủ dữ liệu để tạo câu hỏi.</p><div class="dr-acts"><a class="btn primary" href="#/drill">Luyện từ vựng</a><a class="btn" href="#/review">Ôn tập thẻ từ</a></div></section></div>`; return; }
  const total=qs.length; let k=0, score=0; const missed=[];
  /* same rule as #/review: only cards that are due get graded (0 = Quên, 2 = Nhớ) */
  const gradeCard=(x,ok)=>{ try{ const c=x.card; if(c&&!c.isNew&&c.due<=Date.now()&&A.SRS&&A.SRS.grade) A.SRS.grade(c,ok?2:0); }catch(e){} };

  const step=()=>{
    if(k>=total) return end();
    const q=qs[k], x=q.x; let locked=false;
    let body="";
    if(q.t==="meaning") body=`<div class="dr-mode">Chọn nghĩa đúng</div><div class="dr-word">${esc(x.w)}</div><button class="btn sm ghost mr-hear" id="mrHear" aria-label="Nghe">🔊</button>`;
    else if(q.t==="listen") body=`<div class="dr-mode">Nghe và chọn từ</div><button class="dr-ear mr-hear" id="mrHear" aria-label="Nghe lại">🔊</button><div class="mr-hint">Chạm để nghe lại</div>`;
    else body=`<div class="dr-mode">Nghe và viết từ</div><div class="dr-vi">${esc(x.vi)}</div><button class="dr-ear mr-hear" id="mrHear" aria-label="Nghe">🔊</button>`;
    const inputs=q.t==="spelling"
      ? `<input class="mr-in" id="mrIn" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Nhập từ tiếng Anh" placeholder="Gõ từ tiếng Anh"><div class="dr-acts"><button class="btn primary" id="mrOk">Kiểm tra</button></div>`
      : `<div class="dr-opts mr-opts">${q.o.map((o,j)=>`<button class="opt" data-j="${j}">${esc(o)}</button>`).join("")}</div>`;
    v.innerHTML=`<div class="mr-wrap">${back()}<div class="dr-top"><div class="dr-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${k}"><i style="width:${Math.round(k/total*100)}%"></i></div><div class="dr-n">${k+1}/${total}</div></div><div class="dr-q">${body}</div>${inputs}<div class="mr-fb" id="mrFb" aria-live="polite"></div></div>`;
    const hear=$("#mrHear",v); if(hear) hear.onclick=()=>say(x.w);
    if(q.t!=="meaning") A.later(()=>say(x.w),250);
    const finish=(ok,ans)=>{
      locked=true; gradeCard(x,ok);
      if(ok){ score++; sfx("right"); } else { sfx("wrong"); missed.push(x); }
      const bar=$(".dr-bar i",v); if(bar) bar.style.width=Math.round((k+1)/total*100)+"%";
      $("#mrFb",v).innerHTML=`<div class="feedback ${ok?"ok":"no"}">${ok?"Chính xác!":"Chưa đúng. Đáp án: <b>"+esc(ans)+"</b>"}<div class="small" style="margin-top:4px">${esc(x.w)} · ${esc(x.vi)}</div></div><div class="mr-acts"><button class="btn primary" id="mrNext">${k+1>=total?"Xem kết quả":"Câu tiếp"}</button></div>`;
      const cur=k, nx=$("#mrNext",v); nx.onclick=()=>{ if(k!==cur) return; k++; step(); };
      if(ok) A.later(()=>{ if(document.body.contains(nx)&&k===cur){ k++; step(); } },900);
      if(!ok&&q.t!=="meaning") A.later(()=>say(x.w),200);
    };
    if(q.t==="spelling"){
      const inp=$("#mrIn",v), okb=$("#mrOk",v);
      const submit=()=>{ if(locked) return; const val=norm(inp.value); if(!val) return; inp.disabled=true; okb.remove(); const ok=val===norm(x.w); if(ok) say(x.w); finish(ok,x.w); };
      okb.onclick=submit; inp.onkeydown=e=>{ if(e.key==="Enter"){ e.preventDefault(); submit(); } };
      try{ inp.focus({preventScroll:true}); }catch(e){}
    } else {
      $$(".mr-opts .opt",v).forEach(b=>b.onclick=()=>{
        if(locked) return; const j=+b.dataset.j, ok=j===q.a;
        $$(".mr-opts .opt",v).forEach(o=>o.disabled=true);
        b.classList.add(ok?"right":"wrong"); if(!ok) $$(".mr-opts .opt",v)[q.a].classList.add("right");
        finish(ok,q.o[q.a]);
      });
    }
  };
  const end=()=>{
    const today=A.ymd(); let xp=0;
    if(A.state.flags.mistakeReviewXP!==today){ A.state.flags.mistakeReviewXP=today; xp=5+score; try{ A.addXP(xp); }catch(e){} }
    A.save();
    if(score===total){ try{ A.confetti(); }catch(e){} sfx("level"); }
    const miss=[...new Map(missed.map(m=>[m.w.toLowerCase(),m])).values()];
    v.innerHTML=`<div class="mr-wrap">${back()}<section class="glass dr-end"><div class="dr-big">${score>=total*.8?"🎉":"💪"}</div><div class="dr-score">${score}/${total}</div><p>${miss.length?"Còn "+miss.length+" từ cần ôn thêm":"Bạn nhớ hết các từ này rồi!"}</p>${xp?`<div class="badge green">+${xp} XP</div>`:`<div class="mr-hint">Hôm nay bạn đã nhận XP phần này rồi.</div>`}
      ${miss.length?`<h3 style="text-align:left;margin:14px 0 0">Từ vẫn sai</h3><div class="dr-miss mr-miss">${miss.map((m,i)=>`<div><div class="mr-t"><b>${esc(m.w)}</b><span>${esc(m.vi)}</span></div><button class="mr-say" data-i="${i}" aria-label="Nghe ${esc(m.w)}">🔊</button></div>`).join("")}</div>`:""}
      <div class="dr-acts"><button class="btn primary" id="mrAgain">Ôn lại lần nữa</button><a class="btn" href="#/review">Ôn tập thẻ từ</a><a class="btn ghost" href="#/train">Xong</a></div></section></div>`;
    $$(".mr-say",v).forEach(b=>b.onclick=()=>say(miss[+b.dataset.i].w));
    $("#mrAgain",v).onclick=()=>{ dispatchEvent(new HashChangeEvent("hashchange")); };
  };
  step();
});
})();
