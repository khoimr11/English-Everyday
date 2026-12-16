/* Cacao English — Luyện cụm từ: 10 câu, 3 kiểu hỏi (cụm động từ, kết hợp từ) */
(function(){
const A = window.App; if (!A) return;
const {route,view,$,$$,esc} = A;
if (!document.querySelector('link[href*="css/drill.css"]')){ const l=document.createElement("link"); l.rel="stylesheet"; l.href="css/drill.css"; document.head.appendChild(l); }
const N = 10;
const shuffle = a => { a=a.slice(); for (let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
const canHear = w => !!(window.Speech && Speech.hasClip && Speech.hasClip(w));
const NAMES = {pv:"Cụm động từ", co:"Kết hợp từ", mix:"Trộn cả hai"};
let DATA = null, loading = null;
const parse = t => t.trim().split("\n").map(l=>l.split("|")).filter(x=>x.length>=3).map(x=>({p:x[0].trim(),vi:x[1].trim(),ex:x.slice(2).join("|").trim()}));
function load(){
  if (DATA) return Promise.resolve(DATA);
  if (loading) return loading;
  loading = fetch("js/phrases.js").then(r=>r.text()).then(src=>{
    const g = n => { const m = src.match(new RegExp("const "+n+"=`([\\s\\S]*?)`;")); return m ? parse(m[1]) : []; };
    DATA = {pv:g("PV"), co:g("CO")};
    return DATA;
  }).catch(()=>{ loading=null; return null; });
  return loading;
}
const best = k => ((A.state.flags.pdrill||{})[k]);
const blank = x => { const re=new RegExp("\\b"+x.p.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\b","i"); return re.test(x.ex) ? x.ex.replace(re,"_____") : null; };

route(/^\/pdrill$/, ()=>{
  const v=view();
  const card=(k,e,sub)=>{ const b=best(k); return `<a class="dr-row" href="#/pdrill/${k}"><span class="e">${e}</span><span class="t"><b>${NAMES[k]}</b><span>${sub}</span></span><span class="dr-best ${b==null?"none":""}">${b==null?"Chưa làm":"Tốt nhất "+b+"/"+N}</span></a>`; };
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<div class="eyebrow">Luyện nhanh</div><h1 class="display">Cụm từ, 10 câu</h1><p class="sub">Mỗi lượt có 10 câu: đoán cụm từ theo nghĩa, đoán nghĩa của cụm từ, và điền cụm còn thiếu vào câu ví dụ. Sai thì thêm luôn vào ôn tập.</p>
    <div class="dr-list">${card("pv","🧲","Get up, look for, give up…")}${card("co","🔗","Make a decision, heavy traffic…")}${card("mix","🎲","Lấy ngẫu nhiên từ cả hai nhóm")}</div>`;
});

function build(d){
  const pool=shuffle(d).slice(0,N); const modes=["vi2en","en2vi","fill"];
  return pool.map((x,i)=>{
    let m=modes[i%3]; let sent=null;
    if(m==="fill"){ sent=blank(x); if(!sent) m=i%2?"en2vi":"vi2en"; }
    const others=shuffle(d.filter(o=>o.p!==x.p));
    const dis = m==="en2vi" ? others.filter(o=>o.vi!==x.vi) : others;
    const opts=shuffle([x,...dis.slice(0,3)]).map(o=>m==="en2vi"?o.vi:o.p);
    return {x,m,sent,opts,ans:m==="en2vi"?x.vi:x.p};
  });
}

route(/^\/pdrill\/(pv|co|mix)$/, set=>{
  const v=view(); v.innerHTML=`<p class="muted small" style="padding:30px 0;text-align:center">Đang mở bài luyện…</p>`;
  load().then(D=>{
    if(location.hash!=="#/pdrill/"+set) return;
    const d = D ? (set==="mix"?[...D.pv,...D.co]:D[set]) : [];
    if(d.length<4){ v.innerHTML=`${A.backLink("/pdrill","Luyện cụm từ")}<p class="sub">Chưa tải được danh sách cụm từ. Kiểm tra kết nối rồi thử lại nhé.</p>`; return; }
    const qs=build(d); let i=0, score=0; const missed=[];
    const q=()=>{
      const c=qs[i];
      const head = c.m==="vi2en" ? `<div class="dr-mode">Nghĩa sang cụm từ</div><div class="dr-vi" style="font-size:22px;margin-top:10px">${esc(c.x.vi)}</div>`
        : c.m==="en2vi" ? `<div class="dr-mode">Cụm từ sang nghĩa</div><div class="dr-word">${esc(c.x.p)}</div>`
        : `<div class="dr-mode">Điền vào chỗ trống</div><div class="dr-vi" style="font-size:20px;margin-top:10px;line-height:1.4">${esc(c.sent)}</div><div class="dr-vi">${esc(c.x.vi)}</div>`;
      v.innerHTML=`${A.backLink("/pdrill","Luyện cụm từ")}<div class="dr-top"><div class="dr-bar"><i style="width:${i/N*100}%"></i></div><div class="dr-n">${i+1}/${qs.length}</div></div>
        <div class="dr-q">${head}</div><div class="dr-opts">${c.opts.map(o=>`<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
      requestAnimationFrame(()=>{ const b=$(".dr-bar i",v); if(b) b.style.width=(i/N*100)+"%"; });
      $$(".opt",v).forEach(b=>b.onclick=()=>{
        const ok=b.dataset.o===c.ans; $$(".opt",v).forEach(o=>{ o.disabled=true; if(o.dataset.o===c.ans) o.classList.add("right"); });
        if(ok){ score++; } else { b.classList.add("wrong"); missed.push(c.x); }
        if(c.m==="fill"){ const s=$(".dr-vi",v); if(s) s.textContent=c.x.ex; }
        try{ Fun.sfx(ok?"right":"wrong"); }catch(e){}
        const t = c.m==="fill" ? c.x.ex : c.x.p;
        if(ok && canHear(t)){ try{ Speech.speak(t); }catch(e){} }
        A.later(()=>{ i++; i<qs.length?q():end(); }, ok?900:1700);
      });
    };
    const end=()=>{
      const f=A.state.flags; f.pdrill=f.pdrill||{}; const prev=f.pdrill[set]; const isBest=prev==null||score>prev; if(isBest) f.pdrill[set]=score;
      A.addXP(5+score); A.save();
      if(score>=8){ try{ A.confetti(); Fun.sfx("level"); }catch(e){} }
      const msg=score===N?"Trọn điểm, quá đỉnh!":score>=8?"Rất tốt!":score>=5?"Khá ổn, thêm một lượt nữa nhé.":"Chưa chắc lắm, ôn lại các cụm bên dưới nhé.";
      v.innerHTML=`${A.backLink("/pdrill","Luyện cụm từ")}<div class="dr-end"><div class="dr-big">${score>=8?"🎉":score>=5?"👍":"💪"}</div><div class="dr-score">${score}/${qs.length}</div><p class="sub">${msg}${isBest&&prev!=null?" Kỷ lục mới của bài này.":""}</p><p class="muted small">+${5+score} XP</p>
        ${missed.length?`<h3 style="text-align:left;margin:18px 0 0">Cụm cần ôn (${missed.length})</h3><div class="dr-miss">${missed.map(m=>`<div><b>${esc(m.p)}</b><span>${esc(m.vi)}</span></div>`).join("")}</div>`:`<p class="muted">Không sai cụm nào.</p>`}
        <div class="dr-acts">${missed.length?`<button class="btn primary" id="drAdd">Thêm cụm sai vào ôn tập</button>`:""}<button class="btn" id="drAgain">Làm lại bài này</button><a class="btn" href="#/pdrill">Chọn bài khác</a></div></div>`;
      const add=$("#drAdd",v); if(add) add.onclick=()=>{ let n=0; missed.forEach(m=>{ if(A.SRS.add(m.p,"Cụm từ",false)) n++; }); A.save(); add.disabled=true; add.textContent=n?`Đã thêm ${n} cụm`:"Các cụm này đã có trong ôn tập"; A.toast(n?`Đã thêm ${n} cụm vào ôn tập`:"Các cụm này đã có sẵn"); };
      $("#drAgain",v).onclick=()=>{ A.render(); };
    };
    q();
  });
});
})();
