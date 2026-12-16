/* Cacao English: story "Cacao xây thương hiệu · Chương 9", routes /story/office9 and /story/office9/:n */
(function(){
const A=window.App, {route,view,$,$$,esc}=A;
const W=[["\"want our brand sounds\" sai: sau \"want + tân ngữ\" phải dùng \"to + động từ\" (\"to sound\").","\"want that our brand sound\" không tự nhiên: dùng \"want + tân ngữ + to-V\"."],["\"Do the logo\" sai: \"logo\" số ít nên dùng \"Does\".","\"Does ... still works\" sai: sau \"Does\" động từ phải ở nguyên mẫu \"work\"."],["\"Could we trying\" sai: sau \"Could we\" phải là động từ nguyên mẫu \"try\".","\"shoot\" là buổi chụp; một bức ảnh là \"shot\"."],["\"you keeping\" sai: sau \"and\" cần mệnh đề đầy đủ \"you'll keep\".","\"you'll keeps\" sai: sau \"will\" động từ giữ nguyên mẫu \"keep\"."],["Giọng điệu đổ lỗi, làm khách thêm giận trong lúc khủng hoảng.","\"Your order ship\" sai: thì tương lai cần \"will ship\"."],["\"Every affected customers\" sai: sau \"every\" danh từ phải ở số ít.","\"will receiving\" sai: sau \"will\" động từ giữ nguyên mẫu \"receive\"."],["\"can't have done\" sai thì: nói về quá khứ nên dùng \"couldn't have done\".","\"couldn't done\" thiếu \"have\": cấu trúc là \"couldn't have + quá khứ phân từ\"."],["\"hardly\" nghĩa là \"hầu như không\"; danh từ cần dùng ở đây là \"hard work\".","\"Thank you about\" sai giới từ: dùng \"thank you for\"."]];
const S=[
{t:"Họp định hướng thương hiệu cùng Mia",m:"think",pr:["🎨","🗒️","🎯"],
 L:[["Mia","Let's start with your brand story. Who are you talking to?","Mình bắt đầu từ câu chuyện thương hiệu. Bạn đang nói với ai?"],
    ["Cacao","Busy adults who want to learn English every day.","Những người lớn bận rộn muốn học tiếng Anh mỗi ngày."],
    ["Mia","Great. Now pick three words for your brand voice.","Tốt. Giờ chọn ba từ cho giọng điệu thương hiệu."]],
 q:"Bạn muốn giọng điệu thương hiệu thân thiện, dễ gần. Câu nào đúng?",o:["We want our brand sounds friendly and approachable.","We want our brand to sound friendly and approachable.","We want that our brand sound friendly and approachable."],a:1,e:"\"Want + tân ngữ + to + động từ\": \"want our brand to sound\"."},
{t:"Chọn logo",m:"happy",pr:["🐱","✏️","🖼️"],
 L:[["Mia","Here are three logo options. Which one feels right?","Đây là ba mẫu logo. Bạn thấy mẫu nào hợp?"],
    ["Cacao","I like the second one. The cat is simple and memorable.","Mình thích mẫu thứ hai. Chú mèo đơn giản và dễ nhớ."],
    ["Mia","Simple works. It'll look sharp on a tiny app icon.","Đơn giản là hiệu quả. Nó sẽ rất gọn trên biểu tượng ứng dụng nhỏ."]],
 q:"Bạn hỏi logo có còn đẹp khi in đen trắng không. Câu nào đúng?",o:["Do the logo still work in black and white?","Does the logo still works in black and white?","Does the logo still work in black and white?"],a:2,e:"\"Logo\" số ít đi với \"Does\", và động từ sau \"Does\" ở nguyên mẫu: \"still work\"."},
{t:"Chụp ảnh sản phẩm cùng Leo",m:"cheer",pr:["📸","💡","📱"],
 L:[["Leo","Hold the phone a little higher. The light is perfect right now.","Cầm điện thoại cao hơn một chút. Ánh sáng đang rất đẹp."],
    ["Cacao","Should I smile, or look at the screen?","Em nên cười hay nhìn vào màn hình?"],
    ["Leo","Look at the screen. It feels more natural.","Nhìn vào màn hình. Trông tự nhiên hơn."]],
 q:"Bạn xin chụp thêm một tấm có logo trong khung hình. Câu nào đúng?",o:["Could we try one more shot with the logo in the frame?","Could we trying one more shot with the logo in the frame?","Could we try one more shoot with the logo in the frame?"],a:0,e:"\"Could we + động từ nguyên mẫu\" để đề nghị lịch sự; một tấm ảnh là \"a shot\"."},
{t:"Thỏa thuận hợp tác với Jess",m:"proud",pr:["🤳","🤝","📈"],
 L:[["Jess","I love your brand. I have about two hundred thousand followers.","Mình thích thương hiệu của bạn. Mình có khoảng hai trăm nghìn người theo dõi."],
    ["Cacao","We'd love to partner with you on a three-month campaign.","Chúng tôi rất muốn hợp tác với bạn trong chiến dịch ba tháng."],
    ["Jess","Sounds good. What would you expect me to post each week?","Nghe ổn đấy. Bạn muốn mình đăng gì mỗi tuần?"]],
 q:"Bạn cam kết chi trả chi phí sản xuất và để Jess toàn quyền sáng tạo. Câu nào đúng?",o:["We'll cover the production costs, and you keeping full creative control.","We'll cover the production costs, and you'll keeps full creative control.","We'll cover the production costs, and you'll keep full creative control."],a:2,e:"Hai mệnh đề nối bằng \"and\" cần đầy đủ: \"you'll keep\" (will + động từ nguyên mẫu)."},
{t:"Khủng hoảng vì giao hàng trễ",m:"wow",pr:["📦","😡","📉"],
 L:[["Mia","Customers are posting angry comments about the late shipment.","Khách đang đăng bình luận giận dữ về đơn giao trễ."],
    ["Leo","Some orders are almost two weeks late. It's trending.","Vài đơn trễ gần hai tuần. Chuyện này đang lan rộng."],
    ["Cacao","Let's own the mistake and say what we're doing about it.","Mình nhận lỗi và nói rõ mình sẽ làm gì."]],
 q:"Bạn trả lời công khai dưới bài đăng. Câu nào đúng và phù hợp nhất?",o:["We apologize for the inconvenience, but it's not our fault.","We're sorry for the delay. Your order will ship by Friday, and we'll refund your shipping.","We're sorry for the delay. Your order ship by Friday, and we'll refund your shipping."],a:1,e:"Xin lỗi thẳng thắn, hứa mốc cụ thể và dùng \"will ship\" giúp lấy lại niềm tin."},
{t:"Quay video xin lỗi khách hàng",m:"sleepy",pr:["🎥","🙏","🛋️"],
 L:[["Leo","We're rolling. Talk to the camera like it's a friend.","Bắt đầu quay. Nói với ống kính như nói với một người bạn."],
    ["Cacao","Hi everyone. We're so sorry your orders arrived late.","Chào mọi người. Chúng tôi rất xin lỗi vì đơn hàng đến trễ."],
    ["Cacao","We let you down, and we're making it right.","Chúng tôi đã làm bạn thất vọng, và chúng tôi đang sửa lại cho đúng."]],
 q:"Bạn hứa tặng mã giảm giá mười phần trăm cho mọi khách bị ảnh hưởng. Câu nào đúng?",o:["Every affected customer will receive a ten percent coupon.","Every affected customers will receive a ten percent coupon.","Every affected customer will receiving a ten percent coupon."],a:0,e:"\"Every\" đi với danh từ số ít, và sau \"will\" là động từ nguyên mẫu: \"will receive\"."},
{t:"Đêm trao giải",m:"cheer",pr:["🏆","🎤","✨"],
 L:[["Host","And the winner of Best Emerging Brand is... Cacao English!","Và người thắng giải Thương hiệu mới nổi xuất sắc là... Cacao English!"],
    ["Cacao","Wow. Thank you so much. This is truly an honor.","Ồ. Cảm ơn rất nhiều. Đây thật sự là vinh dự."],
    ["Mia","You earned it. Your customers love you.","Bạn xứng đáng. Khách hàng rất yêu quý bạn."]],
 q:"Bạn phát biểu rằng không thể có giải này nếu thiếu khách hàng. Câu nào đúng?",o:["We can't have done it without our customers.","We couldn't done it without our customers.","We couldn't have done it without our customers."],a:2,e:"\"Couldn't have + quá khứ phân từ\" nói điều đã không thể xảy ra nếu thiếu ai đó."},
{t:"Cảm ơn cả nhóm",m:"proud",pr:["🥂","👏","💛"],
 L:[["Cacao","I want to thank everyone on this team.","Mình muốn cảm ơn mọi người trong nhóm."],
    ["Leo","We're proud of what we built together.","Chúng ta tự hào về những gì đã cùng xây dựng."],
    ["Mia","Our brand is stronger because of every one of you.","Thương hiệu mạnh hơn nhờ từng người trong các bạn."]],
 q:"Bạn kết thúc bằng lời cảm ơn và lời hẹn cùng phát triển. Câu nào đúng?",o:["Thanks for your hardly work, and let's keep growing together.","Thank you all for your hard work, and let's keep growing together.","Thank you all about your hard work, and let's keep growing together."],a:1,e:"\"Thank you for + danh từ\"; \"hard work\" là sự chăm chỉ, còn \"hardly\" là trạng từ."}
];
const prog=()=>Math.min(S.length,A.state.flags.storyOffice9||0);
const unlocked=()=>(A.state.flags.storyOffice8||0)>=5;
function locked(){
  view().innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end reveal">${Fun.mascot("sleepy",110,"float")}<h1 class="display">Chương 9 chưa mở</h1>
  <p>Hoàn thành 5 cảnh của chương 8 để mở chương 9.</p><div class="gm-row"><a class="btn primary" href="#/story/office7">Về chương 8</a></div></section>`;
}
route(/^\/story\/office9$/, ()=>{
  if(!unlocked()) return locked();
  const v=view(), p=prog();
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="reveal"><div class="eyebrow">Truyện · Chương 9 · ${S.length} cảnh</div><h1 class="display">Cacao xây thương hiệu</h1>
  <p class="muted">Cacao cùng Mia và Leo xây thương hiệu: họp định hướng, chọn logo, chụp ảnh sản phẩm, hợp tác với influencer, xử lý khủng hoảng, quay video xin lỗi, nhận giải thưởng và cảm ơn cả nhóm.</p></section>
  <div class="st-list">${S.map((s,i)=>`<a href="#/story/office9/${i+1}" class="${i>p?"lock":""}">${Fun.mascot(s.m,44)}<div><b>Cảnh ${i+1}: ${esc(s.t)}</b><div class="muted">${i<p?"Đã xong":i===p?"Tiếp theo":"Chưa mở"}</div></div></a>`).join("")}</div>`;
});
route(/^\/story\/office9\/(\d+)$/, n=>{
  if(!unlocked()) return locked();
  const i=Math.max(0,Math.min(S.length-1,(+n||1)-1)), s=S[i], v=view(), p=prog();
  if(i>p){ location.hash="#/story/office9"; return; }
  const who={Cacao:"🐱",Leo:"👨",Mia:"👩",Jess:"🤳",Host:"🎤"};
  v.innerHTML=`${A.backLink("/story/office9","Danh sách")}<div class="st-dots">${S.map((_,k)=>`<i class="${k<=i?"on":""}"></i>`).join("")}</div>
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
      const f=A.state.flags, first=(f.storyOffice9||0)<=i; if(first){ f.storyOffice9=i+1; A.addXP(10); A.save(); }
      const last=i===S.length-1;
      q.insertAdjacentHTML("beforeend",`<div class="st-fb">${esc(s.e)}${first?" +10 XP":""}</div><div class="gm-row"><a class="btn primary" href="#/story/office9${last?"":"/"+(i+2)}">${last?"Hoàn thành chương 9":"Cảnh tiếp theo"}</a></div>`);
      if(last&&first) A.later(()=>A.confetti&&A.confetti(),300); }); }
  A.later(next,300);
});
})();
