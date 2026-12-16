/* Cacao English: story "Cacao mở shop riêng · Chương 4", routes /story/office4 and /story/office4/:n */
(function(){
const A=window.App, {route,view,$,$$,esc}=A;
const S=[
{t:"Nghỉ việc, mở shop",m:"proud",pr:["💼","🐾","✨"],
 L:[["Mia","Cacao, I heard you're leaving us. Is it true?","Cacao, chị nghe nói em sắp rời team. Có thật không?"],
    ["Cacao","Yes. I've decided to open my own online shop.","Dạ đúng. Em quyết định mở shop online của riêng mình."],
    ["Mia","That's brave. What will you sell?","Dũng cảm đấy. Em sẽ bán gì?"],
    ["Cacao","Handmade goods, like candles and little cat bags.","Đồ thủ công, như nến thơm và túi nhỏ hình mèo."],
    ["Mia","I'm proud of you. Keep in touch, okay?","Chị tự hào về em. Nhớ giữ liên lạc nhé?"]],
 q:"Bạn nói mình đã quyết định mở shop riêng. Câu nào đúng?",o:["I've decided to open my own shop.","I decided open my own shop.","I've deciding to opening my shop own."],a:0,e:"\"decide to + động từ nguyên mẫu\" là cấu trúc đúng. \"I've decided\" nhấn mạnh quyết định đã có và còn ảnh hưởng đến hiện tại."},
{t:"Chọn tên shop",m:"think",pr:["🏷️","💡","📝"],
 L:[["Leo","So, what's the name of your shop?","Vậy shop của em tên là gì?"],
    ["Cacao","I can't decide. I like Cacao Corner and Paw Made.","Em chưa chọn được. Em thích Cacao Corner và Paw Made."],
    ["Leo","Paw Made is catchy. It sounds like handmade.","Paw Made dễ nhớ đấy. Nghe giống chữ handmade."],
    ["Cacao","You're right! It's short and easy to spell.","Anh nói đúng! Tên ngắn và dễ đánh vần."],
    ["Leo","Then let's check if the name is available.","Vậy mình kiểm tra xem tên này còn trống không."]],
 q:"Bạn đồng ý với Leo và nói tên này ngắn, dễ đánh vần. Câu nào đúng?",o:["You're right! It's short and easy to spell.","You are right! It short and easy for spell.","You right! Is short and easily to spell."],a:0,e:"\"You're right\" là cách đồng ý tự nhiên. Sau \"It's\" dùng tính từ (short, easy), và \"easy to spell\" đi với \"to\"."},
{t:"Gọi cho nhà cung cấp",m:"wow",pr:["📞","🕯️","📦"],
 L:[["Supplier","Hello, Green Wax Supply. How can I help you?","Xin chào, Green Wax Supply đây. Tôi giúp gì được cho bạn?"],
    ["Cacao","Hi, I'm opening a small shop. I'd like to order soy wax.","Chào anh, tôi sắp mở một shop nhỏ. Tôi muốn đặt sáp đậu nành."],
    ["Supplier","Sure. Our minimum order is twenty kilos.","Được ạ. Đơn tối thiểu của chúng tôi là hai mươi ký."],
    ["Cacao","That's a bit much for me. Could you lower it to ten?","Hơi nhiều với tôi. Anh giảm xuống mười được không?"],
    ["Supplier","For a new customer, I can do that.","Với khách mới, tôi làm được."]],
 q:"Bạn muốn nhà cung cấp giảm mức đặt tối thiểu xuống mười ký. Câu nào lịch sự và đúng?",o:["Could you lower it to ten?","Can you lowering it at ten?","You lower it to ten, please now."],a:0,e:"\"Could you + động từ nguyên mẫu?\" là cách nhờ lịch sự. Dùng \"to ten\" để chỉ mức mới."},
{t:"Đăng sản phẩm đầu tiên",m:"cheer",pr:["📸","🕯️","🛍️"],
 L:[["Leo","Your photos look great. Now write the description.","Ảnh của em đẹp đấy. Giờ viết phần mô tả đi."],
    ["Cacao","This candle is made by hand with soy wax.","Cây nến này làm thủ công bằng sáp đậu nành."],
    ["Leo","Add the size and the burning time too.","Thêm kích thước và thời gian cháy nữa."],
    ["Cacao","It burns for about thirty hours.","Nó cháy được khoảng ba mươi giờ."],
    ["Leo","Perfect. Press publish and wait for your first order.","Tuyệt. Bấm đăng và chờ đơn đầu tiên nhé."]],
 q:"Bạn viết mô tả: cây nến được làm thủ công bằng sáp đậu nành. Câu nào đúng?",o:["This candle is made by hand with soy wax.","This candle make by hand from soy wax.","This candle is making hand with soy wax."],a:0,e:"Câu bị động \"is made\" dùng khi nói sản phẩm được làm ra. \"by hand\" là cụm cố định nghĩa là thủ công."},
{t:"Câu hỏi đầu tiên của khách",m:"happy",pr:["💬","🕯️","🚚"],
 L:[["Customer","Hi! Does this candle come in lavender?","Chào shop! Cây nến này có mùi oải hương không?"],
    ["Cacao","Yes, we have lavender, vanilla and orange.","Dạ có, bên mình có oải hương, vani và cam."],
    ["Customer","Great. How long does shipping take?","Tuyệt. Giao hàng mất bao lâu vậy?"],
    ["Cacao","It usually takes two to three days.","Thường mất hai đến ba ngày ạ."],
    ["Customer","Okay, I'll take two lavender ones.","Vậy mình lấy hai cây oải hương nhé."]],
 q:"Khách hỏi thời gian giao hàng. Bạn trả lời hai đến ba ngày. Câu nào đúng?",o:["It usually takes two to three days.","It usually take two until three day.","Usually is taking two to three days."],a:0,e:"\"It takes + thời gian\" dùng để nói việc gì mất bao lâu. Chủ ngữ \"It\" số ít nên động từ là \"takes\"."},
{t:"Đánh giá một sao",m:"sad",pr:["⭐","😟","📦"],
 L:[["Customer","One star. My candle arrived broken.","Một sao. Cây nến của tôi bị vỡ khi nhận."],
    ["Cacao","I'm so sorry to hear that. Could you send me a photo?","Mình rất tiếc khi nghe vậy. Bạn gửi mình một tấm ảnh được không?"],
    ["Customer","Sure. Here it is. The box was crushed.","Được. Đây ạ. Hộp bị đè bẹp."],
    ["Cacao","I'll send you a new one for free.","Mình sẽ gửi bạn một cây mới miễn phí."],
    ["Customer","Thank you. I'll update my review.","Cảm ơn bạn. Mình sẽ sửa lại đánh giá."]],
 q:"Khách phàn nàn hàng bị vỡ. Bạn xin lỗi lịch sự. Câu nào đúng?",o:["I'm so sorry to hear that.","I'm sorry for you hearing it.","Sorry, that is your problem."],a:0,e:"\"I'm so sorry to hear that\" là câu chia sẻ và xin lỗi lịch sự khi khách gặp chuyện không vui. Hai đáp án còn lại sai ngữ pháp hoặc nghe thiếu tôn trọng."},
{t:"Đơn hàng lớn đầu tiên",m:"wow",pr:["🎁","📈","🔔"],
 L:[["Customer","Hello, I run a small hotel. I need fifty candles.","Chào shop, tôi quản lý một khách sạn nhỏ. Tôi cần năm mươi cây nến."],
    ["Cacao","Wow, thank you! When do you need them?","Ôi, cảm ơn anh! Anh cần hàng khi nào?"],
    ["Customer","Before the 20th. Can you make it?","Trước ngày 20. Bạn làm kịp không?"],
    ["Cacao","Yes, I can. I'll have them ready by the 18th.","Dạ được. Em sẽ chuẩn bị xong trước ngày 18."],
    ["Customer","Excellent. I'll pay a deposit today.","Tuyệt. Hôm nay tôi sẽ đặt cọc."]],
 q:"Bạn hứa sẽ chuẩn bị xong hàng trước ngày 18. Câu nào đúng?",o:["I'll have them ready by the 18th.","I have them ready until 18.","I'll to have ready them by 18th."],a:0,e:"\"by + mốc thời gian\" nghĩa là trước hoặc muộn nhất vào lúc đó. \"have them ready\" nghĩa là chuẩn bị xong sẵn."},
{t:"Ăn mừng!",m:"cheer",pr:["🎉","🥂","🐱"],
 L:[["Leo","I heard about the big order. Congratulations!","Anh nghe về đơn lớn rồi. Chúc mừng em!"],
    ["Cacao","Thank you! I couldn't have done it without you.","Cảm ơn anh! Không có anh thì em đã không làm được."],
    ["Mia","Look at you! Your own shop, your own team.","Nhìn em kìa! Shop của riêng em, đội của riêng em."],
    ["Cacao","It's only the beginning. Dinner is on me tonight!","Mới chỉ là bắt đầu thôi. Tối nay em mời cả nhà ăn tối!"],
    ["Leo","Cheers to Paw Made!","Nâng ly vì Paw Made!"]],
 q:"Bạn cảm ơn Leo vì đã giúp. Nói rằng không có anh thì bạn không làm được. Câu nào đúng?",o:["I couldn't have done it without you.","I can't done it without you before.","I didn't could do it without you."],a:0,e:"\"couldn't have done it without you\" là câu cảm ơn rất tự nhiên, dùng để nói thành công nhờ sự giúp đỡ của ai đó."}
];
const prog=()=>Math.min(S.length,A.state.flags.storyOffice4||0);
const unlocked=()=>(A.state.flags.storyOffice3||0)>=5;
function locked(){
  view().innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end reveal">${Fun.mascot("sleepy",110,"float")}<h1 class="display">Chương 4 chưa mở</h1>
  <p>Hoàn thành 5 cảnh của chương 3 để mở chương 4.</p><div class="gm-row"><a class="btn primary" href="#/story/office3">Về chương 3</a></div></section>`;
}
route(/^\/story\/office4$/, ()=>{
  if(!unlocked()) return locked();
  const v=view(), p=prog();
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="reveal"><div class="eyebrow">Truyện · Chương 4 · ${S.length} cảnh</div><h1 class="display">Cacao mở shop riêng</h1>
  <p class="muted">Cacao rời công ty, mở shop đồ thủ công: chọn tên, gọi nhà cung cấp, đăng sản phẩm, trả lời khách và đón đơn lớn đầu tiên.</p></section>
  <div class="st-list">${S.map((s,i)=>`<a href="#/story/office4/${i+1}" class="${i>p?"lock":""}">${Fun.mascot(s.m,44)}<div><b>Cảnh ${i+1}: ${esc(s.t)}</b><div class="muted">${i<p?"Đã xong":i===p?"Tiếp theo":"Chưa mở"}</div></div></a>`).join("")}</div>`;
});
route(/^\/story\/office4\/(\d+)$/, n=>{
  if(!unlocked()) return locked();
  const i=Math.max(0,Math.min(S.length-1,(+n||1)-1)), s=S[i], v=view(), p=prog();
  if(i>p){ location.hash="#/story/office4"; return; }
  const who={Cacao:"🐱",Mia:"👩",Leo:"👨",Customer:"🧑",Supplier:"🧔"};
  v.innerHTML=`${A.backLink("/story/office4","Danh sách")}<div class="st-dots">${S.map((_,k)=>`<i class="${k<=i?"on":""}"></i>`).join("")}</div>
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
      const f=A.state.flags, first=(f.storyOffice4||0)<=i; if(first){ f.storyOffice4=i+1; A.addXP(10); A.save(); }
      const last=i===S.length-1;
      q.insertAdjacentHTML("beforeend",`<div class="st-fb">${esc(s.e)}${first?" +10 XP":""}</div><div class="gm-row"><a class="btn primary" href="#/story/office4${last?"":"/"+(i+2)}">${last?"Hoàn thành chương 4":"Cảnh tiếp theo"}</a></div>`);
      if(last&&first) A.later(()=>A.confetti&&A.confetti(),300); }); }
  A.later(next,300);
});
})();
