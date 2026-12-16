/* Cacao English: story "Cacao tuyển nhân viên đầu tiên · Chương 6", routes /story/office6 and /story/office6/:n */
(function(){
const A=window.App, {route,view,$,$$,esc}=A;
const W=[["Thiếu \"are/'re\" sau \"We\" nên câu sai ngữ pháp.","\"hire\" phải là \"hiring\" sau \"We are\", và \"of customer support\" làm câu sai trật tự."],["\"shortlist\" cần có \"to\" sau \"I'd like\"; thiếu \"to\" nên sai cấu trúc.","\"I want shortlisting\" sai dạng động từ và \"on\" thừa ở cuối câu."],["\"telling\" sai: sau \"Can you\" phải là động từ nguyên mẫu \"tell\".","\"tell to me\" thừa \"to\" và \"job previous\" sai trật tự; phải là \"your previous job\"."],["\"offering\" sai: sau \"We'd like\" phải là \"to offer\"; thứ trong tuần dùng \"on\", không dùng \"at\".","Thiếu \"to\" trước \"you\" (\"offer you the position\"), \"start\" phải là \"starting\" và \"in Monday\" sai giới từ."],["\"asking\" sai và thiếu \"to\": \"Feel free to ask\"; \"will need\" không dùng sau \"if\".","\"Free feel\" sai trật tự và \"a help\" sai vì \"help\" không đếm được trong câu này."],["Thiếu \"a\" trước \"great job\" và \"double-checking\" phải là \"double-check\" sau \"please\".","Câu này đúng ngữ pháp nhưng nghe như trách móc; góp ý nên khen trước rồi nêu việc cần sửa."],["\"Let's going\" sai: sau \"Let's\" phải là động từ nguyên mẫu; \"priority of this week\" cũng không tự nhiên.","\"Let's to go\" thừa \"to\" và \"this week priorities\" thiếu sở hữu cách \"week's\"."],["\"Thanks you\" sai, \"Cheer for\" không phải câu nâng ly và \"teammate new\" sai trật tự.","Thiếu \"'s\" trong \"Here's to\" nên không đúng thành ngữ nâng ly."]];
const S=[
{t:"Viết tin tuyển dụng bằng tiếng Anh",m:"think",pr:["📝","🕯️","💼"],
 L:[["Mia","Orders are up. You need some help.","Đơn hàng tăng rồi. Em cần thêm người hỗ trợ."],
    ["Cacao","Let's write a job post. I'll post it online today.","Mình viết tin tuyển dụng nhé. Hôm nay em sẽ đăng lên mạng."],
    ["Leo","Keep it short. Say the role and the hours.","Viết ngắn thôi. Nêu vị trí và giờ làm."]],
 q:"Bạn viết câu mở đầu tin tuyển dụng: chúng tôi đang tuyển một nhân viên chăm sóc khách hàng bán thời gian. Câu nào đúng?",o:["We hiring a part-time customer support specialist.","We're hiring a part-time customer support specialist.","We are hire part-time specialist of customer support."],a:1,e:"\"We're hiring\" (hiện tại tiếp diễn) là cách mở đầu quen thuộc của tin tuyển dụng. \"part-time\" là tính từ ghép nên không thêm \"s\"."},
{t:"Lọc CV cùng Mia",m:"cheer",pr:["📄","🔍","👩"],
 L:[["Mia","We got thirty applications. Where do we start?","Mình nhận được ba mươi hồ sơ. Bắt đầu từ đâu?"],
    ["Cacao","Let's look for customer service experience first.","Mình tìm người có kinh nghiệm chăm sóc khách hàng trước."],
    ["Mia","Good idea. Then we'll pick five to interview.","Hay đó. Sau đó chọn năm người để phỏng vấn."]],
 q:"Bạn nói với Mia là bạn muốn chọn ra các ứng viên có kinh nghiệm chăm sóc khách hàng. Câu nào đúng?",o:["I'd like shortlist candidates with customer service experience.","I want shortlisting candidates with customer service experience on.","I'd like to shortlist candidates with customer service experience."],a:2,e:"\"I'd like to + động từ nguyên mẫu\" là cách nói lịch sự. \"Shortlist\" nghĩa là chọn ra danh sách rút gọn."},
{t:"Phỏng vấn ứng viên tên Nam",m:"happy",pr:["🤝","💬","🪑"],
 L:[["Cacao","Hi Nam, thanks for coming in today.","Chào Nam, cảm ơn bạn đã đến hôm nay."],
    ["Nam","Thank you for having me. I'm excited to be here.","Cảm ơn chị đã mời em. Em rất hào hứng được ở đây."],
    ["Cacao","Let's start with your background.","Mình bắt đầu từ kinh nghiệm của bạn nhé."]],
 q:"Bạn muốn Nam kể về công việc trước đây. Câu nào đúng?",o:["Can you tell me about your previous job?","Can you telling me about your previous job?","Can you tell to me about your job previous?"],a:0,e:"Sau \"Can you\" dùng động từ nguyên mẫu \"tell\". \"your previous job\": tính từ đứng trước danh từ."},
{t:"Cuộc gọi báo offer",m:"proud",pr:["📞","📋","🎉"],
 L:[["Cacao","Hi Nam, it's Cacao. I have good news.","Chào Nam, Cacao đây. Chị có tin vui."],
    ["Nam","Really? I've been hoping to hear from you.","Thật ạ? Em vẫn mong tin của chị."],
    ["Cacao","We'd love to have you on our team.","Bọn chị rất muốn bạn gia nhập nhóm."]],
 q:"Bạn báo Nam rằng shop muốn trao vị trí này cho bạn ấy, bắt đầu vào thứ Hai. Câu nào đúng?",o:["We'd like offering you the position, starting at Monday.","We'd like to offer you the position, starting on Monday.","We like to offer the position you, start in Monday."],a:1,e:"\"offer + người + vị trí\" và \"We'd like to offer\" là cách báo offer lịch sự. Dùng \"on\" với thứ trong tuần."},
{t:"Ngày làm việc đầu tiên",m:"wow",pr:["🏢","🗝️","☕"],
 L:[["Cacao","Welcome, Nam! Let me show you around.","Chào mừng Nam! Để chị dẫn bạn đi xem."],
    ["Nam","Thanks. Where should I put my things?","Cảm ơn chị. Em để đồ ở đâu ạ?"],
    ["Cacao","Here's your desk. Mia will set up your laptop.","Đây là bàn của bạn. Mia sẽ cài laptop cho bạn."]],
 q:"Bạn nói Nam cứ thoải mái hỏi nếu cần giúp. Câu nào đúng?",o:["Feel free asking me if you will need help.","Free feel to ask me when you need a help.","Feel free to ask me if you need help."],a:2,e:"\"Feel free to + động từ nguyên mẫu\" nghĩa là cứ thoải mái làm gì. Sau \"if\" dùng thì hiện tại, không dùng \"will\"."},
{t:"Góp ý khéo nhưng rõ ràng",m:"think",pr:["💬","📦","✍️"],
 L:[["Cacao","Nam, do you have a minute? I'd like to share some feedback.","Nam, bạn có rảnh một chút không? Chị muốn góp ý vài điều."],
    ["Nam","Of course. I want to get better.","Dạ được ạ. Em muốn tiến bộ hơn."],
    ["Leo","Two orders went to the wrong address yesterday.","Hôm qua có hai đơn gửi nhầm địa chỉ."]],
 q:"Bạn khen Nam làm tốt nhưng nhắc bạn ấy kiểm tra lại địa chỉ. Câu nào vừa khéo vừa rõ?",o:["You did a great job, but please double-check the addresses.","You did great job, but please double-checking the address.","You did a great job, but you are careless with addresses."],a:0,e:"Khen trước, dùng \"but please + động từ\" để nêu việc cần sửa. Nói về việc làm, không chê con người."},
{t:"Buổi họp nhóm đầu tiên",m:"cheer",pr:["📅","📊","🪑"],
 L:[["Cacao","Thanks for joining, everyone. This is our first team meeting.","Cảm ơn mọi người đã tham dự. Đây là buổi họp nhóm đầu tiên."],
    ["Leo","I have a quick update on shipping.","Anh có cập nhật nhanh về vận chuyển."],
    ["Nam","Can I share an idea about customer emails?","Em chia sẻ một ý tưởng về email khách hàng được không?"]],
 q:"Bạn mở đầu buổi họp bằng cách đề nghị cả nhóm điểm qua các ưu tiên của tuần này. Câu nào đúng?",o:["Let's going over priority of this week.","Let's go over this week's priorities.","Let's to go over this week priorities."],a:1,e:"\"Let's + động từ nguyên mẫu\" dùng để đề xuất. \"this week's priorities\" dùng sở hữu cách để nói ưu tiên của tuần này."},
{t:"Bữa tối nhóm và ăn mừng",m:"proud",pr:["🍽️","🥂","🎊"],
 L:[["Leo","This place is great. Everything smells good.","Quán này tuyệt thật. Món nào cũng thơm."],
    ["Nam","Thank you for this chance. I'm really happy here.","Cảm ơn mọi người đã cho em cơ hội. Em rất vui khi ở đây."],
    ["Mia","Cacao, say a few words. You built this team.","Cacao, nói vài lời đi. Em đã xây dựng nhóm này."]],
 q:"Bạn nâng ly chúc mừng và chào đón thành viên mới. Câu nào đúng?",o:["Thanks you all. Cheer for our teammate new!","Thank you all. Here to our new teammate!","Thank you all. Here's to our new teammate!"],a:2,e:"\"Here's to + người/việc\" là câu nâng ly quen thuộc. \"new teammate\": tính từ đứng trước danh từ."}
];
const prog=()=>Math.min(S.length,A.state.flags.storyOffice6||0);
const unlocked=()=>(A.state.flags.storyOffice5||0)>=5;
function locked(){
  view().innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end reveal">${Fun.mascot("sleepy",110,"float")}<h1 class="display">Chương 6 chưa mở</h1>
  <p>Hoàn thành 5 cảnh của chương 5 để mở chương 6.</p><div class="gm-row"><a class="btn primary" href="#/story/office5">Về chương 5</a></div></section>`;
}
route(/^\/story\/office6$/, ()=>{
  if(!unlocked()) return locked();
  const v=view(), p=prog();
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="reveal"><div class="eyebrow">Truyện · Chương 6 · ${S.length} cảnh</div><h1 class="display">Cacao tuyển nhân viên đầu tiên</h1>
  <p class="muted">Shop lớn dần và Cacao tuyển nhân viên đầu tiên: viết tin tuyển dụng, lọc CV, phỏng vấn, gọi báo offer, hướng dẫn ngày đầu, góp ý và họp nhóm.</p></section>
  <div class="st-list">${S.map((s,i)=>`<a href="#/story/office6/${i+1}" class="${i>p?"lock":""}">${Fun.mascot(s.m,44)}<div><b>Cảnh ${i+1}: ${esc(s.t)}</b><div class="muted">${i<p?"Đã xong":i===p?"Tiếp theo":"Chưa mở"}</div></div></a>`).join("")}</div>`;
});
route(/^\/story\/office6\/(\d+)$/, n=>{
  if(!unlocked()) return locked();
  const i=Math.max(0,Math.min(S.length-1,(+n||1)-1)), s=S[i], v=view(), p=prog();
  if(i>p){ location.hash="#/story/office6"; return; }
  const who={Cacao:"🐱",Mia:"👩",Leo:"👨",Nam:"🧑"};
  v.innerHTML=`${A.backLink("/story/office6","Danh sách")}<div class="st-dots">${S.map((_,k)=>`<i class="${k<=i?"on":""}"></i>`).join("")}</div>
  <div class="st-scene"><div class="st-props">${s.pr.map(e=>`<span>${e}</span>`).join("")}</div>${Fun.mascot(s.m,110,"float")}<span class="st-who">${[...new Set(s.L.map(l=>l[0]).filter(x=>x!=="Cacao"))].map(x=>who[x]).join("")}</span></div>
  <h2 class="display" style="margin:14px 0 0">Cảnh ${i+1}: ${esc(s.t)}</h2><div class="st-lines" id="stL"></div><div id="stQ" hidden></div>`;
  const L=$("#stL"); let k=0;
  const next=()=>{ if(k>=s.L.length) return showQ(); const l=s.L[k++]; const d=document.createElement("div"); d.className="st-line";
    d.innerHTML=`<b>${who[l[0]]||""} ${esc(l[0])}</b><div class="st-en">${esc(l[1])}</div><div class="st-vi">${esc(l[2])}</div>`;
    d.onclick=()=>Speech.speak(l[1]); L.appendChild(d); if(k<s.L.length) A.later(next,650); else A.later(showQ,700); };
  function showQ(){
    const q=$("#stQ"); if(!q||!q.hidden) return; q.hidden=false;
    const wi=W[i]; let wk=0; const opts=A.shuffle(s.o.map((t,j)=>({t,ok:j===s.a,w:j===s.a?"":wi[wk++]})));
    q.innerHTML=`<div class="st-q">${esc(s.q)}</div><div class="gm-opts">${opts.map((o,j)=>`<button class="gm-opt" data-j="${j}">${esc(o.t)}</button>`).join("")}</div>`;
    $$(".gm-opt",q).forEach(b=>b.onclick=()=>{ const o=opts[+b.dataset.j]; if(!o.ok){ b.classList.add("bad"); Fun.sfx&&Fun.sfx("wrong"); let w=$("#stW"); if(!w){ w=document.createElement("div"); w.id="stW"; w.className="st-fb"; q.appendChild(w); } w.textContent="Chưa đúng: "+o.w; return; }
      $$(".gm-opt",q).forEach(x=>x.disabled=true); b.classList.add("good"); Fun.sfx&&Fun.sfx("right"); Speech.speak(o.t);
      const f=A.state.flags, first=(f.storyOffice6||0)<=i; if(first){ f.storyOffice6=i+1; A.addXP(10); A.save(); }
      const last=i===S.length-1;
      q.insertAdjacentHTML("beforeend",`<div class="st-fb">${esc(s.e)}${first?" +10 XP":""}</div><div class="gm-row"><a class="btn primary" href="#/story/office6${last?"":"/"+(i+2)}">${last?"Hoàn thành chương 6":"Cảnh tiếp theo"}</a></div>`);
      if(last&&first) A.later(()=>A.confetti&&A.confetti(),300); }); }
  A.later(next,300);
});
})();
