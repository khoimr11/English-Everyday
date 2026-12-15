/* Cacao English — Grammar & word-knowledge hub: topic lessons with mini quiz, -s/-ed ending trainer, word-class trainer */
(function(){
const A = window.App, {route,view,$,$$,esc} = A;
const G = () => window.GRAMMAR || [];
const LEVELS = [
  ["A1","#5E8A5A","Nền tảng"],["A2","#3F86A8","Sơ cấp"],["B1","#C0873A","Trung cấp"],["B2","#B8654A","Trên trung cấp"],["C1","#7A5A9A","Nâng cao"]];
const LC = Object.fromEntries(LEVELS.map(([l,c])=>[l,c]));
const GE = {"Từ loại":"🧩","Danh từ & mạo từ":"📦","Phát âm đuôi":"👂","Thì động từ":"⏳","Động từ khuyết thiếu":"🔑","So sánh":"⚖️",
  "Danh động từ & nguyên mẫu":"🔀","Câu điều kiện":"🔮","Câu bị động":"🔄","Câu tường thuật":"💬","Mệnh đề quan hệ":"🔗","Câu hỏi":"❓",
  "Cấu tạo từ":"🧱","Cụm động từ & liên kết":"🪢","Giới từ":"📍","Từ dễ nhầm":"🤔","Câu nâng cao":"🎓"};
const emo = t => GE[t.group] || "📘";
const shuffle = a => (A.shuffle ? A.shuffle(a) : a.slice().sort(()=>Math.random()-.5));
const gram = () => { const f=A.state.flags; f.gram=f.gram||{}; return f.gram; };
const art = (e,s,c) => window.Art ? Art.img(e,s,c) : `<span style="font-size:${Math.round(s*.7)}px">${e}</span>`;
const say = (t,o) => { try{ window.Speech && Speech.speak(t,o||{}); }catch(e){} };
const sfx = n => { try{ window.Fun && Fun.sfx(n); }catch(e){} };
const fold = s => String(s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/đ/g,"d");
const status = id => { const g=gram(); if(!(id in g)) return ["","Chưa học"]; return g[id]>=3 ? ["done","✓ Thuộc bài"] : ["tried",`Đúng ${g[id]}/3`]; };
const lessonMode = () => { document.body.classList.add("lesson-mode"); addEventListener("hashchange",()=>{ document.body.classList.remove("lesson-mode"); },{once:true}); };

/* ───────── Hub ───────── */
function card(t,k){
  const [cls,txt]=status(t.id);
  return `<a class="wc gr-card ${cls}" href="#/grammar/${t.id}" style="--k:${k};--c:${LC[t.level]}"><span class="gr-lv">${t.level}</span><span class="wc-art">${art(emo(t),40)}</span><b>${esc(t.name)}</b><small>${txt}</small></a>`;
}
function listHTML(q, lv){
  const fq=fold(q.trim()); let k=0, out="";
  const hit = t => (!lv||t.level===lv) && (!fq || fold([t.name,t.group,t.formula,t.id,t.examples.map(e=>e[0]).join(" ")].join(" ")).includes(fq));
  LEVELS.forEach(([L,c,label])=>{
    const ts=G().filter(t=>t.level===L&&hit(t)); if(!ts.length) return;
    const groups=[...new Set(ts.map(t=>t.group))];
    const doneN=G().filter(t=>t.level===L&&gram()[t.id]>=3).length, allN=G().filter(t=>t.level===L).length;
    out+=`<section class="gr-level" style="--c:${c}"><header class="gr-lh"><span class="gr-badge">${L}</span><div><h2>${label}</h2><small>${doneN}/${allN} chủ điểm đã thuộc</small></div></header>`;
    groups.forEach(gn=>{ out+=`<h3 class="gr-gh">${GE[gn]||"📘"} ${esc(gn)}</h3><div class="wc-grid gr-grid">${ts.filter(t=>t.group===gn).map(t=>card(t,k++)).join("")}</div>`; });
    out+=`</section>`;
  });
  return out || `<div class="gr-empty glass">${window.Fun?Fun.mascot("think",80,"float"):""}<p>Không tìm thấy chủ điểm nào cho “${esc(q)}”.</p></div>`;
}
route(/^\/grammar$/, ()=>{
  const v=view(), all=G(), g=gram();
  const done=all.filter(t=>g[t.id]>=3).length, tried=all.filter(t=>t.id in g).length;
  let lv="", q="";
  v.innerHTML=`${A.backLink("/train","Luyện tập")}
  <section class="tp-hero reveal" style="--c:#C0873A"><div class="tp-art">${art("📚",110,"floaty")}</div><div class="tp-t"><div class="eyebrow">Ngữ pháp & từ loại</div><h1 class="display">${all.length} chủ điểm ngữ pháp, từ A1 đến C1</h1><p class="sub">Mỗi bài có công thức, giải thích dễ hiểu, ví dụ có âm thanh, lỗi người Việt hay mắc và 3 câu kiểm tra nhanh.</p></div></section>
  <div class="gr-prog glass reveal"><div class="gr-prog-t"><b>${done}</b>/${all.length} chủ điểm đã thuộc<small>${tried} bài đã làm thử</small></div><div class="gr-bar"><i style="width:${Math.round(done/Math.max(1,all.length)*100)}%"></i></div></div>
  <div class="gr-tools reveal">
    <a class="gr-tool glass" href="#/grammar/endings" style="--c:#3F86A8">${art("👂",52)}<div><b>Luyện đọc đuôi -s / -ed</b><small>/s/ /z/ /ɪz/ · /t/ /d/ /ɪd/</small></div></a>
    <a class="gr-tool glass" href="#/grammar/wordclass" style="--c:#5E8A5A">${art("🧩",52)}<div><b>Đoán từ loại</b><small>Danh, động, tính hay trạng từ?</small></div></a>
  </div>
  <div class="gr-filter">
    <label class="gr-search"><span>🔎</span><input id="grq" type="search" placeholder="Tìm: hiện tại hoàn thành, passive, wish…" autocomplete="off"></label>
    <div class="gr-chips" id="grlv"><button class="chip gr-chip on" data-lv="">Tất cả</button>${LEVELS.map(([L,c])=>`<button class="chip gr-chip" data-lv="${L}" style="--c:${c}">${L}</button>`).join("")}</div>
  </div>
  <div id="grlist"></div>`;
  const draw=()=>{ $("#grlist",v).innerHTML=listHTML(q,lv); };
  draw();
  $("#grq",v).oninput=e=>{ q=e.target.value; draw(); };
  $$(".gr-chip",v).forEach(b=>b.onclick=()=>{ lv=b.dataset.lv; $$(".gr-chip",v).forEach(x=>x.classList.toggle("on",x===b)); draw(); });
});

/* ───────── Ending trainer (-s/-es and -ed) ───────── */
const MODES = {
  s:{topic:"pron-s", title:"Đuôi -s / -es", keys:[["s","/s/"],["z","/z/"],["iz","/ɪz/"]], suf:/(es|s)$/},
  ed:{topic:"pron-ed", title:"Đuôi -ed", keys:[["t","/t/"],["d","/d/"],["id","/ɪd/"]], suf:/(ed|d)$/}
};
const markEnd = (w,re) => esc(w).replace(re, m=>`<u>${m}</u>`);
route(/^\/grammar\/endings(?:\/(s|ed))?$/, mode=>{
  const v=view();
  if (!mode){
    const box = m => { const t=G().find(x=>x.id===MODES[m].topic)||{}; return `<a class="gr-mode glass" href="#/grammar/endings/${m}" style="--c:${m==="s"?"#3F86A8":"#B8654A"}"><div class="gr-mode-h">${art(m==="s"?"🐍":"⏪",56)}<div><b>${MODES[m].title}</b><small>10 lượt · ${MODES[m].keys.map(k=>k[1]).join(" ")}</small></div></div><p class="gr-mode-f">${esc(t.formula||"")}</p><span class="btn primary">Bắt đầu</span></a>`; };
    v.innerHTML=`${A.backLink("/grammar","Ngữ pháp")}<section class="tp-hero reveal" style="--c:#3F86A8"><div class="tp-art">${art("👂",110,"floaty")}</div><div class="tp-t"><div class="eyebrow">Phát âm đuôi</div><h1 class="display">Đuôi này đọc thế nào?</h1><p class="sub">Nhìn từ, chọn cách đọc đuôi, rồi nghe lại để tai quen dần. Mẹo: nghĩ đến ÂM cuối của từ gốc, đừng nhìn chữ cái.</p></div></section>
    <div class="gr-modes reveal">${box("s")}${box("ed")}</div>
    <p class="small muted" style="text-align:center;margin-top:14px">Muốn xem lại quy tắc? <a href="#/grammar/pron-s">Bài đuôi -s</a> · <a href="#/grammar/pron-ed">Bài đuôi -ed</a></p>`;
    return;
  }
  const M=MODES[mode], t=G().find(x=>x.id===M.topic); if(!t||!t.words) return A.go("/grammar");
  const start=()=>{
    const pool=M.keys.flatMap(([k])=>shuffle(t.words[k]).slice(0,4).map(w=>({w,k})));
    const qs=shuffle(pool).slice(0,10); let i=0, ok=0; const miss=[];
    lessonMode();
    const draw=()=>{
      if(i>=qs.length) return end();
      const q=qs[i];
      v.innerHTML=`<div class="ls gr-drill" style="--c:#3F86A8"><div class="ls-top"><a class="ls-x" href="#/grammar/endings">✕</a><div class="ls-bar"><i style="width:${Math.round(i/qs.length*100)}%"></i></div><span class="small"><b>${i+1}</b>/${qs.length}</span></div>
        <h2 class="ls-q">${esc(M.title)} trong từ này đọc là gì?</h2>
        <div class="gr-word">${markEnd(q.w,M.suf)}</div>
        <div class="ls-body"><div class="gr-opts3">${M.keys.map(([k,ipa])=>`<button class="ls-opt gr-ipa" data-k="${k}">${ipa}</button>`).join("")}</div></div><div class="ls-foot" id="foot"></div></div>`;
      $$(".ls-opt",v).forEach(b=>b.onclick=()=>{
        const good=b.dataset.k===q.k;
        $$(".ls-opt",v).forEach(y=>{ y.disabled=true; if(y.dataset.k===q.k) y.classList.add("right"); else if(y===b) y.classList.add("wrong"); });
        if(good) ok++; else miss.push(q.w);
        sfx(good?"right":"wrong"); if(navigator.vibrate) navigator.vibrate(good?12:[30,40,30]); say(q.w);
        const ans=M.keys.find(x=>x[0]===q.k)[1];
        const foot=$("#foot",v); foot.className="ls-foot "+(good?"good":"bad");
        foot.innerHTML=`<div class="ls-fb"><div><b>${good?"Chuẩn rồi!":"Chưa đúng"}</b><p><span>${esc(q.w)} → ${ans}</span> ${esc((t.why||{})[q.k]||"")}</p></div></div><div class="gr-foot-b"><button class="btn sm" id="again" aria-label="Nghe lại">🔊</button><button class="btn lg ls-next" id="nx">Tiếp tục</button></div>`;
        $("#again",v).onclick=()=>say(q.w,{slow:true});
        $("#nx",v).onclick=()=>{ i++; draw(); };
      });
    };
    const end=()=>{
      document.body.classList.remove("lesson-mode");
      const g=gram(), key="drill-"+mode; g[key]=Math.max(g[key]||0,ok); A.addXP(ok); A.save(); sfx("level");
      if(ok>=8&&A.confetti) A.confetti();
      v.innerHTML=`<div class="ls-end">${window.Fun?Fun.mascot(ok>=8?"cheer":"happy",120,"bounce"):""}<h1 class="display">Xong ${qs.length} lượt!</h1><p class="sub">Đúng ${ok}/${qs.length} · +${ok} XP · Kỷ lục ${g[key]}/10</p>
        ${miss.length?`<div class="ls-miss"><b>Nghe lại các từ đọc sai</b>${miss.map(w=>`<button class="chip gr-say" data-say="${esc(w)}">🔊 ${esc(w)}</button>`).join("")}</div>`:""}
        <div class="row wrap" style="justify-content:center;gap:8px;margin-top:18px"><button class="btn primary lg" id="re">Chơi lại</button><a class="btn lg" href="#/grammar/endings/${mode==="s"?"ed":"s"}">Thử ${MODES[mode==="s"?"ed":"s"].title}</a><a class="btn lg ghost" href="#/grammar">Về Ngữ pháp</a></div></div>`;
      $$("[data-say]",v).forEach(b=>b.onclick=()=>say(b.dataset.say,{slow:true}));
      $("#re",v).onclick=start;
    };
    draw();
  };
  start();
});

/* ───────── Word-class trainer ───────── */
const WC = [["n","Danh từ","noun"],["v","Động từ","verb"],["adj","Tính từ","adjective"],["adv","Trạng từ","adverb"]];
const sufOf = h => { const m=String(h).match(/-([a-z]+)/); return m?m[1]:""; };
route(/^\/grammar\/wordclass$/, ()=>{
  const v=view(), W=window.GRAMMAR_WORDCLASS||[]; if(!W.length) return A.go("/grammar");
  const start=()=>{
    const qs=WC.flatMap(([c])=>shuffle(W.filter(x=>x[1]===c)).slice(0,3));
    const list=shuffle(qs).slice(0,10); let i=0, ok=0; const miss=[];
    lessonMode();
    const draw=()=>{
      if(i>=list.length) return end();
      const [w,c,hint]=list[i], suf=sufOf(hint);
      v.innerHTML=`<div class="ls gr-drill" style="--c:#5E8A5A"><div class="ls-top"><a class="ls-x" href="#/grammar">✕</a><div class="ls-bar"><i style="width:${Math.round(i/list.length*100)}%"></i></div><span class="small"><b>${i+1}</b>/${list.length}</span></div>
        <h2 class="ls-q">Từ này thuộc từ loại nào?</h2>
        <div class="gr-word" id="gw">${esc(w)}</div>
        <div style="text-align:center;margin:-4px 0 14px"><button class="btn sm ghost" id="hint">💡 Gợi ý đuôi</button></div>
        <div class="ls-body"><div class="ls-opts">${WC.map(([k,vi,en])=>`<button class="ls-opt gr-wc" data-k="${k}"><span>${vi}</span><small>${en}</small></button>`).join("")}</div></div><div class="ls-foot" id="foot"></div></div>`;
      $("#hint",v).onclick=e=>{ if(suf && w.endsWith(suf)) $("#gw",v).innerHTML=esc(w.slice(0,-suf.length))+`<u>${esc(suf)}</u>`; e.currentTarget.textContent=suf?`💡 Để ý đuôi -${suf}`:"💡 Nhìn phần đuôi của từ"; e.currentTarget.disabled=true; };
      $$(".ls-opt",v).forEach(b=>b.onclick=()=>{
        const good=b.dataset.k===c;
        $$(".ls-opt",v).forEach(y=>{ y.disabled=true; if(y.dataset.k===c) y.classList.add("right"); else if(y===b) y.classList.add("wrong"); });
        if(good) ok++; else miss.push(w);
        if(suf && w.endsWith(suf)) $("#gw",v).innerHTML=esc(w.slice(0,-suf.length))+`<u>${esc(suf)}</u>`;
        sfx(good?"right":"wrong"); if(navigator.vibrate) navigator.vibrate(good?12:[30,40,30]); say(w);
        const foot=$("#foot",v); foot.className="ls-foot "+(good?"good":"bad");
        foot.innerHTML=`<div class="ls-fb"><div><b>${good?"Chính xác!":"Chưa đúng"}</b><p><span>${esc(w)} · ${WC.find(x=>x[0]===c)[1]}</span> ${esc(hint)}</p></div></div><button class="btn lg ls-next" id="nx">Tiếp tục</button>`;
        $("#nx",v).onclick=()=>{ i++; draw(); };
      });
    };
    const end=()=>{
      document.body.classList.remove("lesson-mode");
      const g=gram(); g["drill-wc"]=Math.max(g["drill-wc"]||0,ok); A.addXP(ok); A.save(); sfx("level");
      if(ok>=8&&A.confetti) A.confetti();
      v.innerHTML=`<div class="ls-end">${window.Fun?Fun.mascot(ok>=8?"cheer":"happy",120,"bounce"):""}<h1 class="display">Hoàn thành!</h1><p class="sub">Đúng ${ok}/${list.length} · +${ok} XP · Kỷ lục ${g["drill-wc"]}/10</p>
        ${miss.length?`<div class="ls-miss"><b>Từ cần xem lại</b>${miss.map(w=>`<span class="chip">${esc(w)}</span>`).join("")}</div>`:""}
        <div class="cl-box tip" style="text-align:left;max-width:440px"><b>Mẹo nhớ nhanh</b><p>Danh từ: -tion, -ment, -ness, -ity, -er · Động từ: -ize, -ify, -en, -ate · Tính từ: -ful, -less, -ous, -able, -ive, -al · Trạng từ: tính từ + -ly.</p></div>
        <div class="row wrap" style="justify-content:center;gap:8px;margin-top:18px"><button class="btn primary lg" id="re">Chơi lại</button><a class="btn lg" href="#/grammar/suffix-class">Xem bài hậu tố</a><a class="btn lg ghost" href="#/grammar">Về Ngữ pháp</a></div></div>`;
      $("#re",v).onclick=start;
    };
    draw();
  };
  start();
});

/* ───────── Lesson page ───────── */
route(/^\/grammar\/([\w-]+)$/, id=>{
  const all=G(), idx=all.findIndex(x=>x.id===id), t=all[idx]; if(!t) return A.go("/grammar");
  const v=view(), c=LC[t.level], prev=all[idx-1], next=all[idx+1];
  const fparts=t.formula.split(" · ");
  const wordsBox = t.words ? (()=>{ const M=MODES[t.id==="pron-s"?"s":"ed"]; return `<h2 class="gr-h2">Từ mẫu (bấm để nghe)</h2><div class="gr-cols">${M.keys.map(([k,ipa])=>`<div class="gr-col"><b>${ipa}</b><div>${t.words[k].map(w=>`<button class="gr-wbtn" data-say="${esc(w)}">${markEnd(w,M.suf)}</button>`).join("")}</div></div>`).join("")}</div><a class="btn primary block" style="margin-top:12px" href="#/grammar/endings/${t.id==="pron-s"?"s":"ed"}">👂 Luyện đọc đuôi 10 lượt</a>`; })() : "";
  v.innerHTML=`${A.backLink("/grammar","Ngữ pháp")}<article class="gr-lesson reveal" style="--c:${c}">
    <header class="gr-head">${art(emo(t),72)}<div><div class="eyebrow"><span class="gr-lv inline">${t.level}</span> ${esc(t.group)}</div><h1 class="display">${esc(t.name)}</h1></div></header>
    <div class="gr-formula"><span class="gr-lab">Công thức</span>${fparts.length>1?`<ul>${fparts.map(p=>`<li>${esc(p)}</li>`).join("")}</ul>`:`<p>${esc(t.formula)}</p>`}</div>
    <p class="gr-explain">${esc(t.explain)}</p>
    <h2 class="gr-h2">Ví dụ</h2>
    <div class="gr-exs">${t.examples.map(([en,vi])=>`<div class="gr-ex"><button class="gr-spk" data-say="${esc(en)}" aria-label="Nghe">🔊</button><div><p class="gr-en">${esc(en)}</p><p class="gr-vi">${esc(vi)}</p></div></div>`).join("")}</div>
    ${wordsBox}
    <div class="cl-box warn"><b>⚠️ Lỗi người Việt hay mắc</b><ul class="gr-ul">${t.mistakes.map(m=>`<li>${esc(m)}</li>`).join("")}</ul></div>
    <h2 class="gr-h2">Kiểm tra nhanh</h2>
    <div class="gr-quiz glass" id="gq"></div>
    <nav class="gr-nav">${prev?`<a class="btn" href="#/grammar/${prev.id}">← ${esc(prev.name)}</a>`:"<span></span>"}${next?`<a class="btn" href="#/grammar/${next.id}">${esc(next.name)} →</a>`:""}</nav>
  </article>`;
  $$("[data-say]",v).forEach(b=>b.onclick=()=>say(b.dataset.say));
  const box=$("#gq",v);
  const run=()=>{
    let i=0, ok=0;
    const draw=()=>{
      if(i>=t.quiz.length) return end();
      const q=t.quiz[i], opts=shuffle(q.o.map((o,k)=>({o,ok:k===q.a})));
      box.innerHTML=`<div class="gr-qtop"><span>Câu ${i+1}/${t.quiz.length}</span><div class="gr-dots">${t.quiz.map((_,k)=>`<i class="${k<i?"on":k===i?"cur":""}"></i>`).join("")}</div></div>
        <p class="gr-q">${esc(q.q)}</p><div class="gr-qopts">${opts.map((x,k)=>`<button class="ls-opt" data-k="${k}">${esc(x.o)}</button>`).join("")}</div><div class="gr-fb" id="gfb"></div>`;
      $$(".ls-opt",box).forEach(b=>b.onclick=()=>{
        const pick=opts[+b.dataset.k], good=pick.ok, right=opts.find(x=>x.ok);
        $$(".ls-opt",box).forEach(y=>{ y.disabled=true; if(opts[+y.dataset.k].ok) y.classList.add("right"); else if(y===b) y.classList.add("wrong"); });
        if(good) ok++; sfx(good?"right":"wrong"); if(navigator.vibrate) navigator.vibrate(good?12:[30,40,30]);
        const fb=$("#gfb",box); fb.className="gr-fb "+(good?"good":"bad");
        fb.innerHTML=`<span>${good?"✅ Chính xác!":`❌ Đáp án đúng: <b>${esc(right.o)}</b>`}</span><button class="btn sm primary" id="gnx">${i+1<t.quiz.length?"Câu tiếp":"Xem kết quả"}</button>`;
        $("#gnx",box).onclick=()=>{ i++; draw(); };
      });
    };
    const end=()=>{
      const g=gram(), before=g[t.id]; g[t.id]=Math.max(before||0,ok); A.addXP(10); A.save();
      sfx(ok===t.quiz.length?"level":"right"); if(ok===t.quiz.length&&A.confetti) A.confetti();
      const msg = ok===t.quiz.length ? "Tuyệt vời, bạn nắm chắc chủ điểm này rồi!" : ok>=2 ? "Gần đúng hết rồi, đọc lại phần lỗi hay mắc rồi thử lại nhé." : "Đọc lại công thức và ví dụ, rồi làm lại để chắc hơn nhé.";
      box.innerHTML=`<div class="gr-res">${window.Fun?Fun.mascot(ok===3?"cheer":ok>=2?"happy":"think",88,"bounce"):""}<div><b class="gr-score">${ok}/${t.quiz.length}</b><p>${msg}</p><small>+10 XP · Điểm cao nhất ${g[t.id]}/${t.quiz.length}</small></div></div>
        <div class="row wrap" style="gap:8px;margin-top:12px"><button class="btn" id="gre">Làm lại</button>${next?`<a class="btn primary" href="#/grammar/${next.id}">Bài tiếp theo →</a>`:`<a class="btn primary" href="#/grammar">Về Ngữ pháp</a>`}</div>`;
      $("#gre",box).onclick=run;
    };
    draw();
  };
  run();
});
})();
