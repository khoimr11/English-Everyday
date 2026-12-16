/* Cacao English — 4-skill placement test (Listening, Reading, Writing, Speaking).
   Adaptive staircase per skill (levels 1–5 = A1…C1). Results: CEFR per skill + overall, radar chart, advice. */
(function(){
const A = window.App, {route,view,$,$$,esc} = A, ic = A.ic;
const CEFR = ["A1","A2","B1","B2","C1"];
const lvName = x => CEFR[Math.max(0,Math.min(4,Math.round(x)-1))];
const SK = {
  L:{name:"Nghe", en:"Listening", col:"#5B7FA6", ic:"speaker", desc:"Nghe câu hoặc đoạn hội thoại ngắn rồi chọn đáp án. Mỗi câu nghe tối đa 3 lần."},
  R:{name:"Đọc", en:"Reading", col:"#B8654A", ic:"book", desc:"Đọc đoạn văn ngắn, biển báo, email rồi trả lời câu hỏi."},
  W:{name:"Viết", en:"Writing", col:"#8C6BA8", ic:"pen", desc:"Chọn từ đúng cho câu, sau đó tự viết vài câu giới thiệu bản thân."},
  S:{name:"Nói", en:"Speaking", col:"#5E8A5A", ic:"mic", desc:"Đọc to câu mẫu để chấm phát âm, rồi nói tự do khoảng 30 giây."}
};
const POOL = {
 L:[
  {lv:1,t:"Hi, I'm Tom. I'm from Canada, and I'm a teacher.",q:"What is Tom's job?",o:["A teacher","A doctor","A student"],a:0},
  {lv:1,t:"The shop opens at nine in the morning and closes at six in the evening.",q:"When does the shop close?",o:["At six","At nine","At seven"],a:0},
  {lv:2,t:"Excuse me, is there a bank near here? Yes, go straight and turn left at the post office. It's next to the supermarket.",q:"Where is the bank?",o:["Next to the supermarket","Next to the post office","Opposite the station"],a:0},
  {lv:2,t:"I usually take the bus to work, but today it's raining, so I'm taking a taxi.",q:"How is the speaker going to work today?",o:["By taxi","By bus","On foot"],a:0},
  {lv:3,t:"Our meeting has been moved from Tuesday to Thursday afternoon, because the manager is travelling on Tuesday.",q:"Why was the meeting moved?",o:["The manager is travelling","The room is not available","Tuesday is a holiday"],a:0},
  {lv:3,t:"I was going to buy the blue jacket, but they only had it in small, so I ended up getting the black one instead.",q:"What did the speaker buy?",o:["The black jacket","The blue jacket in small","Nothing at all"],a:0},
  {lv:4,t:"Although sales were slightly down in the first quarter, the second quarter more than made up for it, so overall we're ahead of last year.",q:"Overall, how are sales compared with last year?",o:["Higher","Lower","About the same"],a:0},
  {lv:4,t:"If I'd known the traffic would be this bad, I would have left an hour earlier.",q:"What does the speaker mean?",o:["They left too late","They arrived early","The traffic was light"],a:0},
  {lv:5,t:"Frankly, the proposal isn't without merit, but I'd hesitate to commit until we've seen the figures.",q:"What is the speaker's attitude to the proposal?",o:["Cautiously open","Strongly against it","Completely supportive"],a:0},
  {lv:5,t:"Hardly had we arrived at the venue when the fire alarm went off.",q:"What happened?",o:["The alarm rang just after they arrived","They arrived after the alarm stopped","There was no alarm"],a:0},
  {lv:1,t:"I have two brothers and one sister. My sister is a nurse.",q:"How many brothers does the speaker have?",o:["Two","One","Three"],a:0},
  {lv:2,t:"Sorry, the coffee machine is broken today. Would you like some tea instead?",q:"What problem is there?",o:["The coffee machine doesn't work","There is no tea","The café is closed"],a:0},
  {lv:3,t:"I'd recommend booking the tickets online, because they're about twenty percent cheaper than at the station.",q:"Why does the speaker recommend booking online?",o:["It is cheaper","It is faster","The station is closed"],a:0},
  {lv:4,t:"The new manager isn't exactly popular, but you have to admit she's turned the department around.",q:"What does the speaker think of the manager?",o:["She is effective, though not well liked","She is popular but weak","She should be replaced"],a:0},
  {lv:5,t:"Were it not for the generous grant, the research would never have got off the ground.",q:"What made the research possible?",o:["The grant","A new manager","Public pressure"],a:0}],
 R:[
  {lv:1,t:"Anna has a small dog. Its name is Max. Max likes to play in the park every morning.",q:"When does Max play in the park?",o:["In the morning","In the evening","At night"],a:0},
  {lv:1,t:"CLOSED ON SUNDAYS\nOpen Monday – Saturday, 8 am – 5 pm",q:"Can you visit on Sunday?",o:["No","Yes, in the morning","Yes, after 5 pm"],a:0},
  {lv:2,t:"Hi Sam, I can't come to dinner on Friday because I have to work late. Are you free on Saturday instead? Lucy",q:"Why is Lucy writing?",o:["To change the day of the dinner","To invite Sam to work","To say she is free on Friday"],a:0},
  {lv:2,t:"Tickets: Adults $12 · Children under 12: $6 · Under 3: free",q:"How much is a ticket for a 10-year-old?",o:["$6","$12","Free"],a:0},
  {lv:3,t:"Many people believe that working from home makes employees less productive. However, a recent study found that remote workers completed 13% more tasks, mainly because they took fewer breaks and sick days.",q:"Why were remote workers more productive, according to the study?",o:["They took fewer breaks and sick days","They were paid more","They had better computers"],a:0},
  {lv:3,t:"The museum, which was closed for two years for renovation, will reopen next month with a new wing dedicated to modern art.",q:"Which sentence is true?",o:["The museum will have a new modern art wing","The museum is closing next month","The museum stayed open during the renovation"],a:0},
  {lv:4,t:"Critics argue that the new policy, while well-intentioned, may inadvertently penalise small businesses, which lack the resources to cope with the additional paperwork.",q:"What is the critics' main concern?",o:["Small businesses may be hurt by extra paperwork","The policy has bad intentions","Large companies will pay more tax"],a:0},
  {lv:4,t:"Despite mounting evidence from customers and independent testers, the company has yet to acknowledge the defect.",q:"What has the company done so far?",o:["It has not admitted the problem","It has fixed the defect","It has apologised to customers"],a:0},
  {lv:5,t:"The author's tone throughout is one of wry detachment; she chronicles the family's misfortunes with an almost clinical precision that only occasionally gives way to tenderness.",q:"How does the author mostly write?",o:["With ironic distance","With anger","With constant warmth"],a:0},
  {lv:5,t:"Far from being a setback, the delay afforded the team a rare opportunity to rethink the design from first principles.",q:"How does the writer see the delay?",o:["As a useful opportunity","As a disaster","As unimportant"],a:0},
  {lv:1,t:"My name is Ben. I get up at seven. I eat bread and drink milk for breakfast.",q:"What does Ben drink for breakfast?",o:["Milk","Coffee","Juice"],a:0},
  {lv:2,t:"Notice: The swimming pool will be closed from Monday to Wednesday for cleaning. It will open again on Thursday morning.",q:"When can people swim again?",o:["On Thursday","On Monday","On Wednesday"],a:0},
  {lv:3,t:"Although the hotel was a little far from the city centre, the staff were so friendly and helpful that we would definitely stay there again.",q:"How did the writer feel about the hotel?",o:["Positive overall","Disappointed","Angry about the location"],a:0},
  {lv:4,t:"The report concludes that, contrary to popular belief, younger consumers are increasingly willing to pay more for products that are produced sustainably.",q:"What does the report find about younger consumers?",o:["They will pay more for sustainable products","They only buy cheap products","They ignore sustainability"],a:0},
  {lv:5,t:"His apology, though eloquent, rang somewhat hollow given that the very practices he condemned had flourished under his leadership.",q:"Why did the apology seem insincere?",o:["The problems grew while he was in charge","It was too short","He refused to apologise"],a:0}],
 W:[
  {lv:1,t:"She ___ a teacher.",o:["is","are","am"],a:0},
  {lv:1,t:"I ___ coffee every morning.",o:["drink","drinks","drinking"],a:0},
  {lv:2,t:"Yesterday we ___ to the beach.",o:["went","go","goes"],a:0},
  {lv:2,t:"There aren't ___ apples left.",o:["any","some","no"],a:0},
  {lv:3,t:"I've lived in this city ___ 2019.",o:["since","for","from"],a:0},
  {lv:3,t:"If it rains tomorrow, we ___ at home.",o:["will stay","would stay","stayed"],a:0},
  {lv:4,t:"The report ___ by Friday.",o:["must be finished","must finish","must finishing"],a:0},
  {lv:4,t:"I wish I ___ more time to travel.",o:["had","have","will have"],a:0},
  {lv:5,t:"Not until the end of the meeting ___ the real problem.",o:["did they mention","they mentioned","they did mention"],a:0},
  {lv:5,t:"Had I known about the delay, I ___ differently.",o:["would have acted","will act","would act"],a:0},
  {lv:1,t:"They ___ from Japan.",o:["are","is","be"],a:0},
  {lv:2,t:"She is ___ than her brother.",o:["taller","more tall","tallest"],a:0},
  {lv:3,t:"I'm looking forward ___ you next week.",o:["to seeing","to see","seeing"],a:0},
  {lv:4,t:"By the time we arrived, the film ___.",o:["had already started","already started","has already started"],a:0},
  {lv:5,t:"Rarely ___ such a talented young musician.",o:["have I heard","I have heard","I heard"],a:0}],
 S:[
  {lv:1,t:"My name is Anna and I live in a small city."},
  {lv:2,t:"Could you tell me how to get to the train station?"},
  {lv:3,t:"I've been working here for three years, and I really enjoy it."},
  {lv:4,t:"Although the project was challenging, we managed to finish it ahead of schedule."},
  {lv:5,t:"Notwithstanding the setbacks, the committee remained thoroughly convinced of the proposal's merits."},
  {lv:1,t:"I like coffee and I have a cat."},{lv:2,t:"What time does the next train leave?"},{lv:3,t:"I would rather stay at home if the weather is bad."},{lv:4,t:"The company has significantly reduced its environmental impact over the past decade."},{lv:5,t:"It is particularly worth emphasising that the results were statistically significant."}]
};
const CANDO = {
  L:["Hiểu câu chào hỏi, số, giờ giấc nói chậm","Hiểu hướng dẫn, thông báo đơn giản hằng ngày","Nắm ý chính cuộc họp, tin tức về chủ đề quen thuộc","Theo kịp thảo luận dài, hiểu ý ngầm của người nói","Hiểu gần như mọi thứ, kể cả giọng nhanh và cách nói hàm ý"],
  R:["Đọc biển báo, tin nhắn rất ngắn","Đọc email, thực đơn, lịch trình đơn giản","Đọc bài báo, email công việc về chủ đề quen thuộc","Đọc báo cáo, bài phân tích, nắm được lập luận","Đọc văn bản chuyên sâu, văn học, nhận ra giọng điệu"],
  W:["Viết câu đơn giới thiệu bản thân","Viết tin nhắn, email ngắn mạch lạc","Viết email công việc, đoạn văn có liên kết","Viết báo cáo, bài lập luận rõ ràng","Viết linh hoạt, chính xác, nhiều cấu trúc nâng cao"],
  S:["Nói câu ngắn, chào hỏi, giới thiệu","Hỏi đường, gọi món, nói về thói quen","Kể trải nghiệm, trình bày ý kiến ngắn","Thảo luận, thuyết phục, nói khá trôi chảy","Nói tự nhiên, chính xác, xử lý tình huống phức tạp"]
};
const TIPS = {
  L:["Nghe mỗi ngày 10 phút các câu ngắn ở mục Luyện nghe, bật chậm 0.8x.","Nghe hội thoại có phụ đề, rồi nghe lại không phụ đề.","Chép chính tả 5 câu mỗi ngày, nghe podcast chậm cho người học.","Nghe bản tin, podcast tốc độ thật, tóm tắt lại ý chính.","Nghe đa giọng (Anh, Úc, Ấn), chú ý cách nói hàm ý."],
  R:["Bắt đầu với bưu thiếp ở Hành trình, chạm từ lạ để tra nghĩa.","Đọc truyện ngắn trong Thư viện, mỗi ngày 1 bài.","Đọc bản tin, ghi lại 5 từ mới mỗi bài.","Đọc bài phân tích dài, tìm luận điểm chính của từng đoạn.","Đọc văn học, bài chuyên ngành; chú ý giọng điệu và hàm ý."],
  W:["Viết 3 câu mỗi ngày về bản thân, dùng đúng is/am/are.","Viết tin nhắn ngắn có thì quá khứ và tương lai.","Viết email 80–120 từ, dùng từ nối however, because, so.","Viết đoạn lập luận, dùng câu điều kiện và bị động.","Viết đa dạng cấu trúc: đảo ngữ, mệnh đề rút gọn."],
  S:["Đọc to câu mẫu mỗi ngày, chú ý âm cuối.","Luyện hội thoại tình huống ở phòng trò chuyện.","Nói 1 phút về một chủ đề, ghi âm rồi nghe lại.","Luyện thảo luận ở các ải cuối của Hành trình.","Luyện thuyết trình, nói về chủ đề trừu tượng."]
};

/* staircase over a pool: start at level 2 */
function stair(pool, n=6){ let lv=2; const used=new Set(); const log=[];
  return { next(){ let c=pool.filter((q,i)=>q.lv===lv&&!used.has(i)).sort(()=>Math.random()-.5); if(!c.length) c=pool.filter((q,i)=>!used.has(i)).sort((a,b)=>Math.abs(a.lv-lv)-Math.abs(b.lv-lv)); const q=c[0]; used.add(pool.indexOf(q)); return q; },
    answer(q,ok){ log.push([q.lv,ok]); lv=Math.max(1,Math.min(5,lv+(ok?1:-1))); },
    done(){ return log.length>=n; }, est(){ const l=log.slice(-4); const th=l.reduce((s,[v,ok])=>s+v+(ok?.5:-.5),0)/l.length; return Math.max(1,Math.min(5,th)); }, log }; }

/* offline writing evaluator */
const CONN_B=["and","but","because","so","or","then","also","when"], CONN_A=["however","although","therefore","moreover","while","whereas","which","who","unless","despite","furthermore","since","if"];
function evalWriting(text){
  const t=text.trim(); if(!t) return {lv:1, notes:["Chưa có bài viết."], n:0};
  if (/[ăâđêôơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(t)) return {lv:1, notes:["Bài viết có tiếng Việt. Hãy thử viết bằng tiếng Anh, sai cũng không sao."], n:0};
  const words=(t.toLowerCase().match(/[a-z']+/g)||[]); const n=words.length; const sents=t.split(/[.!?]+/).filter(s=>s.trim().length>2);
  const avg=n/Math.max(1,sents.length); const ttr=new Set(words).size/Math.max(1,n);
  const cb=CONN_B.filter(c=>words.includes(c)).length, ca=CONN_A.filter(c=>words.includes(c)).length;
  const past=/\b(was|were|went|did|had|\w+ed)\b/.test(t.toLowerCase()), perf=/\b(have|has)\s+\w+(ed|en|ne|wn)\b/i.test(t), fut=/\b(will|going to)\b/i.test(t), cond=/\bif\b/i.test(t), pass=/\b(is|are|was|were|be|been)\s+\w+ed\b/i.test(t);
  const notes=[]; let err=0;
  if (/(^|\s)i(\s|')/.test(t)){ err++; notes.push("Viết hoa “I” khi nói về bản thân."); }
  if (sents.some(s=>/^[a-z]/.test(s.trim()))){ err++; notes.push("Đầu câu cần viết hoa."); }
  if (/\ba\s+[aeiou]/i.test(t)){ err++; notes.push("Dùng “an” trước nguyên âm: an apple, an engineer."); }
  if (/\b(he|she|it)\s+(go|have|do|work|like|want|live)\b/i.test(t)){ err++; notes.push("Ngôi thứ ba số ít thêm -s: she works, he has."); }
  if (!/[.!?]\s*$/.test(t)){ err++; notes.push("Kết thúc câu bằng dấu chấm."); }
  let s=0; if(n>=15)s+=1; if(n>=35)s+=1; if(n>=60)s+=.5; if(avg>=8)s+=.5; if(avg>=12)s+=.5; if(ttr>=.6)s+=.5; if(cb>=2)s+=.5; if(ca>=1)s+=.5; if(ca>=3)s+=.5;
  s+=([past,perf,fut,cond,pass].filter(Boolean).length)*.3; s-=Math.min(1,err*.25);
  const lv=Math.max(1,Math.min(5,1+s*.75));
  if (!notes.length) notes.push("Không thấy lỗi cơ bản nào. Tốt lắm!");
  if (ca===0) notes.push("Thử thêm từ nối nâng cao: however, although, which.");
  if (n<35) notes.push("Viết dài hơn một chút (35–80 từ) để thể hiện đầy đủ khả năng.");
  return {lv, n, avg:Math.round(avg), ttr:Math.round(ttr*100), notes};
}

/* radar chart */
function radar(sc, size=300){
  const keys=["L","R","W","S"], c=size/2, R=size/2-62;
  const pt=(i,v)=>{ const a=-Math.PI/2+i*Math.PI/2; return [c+Math.cos(a)*R*v/5, c+Math.sin(a)*R*v/5]; };
  const grid=[1,2,3,4,5].map(l=>`<polygon points="${keys.map((_,i)=>pt(i,l).join(",")).join(" ")}" fill="none" stroke="rgba(94,74,60,${l===5?.25:.12})"/>`).join("");
  const has=keys.filter(k=>sc[k]!=null);
  const poly=`<polygon class="rad-poly" points="${keys.map((k,i)=>pt(i,sc[k]??1).join(",")).join(" ")}" fill="rgba(184,101,74,.28)" stroke="#B8654A" stroke-width="2.5" stroke-linejoin="round"/>`;
  const lbl=keys.map((k,i)=>{ const [x,y]=pt(i,6.6); return `<text x="${x}" y="${y+4}" text-anchor="middle" font-size="13" font-weight="700" fill="${SK[k].col}">${SK[k].name} ${sc[k]!=null?lvName(sc[k]):"–"}</text>`; }).join("");
  const dots=keys.map((k,i)=>sc[k]!=null?`<circle cx="${pt(i,sc[k])[0]}" cy="${pt(i,sc[k])[1]}" r="5" fill="${SK[k].col}" stroke="#fff" stroke-width="2"/>`:"").join("");
  return `<svg class="radar" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Biểu đồ 4 kỹ năng">${[1,2,3,4,5].map(l=>{const [x,y]=pt(0,l);return `<text x="${x+6}" y="${y+3}" font-size="9" fill="rgba(94,74,60,.5)">${CEFR[l-1]}</text>`;}).join("")}${grid}${keys.map((_,i)=>`<line x1="${c}" y1="${c}" x2="${pt(i,5)[0]}" y2="${pt(i,5)[1]}" stroke="rgba(94,74,60,.12)"/>`).join("")}${poly}${dots}${lbl}</svg>`;
}
A.radar = radar; A.CEFR = CEFR; A.lvName = lvName; A.SK = SK; A.evalWriting = evalWriting;

/* ---------------- runner ---------------- */
function runTest(onDone, opts={}){
  const v=view(); const res={L:null,R:null,W:null,S:null,detail:{}}; const order=["L","R","W","S"]; let si=0;
  const shell=(k,inner,pct)=>`<div class="test-wrap"><div class="test-top"><div class="test-steps">${order.map((x,i)=>`<span class="ts ${i<si?"done":i===si?"cur":""}" style="--c:${SK[x].col}">${ic(SK[x].ic,'width="16" height="16"')}<b>${SK[x].name}</b></span>`).join("")}</div><div class="bar"><i style="width:${pct}%;background:${SK[k].col}"></i></div></div>${inner}</div>`;
  function intro(){
    if (si>=order.length) return finish();
    const k=order[si];
    v.innerHTML=shell(k,`<section class="test-card glass reveal" style="--c:${SK[k].col}"><div class="sk-ic">${ic(SK[k].ic,'width="34" height="34"')}</div><div class="eyebrow">Phần ${si+1}/4 · ${SK[k].en}</div><h1 class="display" style="font-size:40px;margin:6px 0">${SK[k].name}</h1><p class="sub">${SK[k].desc}</p>
      <p class="muted small">Câu hỏi sẽ khó dần nếu bạn trả lời đúng, và dễ lại nếu sai. Cứ làm theo khả năng thật để kết quả chính xác nhất.</p>
      <div class="row wrap" style="gap:10px;margin-top:16px;justify-content:center"><button class="btn primary lg" id="go">Bắt đầu phần ${SK[k].name}</button>${k==="S"&&!(window.Speech&&Speech.srOK)?`<button class="btn lg" id="skipS">Bỏ qua phần Nói</button>`:""}</div>
      ${k==="S"&&!(window.Speech&&Speech.srOK)?`<p class="small muted" style="margin-top:12px">Trình duyệt này chưa hỗ trợ nhận diện giọng nói. Hãy dùng Chrome (máy tính, Android) hoặc Safari (iPhone) bản mới để chấm phần Nói.</p>`:""}</section>`,si/4*100);
    A.reveal(v); $("#go",v).onclick=()=>({L:mcq,R:mcq,W:mcq,S:speak})[k](k); const sk=$("#skipS",v); if(sk) sk.onclick=()=>{ si++; intro(); };
  }
  function mcq(k){
    const s=stair(POOL[k], 6); let plays=0;
    function q(){
      if (s.done()){ res[k]=s.est(); if (k==="W") return free(); si++; return intro(); }
      const it=s.next(); plays=0; const num=s.log.length+1; const pct=(si+num/7)/4*100;
      const sh=it.o.map((o,i)=>({o,i})).sort(()=>Math.random()-.5);
      let body="";
      if (k==="L") body=`<button class="play-big" id="play" aria-label="Nghe" style="--c:${SK.L.col}">${ic("speaker",'width="40" height="40"')}</button><p class="small muted" id="pl">Chạm để nghe (còn 3 lần)</p><div class="q">${esc(it.q)}</div>`;
      if (k==="R") body=`<div class="read-box">${esc(it.t).replace(/\n/g,"<br>")}</div><div class="q">${esc(it.q)}</div>`;
      if (k==="W") body=`<div class="q gap">${esc(it.t).replace("___",'<span class="blank">_____</span>')}</div><p class="small muted">Chọn từ đúng điền vào chỗ trống</p>`;
      v.innerHTML=shell(k,`<section class="test-card glass" style="--c:${SK[k].col}"><div class="row between"><span class="badge">${SK[k].name} · câu ${num}/6</span><span class="badge" style="opacity:.7">Độ khó ${"●".repeat(it.lv)}${"○".repeat(5-it.lv)}</span></div>${body}
        <div class="opts">${sh.map(x=>`<button class="opt" data-i="${x.i}">${esc(x.o)}</button>`).join("")}</div></section>`,pct);
      if (k==="L"){ const pb=$("#play",v); const play=()=>{ if(plays>=3) return; plays++; pb.classList.add("on"); Speech.speak(it.t,{rateMul:it.lv<=2?.9:1}); setTimeout(()=>pb.classList.remove("on"),1500); $("#pl",v).textContent=plays>=3?"Hết lượt nghe":`Còn ${3-plays} lần nghe`; }; pb.onclick=play; setTimeout(play,350); }
      $$(".opt",v).forEach(b=>b.onclick=()=>{ const ok=+b.dataset.i===it.a; $$(".opt",v).forEach(x=>x.disabled=true); b.classList.add("picked"); Fun.sfx("tap"); s.answer(it,ok); App.later(q,380); });
    }
    q();
  }
  function free(){
    v.innerHTML=shell("W",`<section class="test-card glass" style="--c:${SK.W.col}"><span class="badge">Viết · bài tự luận</span>
      <h2 style="margin:12px 0 6px">Giới thiệu bản thân bằng tiếng Anh</h2><p class="muted">Viết 3–8 câu: bạn là ai, làm gì, sống ở đâu, vì sao học tiếng Anh, kế hoạch sắp tới. Viết theo khả năng thật, không dùng công cụ dịch.</p>
      <textarea class="input" id="wt" rows="7" placeholder="Hi! My name is..." style="margin-top:10px"></textarea>
      <div class="row between" style="margin-top:10px"><span class="small muted" id="wc">0 từ</span><div class="row" style="gap:8px"><button class="btn ghost" id="wskip">Bỏ qua</button><button class="btn primary" id="wdone">Nộp bài</button></div></div></section>`,(si+.85)/4*100);
    const ta=$("#wt",v); ta.oninput=()=>{ $("#wc",v).textContent=((ta.value.match(/[A-Za-z']+/g)||[]).length)+" từ"; }; ta.focus();
    $("#wdone",v).onclick=()=>{ const e=evalWriting(ta.value); res.detail.W=e; res.W = e.n ? res.W*.5+e.lv*.5 : res.W; si++; intro(); };
    $("#wskip",v).onclick=()=>{ si++; intro(); };
  }
  function speak(){
    const s=stair(POOL.S,3); const scores=[];
    function q(){
      if (s.done()) return freeSpeak();
      const it=s.next(); const num=s.log.length+1; let tries=0;
      v.innerHTML=shell("S",`<section class="test-card glass" style="--c:${SK.S.col}"><span class="badge">Nói · đọc to ${num}/3</span>
        <div class="say-line">${esc(it.t)}</div><button class="btn sm ghost" data-say="${esc(it.t)}">${ic("speaker")} Nghe mẫu</button>
        <button class="mic-big" id="mic" aria-label="Bấm để nói" style="--c:${SK.S.col}">${ic("mic",'width="34" height="34"')}</button><div class="small muted" id="msg">Chạm micro, đọc to cả câu, rồi chờ vài giây</div><button class="btn ghost sm" id="skS" style="margin-top:10px">Không dùng được micro? Bỏ qua phần Nói</button></section>`,(si+num/5)/4*100);
      $("#skS",v).onclick=()=>{ res.S=null; si++; intro(); };
      $("#mic",v).onclick=async()=>{ const m=$("#mic",v); if (m.classList.contains("rec")) return; m.classList.add("rec"); $("#msg",v).textContent="Đang nghe...";
        const h=Speech.listen({}); const tm=setTimeout(()=>h.stop(),Math.max(3500,it.t.split(" ").length*600)); const r=await h.promise; clearTimeout(tm); m.classList.remove("rec");
        const sc=(Speech.score(it.t,r)||{heard:"",total:0,perWord:[]}); tries++;
        if (!sc.heard && tries<2){ $("#msg",v).textContent="Cacao chưa nghe rõ. Kiểm tra quyền micro rồi thử lại nhé."; return; }
        scores.push(sc.total); s.answer(it, sc.total>=72); $("#msg",v).innerHTML=`<b>${sc.total}/100</b> · phát âm ${sc.accuracy}%`; App.later(q,900); };
    }
    function freeSpeak(){
      let sec=30, timer=null, h=null;
      v.innerHTML=shell("S",`<section class="test-card glass" style="--c:${SK.S.col}"><span class="badge">Nói tự do · 30 giây</span>
        <h2 style="margin:12px 0 6px">Kể về ngày hôm qua của bạn</h2><p class="muted">Bạn đã làm gì, ở đâu, với ai, cảm thấy thế nào? Nói liên tục, sai cũng không sao.</p>
        <button class="mic-big" id="mic" aria-label="Bấm để nói" style="--c:${SK.S.col}">${ic("mic",'width="34" height="34"')}</button><div class="display" id="tm" style="font-size:34px">30</div><div class="small muted" id="msg">Chạm micro để bắt đầu</div>
        <button class="btn ghost sm" id="fs">Bỏ qua phần này</button></section>`,(si+.85)/4*100);
      $("#fs",v).onclick=()=>{ if(h) h.stop(); clearInterval(timer); done(null); };
      $("#mic",v).onclick=async()=>{ const m=$("#mic",v); if (h){ h.stop(); return; } m.classList.add("rec"); $("#msg",v).textContent="Đang nghe... chạm lại để dừng sớm";
        h=Speech.listen({}); timer=setInterval(()=>{ sec--; $("#tm",v).textContent=sec; if(sec<=0){ clearInterval(timer); h.stop(); } },1000);
        const r=await h.promise; clearInterval(timer); m.classList.remove("rec");
        const txt=(r.alts&&r.alts[0]&&r.alts[0].text)||r.interim||""; const w=(txt.toLowerCase().match(/[a-z']+/g)||[]); const secs=Math.max(5,30-sec);
        const wpm=Math.round(w.length/secs*60); const uniq=new Set(w).size; const ev=evalWriting(txt?txt+".":"");
        let lv=1; if (w.length>=12) lv=2; if (w.length>=30&&wpm>=60) lv=3; if (w.length>=50&&wpm>=90&&uniq>=30) lv=4; if (w.length>=70&&wpm>=110&&uniq>=45) lv=5;
        lv=(lv+ev.lv)/2; done({lv, words:w.length, wpm, uniq, text:txt}); };
      function done(fr){ const rd=scores.length? s.est() : null; res.detail.S={read:scores, free:fr};
        const parts=[rd, fr&&fr.lv].filter(x=>x!=null); res.S = parts.length? parts.reduce((a,b)=>a+b,0)/parts.length : null; si++; intro(); }
    }
    q();
  }
  function finish(){
    const vals=order.map(k=>res[k]).filter(x=>x!=null); const overall=vals.reduce((a,b)=>a+b,0)/vals.length;
    const rec={d:A.ymd(), t:Date.now(), type:"4skill", L:res.L, R:res.R, W:res.W, S:res.S, overall, detail:res.detail};
    A.state.tests=[...(A.state.tests||[]), rec]; A.state.profile.level=lvName(overall); A.save();
    showResult(rec, onDone, opts);
  }
  intro();
}
A.runTest = runTest;

function showResult(rec, onDone, opts={}){
  const v=view(); const order=["L","R","W","S"]; const prev=(A.state.tests||[]).filter(t=>t.type==="4skill"&&t.t<rec.t).slice(-1)[0];
  const weak=order.filter(k=>rec[k]!=null).sort((a,b)=>rec[a]-rec[b])[0]; const strong=order.filter(k=>rec[k]!=null).sort((a,b)=>rec[b]-rec[a])[0];
  Fun.sfx("level"); A.confetti();
  v.innerHTML=`<section class="result-hero glass reveal"><div class="rh-l"><div class="eyebrow">Kết quả kiểm tra 4 kỹ năng · ${rec.d}</div>
      <div class="cefr-big">${lvName(rec.overall)}</div><p class="sub">Trình độ tổng ước tính theo khung CEFR${prev?` · lần trước: <b>${lvName(prev.overall)}</b>`:""}</p>
      ${Math.abs(rec[strong]-rec[weak])<.5?`<p>Các kỹ năng của bạn khá đồng đều. Tiếp tục luyện đều cả 4 kỹ năng nhé.</p>`:`<p>Điểm mạnh nhất: <b style="color:${SK[strong].col}">${SK[strong].name}</b>. Cần tập trung: <b style="color:${SK[weak].col}">${SK[weak].name}</b>.</p>`}</div>
    <div class="rh-r">${radar({L:rec.L,R:rec.R,W:rec.W,S:rec.S})}</div></section>
  <section class="grid g2 section sk-grid">${order.map(k=>{ const x=rec[k]; const p=prev&&prev[k]; const d=x!=null&&p!=null? x-p : null;
    return `<div class="sk-card glass reveal" style="--c:${SK[k].col}"><div class="row between"><div class="row" style="gap:10px"><span class="sk-dot">${ic(SK[k].ic,'width="20" height="20"')}</span><b style="font-size:18px">${SK[k].name}</b></div><span class="cefr">${x!=null?lvName(x):"Chưa đo"}</span></div>
      <div class="lvbar">${CEFR.map((c,i)=>`<i class="${x!=null&&i<Math.round(x)?"on":""}">${c}</i>`).join("")}</div>
      ${x!=null?`<p class="small" style="margin:8px 0 4px"><b>Bạn làm được:</b> ${CANDO[k][Math.round(x)-1]}</p><p class="small muted" style="margin:0"><b>Gợi ý:</b> ${TIPS[k][Math.round(x)-1]}</p>`:`<p class="small muted">Phần này đã bỏ qua. Có thể làm lại bất cứ lúc nào.</p>`}
      ${d!=null&&Math.abs(d)>=.25?`<span class="badge ${d>0?"green":""}" style="margin-top:8px">${d>0?"▲ Tiến bộ":"▼ Giảm"} ${Math.abs(d).toFixed(1)} bậc</span>`:""}
      ${k==="W"&&rec.detail.W?`<ul class="tips small">${rec.detail.W.notes.map(n=>`<li>${esc(n)}</li>`).join("")}</ul>`:""}
      ${k==="S"&&rec.detail.S&&rec.detail.S.free?`<p class="small muted">Nói tự do: ${rec.detail.S.free.words} từ · ${rec.detail.S.free.wpm} từ/phút · ${rec.detail.S.free.uniq} từ khác nhau</p>`:""}</div>`; }).join("")}</section>
  ${(()=>{ const M={L:[["#/podcast","Nghe như podcast"],["#/numbers","Nghe số, giá, giờ"],["#/speech-flow","Nối âm & nói nhanh"],["#/dictation","Nghe chép chính tả"]],R:[["#/library","Thư viện đọc"],["#/mindmap","Thế giới từ vựng"],["#/word-formation","Cấu tạo từ"],["#/phrases","Cụm động từ"]],W:[["#/translate","Dịch câu Việt → Anh"],["#/grammar","70 chủ điểm ngữ pháp"],["#/mistakes","80 lỗi hay mắc"],["#/emails","Mẫu email công việc"]],S:[["#/clinic","Phòng khám phát âm"],["#/reflex","Phản xạ nói"],["#/patterns","40 mẫu câu"],["#/chat","Trò chuyện với Cacao"]]};
    const ws=order.filter(k=>rec[k]!=null).sort((a,b)=>rec[a]-rec[b]).slice(0,2);
    return `<section class="kn-card reveal" style="margin-top:16px"><h2>🎯 Cacao gợi ý học tiếp</h2><p class="small muted" style="margin:0 0 10px">Dựa trên 2 kỹ năng bạn đang thấp nhất.</p>${ws.map(k=>`<p style="margin:8px 0 6px"><b style="color:${SK[k].col}">${SK[k].name||k}</b></p><div class="kn-mods">${M[k].map(([h,n])=>`<a class="kn-mod" href="${h}"><b>${n}</b></a>`).join("")}</div>`).join("")}</section>`; })()}
  <p class="muted small reveal">Kết quả là ước tính để chọn lộ trình phù hợp, không thay thế chứng chỉ chính thức. Làm lại sau 14 ngày để thấy tiến bộ.</p>
  <div class="row wrap reveal" style="gap:10px;margin-top:12px">${onDone?`<button class="btn primary lg" id="cont">${esc(opts.cta||"Tiếp tục")}</button>`:`<a class="btn primary lg" href="#/">Về trang Hôm nay</a><a class="btn lg" href="#/results">Xem tiến bộ</a>`}</div>`;
  A.reveal(v); const c=$("#cont",v); if (c) c.onclick=()=>onDone(rec);
}
A.showTestResult = showResult;

route(/^\/test$/, ()=>runTest(null));
route(/^\/level-test$/, ()=>A.go("/test"));
})();
