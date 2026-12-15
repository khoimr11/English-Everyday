/* Cacao English — phrasal verbs & collocations: browse, listen, quiz */
(function(){
const A=window.App, {route,view,$,$$,esc}=A;
const PV=`get up|thức dậy|I get up at six every morning.
wake up|tỉnh giấc|I woke up because of the noise.
look for|tìm kiếm|I'm looking for my keys.
look after|chăm sóc|She looks after her little brother.
look forward to|mong chờ|I'm looking forward to the weekend.
look up|tra cứu|Look up the word in the dictionary.
find out|tìm ra, phát hiện|I found out the truth yesterday.
turn on|bật|Can you turn on the light?
turn off|tắt|Please turn off your phone.
turn down|từ chối, vặn nhỏ|He turned down the job offer.
put on|mặc vào|Put on your jacket, it's cold.
take off|cởi ra, cất cánh|The plane takes off at nine.
give up|từ bỏ|Never give up on your dreams.
pick up|nhặt lên, đón|I'll pick you up at the airport.
set up|thiết lập, thành lập|We set up a new office in Da Nang.
carry on|tiếp tục|Carry on, you're doing great.
go on|tiếp diễn|The meeting went on for three hours.
come back|quay lại|When will you come back?
call back|gọi lại|I'll call you back in ten minutes.
fill in|điền vào|Please fill in this form.
check in|làm thủ tục nhận phòng|We checked in at the hotel at noon.
check out|trả phòng, xem thử|Check out this new app!
hang out|đi chơi|Let's hang out this weekend.
run out of|hết sạch|We've run out of milk.
work out|tập thể dục, tìm ra cách|I work out three times a week.
figure out|hiểu ra|I can't figure out this problem.
come up with|nghĩ ra|She came up with a great idea.
get along with|hoà hợp với|I get along well with my colleagues.
catch up with|bắt kịp|I need to catch up with my emails.
deal with|xử lý|I'll deal with the customer complaint.
take care of|lo liệu, chăm sóc|Don't worry, I'll take care of it.
put off|hoãn lại|Don't put off your homework.
call off|huỷ bỏ|They called off the meeting.
bring up|nêu ra|She brought up an important point.
point out|chỉ ra|He pointed out a mistake in the report.
sort out|giải quyết, sắp xếp|We need to sort out this problem today.
follow up|theo dõi tiếp|I'll follow up with an email.
show up|xuất hiện, đến|Only five people showed up.
grow up|lớn lên|I grew up in Hue.
break down|hỏng hóc|My car broke down on the highway.
cut down on|cắt giảm|I'm trying to cut down on sugar.
get over|vượt qua|It took her months to get over the flu.
go over|xem lại|Let's go over the plan once more.
hand in|nộp|Hand in your report by Friday.
log in|đăng nhập|Log in with your email address.
sign up|đăng ký|Sign up for our newsletter.
slow down|chậm lại|Slow down, you're driving too fast.
calm down|bình tĩnh lại|Calm down and tell me what happened.
stand out|nổi bật|Her design really stands out.
take over|tiếp quản|He took over the family business.
try on|mặc thử|Can I try on this shirt?
throw away|vứt đi|Don't throw away the receipt.
look into|điều tra, xem xét|We will look into the problem.
back up|sao lưu, ủng hộ|Always back up your files.
drop by|ghé qua|Drop by my office after lunch.
get back to|phản hồi lại|I'll get back to you tomorrow.
keep up with|theo kịp|It's hard to keep up with the news.
run into|tình cờ gặp|I ran into an old friend at the mall.
put up with|chịu đựng|I can't put up with this noise.
end up|rốt cuộc thì|We ended up eating pizza at home.
come across|tình cờ thấy|I came across an interesting article today.
look over|xem qua|Could you look over my email before I send it?
put forward|đề xuất|She put forward a new marketing plan.
fall behind|tụt lại, chậm tiến độ|We can't fall behind schedule again.
run through|lướt qua, tập dượt|Let's run through the slides once more.
hold on|chờ một chút|Hold on, I'll check the order number.
get across|truyền đạt|He found it hard to get his idea across.
draw up|soạn thảo|The lawyer will draw up the contract.
wrap up|kết thúc, chốt lại|Let's wrap up the meeting here.
take on|nhận thêm (việc)|I can't take on any more projects this month.`;
const CO=`make a decision|đưa ra quyết định|We need to make a decision today.
make a mistake|mắc lỗi|Everyone makes mistakes.
make money|kiếm tiền|He makes money by selling online.
make friends|kết bạn|It's easy to make friends here.
make a call|gọi điện|I need to make a quick call.
make progress|tiến bộ|You're making great progress.
make an effort|nỗ lực|Please make an effort to arrive on time.
make a reservation|đặt chỗ|I'd like to make a reservation for two.
do homework|làm bài tập|I do my homework after dinner.
do business|kinh doanh|We do business with Japan.
do the shopping|đi chợ|I do the shopping on Saturdays.
do your best|cố gắng hết sức|Just do your best.
do exercise|tập thể dục|I do exercise every morning.
do a favour|giúp một việc|Could you do me a favour?
do research|nghiên cứu|We did some research on the market.
take a photo|chụp ảnh|Can you take a photo of us?
take a break|nghỉ giải lao|Let's take a short break.
take a shower|tắm|I take a shower every morning.
take notes|ghi chép|Please take notes during the meeting.
take a taxi|đi taxi|We took a taxi to the airport.
take part in|tham gia|I took part in a marathon.
take responsibility|chịu trách nhiệm|I take full responsibility.
have breakfast|ăn sáng|I have breakfast at seven.
have a meeting|họp|We have a meeting at ten.
have fun|vui vẻ|Have fun at the party!
have a look|xem qua|Can I have a look?
have a problem|gặp vấn đề|We have a problem with the order.
pay attention|chú ý|Please pay attention to the details.
pay a visit|ghé thăm|I'll pay my grandma a visit.
keep a promise|giữ lời hứa|Always keep your promises.
keep in touch|giữ liên lạc|Let's keep in touch.
save time|tiết kiệm thời gian|This app saves me a lot of time.
spend time|dành thời gian|I spend time with my family on Sundays.
catch a cold|bị cảm|I caught a cold last week.
break the rules|phá luật|Don't break the rules.
heavy traffic|giao thông đông đúc|There was heavy traffic this morning.
strong coffee|cà phê đậm|I need a strong coffee.
high price|giá cao|The price is too high.
fast food|đồ ăn nhanh|Fast food is not healthy.
deep sleep|giấc ngủ sâu|I fell into a deep sleep.`;
const parse=t=>t.trim().split("\n").map(l=>l.split("|"));
const SETS={pv:{n:"Cụm động từ (phrasal verbs)",d:parse(PV),c:"#5B7FA6",e:"🧲"},co:{n:"Kết hợp từ (collocations)",d:parse(CO),c:"#B8654A",e:"🔗"}};
window.PHRASES_TEXT=[...SETS.pv.d,...SETS.co.d].flatMap(x=>[x[0],x[2]]);
route(/^\/phrases(?:\/(pv|co))?$/, k=>{ k=k||"pv"; const S=SETS[k]; const v=view(); let q="";
  v.innerHTML=`${A.backLink("/grammar","Ngữ pháp")}<section class="reveal"><div class="eyebrow">Từ vựng nâng cao</div><h1 class="display" style="font-size:clamp(30px,6vw,52px);margin:6px 0">Cụm từ người bản xứ hay dùng</h1>
   <div class="row wrap" style="gap:6px;margin-top:10px">${Object.entries(SETS).map(([id,s])=>`<a class="chip ${id===k?"on":""}" href="#/phrases/${id}">${s.e} ${s.n} · ${s.d.length}</a>`).join("")}</div>
   <a class="sh-cta" href="#/phrases/${k}/quiz" style="background:linear-gradient(120deg,${S.c},#3A2619)">🎯 <b>Kiểm tra 10 câu</b><span>Điền cụm từ đúng vào chỗ trống</span></a>
   <input class="input" id="pq" placeholder="Tìm cụm từ hoặc nghĩa…" style="margin:10px 0"></section><div class="ph-l" id="pl"></div>`;
  const draw=()=>{ const n=q.toLowerCase(); $("#pl",v).innerHTML=S.d.filter(x=>!n||x.join(" ").toLowerCase().includes(n)).map(x=>`<button class="ph-it" data-s="${esc(x[0])}" data-e="${esc(x[2])}" style="--c:${S.c}"><b>${esc(x[0])}</b><span>${esc(x[1])}</span><small>“${esc(x[2])}”</small></button>`).join(""); $$(".ph-it",v).forEach(b=>b.onclick=async()=>{ await Speech.speak(b.dataset.s); Speech.speak(b.dataset.e); }); };
  $("#pq",v).oninput=e=>{ q=e.target.value; draw(); }; draw(); });
route(/^\/phrases\/(pv|co)\/quiz$/, k=>{ const S=SETS[k]; const v=view(); const qs=A.shuffle(S.d.slice()).slice(0,10); let i=0, ok=0;
  const blank=(ex,ph)=>{ const w=ph.toLowerCase().split(" "), t=ex.split(" "), lw=w[w.length-1]; const cl=x=>x.toLowerCase().replace(/[^a-z']/g,"");
    const IR=(window.IRREGULAR||[]).find(r=>r[0]===w[0]); const forms=new Set([w[0],w[0]+"s",w[0]+"es",w[0]+"ed",w[0]+"d",w[0]+"ing",w[0].replace(/e$/,"")+"ing",w[0].replace(/y$/,"ied"),w[0]+w[0].slice(-1)+"ed",w[0]+w[0].slice(-1)+"ing",...(IR?[...IR[1].split("/"),IR[2]]:[])]); let a=t.findIndex(x=>forms.has(cl(x))); if(a<0) a=t.findIndex(x=>cl(x).slice(0,2)===w[0].slice(0,2)); if(a<0) a=0; let b=a; for(let k=a;k<t.length&&k<a+6;k++){ if(cl(t[k])===lw||cl(t[k]).startsWith(lw.replace(/e$/,""))){ b=k; break; } }
    const tail=(t[b].match(/[^A-Za-z']+$/)||[""])[0]; return t.slice(0,a).concat(["_____"+tail]).concat(t.slice(b+1)).join(" "); };
  const show=()=>{ if(i>=qs.length){ A.addXP(8+ok); A.save(); Fun.sfx("level"); v.innerHTML=`<div class="ls-end">${Fun.mascot(ok>=8?"cheer":"happy",120,"bounce")}<h1 class="display">${ok}/10 đúng</h1><div class="row wrap" style="justify-content:center;gap:8px;margin-top:14px"><a class="btn primary lg" href="#/phrases/${k}/quiz">Lượt nữa</a><a class="btn lg" href="#/phrases/${k}">Xem danh sách</a></div></div>`; return; }
    const x=qs[i]; const opts=A.shuffle(A.shuffle(S.d.filter(y=>y!==x)).slice(0,3).concat([x]));
    v.innerHTML=`${A.backLink("/phrases/"+k,S.n)}<div class="sh"><div class="eyebrow" style="text-align:center">${i+1}/10</div><div class="sh-card"><p class="sh-en" style="font-size:20px">${esc(blank(x[2],x[0]))}</p><p class="muted" style="margin:0">(${esc(x[1])})</p></div><div class="ls-opts">${opts.map(o=>`<button class="ls-opt" data-k="${esc(o[0])}">${esc(o[0])}</button>`).join("")}</div></div>`;
    $$(".ls-opt",v).forEach(b=>b.onclick=()=>{ const good=b.dataset.k===x[0]; if(good) ok++; Fun.sfx(good?"right":"wrong"); $$(".ls-opt",v).forEach(y=>{ y.disabled=true; if(y.dataset.k===x[0]) y.classList.add("right"); else if(y===b) y.classList.add("wrong"); }); Speech.speak(x[2]); setTimeout(()=>{ i++; show(); },1600); }); };
  show(); });
})();
