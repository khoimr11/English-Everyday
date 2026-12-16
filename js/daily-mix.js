/* Cacao English: "Thử thách hôm nay" — 12 câu hỏi hỗn hợp, cùng bộ câu cho mọi người trong ngày. Route /daily-mix */
(function(){
const A=window.App; if(!A||!A.route) return;
const {route,view,$,$$,esc}=A;
const N=12;
if(!document.querySelector('link[href*="css/drill.css"]')){ const l=document.createElement("link"); l.rel="stylesheet"; l.href="css/drill.css"; document.head.appendChild(l); }
if(!document.getElementById("dm-style")){
  const s=document.createElement("style"); s.id="dm-style";
  s.textContent=`
.dm-wrap{padding-bottom:110px}
.dm-hear{margin:6px auto 4px}
.dm-sent{font-size:19px;font-weight:700;line-height:1.45;margin:6px 0;overflow-wrap:anywhere}
.dm-sent u{display:inline-block;min-width:64px;border-bottom:3px solid var(--accent);text-decoration:none;text-align:center;color:var(--accent)}
.dm-hint{font-size:13px;color:var(--ink3);margin-top:6px}
.dm-fb{margin-top:12px}
.dm-fb .feedback{padding:12px 14px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);overflow-wrap:anywhere}
.dm-fb .feedback.ok{border-color:var(--good)}.dm-fb .feedback.no{border-color:var(--bad)}
.dm-fb .dm-acts{display:grid;gap:8px;margin-top:10px}
.dm-in{width:100%;box-sizing:border-box;font-size:20px;text-align:center;padding:12px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);margin-top:10px}
.dm-in:disabled{opacity:.85}
.dm-streak{display:inline-block;margin:8px 0;padding:6px 14px;border-radius:999px;border:1px solid var(--stroke);background:var(--surface-hi);font-weight:700}
.dm-done{color:var(--good);font-weight:800;margin:4px 0}
.dm-opts .opt{overflow-wrap:anywhere}
.dr-opts.dm-opts .opt.right{border-color:var(--good);background-color:color-mix(in oklab,var(--good) 30%,var(--surface-hi))}
.dr-opts.dm-opts .opt.wrong{border-color:var(--bad);background-color:color-mix(in oklab,var(--bad) 28%,var(--surface-hi))}
`;
  document.head.appendChild(s);
}
const pad=n=>String(n).padStart(2,"0");
function seedOf(str){ let h=1779033703^str.length; for(let i=0;i<str.length;i++){ h=Math.imul(h^str.charCodeAt(i),3432918353); h=h<<13|h>>>19; } return h>>>0; }
function mulberry32(a){ return function(){ a|=0; a=a+0x6D2B79F5|0; let t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }
const say=t=>{ try{ window.Speech&&Speech.speak(t); }catch(e){} };
const sfx=n=>{ try{ window.Fun&&Fun.sfx&&Fun.sfx(n); }catch(e){} };
const lev=(a,b)=>{ const m=a.length,n=b.length; let p=Array.from({length:n+1},(_,j)=>j); for(let i=1;i<=m;i++){ const c=[i]; for(let j=1;j<=n;j++) c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1)); p=c; } return p[n]; };
const reEsc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");

/* ---------- data pool (deterministic: built-in sources only) ---------- */
function buildPool(){
  const map=new Map(), add=(w,vi,ex)=>{ w=(w||"").trim(); vi=(vi||"").trim(); if(!w||!vi||w.length<4||/[^A-Za-z' -]/.test(w)) return; const k=w.toLowerCase(); const o=map.get(k); if(o){ if(!o.ex&&ex) o.ex=ex; return; } map.set(k,{w,vi,ex:(ex||"").trim()}); };
  try{ const P=window.VocabIndustry&&VocabIndustry.packs; if(P) Object.keys(P).sort().forEach(k=>(P[k].d||[]).forEach(r=>add(r.en,r.vi,r.ex))); }catch(e){}
  try{ const D=A.DICT||{}; Object.keys(D).sort().forEach(k=>{ const d=D[k]; if(d&&d.src!=="Từ của tôi") add(d.w,d.vi,d.ex); }); }catch(e){}
  return [...map.values()];
}
function hasGap(x){ return x.ex&&!/\s/.test(x.w)&&new RegExp("\\b"+reEsc(x.w)+"\\b","i").test(x.ex); }

function makeSet(ds){
  const rnd=mulberry32(seedOf("cacao-daily-mix|"+ds));
  const shuf=a=>{ a=[...a]; for(let i=a.length-1;i>0;i--){ const j=Math.floor(rnd()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
  const pool=buildPool(); if(pool.length<8) return [];
  const single=pool.filter(x=>!/\s/.test(x.w)&&x.w.length>=3);
  const gapP=pool.filter(hasGap);
  let spell=[];
  try{ const S=window.__spellWords; if(Array.isArray(S)&&S.length){ const byK=new Map(pool.map(x=>[x.w.toLowerCase(),x])); spell=S.map(w=>byK.get(String(w).toLowerCase())).filter(Boolean).filter(x=>!/\s/.test(x.w)); } }catch(e){}
  if(spell.length<3) spell=single;
  const types=[{t:"mean",p:pool,ok:true},{t:"listen",p:single,ok:single.length>=8&&!!window.Speech},{t:"gap",p:gapP,ok:gapP.length>=4},{t:"spell",p:spell,ok:spell.length>=3&&!!window.Speech}].filter(x=>x.ok);
  const sh={}; types.forEach(x=>sh[x.t]=shuf(x.p));
  const used=new Set(), qs=[];
  const take=ty=>{ const arr=sh[ty.t]; while(arr.length){ const x=arr.pop(); const k=x.w.toLowerCase(); if(!used.has(k)){ used.add(k); return x; } } return null; };
  const order=[]; for(let i=0;i<N;i++) order.push(types[i%types.length]);
  const sorted=shuf(order);
  for(const ty of sorted){
    let x=take(ty), t=ty;
    if(!x){ for(const alt of types){ x=take(alt); if(x){ t=alt; break; } } }
    if(!x) break;
    qs.push(build(t.t,x));
  }
  function distract(x,src,n,sim){
    let c=src.filter(y=>y.w.toLowerCase()!==x.w.toLowerCase()&&y.vi!==x.vi);
    if(sim){ c=c.map(y=>[lev(x.w.toLowerCase(),y.w.toLowerCase())+rnd()*.5,y]).sort((a,b)=>a[0]-b[0]).slice(0,12).map(a=>a[1]); }
    const out=[],seen=new Set([x.w.toLowerCase()]);
    for(const y of shuf(c)){ const k=sim?y.w.toLowerCase():y.vi; if(!seen.has(k)){ seen.add(k); out.push(y); if(out.length>=n) break; } }
    return out;
  }
  function build(t,x){
    if(t==="mean"){ const o=shuf([x.vi,...distract(x,pool,3).map(y=>y.vi)]); return {t,x,o,a:o.indexOf(x.vi)}; }
    if(t==="listen"){ const o=shuf([x.w,...distract(x,single,3,true).map(y=>y.w)]); return {t,x,o,a:o.indexOf(x.w)}; }
    if(t==="gap"){ const o=shuf([x.w,...distract(x,gapP.length>=8?gapP:single,3,true).map(y=>y.w)]); return {t,x,o,a:o.indexOf(x.w)}; }
    return {t,x};
  }
  return qs;
}

/* ---------- streak / state ---------- */
function flags(){ const f=A.state.flags; if(!f.dailyMix||typeof f.dailyMix!=="object") f.dailyMix={}; return f.dailyMix; }
function streakOf(today){ const m=flags(); let n=0; const d=new Date(today+"T00:00"); while(m[A.ymd(d)]!=null){ n++; d.setDate(d.getDate()-1); } return n; }

/* ---------- route ---------- */
route(/^\/daily-mix$/, ()=>{
  const v=view(), today=A.ymd();
  const back=()=>A.backLink("/train","Luyện tập");
  const qs=makeSet(today);
  if(qs.length<4){ v.innerHTML=`<div class="dm-wrap">${back()}<h1 class="display">Thử thách hôm nay</h1><div class="glass card"><p class="sub">Chưa đủ dữ liệu từ vựng để tạo thử thách. Hãy thử lại sau.</p></div></div>`; return; }
  const total=qs.length;
  const doneScore=()=>flags()[today];
  const intro=()=>{
    const sc=doneScore();
    if(sc==null) return play(true);
    v.innerHTML=`<div class="dm-wrap">${back()}<section class="glass gm-end"><div class="dr-big">✅</div><div class="dm-done">Đã hoàn thành hôm nay</div><div class="big">${sc}/${total}</div><p>Điểm tốt nhất hôm nay</p><div class="dm-streak">🔥 ${streakOf(today)} ngày liên tiếp</div><div class="gm-row"><button class="btn primary" id="dmRe">Chơi lại để luyện tập (không XP)</button><a class="btn ghost" href="#/train">Xong</a></div></section></div>`;
    $("#dmRe",v).onclick=()=>play(false);
  };
  function play(rewarded){
    let k=0, score=0; const missed=[];
    const step=()=>{
      if(k>=total) return end();
      const q=qs[k], x=q.x; let locked=false;
      let body="";
      if(q.t==="mean") body=`<div class="dr-mode">Chọn nghĩa đúng</div><div class="dr-word">${esc(x.w)}</div><button class="btn sm ghost dm-hear" id="dmHear" aria-label="Nghe">🔊</button>`;
      else if(q.t==="listen") body=`<div class="dr-mode">Nghe và chọn từ</div><button class="dr-ear dm-hear" id="dmHear" aria-label="Nghe lại">🔊</button><div class="dm-hint">Chạm để nghe lại</div>`;
      else if(q.t==="gap"){ const s=x.ex.replace(new RegExp("\\b"+reEsc(x.w)+"\\b","i"),"@@GAP@@"); body=`<div class="dr-mode">Điền từ còn thiếu</div><div class="dm-sent">${esc(s).replace("@@GAP@@","<u>&nbsp;&nbsp;&nbsp;&nbsp;</u>")}</div><div class="dm-hint">${esc(x.vi)}</div>`; }
      else body=`<div class="dr-mode">Nghe và viết từ</div><div class="dr-vi">${esc(x.vi)}</div><button class="dr-ear dm-hear" id="dmHear" aria-label="Nghe">🔊</button>`;
      const inputs=q.t==="spell"
        ? `<input class="dm-in" id="dmIn" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Nhập từ tiếng Anh" placeholder="Gõ từ tiếng Anh"><div class="dr-acts"><button class="btn primary" id="dmOk">Kiểm tra</button></div>`
        : `<div class="dr-opts dm-opts">${q.o.map((o,j)=>`<button class="opt" data-j="${j}">${esc(o)}</button>`).join("")}</div>`;
      v.innerHTML=`<div class="dm-wrap">${back()}<div class="dr-top"><div class="dr-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${k}"><i style="width:${Math.round(k/total*100)}%"></i></div><div class="dr-n">${k+1}/${total}</div></div><div class="dr-q">${body}</div>${inputs}<div class="dm-fb" id="dmFb" aria-live="polite"></div></div>`;
      const hear=$("#dmHear",v); if(hear) hear.onclick=()=>say(x.w);
      if(q.t==="listen"||q.t==="spell") A.later(()=>say(x.w),250);
      const finish=(ok,extra)=>{
        locked=true; if(ok){ score++; sfx("right"); } else { sfx("wrong"); missed.push(x); }
        const bar=$(".dr-bar i",v); if(bar) bar.style.width=Math.round((k+1)/total*100)+"%";
        const fb=$("#dmFb",v);
        fb.innerHTML=`<div class="feedback ${ok?"ok":"no"}">${ok?"Chính xác!":"Chưa đúng. Đáp án: <b>"+esc(extra)+"</b>"}<div class="small" style="margin-top:4px">${esc(x.w)} · ${esc(x.vi)}</div></div><div class="dm-acts">${ok?"":`<button class="btn" id="dmAdd">Thêm vào ôn tập</button>`}<button class="btn primary" id="dmNext">${k+1>=total?"Xem kết quả":"Câu tiếp"}</button></div>`;
        const add=$("#dmAdd",v); if(add) add.onclick=()=>{ const r=A.SRS.add(x.w,"Thử thách",false); A.save(); add.disabled=true; add.textContent=r?"Đã thêm":"Đã có trong ôn tập"; };
        const nx=$("#dmNext",v); nx.onclick=()=>{ k++; step(); };
        if(ok) A.later(()=>{ if(document.body.contains(nx)&&k===qs.indexOf(q)){ k++; step(); } },900);
        if(!ok&&q.t!=="mean") A.later(()=>say(x.w),200);
      };
      if(q.t==="spell"){
        const inp=$("#dmIn",v), okb=$("#dmOk",v);
        const submit=()=>{ if(locked) return; const val=inp.value.trim().toLowerCase(); if(!val) return; inp.disabled=true; okb.remove(); const ok=val===x.w.toLowerCase(); if(ok) say(x.w); finish(ok,x.w); };
        okb.onclick=submit; inp.onkeydown=e=>{ if(e.key==="Enter"){ e.preventDefault(); submit(); } };
        try{ inp.focus({preventScroll:true}); }catch(e){}
      } else {
        $$(".dm-opts .opt",v).forEach(b=>b.onclick=()=>{
          if(locked) return; const j=+b.dataset.j, ok=j===q.a;
          $$(".dm-opts .opt",v).forEach(o=>o.disabled=true);
          b.classList.add(ok?"right":"wrong"); if(!ok) $$(".dm-opts .opt",v)[q.a].classList.add("right");
          finish(ok,q.o[q.a]);
        });
      }
    };
    const end=()=>{
      const m=flags(), first=m[today]==null;
      let xp=0;
      if(first){ xp=10+score; m[today]=score; try{ A.addXP(xp); }catch(e){} }
      else if(score>m[today]) m[today]=score;
      A.save();
      if(score>=10){ try{ A.confetti(); }catch(e){} sfx("level"); }
      const st=streakOf(today), best=m[today];
      v.innerHTML=`<div class="dm-wrap">${back()}<section class="glass gm-end dr-end"><div class="dr-big">${score>=10?"🎉":score>=6?"👍":"💪"}</div><div class="big">${score}/${total}</div><p>${xp?`+${xp} XP`:(rewarded?"":"Luyện tập: không tính XP")}${best>score?` · Tốt nhất: ${best}/${total}`:""}</p><div class="dm-streak">🔥 ${st} ngày liên tiếp</div>
      ${missed.length?`<h3 style="text-align:left;margin:14px 0 0">Từ cần ôn (${missed.length})</h3><div class="dr-miss">${missed.map(w=>`<div><b>${esc(w.w)}</b><span>${esc(w.vi)}</span></div>`).join("")}</div>`:""}
      <div class="dr-acts">${missed.length?`<button class="btn primary" id="dmMiss">Thêm từ sai vào ôn tập</button>`:""}<button class="btn" id="dmAgain">Chơi lại để luyện tập (không XP)</button><a class="btn ghost" href="#/train">Xong</a></div></section></div>`;
      const mb=$("#dmMiss",v); if(mb) mb.onclick=()=>{ let n=0; missed.forEach(w=>{ if(A.SRS.add(w.w,"Thử thách",false)) n++; }); A.save(); mb.disabled=true; mb.textContent=n?`Đã thêm ${n} từ`:"Đã có trong ôn tập"; };
      $("#dmAgain",v).onclick=()=>play(false);
    };
    step();
  }
  intro();
});
})();
