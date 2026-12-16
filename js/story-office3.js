/* Cacao English: story "Cacao đi làm · Chương 3", routes /story/office3 and /story/office3/:n */
(function(){
const A=window.App, {route,view,$,$$,esc}=A;
const S=[
{t:"Sale lớn cuối năm",m:"wow",pr:["🛒","🔥","📦"],
 L:[["Mia","Our holiday sale starts at midnight. Are we ready?","Đợt sale cuối năm bắt đầu lúc nửa đêm. Mình sẵn sàng chưa?"],
    ["Leo","The stock is counted and the boxes are packed.","Hàng đã kiểm xong và thùng đã đóng sẵn."],
    ["Cacao","I set up the discount codes and checked every price.","Em cài mã giảm giá và kiểm tra lại từng mức giá rồi."],
    ["Mia","Great. Orders will pour in, so stay close to your phone.","Tốt lắm. Đơn sẽ đổ về rất nhiều, nên nhớ để điện thoại ở gần."],
    ["Cacao","Got it. I'll answer messages as fast as I can.","Dạ rõ. Em sẽ trả lời tin nhắn nhanh nhất có thể."],
    ["Leo","Ten, nine, eight... Happy sale, everyone!","Mười, chín, tám... Chúc cả nhà sale thật vui!"]],
 q:"Bạn hứa sẽ trả lời tin nhắn khách thật nhanh. Câu nào đúng?",o:["I'll answer messages as fast as I can.","I will answering message fast as can.","I answer the messages as fast I can."],a:0,e:"\"as fast as I can\" là cấu trúc so sánh bằng quen thuộc, nghĩa là nhanh hết mức có thể. Nhớ đủ hai chữ \"as\"."},
{t:"Video bùng nổ",m:"cheer",pr:["📱","📈","🎬"],
 L:[["Leo","Cacao, look at your phone. Our video just went viral!","Cacao, nhìn điện thoại đi. Video của mình vừa lên xu hướng rồi!"],
    ["Cacao","No way! How many views does it have?","Không thể nào! Được bao nhiêu lượt xem rồi anh?"],
    ["Leo","Over two million, and the comments keep coming.","Hơn hai triệu, và bình luận cứ tăng liên tục."],
    ["Mia","Let's pin a reply and post a follow-up video today.","Mình ghim một câu trả lời và đăng thêm video tiếp nối ngay hôm nay."],
    ["Cacao","I'll write a short script right now.","Em sẽ viết một kịch bản ngắn ngay bây giờ."],
    ["Leo","Keep it simple. People loved how real it felt.","Cứ đơn giản thôi. Mọi người thích vì nó rất chân thật."]],
 q:"Bạn hỏi video có bao nhiêu lượt xem. Câu nào đúng?",o:["How many views does it have?","How much views it have?","How many view does it has?"],a:0,e:"\"views\" đếm được nên dùng \"How many\". Chủ ngữ \"it\" số ít nên đi với \"does ... have\"."},
{t:"Lời cảm ơn từ khách",m:"happy",pr:["💌","📷","🌟"],
 L:[["Mia","Cacao, a customer sent us a message. You should read it.","Cacao, có khách gửi tin nhắn cho shop. Em nên đọc thử."],
    ["Customer","Thank you so much! The camera arrived early and it was packed so carefully.","Cảm ơn shop nhiều lắm! Máy ảnh đến sớm và được đóng gói rất cẩn thận."],
    ["Customer","I'm taking it on my honeymoon next week. You made my day!","Tuần sau mình mang nó đi tuần trăng mật. Shop làm mình vui cả ngày!"],
    ["Cacao","That is so sweet! May I share your message on our page?","Dễ thương quá! Mình chia sẻ tin nhắn của bạn lên trang của shop được không?"],
    ["Customer","Of course. Please say hi to the team for me.","Dĩ nhiên rồi. Nhờ bạn gửi lời chào đến cả team nhé."],
    ["Cacao","I will. Enjoy your trip and take lots of photos!","Mình sẽ gửi. Chúc bạn đi vui và chụp thật nhiều ảnh nhé!"]],
 q:"Bạn xin phép chia sẻ tin nhắn của khách. Câu nào lịch sự và đúng?",o:["May I share your message on our page?","Can I sharing your message in page?","I share your message, okay or not?"],a:0,e:"\"May I + động từ nguyên mẫu?\" là cách xin phép lịch sự. Dùng giới từ \"on\" với trang mạng xã hội."},
{t:"Hướng dẫn bạn thực tập",m:"think",pr:["🧑‍🎓","💻","📝"],
 L:[["Mia","Cacao, this is Jay. He's our new intern. Could you show him around?","Cacao, đây là Jay, bạn thực tập mới của mình. Em dẫn bạn ấy làm quen nhé?"],
    ["Jay","Hi! I'm a little nervous. I've never worked in e-commerce before.","Chào chị! Em hơi hồi hộp. Em chưa từng làm thương mại điện tử bao giờ."],
    ["Cacao","Don't worry. I felt the same way on my first day.","Đừng lo. Chị cũng thấy y như vậy vào ngày đầu tiên."],
    ["Cacao","First, let me show you how we reply to customers.","Đầu tiên, để chị chỉ em cách mình trả lời khách."],
    ["Jay","Is it okay if I take notes?","Em ghi chú lại có được không ạ?"],
    ["Cacao","Of course. And ask me anything. There are no silly questions.","Tất nhiên rồi. Và cứ hỏi chị bất cứ điều gì. Không có câu hỏi ngớ ngẩn đâu."]],
 q:"Bạn muốn chỉ cho Jay cách trả lời khách. Câu nào đúng?",o:["Let me show you how we reply to customers.","Let me showing you how we replying customers.","Let I show to you how reply we customers."],a:0,e:"\"Let me + động từ nguyên mẫu\" nghĩa là để mình làm gì. \"show you how we reply\" giữ trật tự chủ ngữ rồi đến động từ."},
{t:"Buổi đánh giá cuối năm",m:"proud",pr:["📊","🏆","🤝"],
 L:[["Mia","Thanks for coming in. Let's talk about your year.","Cảm ơn em đã đến. Mình cùng nhìn lại một năm của em nhé."],
    ["Mia","Your customer ratings went up, and the team trusts you.","Điểm đánh giá khách hàng của em tăng lên, và cả team đều tin tưởng em."],
    ["Cacao","Thank you. I learned a lot, especially from my mistakes.","Em cảm ơn chị. Em học được nhiều, nhất là từ những lỗi của mình."],
    ["Mia","What would you like to improve next year?","Năm sau em muốn cải thiện điều gì?"],
    ["Cacao","I'd like to lead our video content and train more people.","Em muốn phụ trách nội dung video và đào tạo thêm nhiều bạn."],
    ["Mia","I like that goal. You'll get a raise starting in January.","Chị thích mục tiêu đó. Em sẽ được tăng lương từ tháng Một."],
    ["Cacao","Wow, thank you! I won't let you down.","Ôi, em cảm ơn chị! Em sẽ không làm chị thất vọng đâu."]],
 q:"Sếp hỏi bạn muốn cải thiện gì. Bạn trả lời về mục tiêu. Chọn câu đúng.",o:["I'd like to lead our video content.","I'd like lead our video content.","I like to leading our video content."],a:0,e:"\"I'd like to + động từ nguyên mẫu\" là cách nói mong muốn lịch sự. Đừng quên chữ \"to\"."}
];
const prog=()=>Math.min(S.length,A.state.flags.storyOffice3||0);
const unlocked=()=>(A.state.flags.storyOffice2||0)>=5;
function locked(){
  view().innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end reveal">${Fun.mascot("sleepy",110,"float")}<h1 class="display">Chương 3 chưa mở</h1>
  <p>Hoàn thành 5 cảnh của chương 2 để mở chương 3.</p><div class="gm-row"><a class="btn primary" href="#/story/office2">Về chương 2</a></div></section>`;
}
route(/^\/story\/office3$/, ()=>{
  if(!unlocked()) return locked();
  const v=view(), p=prog();
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="reveal"><div class="eyebrow">Truyện · Chương 3 · 5 cảnh</div><h1 class="display">Cacao đi làm</h1>
  <p class="muted">Cuối năm bận rộn: sale lớn, video bùng nổ, bạn thực tập mới và buổi đánh giá với sếp.</p></section>
  <div class="st-list">${S.map((s,i)=>`<a href="#/story/office3/${i+1}" class="${i>p?"lock":""}">${Fun.mascot(s.m,44)}<div><b>Cảnh ${i+1}: ${esc(s.t)}</b><div class="muted">${i<p?"Đã xong":i===p?"Tiếp theo":"Chưa mở"}</div></div></a>`).join("")}</div>`;
});
route(/^\/story\/office3\/(\d+)$/, n=>{
  if(!unlocked()) return locked();
  const i=Math.max(0,Math.min(S.length-1,(+n||1)-1)), s=S[i], v=view(), p=prog();
  if(i>p){ location.hash="#/story/office3"; return; }
  const who={Cacao:"🐱",Mia:"👩",Leo:"👨",Customer:"🧑",Jay:"🧑‍🎓"};
  v.innerHTML=`${A.backLink("/story/office3","Danh sách")}<div class="st-dots">${S.map((_,k)=>`<i class="${k<=i?"on":""}"></i>`).join("")}</div>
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
      const f=A.state.flags, first=(f.storyOffice3||0)<=i; if(first){ f.storyOffice3=i+1; A.addXP(10); A.save(); }
      const last=i===S.length-1;
      q.insertAdjacentHTML("beforeend",`<div class="st-fb">${esc(s.e)}${first?" +10 XP":""}</div><div class="gm-row"><a class="btn primary" href="#/story/office3${last?"":"/"+(i+2)}">${last?"Hoàn thành chương 3":"Cảnh tiếp theo"}</a></div>`);
      if(last&&first) A.later(()=>A.confetti&&A.confetti(),300); }); }
  A.later(next,300);
});
})();
