/* Cacao English: story "Cacao: shop lên sàn quốc tế · Chương 5", routes /story/office5 and /story/office5/:n */
(function(){
const A=window.App, {route,view,$,$$,esc}=A;
const W=[["Thiếu \"to\" sau \"like\" nên sai cấu trúc; \"at\" không đi với tên sàn, phải dùng \"on\".", "\"like to selling\" sai: sau \"like to\" phải là động từ nguyên mẫu, và \"in\" không đúng với sàn."], ["\"pour/burn\" cần ở dạng \"poured/burns\"; \"during\" không dùng với \"40 hours\" kiểu này, phải là \"for\".", "Câu thừa chủ ngữ \"it\" và thiếu \"s\" ở \"hour\"; gạch đầu dòng nên ngắn và đúng ngữ pháp."], ["\"have\" phải là \"has\" hoặc dùng \"It's\"; \"inch\" cần thêm \"es\" khi số nhiều.", "Sai trật tự: phải là \"four inches wide\", tính từ đứng sau đơn vị."], ["Thiếu trợ động từ \"does\" nên câu hỏi sai ngữ pháp.", "\"How much long\" sai; hỏi thời gian dùng \"How long\" và \"take\" dạng nguyên mẫu."], ["Thiếu \"will\" và \"write\" chia sai; \"on content\" không tự nhiên, phải là \"as the contents\".", "\"I'll writing\" sai vì sau \"I'll\" phải là động từ nguyên mẫu; \"candle handmade\" sai trật tự."], ["\"We meeting\" sai thì; \"on 9 a.m.\" sai giới từ và \"you\" phải là \"your\".", "\"Let's to meet\" thừa \"to\"; \"in\" không đi với giờ cụ thể và \"times\" không cần số nhiều."], ["\"Thank you to\" sai giới từ; phải dùng \"for\" sau \"thank you\".", "\"very much of kindly review\" sai giới từ và \"kindly\" là trạng từ, cần tính từ \"kind\"."], ["\"can't believing\" sai dạng động từ; \"We shipping\" thiếu \"are\"; \"state\" phải là \"states\".", "\"not can\" sai trật tự phủ định; \"ship\" phải là \"shipping\" sau \"We're\"."]];
const S=[
{t:"Quyết định bán ra nước ngoài",m:"think",pr:["🌎","🕯️","💡"],
 L:[["Mia","Your shop is doing well. What's next?","Shop của em đang chạy tốt. Bước tiếp theo là gì?"],
    ["Cacao","I'd like to sell on Amazon and Etsy.","Em muốn bán trên Amazon và Etsy."],
    ["Leo","That's a big step. Are you ready for customers abroad?","Bước đi lớn đấy. Em sẵn sàng cho khách ở nước ngoài chưa?"]],
 q:"Bạn nói mình muốn bán hàng trên Amazon và Etsy. Câu nào đúng?",o:["I'd like to sell on Amazon and Etsy.","I'd like sell at Amazon and Etsy.","I like to selling in Amazon and Etsy."],a:0,e:"\"I'd like to + động từ nguyên mẫu\" là cách nói mong muốn lịch sự. Dùng \"sell on\" với các sàn thương mại điện tử."},
{t:"Viết tiêu đề và gạch đầu dòng",m:"cheer",pr:["📝","🕯️","🔍"],
 L:[["Leo","Start with the title. Keep it clear and short.","Bắt đầu với tiêu đề. Hãy viết rõ ràng và ngắn gọn."],
    ["Cacao","How about: Handmade Soy Candle, Lavender, 8 oz?","Thế này thì sao: Nến đậu nành thủ công, oải hương, 8 oz?"],
    ["Leo","Nice. Now add bullet points for the key features.","Hay đấy. Giờ thêm các gạch đầu dòng cho điểm nổi bật."]],
 q:"Bạn viết một gạch đầu dòng nói nến được đổ bằng tay và cháy sạch. Câu nào đúng?",o:["Hand-poured and burns clean for 40 hours.","Hand-pour and burn clean during 40 hours.","Is hand-poured, it burning cleanly 40 hour."],a:0,e:"Gạch đầu dòng trên sàn thường viết ngắn, dùng \"Hand-poured\" (tính từ ghép) và \"for 40 hours\" để nói khoảng thời gian."},
{t:"Email từ khách Mỹ hỏi kích thước",m:"happy",pr:["📧","📏","🕯️"],
 L:[["Customer","Hi! How big is the large candle jar?","Chào shop! Hũ nến lớn có kích thước bao nhiêu?"],
    ["Customer","I need to know if it fits on my shelf.","Tôi cần biết nó có vừa kệ của tôi không."],
    ["Cacao","It's four inches wide and five inches tall.","Nó rộng bốn inch và cao năm inch ạ."]],
 q:"Bạn trả lời email: hũ rộng bốn inch và cao năm inch. Câu nào đúng?",o:["It's four inches wide and five inches tall.","It have four inch wide and five inch tall.","It's wide four inches and tall five inches."],a:0,e:"Cấu trúc đúng là số + đơn vị + tính từ: \"four inches wide\". Đơn vị số nhiều thêm \"s\" và dùng \"It's\" cho chủ ngữ số ít."},
{t:"Chọn cách vận chuyển quốc tế",m:"think",pr:["✈️","📦","💲"],
 L:[["Leo","For the US, we have two options: standard and express.","Với Mỹ, mình có hai lựa chọn: tiêu chuẩn và hỏa tốc."],
    ["Cacao","How long does standard shipping take?","Giao tiêu chuẩn mất bao lâu?"],
    ["Leo","About two weeks, but it's much cheaper.","Khoảng hai tuần, nhưng rẻ hơn nhiều."]],
 q:"Bạn hỏi bên vận chuyển giao tiêu chuẩn mất bao lâu. Câu nào đúng?",o:["How long does standard shipping take?","How long standard shipping takes?","How much long is standard shipping take?"],a:0,e:"Câu hỏi với \"How long\" cần trợ động từ \"does\", sau đó động từ trở về nguyên mẫu \"take\"."},
{t:"Điền tờ khai hải quan",m:"wow",pr:["🛃","📄","🖊️"],
 L:[["Mia","This is the customs form. Be careful with it.","Đây là tờ khai hải quan. Em điền cẩn thận nhé."],
    ["Cacao","What should I write under contents?","Em nên viết gì ở mục nội dung hàng hóa?"],
    ["Mia","Write what's inside and the real value.","Ghi món hàng bên trong và giá trị thật."]],
 q:"Bạn nói mình sẽ ghi nội dung hàng là một cây nến thủ công. Câu nào đúng?",o:["I'll write one handmade candle as the contents.","I write one handmade candle on content.","I'll writing one candle handmade for contents."],a:0,e:"\"I'll + động từ nguyên mẫu\" diễn tả quyết định ngay lúc nói. \"as the contents\" nghĩa là ghi làm nội dung hàng."},
{t:"Cuộc gọi đêm khuya với đối tác Mỹ",m:"sad",pr:["🌙","📞","🕐"],
 L:[["Partner","Hi Cacao. Sorry, it's morning here in Seattle.","Chào Cacao. Xin lỗi, ở Seattle đang là buổi sáng."],
    ["Cacao","No problem. It's almost midnight for me.","Không sao ạ. Bên em gần nửa đêm rồi."],
    ["Partner","Can we talk about the holiday orders tomorrow?","Mình bàn về đơn hàng mùa lễ vào ngày mai được không?"]],
 q:"Bạn muốn hẹn đối tác họp vào chín giờ sáng mai theo giờ của họ. Câu nào đúng?",o:["Sure. Let's meet at 9 a.m. your time.","Sure. We meeting on 9 a.m. you time.","Sure. Let's to meet in 9 a.m. your times."],a:0,e:"Dùng \"at\" với giờ cụ thể và \"Let's + động từ nguyên mẫu\" để đề nghị. \"your time\" nghĩa là theo giờ của bạn."},
{t:"Đánh giá năm sao đầu tiên",m:"proud",pr:["⭐","💬","🎊"],
 L:[["Customer","Five stars! The candle smells amazing.","Năm sao! Cây nến thơm tuyệt vời."],
    ["Cacao","Thank you so much for the kind review!","Cảm ơn bạn rất nhiều vì đánh giá tốt!"],
    ["Mia","Your first 5-star review in English. Well done!","Đánh giá năm sao đầu tiên bằng tiếng Anh. Giỏi lắm!"]],
 q:"Bạn cảm ơn khách vì đánh giá tốt. Câu nào đúng?",o:["Thank you so much for the kind review!","Thank you so much to the kind review!","Thanks very much of kindly review!"],a:0,e:"\"Thank you for + danh từ\" là cấu trúc đúng, không dùng \"to\" hay \"of\". \"kind review\" nghĩa là đánh giá tử tế."},
{t:"Mùa lễ bận rộn và ăn mừng",m:"cheer",pr:["🎄","🎉","🥂"],
 L:[["Leo","We got two hundred orders this week!","Tuần này mình có hai trăm đơn!"],
    ["Cacao","I can't believe it. We're shipping to ten states.","Em không tin nổi. Mình đang gửi hàng đến mười tiểu bang."],
    ["Mia","You did it. Happy holidays, everyone!","Em làm được rồi. Chúc mừng lễ, mọi người!"]],
 q:"Bạn nói mình không thể tin nổi và đang gửi hàng đến mười tiểu bang. Câu nào đúng?",o:["I can't believe it. We're shipping to ten states.","I can't believing it. We shipping in ten state.","I not can believe. We're ship to ten states."],a:0,e:"\"can't believe\" đi với động từ nguyên mẫu. Thì hiện tại tiếp diễn \"We're shipping to\" diễn tả việc đang diễn ra."}
];
const prog=()=>Math.min(S.length,A.state.flags.storyOffice5||0);
const unlocked=()=>(A.state.flags.storyOffice4||0)>=5;
function locked(){
  view().innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end reveal">${Fun.mascot("sleepy",110,"float")}<h1 class="display">Chương 5 chưa mở</h1>
  <p>Hoàn thành 5 cảnh của chương 4 để mở chương 5.</p><div class="gm-row"><a class="btn primary" href="#/story/office4">Về chương 4</a></div></section>`;
}
route(/^\/story\/office5$/, ()=>{
  if(!unlocked()) return locked();
  const v=view(), p=prog();
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="reveal"><div class="eyebrow">Truyện · Chương 5 · ${S.length} cảnh</div><h1 class="display">Cacao: shop lên sàn quốc tế</h1>
  <p class="muted">Shop đồ thủ công của Cacao mở rộng sang Amazon và Etsy: viết tiêu đề, trả lời khách Mỹ, chọn vận chuyển, điền tờ khai hải quan và đón mùa lễ.</p></section>
  <div class="st-list">${S.map((s,i)=>`<a href="#/story/office5/${i+1}" class="${i>p?"lock":""}">${Fun.mascot(s.m,44)}<div><b>Cảnh ${i+1}: ${esc(s.t)}</b><div class="muted">${i<p?"Đã xong":i===p?"Tiếp theo":"Chưa mở"}</div></div></a>`).join("")}</div>`;
});
route(/^\/story\/office5\/(\d+)$/, n=>{
  if(!unlocked()) return locked();
  const i=Math.max(0,Math.min(S.length-1,(+n||1)-1)), s=S[i], v=view(), p=prog();
  if(i>p){ location.hash="#/story/office5"; return; }
  const who={Cacao:"🐱",Mia:"👩",Leo:"👨",Customer:"🧑",Partner:"🧑‍💼"};
  v.innerHTML=`${A.backLink("/story/office5","Danh sách")}<div class="st-dots">${S.map((_,k)=>`<i class="${k<=i?"on":""}"></i>`).join("")}</div>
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
      const f=A.state.flags, first=(f.storyOffice5||0)<=i; if(first){ f.storyOffice5=i+1; A.addXP(10); A.save(); }
      const last=i===S.length-1;
      q.insertAdjacentHTML("beforeend",`<div class="st-fb">${esc(s.e)}${first?" +10 XP":""}</div><div class="gm-row"><a class="btn primary" href="#/story/office5${last?"":"/"+(i+2)}">${last?"Hoàn thành chương 5":"Cảnh tiếp theo"}</a></div>`);
      if(last&&first) A.later(()=>A.confetti&&A.confetti(),300); }); }
  A.later(next,300);
});
})();
