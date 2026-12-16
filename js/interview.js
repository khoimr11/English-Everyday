/* Cacao English: "Phỏng vấn xin việc", routes /interview and /interview/:role */
(function(){
if(!document.querySelector("link[href*=\"interview.css\"]")){const l=document.createElement("link");l.rel="stylesheet";l.href="css/interview.css";document.head.appendChild(l);}
const A=window.App, {route,view,$,$$,esc}=A;
/* each Q: [question, vi, strong, okay, weak, why(vi), tip(vi)] */
const R={
ecom:{n:"E-commerce Executive",ic:"🛒",d:"Vận hành gian hàng Shopee, Amazon: quảng cáo, tồn kho, KPI doanh số.",Q:[
["Could you tell me a little about yourself?","Bạn hãy giới thiệu đôi nét về bản thân.",
 "I have three years of experience in e-commerce, mostly managing online stores on marketplaces. I enjoy turning data into better listings and higher sales.",
 "I am a person who works in online shopping. I did many things in my last job and I like it.",
 "My name is Lan. I am twenty-five years old. I like music and sleeping.",
 "Câu mạnh nêu số năm kinh nghiệm, lĩnh vực và điểm mạnh liên quan đến công việc. Câu yếu chỉ nói chuyện cá nhân, không liên quan vị trí.",
 "Công thức: hiện tại, kinh nghiệm, vì sao hợp vị trí. Giữ dưới 30 giây."],
["What would you say is your greatest strength?","Điểm mạnh lớn nhất của bạn là gì?",
 "I'm very detail-oriented. For example, I once found a pricing error that would have cost us about two thousand dollars.",
 "I think my strength is that I work hard and I am careful in my work.",
 "I am good at everything, so I have no special strength.",
 "Câu mạnh nêu điểm mạnh kèm ví dụ cụ thể. Câu yếu quá chung chung, còn \"good at everything\" nghe thiếu tự nhận thức.",
 "Luôn đi kèm một ví dụ thật, tốt nhất có con số."],
["What is your biggest weakness?","Điểm yếu lớn nhất của bạn là gì?",
 "I used to take on too many tasks at once. Now I plan my week with a priority list, and it has really helped me meet deadlines.",
 "Sometimes I am a little slow because I check my work many times.",
 "I don't have any weakness. I am perfect for this job.",
 "Nhà tuyển dụng muốn thấy bạn biết mình yếu gì và đang cải thiện ra sao. Nói mình không có điểm yếu là mất điểm.",
 "Chọn điểm yếu thật nhưng không quá nghiêm trọng, rồi nói cách bạn khắc phục."],
["How would you improve a product listing that gets many views but few sales?","Bạn sẽ cải thiện sản phẩm có nhiều lượt xem nhưng ít đơn như thế nào?",
 "First, I'd check the price against competitors. Then I'd improve the main image, rewrite the title and bullet points, and add reviews or a small promotion to boost conversion.",
 "I would change the photos and maybe lower the price to get more sales.",
 "I would wait. Maybe customers will buy it later.",
 "Câu mạnh có quy trình rõ: giá, hình, nội dung, đánh giá. Câu trung bình đúng hướng nhưng ít bước. Câu yếu là bị động.",
 "Với câu hỏi chuyên môn, hãy nói theo từng bước: First, Then, Finally."],
["Where do you see yourself in the next five years?","Bạn thấy mình ở đâu trong năm năm tới?",
 "I hope to grow into a senior role, maybe leading a small team, and to build strong skills in advertising and data analysis along the way.",
 "I want to have a good job and a better salary in the future.",
 "I don't know. I never think about the future.",
 "Câu mạnh cho thấy định hướng gắn với công ty. Câu trung bình chỉ nói về lương. Câu yếu cho thấy thiếu mục tiêu.",
 "Nói về kỹ năng và vai trò bạn muốn phát triển, không chỉ tiền."],
["Do you have any questions for us?","Bạn có câu hỏi nào cho chúng tôi không?",
 "Yes, I do. What would success look like in this role during the first three months?",
 "Yes. How many days off do I get each year?",
 "No, I have nothing to ask. Please call me later.",
 "Hỏi về kỳ vọng công việc cho thấy bạn nghiêm túc. Hỏi ngay về ngày nghỉ sẽ hơi sớm. Không hỏi gì thì có vẻ thiếu quan tâm.",
 "Chuẩn bị sẵn 2 câu hỏi về team, mục tiêu hoặc cách đo hiệu quả."]]},
sales:{n:"Sales Executive",ic:"🤝",d:"Tư vấn, chốt đơn, chăm sóc khách và đạt chỉ tiêu doanh số.",Q:[
["Tell me about yourself.","Hãy giới thiệu về bản thân.",
 "I've worked in retail sales for four years. I enjoy talking to customers, understanding what they need, and helping them find the right product.",
 "I work in sales. I talk with customers every day and I try to sell many things.",
 "I am here because I need a job. Any job is okay for me.",
 "Câu mạnh cho thấy kinh nghiệm và thái độ với khách hàng. Câu yếu nghe như bạn không quan tâm vị trí này.",
 "Nhấn vào điều khách hàng nhận được từ bạn, không chỉ việc bạn bán gì."],
["What is your greatest strength as a salesperson?","Điểm mạnh lớn nhất của bạn khi làm sale là gì?",
 "I'm a good listener. I ask questions first, so I can recommend what really fits the customer. That's helped me reach my target for six months in a row.",
 "I can talk a lot and I am not afraid of customers.",
 "I always make the customer buy something, even if they don't need it.",
 "Sale giỏi biết lắng nghe và tư vấn đúng nhu cầu. Ép khách mua thứ họ không cần là cách làm sai.",
 "Nhà tuyển dụng thích kết quả đo được, ví dụ đạt target mấy tháng liên tiếp."],
["Tell me about a time you handled a difficult customer.","Hãy kể về lần bạn xử lý một khách hàng khó tính.",
 "A customer was upset about a late delivery. I apologized, listened to the whole problem, and offered a discount on the next order. He ended up staying with us.",
 "Once a customer was angry. I tried to calm him down and then he left.",
 "I told the customer he was wrong and asked him to leave the store.",
 "Câu mạnh có đủ tình huống, hành động và kết quả. Câu trung bình thiếu giải pháp. Câu yếu là cách ứng xử không chuyên nghiệp.",
 "Dùng khung S-A-R: Situation, Action, Result."],
["How do you handle a tight sales deadline?","Bạn xử lý hạn chót doanh số gấp như thế nào?",
 "I focus on the most promising leads first and follow up with them quickly. I also tell my manager early if I need extra support.",
 "I work longer hours until I finish everything.",
 "I don't like deadlines, so I usually ignore them.",
 "Câu mạnh biết ưu tiên và giao tiếp sớm với quản lý. Chỉ tăng ca thì chưa thông minh. Phớt lờ hạn chót là điều tối kỵ.",
 "Cụm hay dùng: prioritize, follow up, communicate early."],
["What are your salary expectations?","Bạn mong muốn mức lương bao nhiêu?",
 "Based on my experience and the market, I'm looking for something in the range of twelve to fifteen million dong, but I'm open to discussing it.",
 "I want as much as possible.",
 "I will not work for less than twice the normal salary.",
 "Câu mạnh đưa một khoảng lương hợp lý và sẵn sàng thương lượng. Hai câu còn lại thiếu căn cứ hoặc quá cứng nhắc.",
 "Tìm hiểu mức lương thị trường trước, và luôn nói một khoảng chứ không phải một con số."],
["Do you have any questions for us?","Bạn có câu hỏi nào cho chúng tôi không?",
 "Yes. How is the sales team's performance measured, and what kind of training do new members get?",
 "Yes. When can I start working?",
 "No. I just want the job.",
 "Hỏi về cách đánh giá và đào tạo cho thấy bạn muốn làm tốt. Hai câu còn lại thiếu chiều sâu.",
 "Kết buổi phỏng vấn bằng một câu hỏi thông minh sẽ gây ấn tượng."]]},
cs:{n:"Customer Service Specialist",ic:"🎧",d:"Hỗ trợ khách hàng, xử lý khiếu nại, hoàn tiền và đổi trả.",Q:[
["Could you introduce yourself, please?","Bạn hãy tự giới thiệu nhé.",
 "Sure. I have two years of experience in customer support. I'm patient, I communicate clearly, and I really enjoy solving people's problems.",
 "I am a friendly person and I like to talk to people.",
 "I don't like talking to people, but I need to work.",
 "Câu mạnh gắn kinh nghiệm với phẩm chất cần có: kiên nhẫn, giao tiếp rõ ràng. Câu yếu mâu thuẫn với bản chất công việc.",
 "Chọn 2 phẩm chất liên quan trực tiếp đến vị trí."],
["Why do you want to work in customer service?","Vì sao bạn muốn làm chăm sóc khách hàng?",
 "I get real satisfaction from turning a frustrated customer into a happy one. I think good support builds trust in a brand.",
 "I think it is an easy job and I can learn it quickly.",
 "Because I have no other choice right now.",
 "Câu mạnh thể hiện động lực thật. Nói công việc \"dễ\" hoặc \"không còn lựa chọn\" khiến nhà tuyển dụng nghi ngờ.",
 "Luôn nêu lý do tích cực và liên quan đến khách hàng."],
["A customer is shouting about a damaged product. What do you do?","Khách đang quát vì sản phẩm bị hỏng. Bạn làm gì?",
 "I'd stay calm, apologize sincerely, and let the customer explain. Then I'd offer a replacement or a refund, depending on our policy.",
 "I would say sorry and ask my manager to talk to the customer.",
 "I would shout back because he is rude to me.",
 "Câu mạnh có đủ: bình tĩnh, xin lỗi, lắng nghe, đưa giải pháp. Chuyển hết cho quản lý thì thiếu chủ động. Cãi lại là sai.",
 "Thứ tự vàng: bình tĩnh, đồng cảm, giải pháp."],
["How do you explain a refund policy to a customer who disagrees with it?","Bạn giải thích chính sách hoàn tiền thế nào với khách không đồng ý?",
 "I'd explain the policy clearly and politely, show understanding of their situation, and then look for the best option we can offer within the rules.",
 "I would tell them the rule and say I cannot change it.",
 "I would say the policy is stupid, but I must follow it.",
 "Câu mạnh vừa giữ quy định vừa tìm hướng giúp khách. Câu trung bình đúng nhưng hơi cứng. Chê chính sách công ty là không chuyên nghiệp.",
 "Dùng \"What I can do is...\" để chuyển sang giải pháp."],
["How do you manage several customer chats at the same time?","Bạn xử lý nhiều cuộc chat cùng lúc thế nào?",
 "I prioritize urgent issues first, use saved replies for common questions, and always let customers know if they need to wait a little.",
 "I try to answer as fast as I can, but sometimes I forget some customers.",
 "I answer only the first customer and ignore the others.",
 "Câu mạnh biết ưu tiên, dùng mẫu trả lời và báo thời gian chờ. Hai câu còn lại bỏ sót khách hàng.",
 "Từ khóa: prioritize, saved replies, set expectations."],
["Do you have any questions for us?","Bạn có câu hỏi nào cho chúng tôi không?",
 "Yes. What are the most common issues customers contact you about, and how does the team stay up to date on products?",
 "Yes. Is the job difficult?",
 "No. Please just tell me if I pass.",
 "Câu mạnh cho thấy bạn đã nghĩ đến công việc thực tế. Hai câu còn lại thiếu chủ động hoặc hơi thiếu lịch sự.",
 "Hỏi về khách hàng và cách làm việc của team."]]}
};
const keys=["ecom","sales","cs"];
const best=k=>((A.state.flags.interview||{})[k])||0;
const rate=s=>s>=11?["Xuất sắc","Bạn trả lời như ứng viên được nhận ngay. Sẵn sàng đi phỏng vấn thật rồi."]:s>=8?["Tốt","Phần lớn câu trả lời rất ổn. Luyện thêm vài câu để thật tự tin."]:s>=5?["Khá","Bạn có nền tảng nhưng cần thêm ví dụ cụ thể và cách diễn đạt chuyên nghiệp hơn."]:["Cần luyện thêm","Xem lại phần giải thích và thử lại, lần sau sẽ khá hơn nhiều."];
route(/^\/interview$/, ()=>{
  const v=view();
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="reveal"><div class="eyebrow">Hội thoại · 6 câu mỗi vị trí</div><h1 class="display">Phỏng vấn xin việc</h1>
  <p class="muted">Cacao là nhà tuyển dụng. Nghe câu hỏi, chọn câu trả lời hay nhất trong 3 lựa chọn.</p></section>
  <div class="st-list iv-list">${keys.map(k=>{const r=R[k],b=best(k);return `<a href="#/interview/${k}"><span class="iv-ic">${r.ic}</span><div><b>${esc(r.n)}</b><div class="muted">${esc(r.d)}</div><div class="iv-best">${b?`Điểm cao nhất: ${b}/12`:"Chưa thử"}</div></div></a>`}).join("")}</div>`;
});
route(/^\/interview\/(\w+)$/, key=>{
  const r=R[key], v=view();
  if(!r){ location.hash="#/interview"; return; }
  let i=0, score=0;
  const draw=()=>{
    if(i>=r.Q.length) return end();
    const q=r.Q[i], opts=A.shuffle([{t:q[2],p:2},{t:q[3],p:1},{t:q[4],p:0}]);
    v.innerHTML=`${A.backLink("/interview","Chọn vị trí")}<div class="st-dots">${r.Q.map((_,k)=>`<i class="${k<=i?"on":""}"></i>`).join("")}</div>
    <div class="iv-box"><div class="iv-who">${Fun.mascot("think",84,"float")}<div class="iv-bubble"><small>Cacao · ${esc(r.n)} · Câu ${i+1}/${r.Q.length}</small><div class="st-en">${esc(q[0])}</div><div class="st-vi">${esc(q[1])}</div><button class="btn iv-play" id="ivP" type="button">Nghe lại</button></div></div>
    <div class="st-q">Chọn câu trả lời tốt nhất</div><div class="gm-opts iv-opts">${opts.map((o,j)=>`<button class="gm-opt iv-opt" data-j="${j}">${esc(o.t)}</button>`).join("")}</div><div id="ivF"></div></div>`;
    $("#ivP").onclick=()=>Speech.speak(q[0]);
    A.later(()=>Speech.speak(q[0]),350);
    $$(".iv-opt").forEach(b=>b.onclick=()=>{
      const o=opts[+b.dataset.j]; $$(".iv-opt").forEach((x,j)=>{x.disabled=true; if(opts[j].p===2) x.classList.add("good");});
      if(o.p<2) b.classList.add("bad"); score+=o.p; Fun.sfx&&Fun.sfx(o.p===2?"right":"wrong");
      const last=i===r.Q.length-1, msg=o.p===2?"Chính xác, đây là câu trả lời mạnh nhất.":o.p===1?"Tạm ổn, nhưng còn câu tốt hơn.":"Chưa ổn, câu này dễ làm mất điểm.";
      $("#ivF").innerHTML=`<div class="st-fb iv-fb ${o.p===2?"ok":"no"}"><b>${msg} (+${o.p} điểm)</b><div>${esc(q[5])}</div><div class="iv-tip">Mẹo: ${esc(q[6])}</div>${o.p<2?`<div class="iv-strong"><small>Câu trả lời mạnh nhất</small><div class="st-en">${esc(q[2])}</div><button class="btn" id="ivS" type="button">Nghe</button></div>`:`<button class="btn" id="ivS" type="button">Nghe</button>`}</div>
      <div class="gm-row"><button class="btn primary" id="ivN" type="button">${last?"Xem kết quả":"Câu tiếp theo"}</button></div>`;
      $("#ivS").onclick=()=>Speech.speak(q[2]); $("#ivN").onclick=()=>{i++; draw(); window.scrollTo(0,0);};
      $("#ivN").scrollIntoView&&$("#ivN").scrollIntoView({block:"nearest"});
    });
  };
  function end(){
    const f=A.state.flags; f.interview=f.interview||{}; const prev=f.interview[key]||0, nb=score>prev; if(nb) f.interview[key]=score;
    const xp=10+score*2; A.addXP(xp); A.save(); const [t,d]=rate(score); Fun.sfx&&Fun.sfx("level");
    v.innerHTML=`${A.backLink("/interview","Chọn vị trí")}<div class="gm-end">${Fun.mascot(score>=8?"proud":"happy",110,"float")}<div class="eyebrow">${esc(r.n)}</div><div class="big">${score}/12</div><h2 class="display">${t}</h2><p>${d}</p><p>+${xp} XP${nb?" · Kỷ lục mới!":` · Cao nhất: ${prev}/12`}</p>
    <div class="gm-row"><a class="btn primary" href="#/interview/${key}" onclick="event.preventDefault();App.render()">Phỏng vấn lại</a><a class="btn" href="#/interview">Vị trí khác</a></div></div>`;
    if(score>=8) A.later(()=>A.confetti&&A.confetti(),300);
  }
  draw();
});
})();
