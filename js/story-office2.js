/* Cacao English: story "Cacao đi làm · Chương 2", routes /story/office2 and /story/office2/:n */
(function(){
const A=window.App, {route,view,$,$$,esc}=A;
const S=[
{t:"Buổi livestream đầu tiên",m:"wow",pr:["🎥","🛍️","❤️"],
 L:[["Mia","You're going live in five minutes. Nervous?","Năm phút nữa em lên sóng. Hồi hộp không?"],
    ["Cacao","A little, but I'm ready.","Một chút, nhưng em sẵn sàng rồi."],
    ["Leo","Remember to smile and say hello to everyone.","Nhớ cười và chào mọi người nhé."],
    ["Cacao","Hi everyone! Welcome to our first live sale!","Chào cả nhà! Chào mừng đến buổi livestream bán hàng đầu tiên của shop!"]],
 q:"Bạn mở đầu buổi livestream. Câu nào nghe tự nhiên nhất?",o:["Welcome to our first live sale!","Welcome you to live sale first!","I welcome for everyone sale."],a:0,e:"\"Welcome to + danh từ\" là cách chào đón quen thuộc. Thứ tự đúng: our first live sale."},
{t:"Vị khách khó tính",m:"worried",pr:["😠","📦","💬"],
 L:[["Customer","The lens I received is scratched. This is unacceptable.","Ống kính tôi nhận được bị xước. Thế này thì không chấp nhận được."],
    ["Cacao","I'm sorry to hear that. Could you send me a photo?","Mình rất tiếc khi nghe vậy. Bạn gửi giúp mình một tấm ảnh được không?"],
    ["Customer","Fine. I want a replacement or a refund.","Được. Tôi muốn đổi hàng hoặc hoàn tiền."],
    ["Cacao","Of course. I'll take care of it right away.","Dạ được. Mình sẽ xử lý ngay."]],
 q:"Khách đang bực. Bạn muốn nhờ họ gửi ảnh một cách lịch sự. Chọn câu đúng.",o:["Could you send me a photo?","You send me photo now.","Can you sending photo?"],a:0,e:"\"Could you + động từ nguyên mẫu?\" là cách nhờ vả lịch sự, rất hợp khi khách đang không vui."},
{t:"Nhà cung cấp giao trễ",m:"think",pr:["🏭","📅","📞"],
 L:[["Leo","The supplier called. The new shipment will be late.","Nhà cung cấp vừa gọi. Lô hàng mới sẽ đến trễ."],
    ["Cacao","How late? Do we know the new date?","Trễ bao lâu ạ? Mình có biết ngày mới không?"],
    ["Leo","About five days. They had a problem at the port.","Khoảng năm ngày. Họ gặp sự cố ở cảng."],
    ["Cacao","Let's update the customers so nobody is surprised.","Mình thông báo cho khách để không ai bị bất ngờ nhé."]],
 q:"Bạn muốn hỏi ngày giao mới. Câu nào đúng?",o:["Do we know the new date?","Do we knowing new date?","We know the date new?"],a:0,e:"Câu hỏi Yes/No: Do + chủ ngữ + động từ nguyên mẫu. Tính từ \"new\" đứng trước danh từ \"date\"."},
{t:"Một lỗi của cả team",m:"sad",pr:["⚠️","🧾","🙇"],
 L:[["Mia","We sent the wrong color to a customer yesterday.","Hôm qua team gửi nhầm màu cho một khách."],
    ["Cacao","That was my mistake. I didn't double-check the order.","Đó là lỗi của em. Em đã không kiểm tra lại đơn."],
    ["Mia","Thanks for being honest. How can we fix it?","Cảm ơn em đã thẳng thắn. Mình sửa thế nào đây?"],
    ["Cacao","I'll apologize and ship the right one today.","Em sẽ xin lỗi khách và gửi đúng màu ngay hôm nay."]],
 q:"Bạn nhận trách nhiệm về lỗi. Câu nào phù hợp?",o:["That was my mistake.","That is not me fault.","The mistake is yours."],a:0,e:"\"That was my mistake.\" nhận lỗi gọn và chân thành. Lưu ý \"my\" (không phải \"me\") đứng trước danh từ."},
{t:"Tiệc thăng chức nhỏ",m:"proud",pr:["🎂","🥂","🎈"],
 L:[["Mia","Congratulations, Cacao! You're our new Customer Care Lead.","Chúc mừng em, Cacao! Em là trưởng nhóm chăm sóc khách hàng mới của shop."],
    ["Cacao","Wow, thank you so much! I didn't expect this.","Ôi, em cảm ơn chị nhiều! Em không ngờ luôn."],
    ["Leo","You earned it. Let's cut the cake!","Em xứng đáng mà. Cắt bánh thôi!"],
    ["Cacao","I couldn't do it without this team.","Không có cả team thì em không làm được."]],
 q:"Bạn được chúc mừng thăng chức. Đáp lại thế nào cho hay?",o:["Thank you so much!","Thanks you very much for.","Congratulations to me."],a:0,e:"\"Thank you so much!\" ấm áp và tự nhiên. Không thêm \"for\" nếu phía sau không có gì."}
];
const prog=()=>Math.min(S.length,A.state.flags.storyOffice2||0);
const unlocked=()=>(A.state.flags.storyOffice||0)>=5;
function locked(){
  view().innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end reveal">${Fun.mascot("sleepy",110,"float")}<h1 class="display">Chương 2 chưa mở</h1>
  <p>Hoàn thành 5 cảnh của chương 1 để mở chương 2.</p><div class="gm-row"><a class="btn primary" href="#/story/office">Về chương 1</a></div></section>`;
}
route(/^\/story\/office2$/, ()=>{
  if(!unlocked()) return locked();
  const v=view(), p=prog();
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="reveal"><div class="eyebrow">Truyện · Chương 2 · 5 cảnh</div><h1 class="display">Cacao đi làm</h1>
  <p class="muted">Tháng thứ hai của Cacao: livestream, khách khó tính, hàng về trễ và một bất ngờ vui.</p></section>
  <div class="st-list">${S.map((s,i)=>`<a href="#/story/office2/${i+1}" class="${i>p?"lock":""}">${Fun.mascot(s.m,44)}<div><b>Cảnh ${i+1}: ${esc(s.t)}</b><div class="muted">${i<p?"Đã xong":i===p?"Tiếp theo":"Chưa mở"}</div></div></a>`).join("")}</div>`;
});
route(/^\/story\/office2\/(\d+)$/, n=>{
  if(!unlocked()) return locked();
  const i=Math.max(0,Math.min(S.length-1,(+n||1)-1)), s=S[i], v=view(), p=prog();
  if(i>p){ location.hash="#/story/office2"; return; }
  const who={Cacao:"🐱",Mia:"👩",Leo:"👨",Customer:"🧑"};
  v.innerHTML=`${A.backLink("/story/office2","Danh sách")}<div class="st-dots">${S.map((_,k)=>`<i class="${k<=i?"on":""}"></i>`).join("")}</div>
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
      const f=A.state.flags, first=(f.storyOffice2||0)<=i; if(first){ f.storyOffice2=i+1; A.addXP(10); A.save(); }
      const last=i===S.length-1;
      q.insertAdjacentHTML("beforeend",`<div class="st-fb">${esc(s.e)}${first?" +10 XP":""}</div><div class="gm-row"><a class="btn primary" href="#/story/office2${last?"":"/"+(i+2)}">${last?"Hoàn thành chương 2":"Cảnh tiếp theo"}</a></div>`);
      if(last&&first) A.later(()=>A.confetti&&A.confetti(),300); }); }
  A.later(next,300);
});
})();
