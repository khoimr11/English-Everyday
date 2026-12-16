/* Cacao English: story "Cacao 1 năm nhìn lại · Chương 10 (finale)", routes /story/office10 and /story/office10/:n */
(function(){
const A=window.App, {route,view,$,$$,esc}=A;
const W=[["\"mean\" sai chia động từ: chủ ngữ \"It\" số ít nên dùng \"means\".","\"what you remembered\" sai liên từ: sau \"means a lot\" dùng \"that\"."],["\"can't\" là thì hiện tại; \"A year ago\" cần quá khứ \"couldn't\".","\"couldn't to speak\" sai: sau \"couldn't\" là động từ nguyên mẫu không có \"to\"."],["\"for believe\" sai: sau giới từ \"for\" động từ phải ở dạng V-ing.","\"to believing\" sai giới từ: cụm đúng là \"thank you for\"."],["\"Don't afraid\" thiếu \"be\": mệnh lệnh phủ định là \"Don't be afraid\".","\"Not be afraid\" sai: mệnh lệnh phủ định dùng \"Don't\" chứ không dùng \"Not\"."],["\"I learned ... since\" chưa đúng: \"since\" nói đến mốc từ quá khứ đến nay nên dùng hiện tại hoàn thành.","\"I've learn\" thiếu phân từ: phải là \"I've learned\"."],["\"you proud\" thiếu động từ \"be\": cần \"you'll be proud\".","\"you'll being\" sai: sau \"will\" dùng \"be\", không dùng \"being\"."],["\"for you stayed\" sai: sau giới từ \"for\" không đi với mệnh đề quá khứ; dùng \"that you stayed\".","\"you staying\" thiếu trợ động từ nên cả câu không hoàn chỉnh."],["\"Keep practice\" sai: sau \"keep\" động từ ở dạng V-ing (\"practicing\").","\"Keeping practice\" và \"you will goes\" đều sai: \"will\" đi với động từ nguyên mẫu \"go\"."]];
const S=[
{t:"Chiếc bánh kỷ niệm bất ngờ",m:"cheer",pr:["🎂","🎈","🎉"],
 L:[["Mia","Surprise! Happy one-year anniversary, Cacao!","Bất ngờ chưa! Chúc mừng kỷ niệm một năm, Cacao!"],
    ["Leo","We wanted to bake the cake ourselves, but we bought it.","Bọn mình định tự nướng bánh, nhưng cuối cùng lại mua."],
    ["Cacao","I can't believe it's been a whole year already.","Mình không tin đã trọn một năm rồi."]],
 q:"Bạn nói mình rất xúc động vì cả nhóm nhớ ngày này. Câu nào đúng?",o:["It mean a lot that you all remembered.","It means a lot that you all remembered.","It means a lot what you all remembered."],a:1,e:"\"It means a lot that + mệnh đề\": \"It means a lot that you all remembered.\""},
{t:"Nhớ lại ngày đầu đi làm",m:"think",pr:["🏢","🗝️","☕"],
 L:[["Cacao","I remember my first day. I was so nervous.","Mình nhớ ngày đầu tiên. Mình đã rất hồi hộp."],
    ["Leo","You asked where the coffee machine was three times.","Bạn hỏi máy pha cà phê ở đâu tới ba lần."],
    ["Mia","And look at you now. You've come a long way.","Nhìn bạn bây giờ xem. Bạn đã tiến một chặng đường dài."]],
 q:"Bạn nói một năm trước mình chưa thể nói tiếng Anh tự tin. Câu nào đúng?",o:["A year ago, I couldn't speak English with confidence.","A year ago, I can't speak English with confidence.","A year ago, I couldn't to speak English with confidence."],a:0,e:"\"A year ago\" đi với quá khứ; sau \"couldn't\" là động từ nguyên mẫu: \"couldn't speak\"."},
{t:"Cuộc gọi từ sếp cũ",m:"proud",pr:["📞","👔","💬"],
 L:[["Boss","Cacao, it's Mr. Hart. I heard it's your anniversary.","Cacao, tôi là ông Hart đây. Tôi nghe nói hôm nay là ngày kỷ niệm của bạn."],
    ["Cacao","Mr. Hart! It's so good to hear from you.","Ông Hart! Thật vui khi nhận được tin từ ông."],
    ["Boss","Congratulations. I'm proud of how far you've come.","Chúc mừng bạn. Tôi tự hào về chặng đường bạn đã đi."]],
 q:"Bạn cảm ơn sếp cũ vì đã tin bạn từ đầu. Câu nào đúng?",o:["Thank you for believe in me from the start.","Thank you to believing in me from the start.","Thank you for believing in me from the start."],a:2,e:"Sau giới từ \"for\" dùng V-ing: \"Thank you for believing in me\"."},
{t:"Hướng dẫn thực tập sinh Bao",m:"happy",pr:["🎒","📝","🙂"],
 L:[["Bao","Hi, I'm Bao. It's my first day, and I'm really nervous.","Chào chị, em là Bao. Hôm nay là ngày đầu của em và em rất hồi hộp."],
    ["Cacao","Don't worry. I felt the same way a year ago.","Đừng lo. Một năm trước chị cũng thấy y như vậy."],
    ["Bao","Really? You seem so confident now.","Thật ạ? Bây giờ chị trông rất tự tin."]],
 q:"Bạn khuyên Bao cứ mạnh dạn đặt câu hỏi. Câu nào đúng?",o:["Don't be afraid to ask questions. Everyone does.","Don't afraid to ask questions. Everyone does.","Not be afraid to ask questions. Everyone does."],a:0,e:"Mệnh lệnh phủ định: \"Don't be afraid to + động từ\"."},
{t:"Phát biểu tại buổi tiệc",m:"cheer",pr:["🎤","🥂","🎊"],
 L:[["Cacao","Thank you all for coming tonight.","Cảm ơn mọi người đã đến tối nay."],
    ["Mia","Tell us what this year taught you.","Kể cho bọn mình nghe năm nay dạy bạn điều gì."],
    ["Cacao","It taught me that small steps add up.","Nó dạy mình rằng những bước nhỏ sẽ cộng dồn lại."]],
 q:"Bạn nói từ khi vào nhóm, bạn đã học được rất nhiều. Câu nào đúng?",o:["I learned so much since I joined this team.","I've learned so much since I joined this team.","I've learn so much since I joined this team."],a:1,e:"\"Since + mốc quá khứ\" đi với hiện tại hoàn thành: \"I've learned\"."},
{t:"Lá thư gửi chính mình tương lai",m:"sleepy",pr:["✉️","🖋️","🕯️"],
 L:[["Cacao","Dear future me, I hope you're still learning.","Gửi mình của tương lai, mong bạn vẫn đang học."],
    ["Cacao","Don't forget how nervous you were on day one.","Đừng quên bạn đã hồi hộp thế nào vào ngày đầu."],
    ["Cacao","Keep being kind, and keep being curious.","Hãy luôn tử tế và luôn tò mò."]],
 q:"Bạn viết rằng hy vọng năm sau mình sẽ tự hào về bản thân. Câu nào đúng?",o:["I hope that next year you proud of yourself.","I hope that next year you'll being proud of yourself.","I hope that next year you'll be proud of yourself."],a:2,e:"Sau \"will\" dùng \"be\": \"you'll be proud of yourself\"."},
{t:"Video từ khách hàng thân thiết",m:"wow",pr:["📱","🎬","💌"],
 L:[["Ann","Hi Cacao! Your lessons helped me get a promotion.","Chào Cacao! Bài học của bạn giúp mình được thăng chức."],
    ["Sam","I practice with you every morning before work.","Sáng nào mình cũng luyện với bạn trước giờ làm."],
    ["Cacao","This makes my heart so full. Thank you both.","Điều này làm mình rất hạnh phúc. Cảm ơn cả hai."]],
 q:"Bạn nói mình biết ơn vì khách hàng đã gắn bó cả năm qua. Câu nào đúng?",o:["I'm so grateful for you stayed with us.","I'm so grateful that you stayed with us.","I'm so grateful that you staying with us."],a:1,e:"\"Grateful that + mệnh đề\": \"I'm so grateful that you stayed with us.\""},
{t:"Lời tạm biệt gửi người học",m:"proud",pr:["🌟","📖","💛"],
 L:[["Cacao","We've reached the end of our story together.","Chúng ta đã đến cuối câu chuyện cùng nhau."],
    ["Cacao","You showed up every day, and that's what matters.","Bạn có mặt mỗi ngày, và điều đó mới quan trọng."],
    ["Cacao","I'll always be here whenever you want to practice.","Mình sẽ luôn ở đây mỗi khi bạn muốn luyện tập."]],
 q:"Cacao dặn người học hãy tiếp tục luyện tập mỗi ngày. Câu nào đúng?",o:["Keep practice every day, and you'll go far.","Keeping practice every day, and you will goes far.","Keep practicing every day, and you'll go far."],a:2,e:"\"Keep + V-ing\" và \"will + động từ nguyên mẫu\": \"Keep practicing... you'll go far.\""}
];
const prog=()=>Math.min(S.length,A.state.flags.storyOffice10||0);
const unlocked=()=>(A.state.flags.storyOffice9||0)>=5;
function locked(){
  view().innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${Fun.mascot("sleepy",110,"float")}<h1 class="display">Chương 10 chưa mở</h1>
  <p>Hoàn thành 5 cảnh của chương 9 để mở chương 10.</p><div class="gm-row"><a class="btn primary" href="#/story/office9">Về chương 9</a></div></section>`;
}
function endCard(){
  const f=A.state.flags, tot=[5,5,5,8,8,8,8,8,8,8], keys=["storyOffice","storyOffice2","storyOffice3","storyOffice4","storyOffice5","storyOffice6","storyOffice7","storyOffice8","storyOffice9","storyOffice10"];
  const done=keys.filter((k,j)=>(f[k]||0)>=tot[j]).length;
  view().innerHTML=`<section class="glass gm-end" id="stEnd">${Fun.mascot?Fun.mascot("cheer",120,"float"):""}<h1 class="display">Bạn đã hoàn thành cả 10 chương!</h1>
  <p>Cảm ơn bạn đã đồng hành cùng Cacao suốt một năm qua. Mỗi ngày bạn mở ứng dụng, Cacao đều thấy vui. Tiếng Anh của bạn đã tiến bộ nhiều rồi, cứ giữ nhịp này nhé.</p>
  <p class="muted">Số chương đã hoàn thành: <b>${done}/10</b></p><div class="gm-row"><a class="btn primary" href="#/train">Về trang luyện tập</a></div></section>`;
  A.later(()=>A.confetti&&A.confetti(),200);
}
route(/^\/story\/office10$/, ()=>{
  if(!unlocked()) return locked();
  const v=view(), p=prog();
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="reveal"><div class="eyebrow">Truyện · Chương 10 · ${S.length} cảnh</div><h1 class="display">Cacao 1 năm nhìn lại</h1>
  <p class="muted">Cacao cùng cả nhóm nhìn lại một năm: tiệc kỷ niệm, ngày đầu đi làm, cuộc gọi từ sếp cũ, hướng dẫn Bao, phát biểu, thư gửi tương lai, video khách hàng và lời tạm biệt.</p></section>
  <div class="st-list">${S.map((s,i)=>`<a href="#/story/office10/${i+1}" class="${i>p?"lock":""}">${Fun.mascot(s.m,44)}<div><b>Cảnh ${i+1}: ${esc(s.t)}</b><div class="muted">${i<p?"Đã xong":i===p?"Tiếp theo":"Chưa mở"}</div></div></a>`).join("")}</div>`;
});
route(/^\/story\/office10\/(\d+)$/, n=>{
  if(!unlocked()) return locked();
  const i=Math.max(0,Math.min(S.length-1,(+n||1)-1)), s=S[i], v=view(), p=prog();
  if(i>p){ location.hash="#/story/office10"; return; }
  const who={Cacao:"🐱",Leo:"👨",Mia:"👩",Boss:"👔",Bao:"🧑‍🎓",Ann:"👩‍💼",Sam:"🧑‍💻"};
  v.innerHTML=`${A.backLink("/story/office10","Danh sách")}<div class="st-dots">${S.map((_,k)=>`<i class="${k<=i?"on":""}"></i>`).join("")}</div>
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
      const f=A.state.flags, first=(f.storyOffice10||0)<=i; if(first){ f.storyOffice10=i+1; A.addXP(10); A.save(); }
      const last=i===S.length-1;
      q.insertAdjacentHTML("beforeend",`<div class="st-fb">${esc(s.e)}${first?" +10 XP":""}</div><div class="gm-row">${last?`<button class="btn primary" id="stFin">Xem lời kết</button>`:`<a class="btn primary" href="#/story/office10/${i+2}">Cảnh tiếp theo</a>`}</div>`);
      if(last){ $("#stFin").onclick=endCard; } }); }
  A.later(next,300);
});
})();
