/* Cacao English — Dictation (Nghe), Writing studio (Viết), Results (Kết quả). */
(function(){
const A = window.App, {route,view,$,$$,esc} = A, ic = A.ic;
const lvlIdx = l => Math.max(0,["A1","A2","B1","B2","C1"].indexOf((l||"A1").slice(0,2)));

/* ---------------- DICTATION ---------------- */
const EXTRA_L = {
  3:["The train to Hanoi has been delayed by about twenty minutes.","Could you send me the updated file before the meeting tomorrow?","I usually go jogging in the park before work."],
  4:["If we had booked earlier, we would have got a much better price.","The results suggest that customers prefer shorter delivery times.","Despite the heavy rain, the event went ahead as planned."],
  5:["Had it not been for her quick thinking, the project would have collapsed.","The findings, while preliminary, point to a significant shift in consumer behaviour."]
};
function pool(){ const li=lvlIdx(A.state.profile.level); const U=window.UNITS||[];
  const fromUnits=U.filter(u=>lvlIdx(u.level)<=li+1&&lvlIdx(u.level)>=li-1).flatMap(u=>u.listen||[]);
  const ex=[]; for (let k=Math.max(3,li+1);k<=Math.min(5,li+2);k++) ex.push(...(EXTRA_L[k]||[]));
  return A.shuffle([...fromUnits, ...ex]).slice(0,8); }
route(/^\/dictation$/, ()=>{
  const v=view(); const items=pool(); let i=0, total=0, right=0;
  function draw(){
    if (i>=items.length) return end();
    const t=items[i];
    v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="dict glass reveal" style="--c:#5B7FA6"><div class="row between"><span class="badge">Chép chính tả · ${i+1}/${items.length}</span><span class="badge">${total?Math.round(right/total*100):0}% đúng</span></div>
      <div class="bar" style="margin:10px 0 18px"><i style="width:${i/items.length*100}%;background:#5B7FA6"></i></div>
      <div class="row" style="justify-content:center;gap:12px"><button class="play-big" id="p" aria-label="Nghe" style="--c:#5B7FA6">${ic("speaker",'width="40" height="40"')}</button><button class="btn" id="ps">${ic("turtle")} Chậm</button></div>
      <p class="small muted" style="text-align:center">Nghe rồi gõ lại đúng câu bạn nghe được. Không cần dấu câu.</p>
      <textarea class="input" id="in" rows="3" placeholder="Gõ câu bạn nghe được..." autocapitalize="off" autocomplete="off" spellcheck="false"></textarea>
      <div id="out"></div><div class="row" style="justify-content:flex-end;gap:8px;margin-top:10px"><button class="btn ghost" id="sk">Bỏ qua</button><button class="btn primary" id="ck">Kiểm tra</button></div></section>`;
    const play=slow=>Speech.speak(t,{slow}); $("#p",v).onclick=()=>play(false); $("#ps",v).onclick=()=>play(true); setTimeout(()=>play(false),400);
    $("#sk",v).onclick=()=>{ i++; draw(); };
    $("#ck",v).onclick=()=>{ const tw=Speech.words(t), hw=Speech.words($("#in",v).value);
      const al=Speech.align(t,$("#in",v).value); let ok=0;
      const marks=tw.map((w,k)=>{ const good=hw.includes(w); if(good) ok++; return `<span class="dw ${good?"ok":"bad"}">${esc(w)}</span>`; });
      total+=tw.length; right+=ok; const pc=Math.round(ok/tw.length*100); Fun.sfx(pc>=80?"right":"wrong");
      $("#out",v).innerHTML=`<div class="dict-res"><b>${pc}%</b> · ${pc>=90?"Tuyệt vời!":pc>=70?"Khá tốt, xem lại các từ đỏ.":"Nghe chậm lại và thử câu tiếp nhé."}<div class="dline">${marks.join(" ")}</div><button class="btn sm ghost" data-say="${esc(t)}" data-slow>${ic("speaker")} Nghe lại chậm</button></div>`;
      const b=$("#ck",v); b.textContent="Câu tiếp"; b.onclick=()=>{ i++; draw(); }; };
    $("#in",v).focus();
  }
  function end(){ const sc=total?Math.round(right/total*100):0; A.state.dict=[...(A.state.dict||[]),{d:A.ymd(),sc,n:items.length}]; { const t=A.todayRec(); if(!t.extras.includes("dict")) t.extras.push("dict"); } A.addXP(20); A.save();
    v.innerHTML=A.backLink("/train","Luyện tập")+Fun.result(sc,`<p class="muted small">${right}/${total} từ nghe đúng.</p><div class="row wrap" style="justify-content:center;margin-top:14px"><a class="btn primary" href="#/dictation" onclick="setTimeout(()=>App.render(),0)">Làm lượt mới</a><a class="btn" href="#/train">Luyện tập khác</a></div>`,"Chép chính tả"); }
  draw();
});

/* ---------------- WRITING STUDIO ---------------- */
const PROMPTS = [
 {lv:1,t:"Giới thiệu bản thân",d:"Viết 4–6 câu: tên, tuổi hoặc nghề, nơi sống, sở thích.",min:30,ex:"Hi, my name is Lan. I am a designer and I live in Da Nang."},
 {lv:1,t:"Một ngày của tôi",d:"Kể lại một ngày bình thường của bạn từ sáng đến tối.",min:40,ex:"I get up at six. Then I have breakfast and go to work."},
 {lv:2,t:"Nhắn tin hẹn bạn",d:"Viết tin nhắn mời bạn đi cà phê cuối tuần: thời gian, địa điểm, lý do.",min:40,ex:"Hi Nam! Are you free on Saturday afternoon? Let's meet at..."},
 {lv:2,t:"Chuyến đi đáng nhớ",d:"Kể về một chuyến đi: đi đâu, với ai, làm gì, cảm thấy thế nào.",min:60,ex:"Last summer, I went to Hoi An with my family..."},
 {lv:3,t:"Email xin dời lịch họp",d:"Viết email lịch sự cho đồng nghiệp xin dời cuộc họp, nêu lý do và đề xuất thời gian mới.",min:80,ex:"Subject: Request to reschedule our meeting\n\nHi Anna,\n\nI'm afraid..."},
 {lv:3,t:"Ý kiến: làm việc tại nhà",d:"Bạn thích làm việc ở nhà hay văn phòng? Nêu 2 lý do và ví dụ.",min:100,ex:"In my opinion, working from home is... because..."},
 {lv:4,t:"Phản hồi khiếu nại khách hàng",d:"Viết email trả lời khách nhận hàng bị lỗi: xin lỗi, giải thích, đưa phương án xử lý.",min:120,ex:"Dear Mr. Smith,\n\nThank you for letting us know..."},
 {lv:4,t:"Ưu và nhược điểm của mạng xã hội",d:"Viết đoạn văn có mở bài, 2 luận điểm, kết luận.",min:150,ex:"Social media has become... On the one hand... On the other hand..."},
 {lv:5,t:"Đề xuất cải tiến quy trình",d:"Viết đề xuất ngắn gửi quản lý: vấn đề hiện tại, giải pháp, lợi ích, rủi ro.",min:180,ex:"Proposal: Streamlining our order-handling process..."}
];
route(/^\/write(?:\/(\d+))?$/, k=>{
  const v=view(); const li=lvlIdx(A.state.profile.level)+1;
  if (k==null){
    const hist=(A.state.essays||[]).slice(-5).reverse();
    v.innerHTML=`${A.backLink("/train","Luyện tập")}<div class="eyebrow reveal">Luyện viết</div><h1 class="display reveal" style="margin:4px 0">Chọn đề viết</h1><p class="sub reveal">Đề hợp trình độ của bạn được đánh dấu. Bài viết được chấm ngay trên máy: độ dài, từ nối, độ đa dạng từ vựng, các thì đã dùng và lỗi cơ bản.</p>
      <div class="grid g2 section wr-grid">${PROMPTS.map((p,i)=>`<a class="glass task reveal ${Math.abs(p.lv-li)<=1?"":"dim"}" href="#/write/${i}" style="--c:#8C6BA8"><span class="tile-ic blk c-rose">${ic("pen",'width="22" height="22"')}</span><span class="t"><b>${esc(p.t)}</b><span>${A.CEFR[p.lv-1]} · ${p.min}+ từ · ${esc(p.d)}</span></span>${Math.abs(p.lv-li)<=1?'<span class="badge">Hợp với bạn</span>':""}</a>`).join("")}</div>
      ${hist.length?`<section class="section"><h2 class="reveal">Bài đã viết</h2><div class="glass reveal" style="padding:6px">${hist.map(h=>`<div class="task"><span class="t"><b>${esc(h.title)}</b><span>${h.d} · ${h.n} từ · ước tính ${A.lvName(h.lv)}</span></span></div>`).join("")}</div></section>`:""}`;
    A.reveal(v); return;
  }
  const p=PROMPTS[+k]; if(!p) return A.go("/write");
  const key="draft_"+k; const draft=(A.state.flags&&A.state.flags[key])||"";
  v.innerHTML=`${A.backLink("/write","Chọn đề")}<section class="glass write-card reveal"><span class="badge">${A.CEFR[p.lv-1]} · tối thiểu ${p.min} từ</span><h1 class="display" style="font-size:32px;margin:8px 0">${esc(p.t)}</h1><p class="sub">${esc(p.d)}</p>
    <details class="small muted"><summary>Xem câu mở đầu gợi ý</summary><p style="white-space:pre-line">${esc(p.ex)}</p></details>
    <textarea class="input" id="tx" rows="10" placeholder="Viết bằng tiếng Anh...">${esc(draft)}</textarea>
    <div class="row between" style="margin-top:8px"><div class="small muted"><span id="wc">0</span>/${p.min} từ <div class="bar sm" style="width:160px;display:inline-block;vertical-align:middle;margin-left:6px"><i id="wb" style="width:0%;background:#8C6BA8"></i></div></div><button class="btn primary" id="go">Chấm bài</button></div>
    <div id="fb"></div></section>`;
  const tx=$("#tx",v); const upd=()=>{ const n=(tx.value.match(/[A-Za-z']+/g)||[]).length; $("#wc",v).textContent=n; $("#wb",v).style.width=Math.min(100,n/p.min*100)+"%"; A.state.flags[key]=tx.value; A.save(); }; tx.oninput=upd; upd();
  $("#go",v).onclick=()=>{ const e=A.evalWriting(tx.value); if(!e.n){ $("#fb",v).innerHTML=`<div class="feedback no">${esc(e.notes[0])}</div>`; return; }
    const words=(tx.value.toLowerCase().match(/[a-z']+/g)||[]); const conns=["and","but","because","so","however","although","therefore","moreover","while","which","who","when","if","firstly","finally","in addition","on the other hand"].filter(c=>tx.value.toLowerCase().includes(c));
    const rep=Object.entries(words.reduce((m,w)=>(w.length>3&&(m[w]=(m[w]||0)+1),m),{})).filter(([,c])=>c>=3).map(([w])=>w);
    const sc=Math.round(Math.min(100, e.lv/5*70 + Math.min(1,e.n/p.min)*30));
    A.state.essays=[...(A.state.essays||[]),{d:A.ymd(),title:p.t,n:e.n,lv:e.lv,sc}]; { const t=A.todayRec(); if(!t.extras.includes("write")) t.extras.push("write"); } delete A.state.flags[key]; A.addXP(25); A.save();
    $("#fb",v).innerHTML=`<div class="wfb">${Fun.result(sc,`<div class="grid g3" style="margin:12px 0"><div class="mini"><b>${A.lvName(e.lv)}</b><span>Trình độ ước tính</span></div><div class="mini"><b>${e.n}</b><span>Số từ</span></div><div class="mini"><b>${e.ttr}%</b><span>Độ đa dạng từ</span></div></div>
      <ul class="tips">${e.notes.map(n=>`<li>${esc(n)}</li>`).join("")}${rep.length?`<li>Lặp từ nhiều lần: <b>${rep.map(esc).join(", ")}</b>. Thử dùng từ đồng nghĩa.</li>`:""}${e.n<p.min?`<li>Bài còn ngắn, mục tiêu là ${p.min} từ.</li>`:""}</ul>
      <p class="small muted">Từ nối đã dùng: ${conns.length?conns.map(c=>`<span class="badge">${esc(c)}</span>`).join(" "):"chưa có"}</p>`,"Kết quả bài viết")}</div>`;
    $("#fb",v).scrollIntoView({behavior:"smooth"}); };
});

/* ---------------- RESULTS ---------------- */
function lineChart(pts){ if(pts.length<2) return ""; const W=520,H=160,P=28; const xs=pts.map((_,i)=>P+i*(W-2*P)/(pts.length-1)); const y=v=>H-P-(v-1)/4*(H-2*P);
  return `<svg viewBox="0 0 ${W} ${H}" class="lchart">${[1,2,3,4,5].map(l=>`<line x1="${P}" x2="${W-P}" y1="${y(l)}" y2="${y(l)}" stroke="rgba(94,74,60,.1)"/><text x="4" y="${y(l)+4}" font-size="12" fill="rgba(94,74,60,.7)">${A.CEFR[l-1]}</text>`).join("")}
   <polyline points="${pts.map((p,i)=>xs[i]+","+y(p.overall)).join(" ")}" fill="none" stroke="#B8654A" stroke-width="3" stroke-linejoin="round"/>${pts.map((p,i)=>`<circle cx="${xs[i]}" cy="${y(p.overall)}" r="5" fill="#B8654A"/><text x="${xs[i]}" y="${H-6}" font-size="12" text-anchor="middle" fill="rgba(94,74,60,.8)">${p.d.slice(5)}</text>`).join("")}</svg>`; }
route(/^\/results$/, ()=>{
  const v=view(); const s=A.state; const tests=(s.tests||[]).filter(t=>t.type==="4skill"); const last=tests.slice(-1)[0];
  const cards=Object.values(s.cards||{}); const learned=cards.filter(c=>c.reps>=1).length, mastered=cards.filter(c=>c.ivl>=21).length;
  const mins=Math.round(Object.values(s.days||{}).reduce((a,d)=>a+(d.sec||0),0)/60); const daysOn=Object.values(s.days||{}).filter(d=>d.xp>0).length;
  const chats=(s.chats||[]).length, essays=(s.essays||[]).length, dict=(s.dict||[]); const dAvg=dict.length?Math.round(dict.reduce((a,x)=>a+x.sc,0)/dict.length):null;
  const since = last ? Math.round((Date.now()-last.t)/864e5) : null;
  v.innerHTML=`${A.backLink("/me","Tôi")}<div class="eyebrow reveal">Kết quả học tập</div><h1 class="display reveal" style="margin:4px 0 14px">Bạn đã tiến bộ thế nào?</h1>
  ${last?`<section class="result-hero glass reveal"><div class="rh-l"><span class="small muted">Trình độ hiện tại (đo ngày ${last.d})</span><div class="cefr-big">${A.lvName(last.overall)}</div>
     ${tests.length>1?`<p>Lần đầu: <b>${A.lvName(tests[0].overall)}</b> → hiện tại <b>${A.lvName(last.overall)}</b></p>`:`<p class="muted">Làm lại bài kiểm tra sau 14 ngày để thấy tiến bộ.</p>`}
     <a class="btn ${since>=14?"primary":""}" href="#/test">${since>=14?`Đã ${since} ngày, kiểm tra lại ngay`:since===0?"Làm lại bài kiểm tra":`Làm lại bài kiểm tra (nên đợi thêm ${14-since} ngày)`}</a></div><div class="rh-r">${A.radar({L:last.L,R:last.R,W:last.W,S:last.S})}</div></section>
     ${tests.length>1?`<section class="glass card section reveal"><b>Trình độ tổng qua các lần kiểm tra</b>${lineChart(tests)}</section>`:""}`
   :`<section class="glass card reveal" style="text-align:center">${Fun.mascot("think",110)}<h2>Chưa có kết quả kiểm tra</h2><p class="muted">Làm bài kiểm tra 4 kỹ năng (10–12 phút) để biết trình độ và theo dõi tiến bộ.</p><a class="btn primary lg" href="#/test">Làm bài kiểm tra</a></section>`}
  <section class="grid g4 section">
    ${[["📚",learned,"từ đã học",`${mastered} từ nhớ lâu (ôn cách 21+ ngày)`],["⏱️",mins,"phút học",`${daysOn} ngày có học`],["🎙️",chats,"cuộc trò chuyện","Luyện nói với Cacao"],["✍️",essays,"bài viết đã chấm",dAvg!=null?`Chép chính tả: ${dAvg}% đúng`:"Chưa chép chính tả"]].map(([e,n,l,sub])=>`<div class="glass card stat-c reveal"><span class="se">${e}</span><b>${n}</b><span>${l}</span><small class="muted">${sub}</small></div>`).join("")}
  </section>
  ${last?`<section class="section"><h2 class="reveal">Bạn đã làm được</h2><div class="grid g2 sk-grid">${["L","R","W","S"].filter(k=>last[k]!=null).map(k=>`<div class="sk-card glass reveal" style="--c:${A.SK[k].col}"><div class="row between"><b>${A.SK[k].name}</b><span class="cefr">${A.lvName(last[k])}</span></div><p class="small" style="margin:6px 0 0">${["Nghe","Đọc","Viết","Nói"][["L","R","W","S"].indexOf(k)]}: mục tiêu tiếp theo là ${A.CEFR[Math.min(4,Math.round(last[k]))]}.</p></div>`).join("")}</div></section>`:""}`;
});
})();
