/* Cacao English: story "Cacao đi làm", routes /story/office and /story/office/:n */
(function(){
const A=window.App, {route,view,$,$$,esc}=A;
const S=[
{t:"Ngày đầu tiên",m:"happy",pr:["📷","☕","🖥️"],
 L:[["Mia","Welcome to the team, Cacao! I'm Mia, the shop owner.","Chào mừng Cacao vào team! Mình là Mia, chủ shop."],
    ["Cacao","Nice to meet you. I'm really excited to be here.","Rất vui được gặp chị. Em rất háo hức được làm ở đây."],
    ["Mia","Let me show you around. This is your desk.","Để chị dẫn em đi một vòng. Đây là bàn làm việc của em."],
    ["Cacao","Thank you! It's perfect.","Cảm ơn chị! Bàn đẹp quá."]],
 q:"Mia giới thiệu mình lần đầu. Bạn đáp thế nào cho tự nhiên?",o:["Nice to meet you.","I meet you nice.","Good to see you goodbye."],a:0,e:"\"Nice to meet you.\" là câu chào chuẩn khi gặp ai đó lần đầu."},
{t:"Đơn hàng đầu tiên",m:"wow",pr:["📦","🧾","🔔"],
 L:[["Leo","We just got a new order for a Nikon Z50.","Vừa có đơn mới mua máy Nikon Z50."],
    ["Cacao","Great! What should I do first?","Tuyệt! Em nên làm gì trước ạ?"],
    ["Leo","Check the stock, then pack it carefully.","Kiểm tra tồn kho, rồi đóng gói cẩn thận."],
    ["Cacao","Got it. I'll let you know when it's ready.","Em hiểu rồi. Xong em báo anh."]],
 q:"Bạn muốn hỏi đồng nghiệp xem cần làm gì trước. Câu nào đúng?",o:["What should I do first?","What I should do first?","What do I should first?"],a:0,e:"Dạng chuẩn: What should I + động từ? Không đảo \"I should\" sau từ để hỏi."},
{t:"Khách hỏi hàng",m:"think",pr:["💬","📷","🔋"],
 L:[["Customer","Hi, is this camera still in stock?","Chào shop, máy ảnh này còn hàng không?"],
    ["Cacao","Let me check for you. One moment, please.","Để mình kiểm tra giúp bạn. Bạn chờ một chút nhé."],
    ["Cacao","Yes, we have two left. Would you like one?","Dạ còn hai chiếc. Bạn muốn lấy một chiếc không?"],
    ["Customer","Yes, please. Does it come with a battery?","Có chứ. Máy có kèm pin không?"]],
 q:"Bạn cần thời gian để kiểm tra. Nói gì với khách?",o:["One moment, please.","Wait me.","I don't know, sorry."],a:0,e:"\"One moment, please.\" lịch sự và rất hay dùng khi chăm sóc khách hàng."},
{t:"Gói hàng bị trễ",m:"worried",pr:["🚚","⏰","😟"],
 L:[["Customer","My order hasn't arrived yet. It's been a week.","Đơn của tôi chưa tới. Đã một tuần rồi."],
    ["Cacao","I'm so sorry about the delay.","Mình rất xin lỗi vì sự chậm trễ này."],
    ["Cacao","I'll contact the courier and get back to you today.","Mình sẽ liên hệ đơn vị vận chuyển và phản hồi bạn trong hôm nay."],
    ["Customer","Okay, thanks for your help.","Được, cảm ơn bạn đã hỗ trợ."]],
 q:"Khách phàn nàn giao trễ. Câu nào xin lỗi đúng cách?",o:["I'm so sorry about the delay.","It's not my problem.","Sorry you are late."],a:0,e:"\"I'm sorry about + danh từ\" dùng để xin lỗi một vấn đề cụ thể."},
{t:"Cuối tuần",m:"proud",pr:["🎉","🍰","⭐"],
 L:[["Mia","You did a great job this week, Cacao.","Tuần này em làm rất tốt, Cacao."],
    ["Cacao","Thanks! I learned a lot from everyone.","Cảm ơn chị! Em học được nhiều từ mọi người."],
    ["Leo","Let's grab lunch on Friday to celebrate.","Thứ Sáu đi ăn trưa mừng nhé."],
    ["Cacao","Sounds great! See you then.","Nghe hay đó! Hẹn gặp anh lúc đó."]],
 q:"Đồng nghiệp rủ đi ăn. Bạn đồng ý tự nhiên thế nào?",o:["Sounds great!","I am agree.","Yes, it is good idea very."],a:0,e:"\"Sounds great!\" là cách đồng ý ngắn gọn, thân thiện. Lưu ý: không nói \"I am agree\"."}
];
const prog=()=>Math.min(S.length,A.state.flags.storyOffice||0);
route(/^\/story\/office$/, ()=>{
  const v=view(), p=prog();
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="reveal"><div class="eyebrow">Truyện · 5 cảnh</div><h1 class="display">Cacao đi làm</h1>
  <p class="muted">Tuần đầu của Cacao ở một shop máy ảnh online. Đọc hội thoại, chọn câu đúng.</p></section>
  <div class="st-list">${S.map((s,i)=>`<a href="#/story/office/${i+1}" class="${i>p?"lock":""}">${Fun.mascot(s.m,44)}<div><b>Cảnh ${i+1}: ${esc(s.t)}</b><div class="muted">${i<p?"Đã xong":i===p?"Tiếp theo":"Chưa mở"}</div></div></a>`).join("")}</div>`;
});
route(/^\/story\/office\/(\d+)$/, n=>{
  const i=Math.max(0,Math.min(S.length-1,(+n||1)-1)), s=S[i], v=view(), p=prog();
  if(i>p){ location.hash="#/story/office"; return; }
  const who={Cacao:"🐱",Mia:"👩",Leo:"👨",Customer:"🧑"};
  v.innerHTML=`${A.backLink("/story/office","Danh sách")}<div class="st-dots">${S.map((_,k)=>`<i class="${k<=i?"on":""}"></i>`).join("")}</div>
  <div class="st-scene"><div class="st-props">${s.pr.map(e=>`<span>${e}</span>`).join("")}</div>${Fun.mascot(s.m,110,"float")}<span class="st-who">${[...new Set(s.L.map(l=>l[0]).filter(x=>x!=="Cacao"))].map(x=>who[x]).join("")}</span></div>
  <h2 class="display" style="margin:14px 0 0">Cảnh ${i+1}: ${esc(s.t)}</h2><div class="st-lines" id="stL"></div><div id="stQ" hidden></div>`;
  const L=$("#stL"); let k=0;
  const next=()=>{ if(k>=s.L.length) return showQ(); const l=s.L[k++]; const d=document.createElement("div"); d.className="st-line";
    d.innerHTML=`<b>${who[l[0]]||""} ${esc(l[0])}</b><div class="st-en">${esc(l[1])}</div><div class="st-vi">${esc(l[2])}</div>`;
    d.onclick=()=>Speech.speak(l[1]); L.appendChild(d); if(k<s.L.length) A.later(next,650); else A.later(showQ,700); };
  function showQ(){
    const q=$("#stQ"); if(!q||!q.hidden) return; q.hidden=false;
    const opts=A.shuffle(s.o.map((t,j)=>({t,ok:j===s.a})));
    q.innerHTML=`<div class="st-q">${esc(s.q)}</div><div class="gm-opts">${opts.map((o,j)=>`<button class="gm-opt" data-j="${j}">${esc(o.t)}</button>`).join("")}</div>`;
    $$(".gm-opt",q).forEach(b=>b.onclick=()=>{ const o=opts[+b.dataset.j]; if(!o.ok){ b.classList.add("bad"); Fun.sfx&&Fun.sfx("wrong"); return; }
      $$(".gm-opt",q).forEach(x=>x.disabled=true); b.classList.add("good"); Fun.sfx&&Fun.sfx("right"); Speech.speak(o.t);
      const f=A.state.flags, first=(f.storyOffice||0)<=i; if(first){ f.storyOffice=i+1; A.addXP(10); A.save(); }
      const last=i===S.length-1;
      q.insertAdjacentHTML("beforeend",`<div class="st-fb">${esc(s.e)}${first?" +10 XP":""}</div><div class="gm-row"><a class="btn primary" href="#/story/office${last?"":"/"+(i+2)}">${last?"Hoàn thành truyện":"Cảnh tiếp theo"}</a></div>`);
      if(last&&first) A.later(()=>A.confetti&&A.confetti(),300); }); }
  A.later(next,300);
});
})();
