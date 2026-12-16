/* Cacao English — "Dịch câu": read a Vietnamese sentence, write (or say) it in English, get a word-level diff against the closest accepted answer */
(function(){
const A=window.App, {route,view,$,$$,esc}=A;
const LEVELS=["A1","A2","B1","B2"];
const LV={A1:{c:"#6E8F5E",e:"🌱",n:"Câu ngắn hằng ngày"},A2:{c:"#C4873F",e:"☕",n:"Giao tiếp quen thuộc"},B1:{c:"#B8654A",e:"💼",n:"Công việc, email, khách hàng"},B2:{c:"#8B5CA8",e:"🚀",n:"Đàm phán, diễn đạt tinh tế"},mix:{c:"#5B7FA8",e:"🎲",n:"Trộn mọi cấp độ"}};
const TOPIC_E={"Công sở":"💼","Email":"📧","Khách hàng":"🤝","Du lịch":"✈️","Khách sạn":"🏨","Nhà hàng":"🍽️","Mua sắm":"🛍️","Gặp gỡ":"👋","Đời sống":"🏡"};
const slug=s=>String(s).normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[đĐ]/g,"d").toLowerCase().replace(/[^a-z0-9]+/g,"");
const DATA=()=>window.TRANSLATE||[];
const topics=()=>{ const seen=[]; DATA().forEach(x=>{ if(!seen.includes(x.topic)) seen.push(x.topic); }); return seen; };
const fl=()=>{ const f=A.state.flags; f.tr=f.tr||{}; const t=f.tr; t.best=t.best||{}; t.runs=t.runs||{}; t.ok=t.ok||{}; return t; };

/* ---------- normalisation ---------- */
const ONES=["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"];
const TENS=["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];
const ORD={"1st":"first","2nd":"second","3rd":"third","4th":"fourth","5th":"fifth","6th":"sixth","7th":"seventh","8th":"eighth","9th":"ninth","10th":"tenth"};
const num=n=>n<20?ONES[n]:n<100?TENS[Math.floor(n/10)]+(n%10?" "+ONES[n%10]:""):null;
const SPELL={colour:"color",colours:"colors",centre:"center",favourite:"favorite",apologise:"apologize",apologised:"apologized",practise:"practice",summarise:"summarize",authorised:"authorized",organise:"organize",realise:"realize",cancelled:"canceled",cancelling:"canceling",travelling:"traveling",travelled:"traveled",enquire:"inquire",okay:"ok",gotten:"got",theatre:"theater",cheque:"check",programme:"program",cc:"copied",cced:"copied",gonna:"going to",wanna:"want to",gotta:"have to",checkout:"check out",checkin:"check in",bestseller:"best seller",pct:"percent",vnd:"dong"};
/* contractions typed without the apostrophe (common on phone keyboards) */
const NOAP={im:"i am",ive:"i have",youre:"you are",theyre:"they are",dont:"do not",doesnt:"does not",didnt:"did not",cant:"can not",wont:"will not",isnt:"is not",arent:"are not",wasnt:"was not",werent:"were not",havent:"have not",hasnt:"has not",hadnt:"had not",couldnt:"could not",wouldnt:"would not",shouldnt:"should not",thats:"that is",whats:"what is",theres:"there is",heres:"here is"};
const PP=new Set("been done gone seen taken given got known had made said told left found thought brought bought sent spent kept lost met paid put read run come become begun written eaten driven forgotten chosen spoken broken started finished studied".split(" "));
const BE_S=new Set("one it that what there here he she who where how when why everything nothing something everyone someone nobody this".split(" "));
/* one raw word (+ the next raw word for context) → normalised tokens */
function normWord(w, next){
  w=String(w).toLowerCase().replace(/[’‘`´]/g,"'").replace(/%/g," percent").replace(/&/g," and ").replace(/(\d),(?=\d{3})/g,"$1");
  w=w.replace(/^[^a-z0-9']+|[^a-z0-9']+$/g,"");
  if(!w) return [];
  const nx=String(next||"").toLowerCase().replace(/[^a-z']/g,"");
  w=w.replace(/^won't$/,"will not").replace(/^can't$/,"can not").replace(/^cannot$/,"can not").replace(/^shan't$/,"shall not").replace(/^ain't$/,"is not")
     .replace(/n't$/," not").replace(/'m$/," am").replace(/'re$/," are").replace(/'ve$/," have").replace(/'ll$/," will")
     .replace(/^let's$/,"let us").replace(/^cc'd$/,"copied").replace(/^cc'ing$/,"copying");
  if(/'d$/.test(w)) w=w.replace(/'d$/, (PP.has(nx)||/ed$/.test(nx)||nx==="better")?" had":" would");
  if(/'s$/.test(w)){ const b=w.slice(0,-2); if(BE_S.has(b)) w=b+((nx==="been"||nx==="got")?" has":" is"); else w=b+"s"; }
  w=w.replace(/'/g,"");
  if(NOAP[w]) w=NOAP[w];
  const out=[];
  w.split(/[^a-z0-9]+/).filter(Boolean).forEach(t=>{
    if(ORD[t]) t=ORD[t];
    else if(/^\d+$/.test(t)){ const n=+t; const s=num(n); if(s) t=s; }
    if(SPELL[t]) t=SPELL[t];
    t.split(" ").forEach(x=>x&&out.push(x));
  });
  return out;
}
/* text → {raw:[words], toks:[{t,r}]} where r = index of the raw word a token came from */
function tokens(text){
  const raw=String(text||"").replace(/[–—]/g," ").replace(/(\w)-(\w)/g,"$1 $2").replace(/(\d):(\d)/g,"$1 $2").split(/\s+/).filter(Boolean);
  const toks=[]; raw.forEach((w,i)=>normWord(w,raw[i+1]).forEach(t=>toks.push({t,r:i})));
  /* glue a few split compounds both sides agree on */
  for(let i=0;i<toks.length-1;i++){ const p=toks[i].t+" "+toks[i+1].t; if(p==="wi fi"||p==="e mail"||p==="e mails"){ toks[i].t=p.replace(" ",""); toks.splice(i+1,1); } }
  return {raw,toks};
}
function lev(a,b){ if(Math.abs(a.length-b.length)>2) return 9; const d=[...Array(b.length+1).keys()]; for(let i=1;i<=a.length;i++){ let p=d[0]; d[0]=i; for(let j=1;j<=b.length;j++){ const t=d[j]; d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1)); p=t; } } return d[b.length]; }
const near=(a,b)=>{ const L=Math.min(a.length,b.length); if(L<4) return false; return lev(a,b)<=(L>=8?2:1); };
/* compare one accepted answer vs the user's text */
function compareOne(ans, user){
  const a=tokens(ans), u=tokens(user); const na=a.toks.length, nu=u.toks.length;
  const am=new Array(na).fill(0), um=new Array(nu).fill(0); // 0 none, 1 exact, 2 typo
  for(let i=0;i<nu;i++){ for(let j=0;j<na;j++) if(!am[j]&&a.toks[j].t===u.toks[i].t){ am[j]=1; um[i]=1; break; } }
  for(let i=0;i<nu;i++){ if(um[i]) continue; for(let j=0;j<na;j++) if(!am[j]&&near(a.toks[j].t,u.toks[i].t)){ am[j]=2; um[i]=2; break; } }
  const matched=am.reduce((s,m)=>s+(m===1?1:m===2?.5:0),0);
  const bag=na+nu?2*matched/(na+nu):0;
  /* order: longest common subsequence */
  const eq=(x,y)=>x===y||near(x,y); const dp=Array.from({length:na+1},()=>new Array(nu+1).fill(0));
  for(let i=1;i<=na;i++) for(let j=1;j<=nu;j++) dp[i][j]=eq(a.toks[i-1].t,u.toks[j-1].t)?dp[i-1][j-1]+1:Math.max(dp[i-1][j],dp[i][j-1]);
  const ord=na+nu?2*dp[na][nu]/(na+nu):0;
  const score=Math.round(100*(.78*bag+.22*ord));
  const mark=(raw,toks,m)=>raw.map((w,i)=>{ const ts=toks.map((t,k)=>k).filter(k=>toks[k].r===i); if(!ts.length) return {w,s:"ok"}; const ms=ts.map(k=>m[k]); return {w,s:ms.every(x=>x===1)?"ok":ms.some(x=>x===0)?"bad":"typo"}; });
  return {ans,score,user:mark(u.raw,u.toks,um),target:mark(a.raw,a.toks,am),userToks:u.toks.map(t=>t.t)};
}
function compare(item, user){
  let best=null; item.en.forEach((ans,k)=>{ const r=compareOne(ans,user); r.k=k; if(!best||r.score>best.score) best=r; });
  best.keys=item.key.map(k=>{ const kt=tokens(k).toks.map(t=>t.t), ut=best.userToks; let ok=false; for(let i=0;i+kt.length<=ut.length&&!ok;i++) ok=kt.every((t,j)=>ut[i+j]===t||near(t,ut[i+j])); return {k,ok}; });
  best.verdict=best.score>=85?"good":best.score>=60?"near":"bad";
  return best;
}
window.TranslateDrill={tokens,compare,compareOne};

/* ---------- picker ---------- */
route(/^\/translate$/, ()=>{
  const v=view(), D=DATA(), t=fl(); let topic=t.topic||"";
  const tl=topics(); if(topic&&!tl.some(x=>slug(x)===topic)) topic="";
  const draw=()=>{
    const inT=x=>!topic||slug(x.topic)===topic;
    const card=(lv,k)=>{ const pool=D.filter(x=>(lv==="mix"||x.level===lv)&&inT(x)); const done=pool.filter(x=>(t.ok[x.id]||0)>=85).length; const pct=pool.length?Math.round(done/pool.length*100):0; const b=t.best[lv];
      return `<a class="tr-lv reveal" style="--c:${LV[lv].c};--k:${k}" href="#/translate/${lv}${topic?"/"+topic:""}">
        <span class="tr-lv-art">${window.Art?Art.img(LV[lv].e,44):LV[lv].e}</span>
        <span class="tr-lv-t"><b>${lv==="mix"?"Trộn":lv}</b><small>${LV[lv].n}</small></span>
        <span class="tr-lv-p"><span class="tr-meter"><i style="width:${pct}%"></i></span><small>${done}/${pool.length} câu đã thuộc${b!=null?` · kỷ lục ${b}`:""}</small></span>
        <span class="tr-go">›</span></a>`; };
    const total=D.length, mastered=D.filter(x=>(t.ok[x.id]||0)>=85).length;
    v.innerHTML=`${A.backLink("/train","Luyện tập")}
    <section class="tr-hero reveal"><div class="tr-hero-m">${Fun.mascot("think",96,"float")}</div><div><div class="eyebrow">Dịch câu · Viết</div><h1 class="display">Nghĩ bằng tiếng Việt, viết ra tiếng Anh</h1><p class="muted">Mỗi lượt 10 câu thực tế: họp, email, khách hàng, khách sạn, nhà hàng. Gõ hoặc nói câu trả lời, Cacao chỉ ra từ thiếu, từ thừa và đưa cách nói tự nhiên nhất.</p>
      <div class="tr-stat"><b>${mastered}</b>/${total} câu đã thuộc</div></div></section>
    <h2 class="tr-h">Chủ đề</h2>
    <div class="tr-topics"><button class="chip ${topic?"":"on"}" data-t="">✨ Tất cả</button>${tl.map(x=>`<button class="chip ${slug(x)===topic?"on":""}" data-t="${slug(x)}">${TOPIC_E[x]||"•"} ${esc(x)}</button>`).join("")}</div>
    <h2 class="tr-h">Cấp độ</h2>
    <div class="tr-levels">${LEVELS.concat(["mix"]).map(card).join("")}</div>
    <p class="small muted tr-note">Câu nào đạt từ 85 điểm được tính là đã thuộc. Mỗi lượt ưu tiên câu bạn chưa thuộc.</p>`;
    $$(".tr-topics .chip",v).forEach(b=>b.onclick=()=>{ topic=b.dataset.t; t.topic=topic; A.save(); draw(); });
  };
  draw();
});

/* ---------- session ---------- */
route(/^\/translate\/(A1|A2|B1|B2|mix)(?:\/([a-z]+))?$/, (lv,tp)=>{
  const v=view(), t=fl(), D=DATA();
  let pool=D.filter(x=>(lv==="mix"||x.level===lv)&&(!tp||slug(x.topic)===tp));
  if(!pool.length) pool=D.filter(x=>lv==="mix"||x.level===lv);
  const fresh=A.shuffle(pool.filter(x=>(t.ok[x.id]||0)<85)), known=A.shuffle(pool.filter(x=>(t.ok[x.id]||0)>=85));
  const qs=fresh.concat(known).slice(0,10);
  const topicName=tp?(topics().find(x=>slug(x)===tp)||""):"";
  let i=0, results=[], hnd=null, alive=true;
  document.body.classList.add("lesson-mode");
  addEventListener("hashchange",()=>{ alive=false; document.body.classList.remove("lesson-mode"); Speech.stop(); if(hnd) try{hnd.stop();}catch(e){} },{once:true});
  const col=LV[lv].c;
  const show=()=>{
    if(!alive) return; if(i>=qs.length) return end();
    const q=qs[i]; let hints=0;
    v.innerHTML=`<div class="ls tr" style="--c:${col}"><div class="ls-top"><a class="ls-x" href="#/translate" aria-label="Thoát">✕</a><div class="ls-bar"><i style="width:${i/qs.length*100}%"></i></div><span class="small"><b>${i+1}</b>/${qs.length}</span></div>
      <div class="tr-q">
        <div class="tr-tags"><span class="tr-tag">${q.level}</span><span class="tr-tag soft">${TOPIC_E[q.topic]||""} ${esc(q.topic)}</span></div>
        <p class="tr-vi">${esc(q.vi)}</p>
        <div class="tr-keys" id="keys"></div>
      </div>
      <div class="tr-box"><textarea class="input tr-in" id="inp" rows="3" placeholder="Gõ câu tiếng Anh của bạn…" autocomplete="off" autocorrect="off" autocapitalize="sentences" spellcheck="false" aria-label="Câu tiếng Anh"></textarea>
        ${Speech.srOK?`<button class="tr-mic" id="mic" aria-label="Nói câu trả lời">🎙️</button>`:""}</div>
      <div id="res"></div>
      <div class="tr-act" id="act"><button class="btn lg tr-hint" id="hint">💡 Gợi ý</button><button class="btn lg ghost tr-skip" id="skip">Bỏ qua</button><button class="btn primary lg tr-chk" id="chk" disabled>Kiểm tra</button></div></div>`;
    const inp=$("#inp",v), chk=$("#chk",v);
    inp.oninput=()=>{ chk.disabled=!inp.value.trim(); };
    inp.onkeydown=e=>{ if(e.key==="Enter"&&!e.shiftKey){ e.preventDefault(); if(inp.value.trim()) chk.click(); } };
    setTimeout(()=>{ if(matchMedia("(pointer:fine)").matches) inp.focus(); },60);
    const hint=$("#hint",v);
    hint.onclick=()=>{ if(hints>=q.key.length) return; hints++; $("#keys",v).innerHTML=q.key.slice(0,hints).map(k=>`<span class="tr-key">${esc(k)}</span>`).join("")+(hints<q.key.length?`<span class="tr-key more">+${q.key.length-hints}</span>`:""); Fun.sfx("tap"); if(hints>=q.key.length){ hint.disabled=true; hint.textContent="💡 Hết gợi ý"; } };
    const mic=$("#mic",v);
    if(mic) mic.onclick=async()=>{ if(hnd){ hnd.stop(); return; } Speech.stop(); mic.classList.add("rec"); mic.textContent="⏺"; const base=inp.value; const longest=Math.max(...q.en.map(s=>s.split(" ").length));
      hnd=Speech.listen({onInterim:s=>{ inp.value=(base?base+" ":"")+s; }}); const h=hnd; const tm=setTimeout(()=>h.stop(),Math.max(5000,longest*900)); const r=await h.promise; clearTimeout(tm); hnd=null; if(!alive) return;
      mic.classList.remove("rec"); mic.textContent="🎙️"; const txt=r&&r.alts&&r.alts[0]?r.alts[0].text:""; if(txt) inp.value=(base?base+" ":"")+txt; else if(!inp.value.trim()) A.toast&&A.toast(r&&r.micError?"Chưa bật được micro":"Chưa nghe rõ, thử lại nhé");
      chk.disabled=!inp.value.trim(); };
    const check=(skipped)=>{
      if(hnd){ try{hnd.stop();}catch(e){} hnd=null; }
      const user=skipped?"":inp.value.trim(); const r=compare(q,user); if(skipped){ r.score=0; r.verdict="bad"; }
      results.push({q,score:r.score,verdict:r.verdict,hints});
      t.ok[q.id]=Math.max(t.ok[q.id]||0,r.score); A.save();
      inp.disabled=true; if(mic) mic.disabled=true;
      Fun.sfx(r.verdict==="bad"?"wrong":"right"); if(navigator.vibrate) navigator.vibrate(r.verdict==="bad"?[30,40,30]:12);
      const head=r.verdict==="good"?(r.score>=98?"Hoàn hảo!":"Chính xác!"):r.verdict==="near"?"Gần đúng rồi":skipped?"Cùng xem đáp án nhé":"Chưa đúng lắm";
      const sub=skipped?"Đọc kỹ đáp án và nghe lại một lần.":r.verdict==="good"?(r.user.some(x=>x.s!=="ok")?"Rất gần! Chú ý chỗ gạch sóng (sai chính tả hoặc dạng từ).":r.k>0?"Bạn dùng một cách nói khác, cũng rất tự nhiên.":"Câu của bạn khớp với đáp án."):r.verdict==="near"?"Xem từ còn thiếu (gạch chân) và từ thừa (gạch ngang) bên dưới.":"So sánh với đáp án và thử nói lại theo mẫu.";
      const words=(arr,cls)=>arr.map(x=>x.s==="ok"?esc(x.w):`<span class="${x.s==="typo"?"tr-typo":cls}">${esc(x.w)}</span>`).join(" ");
      const alts=q.en.slice(1);
      $("#res",v).innerHTML=`<div class="tr-res ${r.verdict}">
        <div class="tr-verdict"><div class="tr-score" style="--s:${r.score}"><span>${r.score}</span></div><div><b>${head}</b><small>${sub}</small></div></div>
        ${!skipped&&user?`<div class="tr-diff"><small>Bạn viết</small><p>${words(r.user,"tr-extra")}</p></div>`:""}
        ${!skipped&&user&&r.score<100&&r.target.some(x=>x.s!=="ok")?`<div class="tr-diff"><small>So với ${r.k>0?"cách nói gần nhất":"đáp án"}</small><p>${words(r.target,"tr-miss")}</p></div>`:""}
        ${!skipped&&user?`<div class="tr-kchk">${r.keys.map(k=>`<span class="tr-key ${k.ok?"ok":"no"}">${k.ok?"✓":"✗"} ${esc(k.k)}</span>`).join("")}</div>`:""}
        <div class="tr-best"><small>Đáp án hay nhất</small><div class="tr-line"><p>${esc(q.en[0])}</p><button class="tr-spk" data-say="${esc(q.en[0])}" aria-label="Nghe">🔊</button></div></div>
        ${alts.length?`<div class="tr-alts"><small>Cách nói khác</small>${alts.map(s=>`<div class="tr-line sm"><p>${esc(s)}</p><button class="tr-spk sm" data-say="${esc(s)}" aria-label="Nghe">🔊</button></div>`).join("")}</div>`:""}
        <div class="tr-tip"><span>💡</span><p>${esc(q.tip)}</p></div>
        <button class="btn tr-echo" id="echo">🎧 Nghe & nhắc lại</button><div id="echoRes" class="tr-echo-res"></div>
      </div>`;
      $$("[data-say]",v).forEach(b=>b.onclick=()=>Speech.speak(b.dataset.say));
      $("#echo",v).onclick=async()=>{ const b=$("#echo",v); if(b.disabled) return; b.disabled=true; const box=$("#echoRes",v);
        box.innerHTML=`<p class="small muted">🔊 Nghe câu mẫu…</p>`; await Speech.speak(q.en[0]); if(!alive||!b.isConnected) return;
        if(Speech.srOK){ box.innerHTML=`<p class="tr-you">🎙️ Đến lượt bạn, nhắc lại câu vừa nghe</p>`; const h=Speech.listen({}); hnd=h; const tm=setTimeout(()=>h.stop(),Math.max(3500,q.en[0].split(" ").length*750)); const res=await h.promise; clearTimeout(tm); hnd=null; if(!alive||!b.isConnected) return;
          const sc=res&&res.alts&&res.alts.length?(Speech.score(q.en[0],res)||{heard:"",total:0,perWord:[]}):null;
          box.innerHTML=sc&&sc.heard?`<div class="cl-res"><div class="cl-score" style="--s:${sc.total}">${sc.total}</div><div class="cl-words">${(sc.perWord||[]).map(p=>`<span class="${p.s==="ok"?"ok":"bad"}">${esc(p.w)}</span>`).join(" ")}</div></div>`:`<p class="small muted">Chưa nghe rõ, thử lại nhé.</p>`;
          if(sc&&sc.heard) Fun.sfx(sc.total>=80?"right":"tap"); }
        else { box.innerHTML=`<p class="tr-you">🗣️ Nhắc lại thành tiếng theo mẫu, rồi nghe bản chậm để so</p>`; await new Promise(r=>App.later(r,600+q.en[0].split(" ").length*450)); if(!alive||!b.isConnected) return; await Speech.speak(q.en[0],{slow:true}); }
        b.disabled=false; b.textContent="🎧 Nghe & nhắc lại lần nữa"; };
      $("#act",v).innerHTML=`<button class="btn primary lg tr-next" id="nx">${i+1<qs.length?"Tiếp tục":"Xem kết quả"}</button>`;
      $("#nx",v).onclick=()=>{ Speech.stop(); i++; show(); };
      setTimeout(()=>{ const res=$("#res",v); if(res&&res.scrollIntoView) res.scrollIntoView({behavior:"smooth",block:"start"}); },60);
      if(r.verdict!=="good") setTimeout(()=>{ if(alive&&$("#echo",v)) Speech.speak(q.en[0]); },350);
    };
    chk.onclick=()=>check(false); $("#skip",v).onclick=()=>check(true);
  };
  const end=()=>{
    document.body.classList.remove("lesson-mode");
    const n=results.length||1, avg=Math.round(results.reduce((s,r)=>s+r.score,0)/n);
    const good=results.filter(r=>r.verdict==="good").length, nearN=results.filter(r=>r.verdict==="near").length, bad=results.length-good-nearN;
    const xp=5+good*2+nearN; A.addXP(xp);
    const prev=t.best[lv]; const rec=prev==null||avg>prev; if(rec) t.best[lv]=avg; t.runs[lv]=(t.runs[lv]||0)+1; A.save();
    Fun.sfx("level"); if(avg>=80&&A.confetti) A.confetti();
    const miss=results.filter(r=>r.verdict!=="good");
    v.innerHTML=`<div class="ls-end tr-end" style="--c:${col}">${Fun.mascot(avg>=80?"cheer":"happy",120,"bounce")}
      <h1 class="display">${avg>=85?"Xuất sắc!":avg>=60?"Tiến bộ rõ rệt!":"Cố lên, luyện thêm nhé!"}</h1>
      <div class="tr-big" style="--s:${avg}"><span>${avg}</span><small>điểm trung bình</small></div>
      <p class="sub">${lv==="mix"?"Trộn":lv}${topicName?" · "+esc(topicName):""} · +${xp} XP${rec&&prev!=null?" · 🏆 Kỷ lục mới!":prev!=null?` · kỷ lục ${prev}`:""}</p>
      <div class="ls-stats tr-stats"><div style="--k:#58A700"><small>Đúng</small><b>${good}</b></div><div style="--k:#E0A030"><small>Gần đúng</small><b>${nearN}</b></div><div style="--k:#E5484D"><small>Chưa đúng</small><b>${bad}</b></div></div>
      ${miss.length?`<div class="tr-review"><b>Ôn lại các câu này</b>${miss.map(r=>`<div class="tr-rv"><p class="vi">${esc(r.q.vi)}</p><div class="tr-line sm"><p>${esc(r.q.en[0])}</p><button class="tr-spk sm" data-say="${esc(r.q.en[0])}" aria-label="Nghe">🔊</button></div></div>`).join("")}</div>`:""}
      <div class="row wrap" style="justify-content:center;gap:8px;margin-top:16px"><a class="btn primary lg" href="#/translate/${lv}${tp?"/"+tp:""}" id="again">Làm lượt nữa</a><a class="btn lg" href="#/translate">Chọn cấp độ</a></div></div>`;
    $$("[data-say]",v).forEach(b=>b.onclick=()=>Speech.speak(b.dataset.say));
    /* same hash → hashchange won't fire, so re-run explicitly */
    $("#again",v).onclick=e=>{ e.preventDefault(); const h=`/translate/${lv}${tp?"/"+tp:""}`; if(location.hash.slice(1)===h) history.replaceState(null,"","#/translate"); location.hash=h; };
  };
  if(!qs.length){ document.body.classList.remove("lesson-mode"); v.innerHTML=`${A.backLink("/translate","Dịch câu")}<div class="ls-end">${Fun.mascot("think",110,"float")}<h2>Chưa có câu nào</h2></div>`; return; }
  show();
});
})();
