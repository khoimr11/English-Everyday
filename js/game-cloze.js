/* Cacao English: "Điền từ vào câu" cloze game, route /game/cloze */
(function(){
const A=window.App, {route,view,$,$$,esc}=A;
const N=10;
const PREP_A=["in","on","at","by","from","of"], PREP_B=["to","for","with","about"];
const PREP=new Set([...PREP_A,...PREP_B]);
const STOP=new Set("would could should there their these those which where while being every other after before again always never about because between through during under over until since still might shall whose whom either neither among within without".split(" "));
const BAD_ABBR=/\b(Mr|Mrs|Ms|Dr|St|vs|etc|No|Inc|Ltd|Co|Jr|Sr)\./;
const lc=s=>s.toLowerCase();
const NEAR={to:["by","at","in"],by:["to","with","in"],in:["with","at","on","for","about","of"],on:["with","about","in","for"],at:["about","in","for"],of:["about","with","for","in"],from:["for","of"],about:["of","on","in","at"],for:["from","in","at","on"],with:["in","of","by","on"]};
const ADJ=/(ful|ous|able|ible|ive|ic|al|less|ing|ness|ment|ant|ent)$/;
const HOMO=new Set("look taste break start work play walk rest drink stop turn change cost order visit email copies stalls reason rule page pages price prices head service photo message second doctor staff card coffee train cook plan call fish face build give take want testing plans sounds feels builds negative focus press".split(" "));
const DET=new Set("the a an my your his her its our their this that these those many some any few several every each no more most other another two three four five six seven eight nine ten eleven twelve twenty thirty forty fifty hundred thousand".split(" "));
const SUBJ=new Set("i you he she it we they who to can could will would should must may might did do does not never also always just then".split(" "));
const AUX=new Set("was were is are be been being get got had has have".split(" "));
const CLUSTERS=["nothing something anything everything","items things objects products goods stuff","big large huge","quick fast rapid","buy purchase","choose select pick","start begin","help assist support","people persons","job work career","road street path way","picture photo image","friend buddy mate","shop store market","message note letter email"].map(x=>x.split(" "));
const INTS=/^(very|so|too|more|most|quite|really|less|extremely)$/, CMP=/^(harder|easier|better|higher|lower|older|bigger|smaller|larger|faster|slower|newer|cheaper|longer|shorter|stronger|simpler|safer|later)$/;
let SENTS=null, BIG=null, WORDS=null, ROLE=null, ADJEV=null;

function build(){
  if(SENTS) return;
  SENTS=[]; BIG=new Set(); WORDS={}; ROLE={}; ADJEV={};
  (window.LIBRARY||[]).forEach(r=>{
    const lower=new Set(), cap=new Set();
    String(r.text||"").split(/\n\s*\n/).forEach(par=>{
      par=par.replace(/\s+/g," ").trim();
      (par.match(/[^.!?]+[.!?]+(?=\s|$)/g)||[]).forEach(raw=>{
        const s=raw.trim(), ws=s.split(" ");
        // bigram corpus (để loại từ gây nhiễu cũng vừa chỗ trống)
        const toks=ws.map(w=>lc(w.replace(/[^A-Za-z]/g,"")));
        for(let i=0;i<toks.length-1;i++) if(toks[i]&&toks[i+1]){ BIG.add(toks[i]+" "+toks[i+1]); if(INTS.test(toks[i])) ADJEV[toks[i+1]]=1;
          const r=ROLE[toks[i+1]]=ROLE[toks[i+1]]||{n:0,v:0}; if(DET.has(toks[i])) r.n++; else if(SUBJ.has(toks[i])) r.v++; }
        ws.forEach((w,i)=>{ const m=/^([A-Za-z]+)[,.!?]?$/.exec(w); if(!m) return; (i>0&&/^[a-z]/.test(m[1])?lower:cap).add(m[1]); });
        if(ws.length<7||ws.length>16) return;
        if(!/^[A-Z]/.test(s)||!/[.!?]$/.test(s)) return;
        if(/["“”‘’'`()\[\]:;—–\/*_#@&%$=+<>]|\.\.|--/.test(s)||BAD_ABBR.test(s)) return;
        if((s.match(/\d/g)||[]).length>2) return;
        if(/[.!?]/.test(s.slice(0,-1))) return;
        if(!ws.every(w=>/^[A-Za-z0-9-]+[,.!?]?$/.test(w))) return;
        SENTS.push({s,ws,id:r.id,lv:r.level});
      });
    });
    lower.forEach(w=>{ if(!cap.has(w)&&w.length>=3) (WORDS[r.id]=WORDS[r.id]||new Set()).add(w); });
  });
}
const big=(a,b)=>BIG.has(a+" "+b);
const synBan=w=>{ let s; try{ s=window.__synData?window.__synData.banned(w):new Set(); }catch(e){ s=new Set(); }
  CLUSTERS.forEach(c=>{ if(c.includes(w)) c.forEach(x=>s.add(x)); }); return s; };
const slot=(prev)=>DET.has(prev)||PREP.has(prev)?"n":SUBJ.has(prev)?"v":AUX.has(prev)?"a":"";
const sfx=w=>{ const m=/(ing|ed|ly|tion|sion|ment|ness|ity|ous|ful|able|er|es|s)$/.exec(w); return m?m[1]:""; };

function candidates(q){
  const out=[];
  q.ws.forEach((w,i)=>{
    if(i===0||i===q.ws.length-1&&false) return;
    const m=/^([A-Za-z]+)([,.!?]?)$/.exec(w); if(!m) return;
    const word=m[1], l=lc(word);
    if(/^[A-Z]/.test(word)) return;
    if(PREP.has(l)) out.push({i,word,l,kind:"prep",wt:1});
    else if(word.length>=5&&!STOP.has(l)&&!/ly$/.test(l)&&slot(lc((q.ws[i-1]||"").replace(/[^A-Za-z]/g,"")))&&!/ed$/.test(l)) out.push({i,word,l,kind:"word",wt:2});
  });
  return out;
}
function distract(q,c){
  const prev=lc((q.ws[c.i-1]||"").replace(/[^A-Za-z]/g,"")), next=lc((q.ws[c.i+1]||"").replace(/[^A-Za-z]/g,""));
  const fits=d=>big(prev,d)||(next&&big(d,next));
  if(c.kind==="prep"){
    const pool=(PREP_A.includes(c.l)?PREP_B:PREP_A).filter(d=>d!==c.l&&!fits(d)&&!(NEAR[c.l]||[]).includes(d));
    return pool.length>=3?A.shuffle(pool).slice(0,3):null;
  }
  const ban=synBan(c.l), sf=sfx(c.l), own=WORDS[q.id]||new Set();
  const rr=ROLE[c.l]||{n:0,v:0}, sl=(prev==="to"&&rr.v>rr.n)?"v":slot(prev), inS=new Set(q.ws.map(w=>lc(w.replace(/[^A-Za-z]/g,""))));
  // vai trò ngữ pháp: từ nhiễu phải từng chỉ xuất hiện ở vai trò KHÁC với chỗ trống
  const opp=d=>{ const r=ROLE[d]||{n:0,v:0}; return sl==="n"?(r.v>=2&&r.n===0):(r.n>=2&&r.v===0); };
  const base=d=>d!==c.l&&!ban.has(d)&&!fits(d)&&!PREP.has(d)&&!STOP.has(d)&&!inS.has(d)&&d.length>=4&&Math.abs(d.length-c.l.length)<=2
    &&d.slice(0,4)!==c.l.slice(0,4)&&!d.includes(c.l)&&!c.l.includes(d)&&opp(d)&&!DET.has(d)&&!HOMO.has(d)&&(sl==="n"||!ADJ.test(d));
  const nxt=lc((q.ws[c.i+1]||"").replace(/[^A-Za-z]/g,"")), adjSlot=sl==="a"||INTS.test(prev)||(sl==="n"&&nxt&&!PREP.has(nxt)&&!SUBJ.has(nxt)&&!AUX.has(nxt)&&!/^(and|but|or|than|that|as|if|when|because|which|who|where)$/.test(nxt));
  const noAdj=d=>!(adjSlot&&(ADJEV[d]||CMP.test(d))), noGer=d=>!(/ing$/.test(c.l)&&(PREP.has(prev)||prev==="by")&&/ing$/.test(d));
  const all=new Set(own); Object.keys(WORDS).forEach(k=>WORDS[k].forEach(w=>all.add(w)));
  const good=[...all].filter(base).filter(noAdj).filter(noGer), pick=[];
  // ưu tiên: cùng bài + cùng đuôi, rồi cùng đuôi, rồi cùng bài, rồi còn lại
  const tiers=[d=>own.has(d)&&sfx(d)===sf, d=>sfx(d)===sf, d=>own.has(d), d=>true];
  tiers.forEach(t=>A.shuffle(good.filter(d=>!pick.includes(d)&&t(d))).forEach(d=>{ if(pick.length<3) pick.push(d); }));
  return pick.length===3?pick:null;
}
function makeSet(level){
  build();
  let pool=SENTS.filter(q=>!level||q.lv===level);
  if(pool.length<N*3) pool=SENTS;
  const seen=new Set(), perRead={}, out=[];
  for(const q of A.shuffle(pool)){
    if(out.length>=N) break;
    if(seen.has(q.s)||(perRead[q.id]||0)>=1) continue;
    const cs=candidates(q); if(!cs.length) continue;
    // chọn có trọng số
    const bag=cs.flatMap(c=>Array(c.wt).fill(c)); let c=null, d=null;
    for(const t of A.shuffle(bag)){ d=distract(q,t); if(d){ c=t; break; } }
    if(!c) continue;
    seen.add(q.s); perRead[q.id]=1;
    const shown=lc(q.ws[c.i])===q.ws[c.i]?c.word:c.word;
    out.push({q,c,ans:shown,opts:A.shuffle([shown,...d])});
  }
  return out;
}
const best=()=>A.state.flags.clozeBest||0;
const sentHtml=(q,c,fill)=>q.ws.map((w,i)=>{ if(i!==c.i) return esc(w);
  const tail=w.slice(c.word.length);
  return fill?`<mark style="background:color-mix(in oklab,var(--accent) 28%,transparent);color:var(--ink);font-weight:800;border-radius:6px;padding:0 4px">${esc(c.word)}</mark>${esc(tail)}`
    :`<span class="clz-gap" style="display:inline-block;min-width:64px;border-bottom:3px solid var(--accent);text-align:center;color:var(--accent);font-weight:800">&nbsp;?&nbsp;</span>${esc(tail)}`; }).join(" ");

route(/^\/game\/cloze$/, ()=>{
  const v=view(); let lvl="";
  const draw=()=>{
    v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${Fun.mascot("happy",110,"float")}
    <h1 class="display">Điền từ vào câu</h1><p>${N} câu trích từ các bài đọc. Chọn từ còn thiếu trong chỗ trống, sau đó nghe cả câu.</p>
    <p>Kỷ lục: ${best()}/${N}</p>
    <div class="gm-row" id="clzLv">${[["","Tất cả"],["A2","A2"],["B1","B1"],["B2","B2"]].map(([k,t])=>`<button class="btn ${k===lvl?"primary":"ghost"} sm" data-l="${k}">${t}</button>`).join("")}</div>
    <div class="gm-row"><button class="btn primary" id="clzGo">Bắt đầu</button></div></section>`;
    $$("#clzLv button",v).forEach(b=>b.onclick=()=>{ lvl=b.dataset.l; draw(); });
    $("#clzGo",v).onclick=()=>play(v,lvl);
  };
  draw();
});
function play(v,lvl){
  const qs=makeSet(lvl); let k=0, score=0, locked=false, done=false;
  if(qs.length<5){ v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end"><p>Chưa đủ câu phù hợp. Thử chọn "Tất cả" nhé.</p><div class="gm-row"><button class="btn primary" id="gmAgain">Quay lại</button></div></section>`; $("#gmAgain").onclick=()=>A.render(); return; }
  v.innerHTML=`${A.backLink("/train","Thoát")}<div class="gm-top"><div class="gm-stat"><small>Câu</small><span id="clzN"></span></div>
  <div class="gm-stat" style="text-align:right"><small>Điểm</small><span id="clzS">0</span></div></div>
  <div class="gm-bar"><i></i></div><div id="clzQ"></div><div id="clzFb"></div>`;
  function round(){
    if(done) return; const x=qs[k]; locked=false;
    $("#clzN",v).textContent=`${k+1}/${qs.length}`; $(".gm-bar i",v).style.transform=`scaleX(${(k+1)/qs.length})`;
    $("#clzFb",v).innerHTML="";
    $("#clzQ",v).innerHTML=`<section class="glass gm-end" style="margin-top:12px"><p style="font-weight:800;font-size:12px;letter-spacing:.06em;color:var(--accent)">CHỌN TỪ CÒN THIẾU</p>
    <div id="clzSent" style="font-size:20px;line-height:1.6;font-weight:600;color:var(--ink);overflow-wrap:anywhere">${sentHtml(x.q,x.c,false)}</div></section>
    <div class="gm-opts">${x.opts.map(o=>`<button class="gm-opt" data-w="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
    $$(".gm-opt",v).forEach(b=>b.onclick=()=>pick(b,x));
  }
  function pick(b,x){
    if(locked||done) return; locked=true;
    const ok=b.dataset.w===x.ans;
    $$(".gm-opt",v).forEach(o=>{ o.disabled=true; if(o.dataset.w===b.dataset.w&&!ok) o.classList.add("bad"); if(o.dataset.w===x.ans) o.classList.add("good"); });
    if(ok){ score++; $("#clzS",v).textContent=score; }
    Fun.sfx&&Fun.sfx(ok?"right":"wrong");
    $("#clzSent",v).innerHTML=sentHtml(x.q,x.c,true);
    const last=k>=qs.length-1;
    $("#clzFb",v).innerHTML=`<div class="st-fb">${ok?"Chính xác!":"Đáp án: <b>"+esc(x.ans)+"</b>"}</div>
    <div class="gm-row"><a class="btn ghost sm" href="#/read/${esc(x.q.id)}">Đọc cả bài</a><button class="btn primary" id="clzNext">${last?"Xem kết quả":"Câu tiếp"}</button></div>`;
    $("#clzNext",v).onclick=()=>{ if(last) end(); else { k++; round(); } };
    A.later(()=>{ if(!done) Speech.speak(x.q.s); },200);
  }
  function end(){
    if(done) return; done=true;
    const f=A.state.flags, prev=f.clozeBest||0, nb=score>prev; if(nb) f.clozeBest=score;
    const xp=5+score; A.addXP(xp); A.save(); Fun.sfx&&Fun.sfx("level"); if(nb&&score>0) A.confetti&&A.confetti();
    v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${Fun.mascot(score>=8?"cheer":score>=5?"happy":"think",110,"float")}
    <div class="big">${score}/${qs.length}</div><p>${nb&&score>0?"Kỷ lục mới!":"Kỷ lục: "+prev+"/"+N}</p><p>+${xp} XP</p>
    <div class="gm-row"><button class="btn primary" id="gmAgain">Chơi lại</button><a class="btn ghost" href="#/train">Xong</a></div></section>`;
    $("#gmAgain").onclick=()=>A.render();
  }
  round();
}
window.__clozeData={makeSet,build};
})();
