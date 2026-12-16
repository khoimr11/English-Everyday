/* Cacao English: story "Cacao gọi vốn & mở showroom · Chương 7", routes /story/office7 and /story/office7/:n */
(function(){
const A=window.App, {route,view,$,$$,esc}=A;
const W=[["\"Let's opening\" sai: sau \"Let's\" phải là động từ nguyên mẫu \"open\".","\"by\" sai giới từ (phải là \"with\") và \"face our customers\" sai trật tự."],["\"was grown\" sai: \"grow\" không dùng bị động trong câu này.","\"grows\" là hiện tại, nhưng \"last year\" cần thì quá khứ \"grew\"."],["\"Could we discussing\" sai: sau \"Could we\" phải là động từ nguyên mẫu \"discuss\".","\"discuss about\" sai: \"discuss\" là ngoại động từ, không cần \"about\"."],["\"look forward to work\" sai: sau \"look forward to\" phải là V-ing (\"working\").","\"I'm excite\" sai (phải là \"excited\") và \"look forward working\" thiếu \"to\"."],["\"putting\" sai sau \"Let's\" và thiếu \"the\" trước \"entrance\".","\"in front the\" thiếu \"of\"; phải là \"in front of the entrance\"."],["\"Let me to know\" thừa \"to\" và \"any question\" nên là số nhiều \"questions\".","Sau \"if\" dùng hiện tại, không dùng \"will have\"."],["\"for customers can\" sai: \"for\" không đi với mệnh đề; cần \"so (that) customers can\".","\"can seeing\" sai: sau \"can\" phải là động từ nguyên mẫu \"see\"."],["\"can't have done\" sai nghĩa: đang nói về việc đã xảy ra nên cần \"couldn't have done\".","\"couldn't have did\" sai: sau \"have\" phải là quá khứ phân từ \"done\"."]];
const S=[
{t:"Làm slide gọi vốn cùng Mia",m:"think",pr:["📊","💻","📝"],
 L:[["Mia","The pitch deck is almost ready. We have ten slides.","Bộ slide gọi vốn gần xong rồi. Mình có mười slide."],
    ["Cacao","Investors have little time. We need a clear story.","Nhà đầu tư có ít thời gian. Mình cần một câu chuyện rõ ràng."],
    ["Mia","Then what should the first slide say?","Vậy slide đầu nên nói gì?"]],
 q:"Bạn đề nghị mở bộ slide bằng vấn đề mà khách hàng đang gặp. Câu nào đúng?",o:["Let's opening the deck with the problem customers face.","Let's open the deck with the problem our customers face.","Let's open the deck by the problem face our customers."],a:1,e:"\"Let's + động từ nguyên mẫu\" dùng để đề xuất. Mở bằng vấn đề của khách hàng là cách kể chuyện gọi vốn rất phổ biến."},
{t:"Gặp nhà đầu tư Ms. Grant",m:"proud",pr:["🏢","🤝","📈"],
 L:[["Ms. Grant","Thanks for coming in. Tell me about your numbers.","Cảm ơn bạn đã đến. Hãy nói về con số của bạn."],
    ["Cacao","We sell in three countries and our customers love us.","Bọn tôi bán ở ba nước và khách hàng rất yêu thích."],
    ["Ms. Grant","That's nice. But how fast are you growing?","Hay đó. Nhưng bạn tăng trưởng nhanh cỡ nào?"]],
 q:"Bạn trả lời Ms. Grant: doanh thu năm ngoái tăng 40 phần trăm. Câu nào đúng?",o:["Our revenue grew 40 percent last year.","Our revenue was grown 40 percent last year.","Our revenue grows 40 percent last year."],a:0,e:"Năm ngoái là quá khứ nên dùng \"grew\". \"Grow\" ở đây là nội động từ, không dùng bị động."},
{t:"Thương lượng điều khoản",m:"think",pr:["💰","📄","⚖️"],
 L:[["Ms. Grant","We can invest five hundred thousand dollars.","Chúng tôi có thể đầu tư năm trăm nghìn đô."],
    ["Ms. Grant","In return, we'd like a twenty percent stake.","Đổi lại, chúng tôi muốn nắm hai mươi phần trăm cổ phần."],
    ["Mia","That's a lot of the company. Let's be careful.","Như vậy là nhiều đó. Mình cẩn thận nhé."]],
 q:"Bạn muốn đề xuất tỷ lệ cổ phần 15 phần trăm thay vì 20. Câu nào lịch sự và đúng?",o:["Could we discussing a 15 percent stake instead?","Could we discuss about a 15 percent stake instead?","Could we discuss a 15 percent stake instead?"],a:2,e:"\"Could we + động từ nguyên mẫu\" là cách đề xuất lịch sự khi thương lượng. \"Discuss\" đi thẳng với tân ngữ, không cần \"about\"."},
{t:"Ký hợp đồng",m:"wow",pr:["✍️","📑","🖊️"],
 L:[["Ms. Grant","We agreed on seventeen percent. Here's the contract.","Hai bên đã chốt mười bảy phần trăm. Đây là hợp đồng."],
    ["Cacao","Let me read the last page once more.","Để tôi đọc lại trang cuối thêm lần nữa."],
    ["Ms. Grant","Take your time. It's a big step.","Cứ từ từ. Đây là bước lớn mà."]],
 q:"Bạn nói mình rất vui khi ký và mong được hợp tác. Câu nào đúng?",o:["I'm excited to sign, and I look forward to work with you.","I'm excited to sign, and I look forward to working with you.","I'm excite to sign, and I look forward working with you."],a:1,e:"Sau \"look forward to\", \"to\" là giới từ nên động từ phải ở dạng V-ing: \"working\"."},
{t:"Thiết kế showroom cùng Leo",m:"cheer",pr:["🛋️","📐","🪴"],
 L:[["Leo","The space is eighty square meters. It's bright.","Mặt bằng tám mươi mét vuông. Rất sáng."],
    ["Cacao","I want customers to touch and try everything.","Em muốn khách được chạm và thử mọi món."],
    ["Leo","Then we need a layout that guides them.","Vậy cần một sơ đồ dẫn đường cho khách."]],
 q:"Bạn đề xuất đặt các món bán chạy nhất gần lối vào. Câu nào đúng?",o:["Let's put the best sellers near the entrance.","Let's putting the best sellers near entrance.","Let's put the best sellers in front the entrance."],a:0,e:"\"Best sellers\" là các món bán chạy nhất. \"Near the entrance\" nghĩa là gần lối vào; \"in front of\" phải có \"of\"."},
{t:"Ngày khai trương",m:"happy",pr:["🎈","🛍️","🎀"],
 L:[["Mia","The doors open in five minutes. Are you ready?","Năm phút nữa mở cửa. Em sẵn sàng chưa?"],
    ["Customer","Hi! This is such a pretty store.","Chào chị! Cửa hàng đẹp quá."],
    ["Cacao","Thank you so much for coming today.","Cảm ơn bạn rất nhiều vì đã đến hôm nay."]],
 q:"Bạn chào khách và nói họ cứ hỏi nếu có thắc mắc. Câu nào đúng?",o:["Welcome! Let me to know if you have any question.","Welcome! Tell me if you will have any questions.","Welcome! Let me know if you have any questions."],a:2,e:"\"Let me know\" không có \"to\". Sau \"if\" dùng hiện tại đơn, và \"any\" đi với danh từ số nhiều."},
{t:"Phỏng vấn báo chí",m:"proud",pr:["🎤","📰","📸"],
 L:[["Reporter","Congratulations on the funding and the new showroom.","Chúc mừng chị đã gọi được vốn và mở showroom."],
    ["Reporter","Many shops stay online. Why did you open a store?","Nhiều shop chỉ bán online. Sao chị mở cửa hàng?"],
    ["Cacao","Good question. Let me explain.","Câu hỏi hay. Để tôi giải thích."]],
 q:"Bạn trả lời: bạn mở showroom để khách có thể xem và chạm vào sản phẩm. Câu nào đúng?",o:["We opened it for customers can see and touch our products.","We opened it so customers can see and touch our products.","We opened it so customers can seeing and touch our products."],a:1,e:"\"So (that) + mệnh đề\" diễn tả mục đích. Sau \"can\" dùng động từ nguyên mẫu: \"see\" và \"touch\"."},
{t:"Tiệc mừng cùng cả nhóm",m:"cheer",pr:["🎉","🍰","🥂"],
 L:[["Leo","We did it! The first day was a success.","Mình làm được rồi! Ngày đầu thành công."],
    ["Mia","Cacao, say a few words for the team.","Cacao, nói vài lời cho cả nhóm đi."],
    ["Ms. Grant","I'm proud to be part of this journey.","Tôi tự hào được đồng hành trong hành trình này."]],
 q:"Bạn cảm ơn cả nhóm: không có mọi người thì bạn đã không làm được. Câu nào đúng?",o:["We couldn't have done this without all of you.","We can't have done this without all of you.","We couldn't have did this without all of you."],a:0,e:"\"Couldn't have + quá khứ phân từ\" nói về điều không thể xảy ra nếu thiếu ai đó. \"Done\" là quá khứ phân từ của \"do\"."}
];
const prog=()=>Math.min(S.length,A.state.flags.storyOffice7||0);
const unlocked=()=>(A.state.flags.storyOffice6||0)>=5;
function locked(){
  view().innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end reveal">${Fun.mascot("sleepy",110,"float")}<h1 class="display">Chương 7 chưa mở</h1>
  <p>Hoàn thành 5 cảnh của chương 6 để mở chương 7.</p><div class="gm-row"><a class="btn primary" href="#/story/office6">Về chương 6</a></div></section>`;
}
route(/^\/story\/office7$/, ()=>{
  if(!unlocked()) return locked();
  const v=view(), p=prog();
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="reveal"><div class="eyebrow">Truyện · Chương 7 · ${S.length} cảnh</div><h1 class="display">Cacao gọi vốn &amp; mở showroom</h1>
  <p class="muted">Shop thủ công lớn dần: Cacao làm slide gọi vốn, gặp nhà đầu tư, thương lượng, ký hợp đồng, thiết kế showroom, khai trương, trả lời báo chí và ăn mừng.</p></section>
  <div class="st-list">${S.map((s,i)=>`<a href="#/story/office7/${i+1}" class="${i>p?"lock":""}">${Fun.mascot(s.m,44)}<div><b>Cảnh ${i+1}: ${esc(s.t)}</b><div class="muted">${i<p?"Đã xong":i===p?"Tiếp theo":"Chưa mở"}</div></div></a>`).join("")}</div>`;
});
route(/^\/story\/office7\/(\d+)$/, n=>{
  if(!unlocked()) return locked();
  const i=Math.max(0,Math.min(S.length-1,(+n||1)-1)), s=S[i], v=view(), p=prog();
  if(i>p){ location.hash="#/story/office7"; return; }
  const who={Cacao:"🐱",Mia:"👩",Leo:"👨","Ms. Grant":"👩‍💼",Reporter:"🎤",Customer:"🛍️"};
  v.innerHTML=`${A.backLink("/story/office7","Danh sách")}<div class="st-dots">${S.map((_,k)=>`<i class="${k<=i?"on":""}"></i>`).join("")}</div>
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
      const f=A.state.flags, first=(f.storyOffice7||0)<=i; if(first){ f.storyOffice7=i+1; A.addXP(10); A.save(); }
      const last=i===S.length-1;
      q.insertAdjacentHTML("beforeend",`<div class="st-fb">${esc(s.e)}${first?" +10 XP":""}</div><div class="gm-row"><a class="btn primary" href="#/story/office7${last?"":"/"+(i+2)}">${last?"Hoàn thành chương 7":"Cảnh tiếp theo"}</a></div>`);
      if(last&&first) A.later(()=>A.confetti&&A.confetti(),300); }); }
  A.later(next,300);
});
})();
