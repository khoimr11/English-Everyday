/* Cacao English: "Nghe & đánh vần" spelling game, route /game/spell */
(function(){
const A=window.App, {route,view,$,$$,esc}=A;
const T=60, LV=[["easy","Dễ","từ ngắn, tối đa 7 chữ"],["mid","Vừa","từ 8-9 chữ"],["hard","Khó","từ dài hoặc nhiều bẫy"]];
const W=("receive schedule necessary separate business colleague guarantee address accommodate definitely occurred recommend calendar February Wednesday environment government maintenance occasion privilege questionnaire restaurant successful tomorrow until embarrass beginning believe convenient delivery warehouse invoice receipt inventory "+
"achieve acquire across apparent argument assistant athlete awkward basically bureaucracy category cemetery changeable column commitment committee communicate completely conscience conscious curiosity deceive decision definite dependent describe develop different disappear disappoint discipline dissatisfied eighth embarrassing equipment especially exaggerate excellent exercise existence experience familiar fascinate foreign forty fourth friend generally grammar harass height humorous immediately independent intelligence interrupt jewelry judgment knowledge laboratory liaison library license lightning marketing millennium miniature mischievous misspell neighbor noticeable occasionally official opportunity parallel parliament particular pastime performance personnel possession potato prejudice probably professional pronunciation publicly quantity reference relevant religious remember repetition resource responsibility rhythm ridiculous safety scissors secretary sentence sergeant sincerely strategy subtle surprise suppose technique temperature thorough through truly unnecessary vacuum vehicle weather weird whether writing yield "+
"payment shipping customer supplier discount refund budget deadline meeting manager employee salary tomorrow beautiful").split(" ");
const TIPS={receive:"i trước e trừ sau c: receive",receipt:"p câm: receipt (rì-sít)",believe:"i trước e (sau l): believe",achieve:"i trước e: achieve",deceive:"sau c thì e trước i: deceive",
accommodate:"hai chữ c, hai chữ m: accommodate",necessary:"một c, hai s: necessary",separate:"separ-A-te, có chữ a ở giữa, không phải e",definitely:"có chữ i: defin-i-tely, không có a",
occurred:"hai chữ c, hai chữ r: occurred",recommend:"một c, hai m: recommend",embarrass:"hai chữ r, hai chữ s: embarrass",embarrassing:"hai r, hai s: embarrassing",
beginning:"gấp đôi chữ n: beginning",Wednesday:"đọc là Wenz-day, nhưng viết có d: Wed-nes-day",February:"có r đầu tiên: Feb-r-u-ary",business:"bus-i-ness: có chữ i, đọc là biz-nis",
colleague:"hai chữ l, một chữ g, đuôi -gue: colleague",guarantee:"có u sau g: guarantee",address:"hai chữ d, hai chữ s: address",calendar:"cal-EN-dar, kết thúc bằng -ar",
environment:"có n trước m: environment",government:"có n trước m: government",maintenance:"main-te-nance, không phải maintainance",occasion:"hai c, một s: occasion",
privilege:"priv-i-lege, không có d: privilege",questionnaire:"hai chữ n: questionnaire",restaurant:"có au: restaurant",successful:"hai c, hai s: successful",
tomorrow:"một m, hai r: tomorrow",until:"until chỉ có một l (khác till)",convenient:"conven-i-ent: có chữ i",delivery:"de-li-ver-y: chữ e đứng sau v",
warehouse:"ware + house: warehouse",invoice:"in-voice: có oi",inventory:"in-ven-to-ry: kết thúc bằng -ory",weird:"ngoại lệ: e trước i trong weird",
height:"height kết thúc -ght, không phải -th",friend:"fri-END: i trước e",neighbor:"ei trong neighbor, đọc là nây-bơ",foreign:"ngoại lệ: e trước i trong foreign",
library:"lib-RAR-y, có r thứ hai: library",jewelry:"jew-el-ry",weather:"weather (thời tiết) khác whether (liệu)",whether:"whether (liệu) khác weather (thời tiết)",
license:"li-cense, có c rồi s",rhythm:"không có nguyên âm nào ngoài y: rhythm",scissors:"có sc ở đầu và ss ở giữa: scissors",
secretary:"secret-ary: có chữ a",sincerely:"sin-cere-ly: giữ chữ e",truly:"truly bỏ chữ e: tru-ly",writing:"writing chỉ có một t",
millennium:"hai l, hai n: millennium",occasionally:"hai c, một s, hai l: occasionally",possession:"hai s, hai s: possession",
professional:"một f, hai s: pro-fes-sion-al",pronunciation:"pro-NUN-ciation: không có chữ o thứ hai sau n",parallel:"hai l đầu, một l cuối: parallel",
committee:"hai m, hai t, hai e: committee",commitment:"hai m, một t giữa: commit + ment",communicate:"hai m, một c trước a",disappear:"một s, hai p: disappear",
disappoint:"một s, hai p: disappoint",dissatisfied:"hai s: dis-satisfied",exaggerate:"hai g: exaggerate",excellent:"hai l: excellent",
opportunity:"hai p, một r: opportunity",responsibility:"-ibility, không phải -ability",independent:"-ent cuối, không phải -ant",dependent:"-ent cuối: dependent",
assistant:"-ant cuối: assistant",apparent:"hai p, một r: apparent",surprise:"có r đầu tiên: sur-prise",suppose:"hai p, một s: suppose",
temperature:"tem-per-a-ture: có a",quantity:"quan-ti-ty",marketing:"market + ing",manager:"một n: manager",budget:"bud-get",
deadline:"dead + line",discount:"dis + count",refund:"re + fund",supplier:"hai p, kết thúc -ier",customer:"cus-tom-er",shipping:"gấp đôi p: shipping",payment:"pay + ment, giữ chữ y",
employee:"em-ploy-ee: hai chữ e cuối",salary:"sal-a-ry: -ary",meeting:"meet + ing",equipment:"equip + ment, không có chữ p thứ hai",
different:"dif-fer-ent: hai f",familiar:"fa-mil-iar",generally:"gen-er-al-ly: hai l",humorous:"humor bỏ chữ u: humorous",judgment:"judgment bỏ chữ e (Mỹ)",
knowledge:"k câm: knowledge",lightning:"lightning (sét) khác lightening",noticeable:"giữ chữ e: noticeable",official:"hai f: of-fi-cial",
particular:"par-tic-u-lar",performance:"per-for-mance",personnel:"hai n: personnel",potato:"potato số nhiều là potatoes",prejudice:"pre-jud-ice",
probably:"prob-a-bly",publicly:"publicly, không có -ally",reference:"ref-er-ence",relevant:"rel-e-vant",religious:"re-li-gious",remember:"re-mem-ber",
repetition:"rep-e-ti-tion",resource:"re-source",safety:"safe + ty, giữ nguyên chữ e: safety",sentence:"sen-tence: -ence",sergeant:"ser-geant",strategy:"strat-e-gy",
subtle:"b câm: subtle",technique:"tech-nique: -que",thorough:"thor-ough",through:"through: ough đọc u",unnecessary:"un + necessary: hai n rồi một c, hai s",
vacuum:"hai u: vacuum",vehicle:"h câm: vehicle",yield:"i trước e: yield",awkward:"awk-ward: có w",basically:"basic + ally",bureaucracy:"bureau-cracy",
category:"cat-e-go-ry: kết thúc -ory",cemetery:"ba chữ e, kết thúc -ery: cemetery",changeable:"giữ chữ e: changeable",
column:"n câm: column",conscience:"con-science",conscious:"con-scious",curiosity:"cu-ri-os-i-ty",decision:"de-ci-sion",describe:"de-scribe",
develop:"không có e cuối: develop",discipline:"dis-ci-pline: sc",eighth:"eighth: eigh + th",existence:"-ence cuối: existence",experience:"-ence cuối",
especially:"es-pe-cial-ly",fascinate:"fas-ci-nate: sc",forty:"forty không có u (khác four)",fourth:"fourth có u (four + th)",grammar:"gram-mar: -ar cuối",
harass:"một r, hai s: harass",immediately:"im-me-di-ate-ly: hai m",intelligence:"-ence cuối: intelligence",interrupt:"hai r: interrupt",
laboratory:"lab-o-ra-to-ry",liaison:"li-ai-son: hai i",miniature:"min-i-a-ture",mischievous:"mis-chie-vous: không có i sau v",misspell:"hai s: mis + spell",
miscellaneous:"mis-cel-la-ne-ous",pastime:"một t: pastime",beautiful:"beau-ti-ful",across:"một c, hai s: a-cross",acquire:"có c trước q: acquire",
argument:"bỏ e: argument",athlete:"ath-lete: không có e giữa",exercise:"-cise: exercise",ridiculous:"rid-i-cu-lous",
};
const norm=s=>s.toLowerCase();
const POOL=[...new Set(W)].filter(Boolean);
const lvl={easy:POOL.filter(w=>w.length<=7),mid:POOL.filter(w=>w.length>=8&&w.length<=9),hard:POOL.filter(w=>w.length>=10)};
const tipOf=w=>TIPS[w]||"";
// LCS alignment: returns {typed:[[ch,ok]], right:[[ch,ok]]}
function diff(t,r){
  const a=norm(t), b=norm(r), n=a.length, m=b.length, d=Array.from({length:n+1},()=>new Array(m+1).fill(0));
  for(let i=n-1;i>=0;i--) for(let j=m-1;j>=0;j--) d[i][j]=a[i]===b[j]?d[i+1][j+1]+1:Math.max(d[i+1][j],d[i][j+1]);
  const T1=t.split("").map(c=>[c,false]), R1=r.split("").map(c=>[c,false]); let i=0,j=0;
  while(i<n&&j<m){ if(a[i]===b[j]){ T1[i][1]=R1[j][1]=true; i++; j++; } else if(d[i+1][j]>=d[i][j+1]) i++; else j++; }
  return {t:T1,r:R1};
}
const span=x=>x.map(([c,ok])=>`<span style="color:var(${ok?"--good":"--bad"});font-weight:800">${esc(c)}</span>`).join("");
route(/^\/game\/spell$/, ()=>{
  const v=view(), best=A.state.flags.spellBest||{};
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${Fun.mascot("happy",110,"float")}
  <h1 class="display">Nghe &amp; đánh vần</h1><p>Nghe một từ rồi gõ đúng chính tả. ${T} giây, đúng một từ được 1 điểm. Bấm 🔊 để nghe lại.</p>
  <div class="gm-opts">${LV.map(([k,n,d])=>`<button class="gm-opt" data-l="${k}">${n} <small style="font-weight:600;color:var(--ink3)">· ${d} · kỷ lục ${best[k]||0}</small></button>`).join("")}</div></section>`;
  $$(".gm-opt",v).forEach(b=>b.onclick=()=>play(v,b.dataset.l));
});
function play(v,level){
  let score=0, left=T, locked=false, done=false, cur="", last="";
  const pool=lvl[level]||POOL;
  function next(){ let w,k=0; do{ w=pool[Math.floor(Math.random()*pool.length)]; k++; }while(w===last&&k<10); last=w; return w; }
  function tick(){ if(done) return; left--; const b=$(".gm-bar i",v), t=$("#spT",v);
    if(b) b.style.transform=`scaleX(${Math.max(0,left/T)})`; if(t) t.textContent=left+"s";
    if(left<=0) end(); else A.later(tick,1000); }
  v.innerHTML=`${A.backLink("/train","Thoát")}<div class="gm-top"><div class="gm-stat"><small>Còn lại</small><span id="spT">${left}s</span></div>
  <div class="gm-stat" style="text-align:right"><small>Điểm</small><span id="spS">0</span></div></div>
  <div class="gm-bar"><i></i></div>
  <section class="glass gm-end" style="margin-top:12px">${Fun.mascot("think",90,"float")}<p>Nghe và gõ lại từ bạn nghe được</p>
  <div class="gm-row"><button class="btn ghost" id="spPlay" aria-label="Nghe lại">🔊 Nghe lại</button></div>
  <input class="input" id="spIn" type="text" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="Gõ chính tả" style="margin-top:12px;text-align:center">
  <div class="gm-row"><button class="btn primary" id="spOk">Kiểm tra</button><button class="btn ghost" id="spSkip">Bỏ qua</button></div></section><div id="spFb"></div>`;
  const inp=$("#spIn",v);
  function say(){ if(!done&&cur) Speech.speak(cur); }
  function round(){
    if(done) return; cur=next(); locked=false; inp.readOnly=false; inp.value=""; $("#spFb",v).innerHTML=""; inp.focus(); A.later(say,300);
  }
  function submit(){
    if(locked||done) return; const val=inp.value.trim(); if(!val){ inp.focus(); return; }
    locked=true;
    if(norm(val)===norm(cur)){ score++; Fun.sfx&&Fun.sfx("right"); $("#spS",v).textContent=score; A.later(round,500); return; }
    Fun.sfx&&Fun.sfx("wrong"); inp.readOnly=true; const d=diff(val,cur), tip=tipOf(cur);
    $("#spFb",v).innerHTML=`<div class="st-fb">Bạn gõ: <span style="letter-spacing:.08em">${span(d.t)}</span><br>Đúng là: <b style="letter-spacing:.08em">${span(d.r)}</b>${tip?`<br>Mẹo: ${esc(tip)}`:""}</div>`;
    A.later(round,2500);
  }
  $("#spPlay",v).onclick=()=>{ say(); inp.focus(); };
  $("#spOk",v).onclick=submit;
  $("#spSkip",v).onclick=()=>{ if(locked||done) return; locked=true; inp.readOnly=true; Fun.sfx&&Fun.sfx("wrong");
    const tip=tipOf(cur); $("#spFb",v).innerHTML=`<div class="st-fb">Đúng là: <b style="letter-spacing:.08em">${esc(cur)}</b>${tip?`<br>Mẹo: ${esc(tip)}`:""}</div>`; A.later(round,2000); };
  inp.onkeydown=e=>{ if(e.key==="Enter"){ e.preventDefault(); submit(); } };
  function end(){
    if(done) return; done=true;
    const f=A.state.flags; f.spellBest=f.spellBest||{}; const prev=f.spellBest[level]||0, nb=score>prev; if(nb) f.spellBest[level]=score;
    const xp=5+score; A.addXP(xp); A.save(); Fun.sfx&&Fun.sfx("level"); if(nb&&score>0) A.confetti&&A.confetti();
    v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${Fun.mascot(score>=10?"cheer":score>=5?"happy":"think",110,"float")}
    <div class="big">${score}</div><p>${nb&&score>0?"Kỷ lục mới!":"Kỷ lục: "+prev}</p><p>+${xp} XP</p>
    <div class="gm-row"><button class="btn primary" id="gmAgain">Chơi lại</button><a class="btn ghost" href="#/train">Xong</a></div></section>`;
    $("#gmAgain").onclick=()=>play(v,level);
  }
  round(); A.later(tick,1000);
}
window.__spellWords=POOL;
})();
