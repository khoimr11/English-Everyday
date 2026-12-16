/* Cacao English: story "Cacao đi hội chợ quốc tế · Chương 8", routes /story/office8 and /story/office8/:n */
(function(){
const A=window.App, {route,view,$,$$,esc}=A;
const W=[["Câu hỏi gián tiếp không đảo ngữ: phải là \"where booth 214 is\".","\"Could you telling\" sai: sau \"Could you\" phải là động từ nguyên mẫu \"tell\"."],["\"Could you handing\" sai: sau \"Could you\" phải là động từ nguyên mẫu \"hand\".","\"hand to me\" thừa \"to\" và \"box brochures\" thiếu \"of\"."],["\"they ships\" sai: chủ ngữ số nhiều nên dùng \"ship\".","Thiếu \"are\": bị động phải là \"are made of\"."],["\"If you will order\" sai: mệnh đề \"if\" dùng hiện tại đơn.","\"can offering\" sai: sau \"can\" phải là động từ nguyên mẫu \"offer\"."],["\"do you be\" sai: không dùng \"do\" với \"be\"; cần \"have you been\".","Thiếu đảo ngữ: phải là \"have you been\", không phải \"you have been\"."],["\"I'd like\" đi với \"to + động từ\", không dùng V-ing.","\"how you works\" sai: chủ ngữ \"you\" đi với \"work\"."],["\"nice meet\" sai: thiếu \"to\" (\"nice to meet\").","\"I'm attach\" sai: thì tiếp diễn cần V-ing \"attaching\"."],["Sau \"have\" phải là quá khứ phân từ \"happened\", không phải \"happen\".","\"won't have\" là tương lai; câu này nói về điều đã xảy ra nên cần \"wouldn't have\"."]];
const S=[
{t:"Đến hội chợ ở Las Vegas",m:"wow",pr:["🎰","🏨","🛋️"],
 L:[["Leo","We made it! This hall is huge.","Mình đến rồi! Hội trường này to quá."],
    ["Cacao","More than a thousand exhibitors are here this week.","Hơn một nghìn nhà trưng bày có mặt tuần này."],
    ["Leo","Let's ask the staff where our booth is.","Mình hỏi nhân viên gian hàng của mình ở đâu nhé."]],
 q:"Bạn lịch sự hỏi nhân viên gian hàng 214 ở đâu. Câu nào đúng?",o:["Could you tell me where is booth 214?","Could you tell me where booth 214 is?","Could you telling me where booth 214 is?"],a:1,e:"Trong câu hỏi gián tiếp, trật tự là câu khẳng định: \"where booth 214 is\", không đảo \"is\" lên trước."},
{t:"Dựng gian hàng cùng Leo",m:"cheer",pr:["📦","🪑","💡"],
 L:[["Leo","The panels arrive at noon. Let's start with the sofa.","Các tấm panel đến lúc trưa. Mình bắt đầu với bộ sofa."],
    ["Cacao","I'll hang the banner while you set up the lights.","Em treo banner trong lúc anh lắp đèn."],
    ["Leo","We also need the brochures on the front table.","Mình cũng cần để tờ rơi ở bàn phía trước."]],
 q:"Bạn nhờ Leo đưa hộp tờ rơi. Câu nào đúng?",o:["Could you hand me that box of brochures?","Could you handing me that box of brochures?","Could you hand to me that box brochures?"],a:0,e:"\"Hand someone something\" là đưa cho ai cái gì. \"A box of brochures\" là một hộp tờ rơi."},
{t:"Thuyết trình với ông Rivera",m:"proud",pr:["🤝","📋","🪵"],
 L:[["Mr. Rivera","Hi, I'm Tom Rivera. I buy for a chain of home stores.","Chào, tôi là Tom Rivera. Tôi mua hàng cho một chuỗi cửa hàng đồ gia dụng."],
    ["Cacao","Nice to meet you. Let me show you our new collection.","Rất vui được gặp ông. Để tôi giới thiệu bộ sưu tập mới."],
    ["Mr. Rivera","Go ahead. What makes it different?","Mời cô. Điều gì khiến nó khác biệt?"]],
 q:"Bạn nói sản phẩm làm từ gỗ nguyên khối và giao dạng đóng phẳng. Câu nào đúng?",o:["Our pieces are made from solid wood, and they ships flat.","Our pieces make of solid wood and ship flat.","Our pieces are made of solid wood and ship flat-packed."],a:2,e:"\"Are made of\" là bị động chỉ chất liệu. Chủ ngữ số nhiều \"pieces\" đi với động từ \"ship\"."},
{t:"Xử lý chuyện giá cao",m:"think",pr:["💲","📉","⚖️"],
 L:[["Mr. Rivera","Honestly, your price is higher than I expected.","Nói thật, giá của cô cao hơn tôi nghĩ."],
    ["Mr. Rivera","Another supplier quoted me ten percent less.","Một nhà cung cấp khác báo giá thấp hơn mười phần trăm."],
    ["Cacao","I understand. Quality and delivery matter here too.","Tôi hiểu. Chất lượng và giao hàng cũng rất quan trọng."]],
 q:"Bạn đề nghị giảm 5 phần trăm nếu ông đặt 500 sản phẩm. Câu nào đúng?",o:["If you order 500 units, we can offer a 5 percent discount.","If you will order 500 units, we can offer a 5 percent discount.","If you order 500 units, we can offering a 5 percent discount."],a:0,e:"Câu điều kiện loại 1: \"if\" + hiện tại đơn, mệnh đề chính dùng \"can + động từ nguyên mẫu\"."},
{t:"Trao danh thiếp và trò chuyện",m:"happy",pr:["💼","☕","🗂️"],
 L:[["Cacao","Here's my card. It has my email and cell number.","Đây là danh thiếp của tôi. Có email và số di động."],
    ["Mr. Rivera","Thanks. Is this your first time in Vegas?","Cảm ơn. Đây là lần đầu cô đến Vegas à?"],
    ["Cacao","Yes, it is. The show is amazing.","Vâng, đúng vậy. Hội chợ thật tuyệt."]],
 q:"Bạn hỏi ông Rivera làm trong ngành nội thất bao lâu rồi. Câu nào đúng?",o:["How long do you be in the furniture business?","How long have you been in the furniture business?","How long you have been in the furniture business?"],a:1,e:"Việc kéo dài đến hiện tại dùng hiện tại hoàn thành, và câu hỏi cần đảo: \"have you been\"."},
{t:"Ăn tối với nhà phân phối",m:"cheer",pr:["🍽️","🥩","🍷"],
 L:[["Ms. Duran","Thank you for joining us. The steak here is great.","Cảm ơn bạn đã đến. Món bít tết ở đây rất ngon."],
    ["Cacao","It smells wonderful. I'll have the salmon, please.","Thơm quá. Cho tôi món cá hồi nhé."],
    ["Ms. Duran","We distribute to about two hundred stores in Texas.","Chúng tôi phân phối cho khoảng hai trăm cửa hàng ở Texas."]],
 q:"Bạn nói muốn nghe thêm về cách chị làm việc với thương hiệu mới. Câu nào đúng?",o:["I'd like hearing more about how you work with new brands.","I'd like to hear more about how you works with new brands.","I'd like to hear more about how you work with new brands."],a:2,e:"\"Would like\" đi với \"to + động từ nguyên mẫu\". Chủ ngữ \"you\" dùng động từ \"work\"."},
{t:"Viết email cảm ơn",m:"think",pr:["📧","💻","📎"],
 L:[["Leo","Let's send Mr. Rivera a follow-up email today.","Hôm nay mình gửi ông Rivera email nhắc lại nhé."],
    ["Cacao","Good idea. It keeps the conversation going.","Ý hay. Nó giữ cuộc trao đổi tiếp diễn."],
    ["Leo","Keep it short and mention the samples.","Viết ngắn thôi và nhắc đến hàng mẫu."]],
 q:"Bạn chọn câu mở đầu email lịch sự. Câu nào đúng?",o:["It was nice meet you at the show. I'm attaching our price list.","It was a pleasure meeting you at the show. I'm attaching our price list.","It was a pleasure meeting you at the show. I'm attach our price list."],a:1,e:"\"Nice to meet you\" cần \"to\"; \"I'm attaching\" là thì tiếp diễn quen dùng khi đính kèm file trong email."},
{t:"Chốt đơn và ăn mừng",m:"cheer",pr:["🎉","📝","🥂"],
 L:[["Mr. Rivera","I'd like to place an order for 600 units.","Tôi muốn đặt đơn sáu trăm sản phẩm."],
    ["Cacao","That's wonderful news. Thank you for your trust.","Tin tuyệt vời. Cảm ơn ông đã tin tưởng."],
    ["Leo","We did it! Our first big order in the U.S.!","Mình làm được rồi! Đơn lớn đầu tiên ở Mỹ!"]],
 q:"Bạn nâng ly nói thương vụ này sẽ không thành nếu thiếu cả nhóm. Câu nào đúng?",o:["This deal wouldn't have happen without our team.","This deal won't have happened without our team.","This deal wouldn't have happened without our team."],a:2,e:"\"Wouldn't have + quá khứ phân từ\" nói điều đã không thể xảy ra nếu thiếu ai đó."}
];
const prog=()=>Math.min(S.length,A.state.flags.storyOffice8||0);
const unlocked=()=>(A.state.flags.storyOffice7||0)>=5;
function locked(){
  view().innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end reveal">${Fun.mascot("sleepy",110,"float")}<h1 class="display">Chương 8 chưa mở</h1>
  <p>Hoàn thành 5 cảnh của chương 7 để mở chương 8.</p><div class="gm-row"><a class="btn primary" href="#/story/office7">Về chương 7</a></div></section>`;
}
route(/^\/story\/office8$/, ()=>{
  if(!unlocked()) return locked();
  const v=view(), p=prog();
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="reveal"><div class="eyebrow">Truyện · Chương 8 · ${S.length} cảnh</div><h1 class="display">Cacao đi hội chợ quốc tế</h1>
  <p class="muted">Cacao cùng Leo sang Las Vegas dự hội chợ: dựng gian hàng, thuyết trình với khách mua, xử lý chuyện giá, trao danh thiếp, ăn tối với nhà phân phối, viết email và ăn mừng chốt đơn.</p></section>
  <div class="st-list">${S.map((s,i)=>`<a href="#/story/office8/${i+1}" class="${i>p?"lock":""}">${Fun.mascot(s.m,44)}<div><b>Cảnh ${i+1}: ${esc(s.t)}</b><div class="muted">${i<p?"Đã xong":i===p?"Tiếp theo":"Chưa mở"}</div></div></a>`).join("")}</div>`;
});
route(/^\/story\/office8\/(\d+)$/, n=>{
  if(!unlocked()) return locked();
  const i=Math.max(0,Math.min(S.length-1,(+n||1)-1)), s=S[i], v=view(), p=prog();
  if(i>p){ location.hash="#/story/office8"; return; }
  const who={Cacao:"🐱",Leo:"👨","Mr. Rivera":"👨‍💼","Ms. Duran":"👩‍💼"};
  v.innerHTML=`${A.backLink("/story/office8","Danh sách")}<div class="st-dots">${S.map((_,k)=>`<i class="${k<=i?"on":""}"></i>`).join("")}</div>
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
      const f=A.state.flags, first=(f.storyOffice8||0)<=i; if(first){ f.storyOffice8=i+1; A.addXP(10); A.save(); }
      const last=i===S.length-1;
      q.insertAdjacentHTML("beforeend",`<div class="st-fb">${esc(s.e)}${first?" +10 XP":""}</div><div class="gm-row"><a class="btn primary" href="#/story/office8${last?"":"/"+(i+2)}">${last?"Hoàn thành chương 8":"Cảnh tiếp theo"}</a></div>`);
      if(last&&first) A.later(()=>A.confetti&&A.confetti(),300); }); }
  A.later(next,300);
});
})();
