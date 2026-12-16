/* Cacao English — "Chấm đoạn viết": rule-based, offline checker for a short English paragraph (/writecheck) */
(function(){
const A=window.App; if(!A) return;
const {route,view,$,$$,esc}=A;

/* ---------- styles (injected) ---------- */
if(!document.getElementById("wc-style")){
  const st=document.createElement("style"); st.id="wc-style";
  st.textContent=`
.wc-card{padding:16px;max-width:100%;box-sizing:border-box}
.wc-samples{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
.wc-s{border:1px solid rgba(120,70,40,.2);background:rgba(255,255,255,.55);color:var(--ink);cursor:pointer;font-family:inherit}
.wc-s:active{transform:scale(.97)}
.wc-ta{width:100%;box-sizing:border-box;min-height:170px;resize:vertical;font:inherit;line-height:1.55}
.wc-bar{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:8px;flex-wrap:wrap}
.wc-out{margin-top:16px}
.wc-score{display:flex;align-items:center;gap:14px;margin-bottom:12px}
.wc-ring{width:78px;height:78px;border-radius:50%;display:grid;place-items:center;flex:none;font-weight:800;font-size:24px;color:var(--ink);background:conic-gradient(var(--wc-c,var(--good)) calc(var(--p)*1%),rgba(120,100,80,.18) 0)}
.wc-ring span{display:grid;place-items:center;width:62px;height:62px;border-radius:50%;background:var(--surface-hi,#fff)}
.wc-score small{display:block;color:var(--ink2);font-size:13px;line-height:1.4}
.wc-text{white-space:pre-wrap;overflow-wrap:anywhere;word-break:break-word;line-height:1.85;font-size:16px;padding:12px;border-radius:14px;background:var(--surface-lo,rgba(0,0,0,.04));color:var(--ink)}
.wc-hl{border-radius:5px;padding:1px 2px;cursor:pointer;border-bottom:2px solid;outline:none;-webkit-tap-highlight-color:transparent}
.wc-hl.err{background:rgba(200,70,50,.18);border-color:#B8452F}
.wc-hl.sty{background:rgba(221,176,106,.38);border-color:#C98A1C}
.wc-hl.on{box-shadow:0 0 0 2px var(--accent)}
[data-theme=dark] .wc-s{background:rgba(255,255,255,.07);border-color:rgba(255,255,255,.14);color:rgba(255,240,225,.88)}
[data-theme=dark] .wc-hl.err{background:rgba(224,100,80,.34);border-color:#F0907A;color:#FFE9E2}
[data-theme=dark] .wc-hl.sty{background:rgba(221,176,106,.3);border-color:#E8BD73;color:#FFF1D6}
[data-theme=dark] .wc-text{background:rgba(0,0,0,.22)}
.wc-tip{margin-top:10px;padding:12px 14px;border-radius:14px;border:1px solid var(--stroke);background:var(--surface-hi,#fff);color:var(--ink);font-size:14px;line-height:1.5}
.wc-tip b{color:var(--ink)}
.wc-tip .wc-k{display:inline-block;font-size:11px;font-weight:700;padding:2px 8px;border-radius:999px;margin-bottom:4px;color:#fff}
.wc-k.err{background:#B8452F}.wc-k.sty{background:#9A6A12}
[data-theme=dark] .wc-k.err{background:#C95B44}[data-theme=dark] .wc-k.sty{background:#A8791F}
.wc-fix{display:inline-block;margin-top:6px;padding:3px 8px;border-radius:8px;background:rgba(95,122,76,.16);word-break:break-word}
[data-theme=dark] .wc-fix{background:rgba(168,187,140,.2)}
.wc-list{list-style:none;margin:12px 0 0;padding:0;display:grid;gap:6px}
.wc-list li{display:flex;gap:10px;align-items:flex-start;padding:9px 10px;border-radius:12px;border:1px solid var(--stroke);cursor:pointer;font-size:14px;line-height:1.4;color:var(--ink);overflow-wrap:anywhere}
.wc-dot{flex:none;width:10px;height:10px;border-radius:50%;margin-top:5px}
.wc-dot.err{background:#B8452F}.wc-dot.sty{background:#D39A2C}
.wc-list small{display:block;color:var(--ink2)}
.wc-legend{display:flex;flex-wrap:wrap;align-items:center;gap:4px 12px;font-size:12px;color:var(--ink2);margin:8px 0 0}
.wc-ok{padding:12px;border-radius:14px;background:rgba(95,122,76,.16);color:var(--ink)}
`;
  document.head.appendChild(st);
}

/* ---------- data ---------- */
const SAMPLES=[
 {k:"Email công việc",t:"Hi Mark,\n\nI am agree with your proposal. Yesterday we discuss about the price with our supplier and he say it is ok.  I have meeting with a engineer tomorrow, and I will explain you the details. We need more informations about the equipments before we sign the contract, because the supplier return back the sample last week and nobody know the reason why the delay happen again and again and again in this project and we must to fix it before the end of the month\n\nBest regards,\nKhoi"},
 {k:"Thói quen hằng ngày",t:"i wake up at 6 am every day. My sister she go to school with me and she have breakfast at home. I am agree that morning is the best time to study.  After work I do a mistake sometimes when I cook, I put the the salt too early. My mother work at a hospital and she like it very much. I have a umbrella and a old bag. I go to bed at 10 pm"},
 {k:"Chuyến đi",t:"Last month I go to Da Nang with my family and we stay in a hotel near the beach. The room has nice furnitures. How to say 'sunscreen' in English? I ask the receptionist about it. My brother is married with a girl from Hue, and they enter into the room of the old house. We see a elephant statue 3 years ago, it was very beautiful. I want to give you some advices for your trip: book early"}
];
const IRR={go:"went",have:"had",do:"did",make:"made",take:"took",get:"got",come:"came",know:"knew",think:"thought",eat:"ate",drink:"drank",write:"wrote",buy:"bought",see:"saw",meet:"met",send:"sent",say:"said",tell:"told",give:"gave",find:"found",sleep:"slept",wake:"woke",bring:"brought",leave:"left",run:"ran",sit:"sat",pay:"paid",teach:"taught",feel:"felt",speak:"spoke",begin:"began",spend:"spent",lose:"lost",win:"won",drive:"drove"};
const REG="work like want need live play start finish study watch help call use talk walk visit stay ask cook clean open close arrive wait try love enjoy order check wash move learn listen show explain discuss return put read agree pack print share deliver answer book".split(" ");
const STATIVE=new Set("know think like love want need live prefer hope put read have".split(" "));
const third=v=>v==="have"?"has":v==="go"?"goes":v==="do"?"does":/(s|sh|ch|x|z|o)$/.test(v)?v+"es":/[^aeiou]y$/.test(v)?v.slice(0,-1)+"ies":v+"s";
const past=v=>IRR[v]||(/e$/.test(v)?v+"d":/[^aeiou]y$/.test(v)?v.slice(0,-1)+"ied":v+"ed");
const BASE={}, THIRD={}; [...Object.keys(IRR),...REG].forEach(v=>{ BASE[v]=v; THIRD[third(v)]=v; });
const STOP=new Set("i we you they he she it the this that these those my our your their his her there then and but so if when while because please thanks thank hello hi dear yes no ok okay today tomorrow yesterday now also however finally first after before what how why where who which let can will would could should may might must do does did is are was were be been have has had not just maybe sometimes always usually often every each some many all last next on in at with for from to by about as of one two three monday tuesday wednesday thursday friday saturday sunday january february march april may june july august september october november december best kind regards sincerely".split(" "));
const NOUNP=new Set("mother father sister brother boss wife husband friend manager teacher company team".split(" "));
const EXC=new Set("do does did can could will would should may might must shall let lets make makes made help helps to".split(" "));
const SUB=new Set("who that which because if when while since but so".split(" "));
const PAST_RX=/\b(yesterday(?!['’]s)|last\s+(?:week|month|year|night|summer|weekend|monday|tuesday|wednesday|thursday|friday|saturday|sunday)|ago)\b/i;
const ADJ=new Set("good great big small new old bad nice long short important busy young beautiful lovely quick useful".split(" "));
const NOUNS=new Set("meeting question problem appointment ticket reservation laptop car bike phone computer job idea dog cat house brother sister teacher doctor engineer manager student headache fever shop store bag umbrella flight interview".split(" "));
const AFTER=new Set("at in on with for to tomorrow today now and but because that yesterday every next this later from about of who which so too here there tonight".split(" "));
const CONS_U=["univers","unit","user","use","usu","uniq","unif","union","unicorn","euro","one","once","util","usa","ubiq","u.s","u-","unani","utens","ukrain","uran","ufo"];
const SILENT_H=new Set("hour hours hourly honest honesty honor honour heir".split(" "));
const UNC={informations:"information",advices:"advice",furnitures:"furniture",equipments:"equipment",feedbacks:"feedback",homeworks:"homework"};
const MK={do:"make",does:"makes",did:"made",done:"made",doing:"making"};

const cap=(src,rep)=>/^[A-Z]/.test(src)?rep.charAt(0).toUpperCase()+rep.slice(1):rep;
const vowelSound=w=>{ if(/^[A-Z]([-.]|$)/.test(w)) return /^[AEFHILMNORSX]/.test(w); w=w.toLowerCase(); if(SILENT_H.has(w)) return true; if(!/^[aeiou]/.test(w)) return false; return !CONS_U.some(p=>w.startsWith(p)); };

/* ---------- checker ---------- */
function check(text){
  const out=[]; const add=(s,e,type,label,msg,rep,safe)=>out.push({s,e,type,label,msg,rep,safe:rep!=null&&safe!==false});
  const toks=[...text.matchAll(/[A-Za-z]+(?:['’][A-Za-z]+)*/g)].map(m=>({w:m[0],l:m[0].toLowerCase(),s:m.index,e:m.index+m[0].length}));
  const sents=[...text.matchAll(/[^.!?\n]+/g)].map(m=>({s:m.index,e:m.index+m[0].length,t:m[0]}));
  const rx=(re,fn)=>{ for(const m of text.matchAll(re)) fn(m); };

  /* lowercase i */
  rx(/(^|[\s("“])i(?=$|[\s'’,!?;:)"”]|\.(?!\w))/g,m=>{ const s=m.index+m[1].length; add(s,s+1,"err","Viết hoa \"I\"","Đại từ \"I\" (tôi) luôn viết hoa, kể cả giữa câu.","I"); });
  /* I am agree */
  rx(/\b(I|we|they|you)(\s+am|\s+are|['’]m|['’]re)\s+(not\s+)?agree\b/gi,m=>add(m.index,m.index+m[0].length,"err","Am/are agree","\"Agree\" là động từ nên không đi với am/is/are. Nói \"I agree\" hoặc \"I do not agree\".",m[1]+(m[3]?" do not agree":" agree")));
  /* collocations */
  rx(/\b(discuss(?:es|ed|ing)?)\s+about\b/gi,m=>add(m.index,m.index+m[0].length,"err","Discuss about","\"Discuss\" đã có nghĩa là bàn về, không cần \"about\". Nói \"discuss the price\".",m[1]));
  rx(/\b(he|she|it)\s+don['’]?t\b/gi,m=>add(m.index,m.index+m[0].length,"err","Doesn't","Ngôi thứ ba số ít (he/she/it) dùng \"doesn't\", không dùng \"don't\".",m[1]+" doesn't"));
  rx(/\b(I|you|we|they|he|she)\s+(have|has)\s+(\d+|[a-z]+-?[a-z]*)\s+years?\s+old\b/gi,m=>add(m.index,m.index+m[0].length,"err","Tuổi: be, không dùng have","Nói tuổi dùng động từ \"be\": I am 25 years old (không nói \"I have 25 years old\").",m[1]+" "+({i:"am",you:"are",we:"are",they:"are",he:"is",she:"is"}[m[1].toLowerCase()])+" "+m[3]+" years old"));
  rx(/\bvery\s+(like|love|enjoy)\b(?!\s+(?:his|her|my|your|their|our|a|an|the)\b)/gi,m=>add(m.index,m.index+m[0].length,"err","Very like","Không nói \"very like\". Dùng \"really like\" hoặc \"like it very much\".",cap(m[0],"really "+m[1])));
  rx(/\bexplain(s|ed|ing)?\s+(me|you|him|her|us|them)\b/gi,m=>add(m.index,m.index+m[0].length,"err","Explain me","Sau \"explain\" phải có \"to\" trước người nghe: \"explain to me\", hoặc \"explain it to me\".","explain"+(m[1]||"")+" to "+m[2]));
  rx(/\bmarried\s+with\b(?!\s+(?:two|three|four|one|a|kids|children|\d))/gi,m=>add(m.index,m.index+m[0].length,"err","Married with","Nói \"be married to someone\", không dùng \"with\".",cap(m[0],"married to")));
  rx(/\b(return(?:s|ed|ing)?)\s+back\b/gi,m=>add(m.index,m.index+m[0].length,"err","Return back","\"Return\" đã có nghĩa là trở lại hoặc trả lại, nên \"back\" bị thừa.",m[1]));
  rx(/\b(enter(?:s|ed|ing)?)\s+into(?=\s+(?:the|a|an|my|our|his|her|their|this|that)\s+(?:room|house|building|office|shop|store|hall|kitchen|car|apartment|hotel|school|church|classroom|warehouse|bank|restaurant)\b)/gi,m=>add(m.index,m.index+m[0].length,"err","Enter into","\"Enter\" đi thẳng với địa điểm, không cần \"into\". Nói \"enter the room\".",m[1]));
  rx(/\b(do|does|did|done|doing)\s+((?:a\s+few|a|an|many|some|the|few|any)\s+)?mistakes?\b/gi,m=>add(m.index,m.index+m[0].length,"err","Do a mistake","Người bản xứ nói \"make a mistake\", không dùng \"do\".",cap(m[1],MK[m[1].toLowerCase()])+m[0].slice(m[1].length)));
  rx(/\b(informations|advices|furnitures|equipments|feedbacks|homeworks)\b/gi,m=>{ const f=UNC[m[1].toLowerCase()]; add(m.index,m.index+m[0].length,"err","Danh từ không đếm được","\""+m[1]+"\" là danh từ không đếm được nên không thêm -s: "+f+". Muốn đếm thì nói \"a piece of "+f+"\".",cap(m[1],f)); });
  rx(/(^|[.!?]\s+|\n\s*)(how\s+to\s+say)\b/gi,m=>{ const s=m.index+m[1].length; add(s,s+m[2].length,"sty","How to say","Câu hỏi nên nói \"How do you say ...?\". \"How to say\" chỉ hợp trong câu kể như \"I don't know how to say it\".",cap(m[2],"how do you say")); });
  /* double spaces, repeats */
  rx(/(\S)( {2,})(?=\S)/g,m=>add(m.index+1,m.index+m[0].length,"sty","Hai dấu cách","Có hai dấu cách liền nhau. Chỉ cần một.", " "));
  rx(/\b([A-Za-z']+)[ \t]+\1\b/gi,m=>{ const l=m[1].toLowerCase(); if(l==="had"||l==="that"||l==="very"||l==="so"||l==="bye"||l==="ha") return; add(m.index,m.index+m[0].length,"err","Lặp từ","Lặp từ \""+m[1]+"\". Bỏ bớt một từ.",m[1]); });
  /* a / an */
  for(let i=0;i<toks.length-1;i++){
    const a=toks[i], b=toks[i+1]; if(a.l!=="a"&&a.l!=="an") continue;
    if(!/^[ \t]+$/.test(text.slice(a.e,b.s))||/^[A-Z]{2,}$/.test(b.w)||b.w==="I") continue;
    const v=vowelSound(b.w);
    if(a.l==="a"&&v) add(a.s,a.e,"err","A / an","Dùng \"an\" trước âm nguyên âm, \"a\" trước âm phụ âm (xét theo cách đọc): an hour, a university.",cap(a.w,"an"));
    else if(a.l==="an"&&!v) add(a.s,a.e,"err","A / an","Dùng \"an\" trước âm nguyên âm, \"a\" trước âm phụ âm (xét theo cách đọc): an hour, a university.",cap(a.w,"a"));
  }
  /* sentence-level rules */
  sents.forEach(se=>{
    const ws=toks.filter(t=>t.s>=se.s&&t.s<se.e), pm=PAST_RX.exec(se.t);
    let mi=-1; if(pm){ const ps=se.s+pm.index; mi=ws.findIndex(t=>t.s>=ps); }
    const mk=pm?pm[0].toLowerCase():"";
    /* run-on */
    if(ws.length>35){ let k=ws.findIndex((t,j)=>j>=18&&/^(and|but|so|because|which|then|while)$/.test(t.l)); if(k<0) k=35; add(ws[k].s,ws[k].e,"sty","Câu quá dài","Câu dài "+ws.length+" từ, người đọc dễ lạc ý. Thử tách thành hai câu ở đây.",null); }
    for(let i=0;i<ws.length;i++){
      const w=ws[i], n=ws[i+1], p=ws[i-1];
      /* subject type */
      let sub=null;
      const clauseStart=!p||/^(and|but|because|so|when|if|that|then|now|while|after|before)$/.test(p.l)||/[.!?,;:]\s*$/.test(text.slice(p.e,w.s));
      if(/^(he|she)$/.test(w.l)||(w.l==="it"&&clauseStart)) sub=3;
      else if(/^(i|we|they|you)$/.test(w.l)) sub=1;
      else if(i===1&&/^(my|his|her|the|our)$/.test(ws[0].l)&&NOUNP.has(w.l)) sub=3;
      if(sub&&n&&/^[ \t]+$/.test(text.slice(w.e,n.s))&&!(p&&EXC.has(p.l))){
        if(pm){
          const v=BASE[n.l]||(sub===3?THIRD[n.l]:null), k=i+1;
          if(v&&!STATIVE.has(v)){
            const lo=Math.min(k,mi), hi=Math.max(k,mi);
            if(!ws.slice(lo+1,hi).some(t=>SUB.has(t.l))&&!/,|\band\b|\bbut\b/.test(text.slice(ws[lo].e,ws[hi].s))) add(n.s,n.e,"err","Sai thì (quá khứ)","Câu có mốc quá khứ (\""+mk+"\") nên động từ phải chia quá khứ: "+n.w+" → "+past(v)+".",cap(n.w,past(v)));
          }
        } else if(sub===3&&BASE[n.l]&&!THIRD[n.l]){
          const v=BASE[n.l]; add(n.s,n.e,"err","Thiếu -s/-es","\""+w.w+"\" là ngôi thứ ba số ít, động từ hiện tại đơn phải thêm -s/-es: "+n.w+" → "+third(v)+".",cap(n.w,third(v)));
        }
      }
      /* missing article */
      if(/^(have|has|had|is|was)$/.test(w.l)){
        let j=i+1; if(ws[j]&&ADJ.has(ws[j].l)) j++;
        const nn=ws[j]; if(!nn||!NOUNS.has(nn.l)) continue;
        const first=ws[i+1]; const after=ws[j+1];
        const gapOK=/^[ \t]+$/.test(text.slice(w.e,first.s))&&(first===nn||/^[ \t]+$/.test(text.slice(first.e,nn.s)));
        const tail=text.slice(nn.e,after?after.s:se.e), okEnd=!after||!/^[ \t]+$/.test(tail)||AFTER.has(after.l);
        if(gapOK&&okEnd){ const ph=text.slice(first.s,nn.e); add(first.s,nn.e,"err","Thiếu mạo từ","Danh từ đếm được số ít cần a/an đứng trước: \"have a meeting\", \"is a teacher\".",(vowelSound(first.w)?"an ":"a ")+ph); }
      }
    }
  });
  /* missing final period */
  const lines=[...text.matchAll(/[^\n]+/g)].filter(m=>(m[0].match(/[A-Za-z']+/g)||[]).length>=5);
  if(lines.length){ const m=lines[lines.length-1], tr=m[0].replace(/\s+$/,""); const wm=/[A-Za-z0-9']+$/.exec(tr);
    if(wm){ const s=m.index+wm.index; add(s,s+wm[0].length,"sty","Thiếu dấu chấm","Câu cuối chưa có dấu chấm.",wm[0]+"."); } }
  /* resolve overlaps */
  out.sort((a,b)=>a.s-b.s||b.e-a.e);
  const kept=[]; out.forEach(x=>{ const l=kept[kept.length-1]; if(!l||x.s>=l.e) kept.push(x); });
  kept.forEach(x=>{ x.old=text.slice(x.s,x.e); });
  return kept;
}
const wordCount=t=>(t.match(/[A-Za-z0-9']+/g)||[]).length;
function score(is,t){ const e=is.filter(x=>x.type==="err").length, s=is.length-e, n=wordCount(t); const f=Math.max(.4,Math.min(1,60/Math.max(n,1))); return Math.max(0,Math.round(100-(e*8+s*4)*f)); }
const hash=t=>{ t=t.toLowerCase().replace(/\s+/g," ").trim(); let h=5381; for(let i=0;i<t.length;i++) h=((h<<5)+h+t.charCodeAt(i))|0; return String(h>>>0); };
const F=()=>{ const f=A.state.flags, o=f.writecheck; return (o&&typeof o==="object")?(o.seen=o.seen||[],o):(f.writecheck={n:0,seen:[]}); };
const applyFix=(text,list)=>list.filter(x=>x.rep!=null&&x.safe).sort((a,b)=>b.s-a.s).reduce((t,x)=>t.slice(0,x.s)+x.rep+t.slice(x.e),text);

/* ---------- view ---------- */
route(/^\/writecheck$/,()=>{
  const v=view();
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<div class="eyebrow reveal">Luyện viết</div><h1 class="display reveal" style="margin:4px 0">Chấm đoạn viết</h1>
  <p class="sub reveal">Dán hoặc gõ một đoạn tiếng Anh ngắn. App tự bắt các lỗi hay gặp của người Việt, ngay trên máy, không cần mạng.</p>
  <section class="glass wc-card reveal"><div class="small muted">Thử với bài mẫu có sẵn lỗi:</div>
  <div class="wc-samples">${SAMPLES.map((s,i)=>`<button type="button" class="chip wc-s" data-i="${i}">${esc(s.k)}</button>`).join("")}</div>
  <textarea class="input wc-ta" id="wcTa" placeholder="Viết hoặc dán đoạn tiếng Anh vào đây..." spellcheck="false" autocapitalize="off"></textarea>
  <div class="wc-bar"><span class="small muted"><span id="wcWc">0</span> từ</span><button class="btn primary" id="wcGo" type="button">Chấm</button></div>
  <div class="wc-out" id="wcOut" aria-live="polite"></div></section>`;
  const ta=$("#wcTa",v), out=$("#wcOut",v);
  const upd=()=>{ $("#wcWc",v).textContent=wordCount(ta.value); }; ta.oninput=upd;
  $$(".wc-s",v).forEach(b=>b.onclick=()=>{ ta.value=SAMPLES[+b.dataset.i].t; upd(); run(true); });
  let cur="", issues=[];

  function show(i,scroll){
    const x=issues[i]; if(!x) return;
    $$(".wc-hl",out).forEach(h=>h.classList.toggle("on",+h.dataset.i===i));
    const tip=$("#wcTip",out);
    tip.innerHTML=`<span class="wc-k ${x.type}">${x.type==="err"?"Lỗi":"Gợi ý văn phong"}</span><div><b>${esc(x.label)}</b></div><div>${esc(x.msg)}</div>${x.rep!=null?`<div class="wc-fix"><b>${esc(x.old.trim()||"(2 dấu cách)")}</b> → <b>${esc(x.rep.trim()||"(1 dấu cách)")}</b></div>${x.safe?`<div><button class="btn sm" type="button" data-one="${i}" style="margin-top:8px">Sửa chỗ này</button></div>`:""}`:""}`;
    tip.hidden=false; const b=$("[data-one]",tip); if(b) b.onclick=()=>{ ta.value=cur.slice(0,x.s)+x.rep+cur.slice(x.e); upd(); run(false); };
    if(scroll){ const h=$(`.wc-hl[data-i="${i}"]`,out); h&&h.scrollIntoView({block:"center",behavior:"smooth"}); }
  }
  function render(){
    const sc=score(issues,cur), col=sc>=80?"var(--good)":sc>=55?"var(--warn)":"var(--bad)";
    const ne=issues.filter(x=>x.type==="err").length, ns=issues.length-ne;
    const verdict=!issues.length?"Không thấy lỗi nào. Viết tốt lắm!":sc>=80?"Khá tốt, chỉ còn vài lỗi nhỏ.":sc>=55?"Ổn, nhưng còn một số lỗi cần sửa.":"Còn nhiều lỗi. Sửa từng chỗ rồi chấm lại nhé.";
    let html="",pos=0; issues.forEach((x,i)=>{ html+=esc(cur.slice(pos,x.s))+`<span class="wc-hl ${x.type}" role="button" tabindex="0" data-i="${i}">${esc(x.old).replace(/ /g,"&nbsp;")}</span>`; pos=x.e; }); html+=esc(cur.slice(pos));
    const fixable=issues.filter(x=>x.rep!=null&&x.safe).length;
    out.innerHTML=`<div class="wc-score"><div class="wc-ring" style="--p:${sc};--wc-c:${col}"><span>${sc}</span></div><div><b>${sc}/100</b><small>${verdict}${issues.length?` ${ne} lỗi, ${ns} gợi ý.`:""}</small></div></div>
    <div class="wc-text" id="wcText">${html}</div>
    <div class="wc-legend"><span><span class="wc-dot err" style="display:inline-block"></span> Lỗi</span><span><span class="wc-dot sty" style="display:inline-block"></span> Văn phong</span><span>Chạm vào chỗ tô màu để xem giải thích.</span></div>
    <div class="wc-tip" id="wcTip" hidden></div>
    ${issues.length?`${fixable?`<button class="btn primary" id="wcAll" type="button" style="margin-top:12px">Sửa tất cả (${fixable})</button>`:""}
    <ul class="wc-list">${issues.map((x,i)=>`<li data-i="${i}"><span class="wc-dot ${x.type}"></span><span><b>${esc(x.label)}</b><small>${esc(x.old.trim()||"2 dấu cách")}${x.rep!=null?" → "+esc(x.rep.trim()||"1 dấu cách"):""}</small></span></li>`).join("")}</ul>`
    :`<div class="wc-ok" style="margin-top:12px">Công cụ chỉ bắt các lỗi phổ biến, nên vẫn nên đọc lại bài một lần nữa.</div>`}`;
    $$(".wc-hl",out).forEach(h=>{ h.onclick=()=>show(+h.dataset.i); h.onkeydown=e=>{ if(e.key==="Enter"||e.key===" "){ e.preventDefault(); show(+h.dataset.i); } }; });
    $$(".wc-list li",out).forEach(l=>l.onclick=()=>show(+l.dataset.i,true));
    const all=$("#wcAll",out); if(all) all.onclick=()=>{ ta.value=applyFix(cur,issues); upd(); run(false); };
  }
  function run(count){
    const t=ta.value.replace(/\r\n?/g,"\n");
    if(wordCount(t)<3){ out.innerHTML=`<div class="wc-ok">Bạn hãy viết vài câu tiếng Anh trước đã nhé.</div>`; return; }
    if((t.match(/[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/gi)||[]).length>=3){ out.innerHTML=`<div class="wc-ok">Đoạn này có vẻ là tiếng Việt. Hãy viết bằng tiếng Anh để Cacao chấm nhé.</div>`; return; }
    cur=t; issues=check(t); render();
    if(count){ const f=F(), h=hash(t); f.n=(f.n||0)+1; let xp=false; if(!f.seen.includes(h)){ f.seen.push(h); if(f.seen.length>200) f.seen.shift(); xp=true; A.addXP(5); } A.save(); if(xp){ const s=$(".wc-score small",out); if(s) s.insertAdjacentHTML("beforeend"," +5 XP"); } }
    out.scrollIntoView({behavior:"smooth",block:"start"});
  }
  $("#wcGo",v).onclick=()=>run(true);
  A.reveal&&A.reveal(v);
});
window.WriteCheck={check,score,applyFix};
})();
