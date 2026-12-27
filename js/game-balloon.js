/* Cacao English: "Cứu bóng bay Cacao" (đoán chữ kiểu nhẹ nhàng), route #/game/balloon
   Kỷ lục: state.flags.balloonBest = {A2:điểm, B1:điểm, B2:điểm} */
(function(){
const A=window.App; if(!A||!A.route) return;
const {route,view,$,$$,esc}=A;
/* mỗi dòng: đáp án|nghĩa tiếng Việt|mã chủ đề|câu ví dụ */
const RAW={
A2:`breakfast|bữa sáng|food|I usually have breakfast at seven o'clock.
umbrella|cái ô, cây dù|daily|Take an umbrella because it looks like rain.
airport|sân bay|travel|We arrived at the airport two hours early.
kitchen|nhà bếp|home|My mother is cooking in the kitchen.
weekend|cuối tuần|daily|What do you usually do at the weekend?
homework|bài tập về nhà|study|I finished my homework before dinner.
neighbor|hàng xóm|social|Our new neighbor is very friendly.
vegetable|rau củ|food|Carrots are my favorite vegetable.
holiday|kỳ nghỉ|travel|We are going to the beach for our holiday.
medicine|thuốc men|health|Take this medicine after meals.
dictionary|từ điển|study|Look up the new word in a dictionary.
message|tin nhắn|tech|I sent you a message last night.
office|văn phòng|work|Her office is on the third floor.
hungry|đói bụng|feelings|I am so hungry that I could eat two bowls of rice.
expensive|đắt tiền|money|This phone is too expensive for me.
weather|thời tiết|nature|The weather is lovely today.
mountain|ngọn núi|nature|We can see the mountain from our window.
ticket|vé|travel|How much is a ticket to Hue?
birthday|sinh nhật|social|Happy birthday to you!
password|mật khẩu|tech|Please don't share your password with anyone.
thirsty|khát nước|feelings|I'm thirsty, so I need some water.
bedroom|phòng ngủ|home|My bedroom is small but cozy.
customer|khách hàng|work|The customer asked for a discount.
exercise|việc tập thể dục|health|Walking is good exercise for everyone.
get up|thức dậy, ra khỏi giường|daily|I get up at six every day.
on time|đúng giờ|work|The bus is never on time on rainy days.
go shopping|đi mua sắm|money|Let's go shopping this afternoon.
take a photo|chụp một bức ảnh|travel|Can you take a photo of us, please?
have a shower|tắm vòi sen (dùng động từ have)|daily|I have a shower before bed.
turn off|tắt (đèn, máy)|home|Please turn off the lights when you leave.
look for|tìm kiếm|daily|I look for my keys almost every morning.
next to|ở ngay bên cạnh|travel|The bank is next to the post office.
make friends|kết bạn|social|It is easy to make friends at this club.
do the dishes|rửa chén bát|home|It's your turn to do the dishes.
catch a bus|bắt xe buýt|travel|I need to catch a bus to school.
have lunch|ăn trưa|food|We often have lunch together.
at home|ở nhà|home|I will be at home all evening.
good luck|chúc may mắn|social|Good luck with your exam tomorrow!
feel tired|cảm thấy mệt|health|I feel tired after a long day.
listen to music|nghe nhạc|daily|I listen to music on the way to work.
wake up|tỉnh giấc|daily|Did the noise wake up the baby?
of course|tất nhiên rồi|social|Of course you can borrow my pen.`,
B1:`appointment|cuộc hẹn (với bác sĩ, khách)|health|I have a dentist appointment on Friday.
colleague|đồng nghiệp|work|My colleague helped me finish the report.
schedule|lịch trình|work|The meeting is not on my schedule.
luggage|hành lý (bắt đầu bằng chữ L)|travel|You can leave your luggage at the front desk.
discount|khoản giảm giá|money|Students get a ten percent discount.
receipt|biên lai xác nhận đã trả tiền|money|Keep the receipt in case you want to return it.
experience|kinh nghiệm|work|She has five years of experience in sales.
environment|môi trường|nature|We should protect the environment.
confident|tự tin|feelings|He felt confident before the interview.
improve|cải thiện (bắt đầu bằng chữ I)|study|Reading every day will improve your English.
available|còn trống, có sẵn|work|Are you available tomorrow morning?
delivery|việc giao hàng (bắt đầu bằng chữ D)|money|Delivery takes about three days.
ingredient|nguyên liệu nấu ăn|food|Fish sauce is an important ingredient in this dish.
reservation|việc đặt chỗ trước|travel|I'd like to make a reservation for two.
deadline|hạn chót|work|The deadline for this task is Monday.
nervous|hồi hộp, lo lắng (bắt đầu bằng chữ N)|feelings|I always get nervous before a test.
recipe|công thức nấu ăn|food|Could you send me the recipe for this cake?
software|phần mềm|tech|We need to update the software.
pollution|sự ô nhiễm|nature|Air pollution is a big problem in many cities.
knowledge|kiến thức|study|Her knowledge of history is impressive.
salary|tiền lương|money|He was happy with his new salary.
symptom|triệu chứng|health|A cough is a common symptom of a cold.
furniture|đồ nội thất|home|We bought new furniture for the living room.
opportunity|cơ hội|work|This job is a great opportunity for me.
make a decision|đưa ra quyết định|work|We need to make a decision today.
take a break|nghỉ giải lao (dùng động từ take)|work|Let's take a break for ten minutes.
pay attention|chú ý, tập trung|study|Please pay attention to the instructions.
look forward to|mong chờ|social|I look forward to hearing from you.
run out of|dùng hết, cạn|daily|We may run out of milk by tonight.
give up|bỏ cuộc|feelings|Don't give up when things get hard.
check in|làm thủ tục nhận phòng|travel|You can check in after two o'clock.
save money|tiết kiệm tiền|money|I cook at home to save money.
get along with|hòa hợp với ai|social|I get along with all my classmates.
catch a cold|bị cảm lạnh|health|Wear a jacket or you will catch a cold.
keep in touch|giữ liên lạc (dùng động từ keep)|social|Let's keep in touch after the course.
do your best|cố gắng hết sức|study|Just do your best and don't worry.
find out|tìm ra, biết được|daily|I want to find out what happened.
on the way|đang trên đường đến|travel|Your package is on the way.
take care of|chăm sóc|home|Who will take care of the cat while you are away?
in a hurry|đang vội|daily|Sorry, I'm in a hurry this morning.
set up|cài đặt, thiết lập|tech|Can you help me set up the printer?
fill in|điền vào (biểu mẫu)|work|Please fill in this form.`,
B2:`achievement|thành tựu|work|Finishing the marathon was a huge achievement.
negotiate|đàm phán, thương lượng|work|We tried to negotiate a better price.
inventory|hàng tồn kho|work|The store checks its inventory every month.
revenue|doanh thu|money|Online sales doubled our revenue.
reluctant|miễn cưỡng, ngần ngại (bắt đầu bằng chữ R)|feelings|She was reluctant to speak in public.
overwhelmed|bị choáng ngợp, quá tải|feelings|I felt overwhelmed by all the new information.
sustainable|bền vững|nature|The company wants to use more sustainable packaging.
itinerary|lịch trình chuyến đi|travel|The tour guide sent us the itinerary.
accommodation|chỗ ở (khi đi xa)|travel|The price includes flights and accommodation.
curriculum|chương trình giảng dạy|study|The school added coding to its curriculum.
immune system|hệ miễn dịch|health|Good sleep supports your immune system.
bandwidth|băng thông|tech|Video calls use a lot of bandwidth.
mortgage|khoản vay mua nhà|money|They are still paying off their mortgage.
appliance|thiết bị gia dụng|home|A fridge is an essential kitchen appliance.
thorough|kỹ lưỡng, cẩn thận|work|The mechanic did a thorough check of the car.
acquaintance|người quen sơ|social|He is an acquaintance, not someone I know well.
drought|hạn hán|nature|The drought damaged many crops.
cuisine|nền ẩm thực|food|Vietnamese cuisine is famous for fresh herbs.
enthusiastic|nhiệt tình, hào hứng|feelings|The team was enthusiastic about the plan.
compromise|sự thỏa hiệp|social|Both sides finally reached a compromise.
prescription|đơn thuốc|health|You need a prescription to buy this medicine.
breakthrough|bước đột phá|tech|Scientists announced a major breakthrough.
meet a deadline|kịp hạn chót|work|We worked late to meet the deadline.
take into account|tính đến, cân nhắc|work|We must take into account the shipping cost.
come up with|nghĩ ra (ý tưởng)|work|Can you come up with a better slogan?
break the ice|phá vỡ sự ngại ngùng ban đầu|social|He told a joke to break the ice.
look into|xem xét, điều tra|work|I will look into the problem today.
carry out|tiến hành, thực hiện|study|The students will carry out a survey.
put off|trì hoãn|daily|Don't put off your health check.
make ends meet|xoay xở đủ sống|money|Many families struggle to make ends meet.
figure out|tìm ra cách giải quyết|daily|I can't figure out how this machine works.
in the long run|về lâu dài|money|Buying good shoes is cheaper in the long run.
on behalf of|thay mặt cho|work|I am writing on behalf of my manager.
keep up with|theo kịp|study|It's hard to keep up with the news.
cut down on|cắt giảm (cụm có chữ down)|health|I'm trying to cut down on sugar.
get over|vượt qua, khỏi (bệnh, chuyện buồn)|health|It took me a week to get over the flu.
a piece of cake|dễ như ăn kẹo|study|The test was a piece of cake.
once in a while|thỉnh thoảng|daily|We eat out once in a while.
back up your data|sao lưu dữ liệu|tech|Remember to back up your data regularly.
rule of thumb|quy tắc kinh nghiệm|study|A good rule of thumb is to review after one day.
off the beaten track|nơi hẻo lánh, ít du khách|travel|We love places that are off the beaten track.
under the weather|thấy không khỏe|health|I'm feeling a bit under the weather today.`
};
const CATS={work:"Công việc",travel:"Du lịch",food:"Ăn uống",daily:"Đời sống",feelings:"Cảm xúc",study:"Học tập",health:"Sức khỏe",money:"Tiền bạc",tech:"Công nghệ",nature:"Thiên nhiên",social:"Giao tiếp",home:"Nhà cửa"};
const DATA={}; Object.keys(RAW).forEach(lv=>DATA[lv]=RAW[lv].split("\n").map(l=>{ const p=l.split("|"); return {w:p[0],vi:p[1],cat:p[2],ex:p[3],lv}; }));
const LV={A2:"Cơ bản",B1:"Trung cấp",B2:"Nâng cao"};
const KEYS=["QWERTYUIOP","ASDFGHJKL","ZXCVBNM"];
const ROUNDS=8, LIVES=6;
const COLORS=["#8C5A43","#D9975C","#C9705A","#8FA66A","#E2B85B","#B98AA0"];

const mascot=(n,s,c)=>window.Fun&&Fun.mascot?Fun.mascot(n,s,c):"";
const sfx=n=>{ try{ window.Fun&&Fun.sfx&&Fun.sfx(n); }catch(e){} };
const buzz=p=>{ try{ window.Fun&&Fun.buzz&&Fun.buzz(p); }catch(e){} };
const speak=t=>{ try{ window.Speech&&Speech.speak&&Speech.speak(t); }catch(e){} };
const bests=()=>(A.state&&A.state.flags&&A.state.flags.balloonBest)||{};
const best=l=>+bests()[l]||0;
const myLevel=()=>{ const l=String((A.state&&A.state.profile&&A.state.profile.level)||""); return /^(B2|C)/.test(l)?"B2":/^B1/.test(l)?"B1":"A2"; };

/* 6 quả bóng: tâm (x,y) trong khung 180×104, dây chụm về (90,104) */
const SPOTS=[[36,50],[62,27],[92,44],[118,24],[146,48],[90,16]];
const balloonSvg=()=>`<svg viewBox="0 0 180 104" width="180" height="104" aria-hidden="true">${SPOTS.map(([x,y],i)=>`<g class="bl-b" data-b="${i}"><path d="M${x} ${y+17}Q${(x+90)/2} ${y+38} 90 104" fill="none" stroke="var(--bl-line)" stroke-width="1.4"/><ellipse cx="${x}" cy="${y}" rx="14" ry="16" fill="${COLORS[i]}"/><path d="M${x-4} ${y+20}l4-5 4 5z" fill="${COLORS[i]}"/><ellipse cx="${x-5}" cy="${y-6}" rx="3.5" ry="5" fill="#fff" opacity=".4"/></g>`).join("")}</svg>`;

/* 8 câu: một nửa từ đơn, một nửa cụm từ */
function pickRounds(lv){
  const phrases=A.shuffle(DATA[lv].filter(x=>x.w.includes(" "))).slice(0,ROUNDS/2);
  const singles=A.shuffle(DATA[lv].filter(x=>!x.w.includes(" "))).slice(0,ROUNDS-phrases.length);
  return A.shuffle(singles.concat(phrases));
}

function css(){
  if(document.getElementById("blCss")) return;
  const s=document.createElement("style"); s.id="blCss"; s.textContent=`
.bl-wrap{max-width:560px;margin:0 auto;--bl-cacao:#6E412E;--bl-cream:#FFF6EA;--bl-caramel:#C98A55;--bl-line:#8A6551}
[data-theme="dark"] .bl-wrap{--bl-line:#D8BBA4}
.bl-wrap .btn{min-height:44px}
.bl-wrap .gm-stat{white-space:nowrap}
.bl-stage{position:relative;overflow:hidden;height:232px;border-radius:var(--r-xl);border:1px solid var(--stroke);box-shadow:var(--shadow);background:linear-gradient(180deg,#FBEFDD 0,#F3DCC0 84%,#B9896A 84%,#96684E 100%)}
[data-theme="dark"] .bl-stage{background:linear-gradient(180deg,#46342A 0,#382A22 84%,#2A1E18 84%,#1F1612 100%)}
.bl-rig{position:absolute;left:50%;top:4px;width:180px;margin-left:-90px;transition:transform .7s cubic-bezier(.3,.7,.3,1)}
.bl-rig svg{display:block;overflow:visible}
.bl-cat{display:flex;justify-content:center;height:70px;margin-top:-6px;line-height:0;font-size:52px}
.bl-b{transform-box:fill-box;transform-origin:50% 30%}
.bl-b.pop{animation:blPop .35s ease-out forwards}
.bl-cush{position:absolute;left:50%;bottom:8px;width:110px;height:20px;margin-left:-55px;border-radius:50%;background:#FFF6EA;box-shadow:0 4px 0 #D9B48F}
.bl-left{position:absolute;left:10px;top:8px;padding:2px 10px;border-radius:99px;background:#6E412E;color:#FFF6EA;font-size:12.5px;font-weight:700}
.bl-clue{margin:8px 0;padding:8px 12px;border-radius:16px;background:var(--bl-cacao);color:var(--bl-cream);text-align:center;font-size:17px;font-weight:800;line-height:1.35;overflow-wrap:anywhere}
.bl-clue small{display:block;font-size:11px;letter-spacing:.06em;text-transform:uppercase;opacity:.8}
.bl-ans{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 20px;margin:8px 0;min-height:36px}
.bl-word{display:flex;gap:3px;justify-content:center;max-width:100%}
.bl-ch{flex:0 1 24px;min-width:0;width:24px;height:36px;display:flex;align-items:center;justify-content:center;border-bottom:3px solid var(--bl-caramel);color:var(--ink);font:800 21px var(--font);text-transform:uppercase}
.bl-ch.miss{color:#B5463A;border-bottom-color:#B5463A}
[data-theme="dark"] .bl-ch.miss{color:#F09A86}
.bl-ch.fix{border-bottom-color:transparent}
.bl-kbwrap{position:sticky;bottom:calc(env(safe-area-inset-bottom) + 84px);z-index:4;padding:5px 4px;border-radius:16px;background:color-mix(in oklab,var(--surface-hi) 94%,transparent);border:1px solid var(--stroke)}
.bl-kr{display:flex;gap:4px;justify-content:center;margin:4px 0}
.bl-key{flex:1;max-width:44px;min-width:0;height:44px;padding:0;border-radius:9px;border:1px solid var(--stroke);border-bottom:3px solid var(--bl-caramel);background:var(--surface-hi);color:var(--ink);font:800 17px var(--font);cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none}
.bl-key:active{transform:scale(.92)}
.bl-key:disabled{cursor:default;transform:none}
.bl-key.hit{background:#D5E5BC;border-color:#7C9455;color:#2F3D1C}
.bl-key.out{opacity:.32;border-bottom-width:1px}
.bl-card{padding:12px 14px;border-radius:16px;border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);text-align:center;line-height:1.5;scroll-margin-bottom:96px}
.bl-card b{display:block;font-size:17px}
.bl-card p{margin:6px 0;font-size:16px}
.bl-acts{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:8px}
.bl-levels{display:grid;gap:8px;margin:14px auto 0;max-width:360px}
.bl-levels .btn{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;min-height:52px}
.bl-res{display:flex;align-items:center;gap:10px;text-align:left;padding:6px 8px 6px 12px;border-radius:12px;border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font-size:14px}
.bl-res span{flex:1;color:var(--ink2);text-align:right}
@keyframes blPop{40%{transform:scale(1.35);opacity:.9}100%{transform:scale(.1);opacity:0}}
@media (max-height:700px){.bl-stage{height:140px}.bl-rig{transform-origin:50% 0;scale:.6}.bl-clue{margin:5px 0;padding:5px 10px;font-size:15.5px}.bl-ans{margin:4px 0;gap:4px 16px}.bl-ch{height:30px;font-size:19px}.bl-kr{margin:3px 0}.bl-key{height:40px}}
@media (prefers-reduced-motion:reduce){.bl-rig{transition:none}.bl-b.pop{animation-duration:.01s}}`;
  document.head.appendChild(s);
}

let stop=null;  // gỡ phím của ván đang chơi
route(/^\/game\/balloon$/, ()=>{ css(); menu(view()); });

function menu(v){
  if(stop) stop();
  const mine=myLevel();
  v.innerHTML=`<div class="bl-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot("happy",110,"float")}
  <h1 class="display">Cứu bóng bay Cacao</h1><p>Đọc nghĩa tiếng Việt, đoán từng chữ cái để ra từ hoặc cụm từ tiếng Anh. Mỗi chữ sai làm nổ một quả bóng. Hết ${LIVES} quả thì Cacao nhẹ nhàng đáp xuống đệm.</p>
  <div class="bl-levels">${Object.keys(LV).map(l=>`<button class="btn ${l===mine?"primary":"ghost"}" data-lv="${l}"><b>${l} · ${LV[l]}</b><span>Kỷ lục ${best(l)}</span></button>`).join("")}</div></section></div>`;
  $$("[data-lv]",v).forEach(b=>b.onclick=()=>{ sfx("tap"); play(v,b.dataset.lv); });
}

function play(v,level){
  if(stop) stop();
  const gen=A._gen, items=pickRounds(level), total=items.length, done=[];
  let r=0, score=0, left=LIVES, used=new Set(), over=false;
  v.innerHTML=`<div class="bl-wrap">${A.backLink("/train","Thoát")}<div class="gm-top"><div class="gm-stat"><small>Câu</small><span id="blR"></span></div>
  <div class="gm-stat" style="text-align:center"><small>Cấp độ</small><span>${level}</span></div>
  <div class="gm-stat" style="text-align:right"><small>Điểm</small><span id="blS">0</span></div></div>
  <div class="bl-stage" id="blStage"></div>
  <div class="bl-clue" id="blClue" aria-live="polite"></div>
  <div class="bl-ans" id="blAns" role="status"></div>
  <div class="bl-kbwrap" id="blKb">${KEYS.map(row=>`<div class="bl-kr">${Array.from(row,ch=>`<button type="button" class="bl-key" data-c="${ch}">${ch}</button>`).join("")}</div>`).join("")}</div>
  <div id="blEnd" aria-live="polite"></div></div>`;
  const stage=$("#blStage",v), kb=$("#blKb",v), endBox=$("#blEnd",v), keys=$$(".bl-key",v);
  const gone=()=>A._gen!==gen||!stage.isConnected;
  const item=()=>items[r];
  const has=ch=>item().w.toUpperCase().includes(ch);
  const solvedAll=()=>Array.from(item().w.toUpperCase()).every(c=>!/[A-Z]/.test(c)||used.has(c));

  function answer(){
    let n=0, all=0;
    const html=item().w.split(" ").map(word=>`<span class="bl-word">${Array.from(word,c=>{
      if(!/[a-z]/i.test(c)) return `<span class="bl-ch fix">${esc(c)}</span>`;
      const shown=used.has(c.toUpperCase()); all++; if(shown) n++;
      return `<span class="bl-ch${!shown&&over?" miss":""}">${shown||over?c:""}</span>`; }).join("")}</span>`).join("");
    const box=$("#blAns",v); box.innerHTML=html;
    const words=item().w.split(" ").length;
    box.setAttribute("aria-label",over?"Đáp án: "+item().w:`${words} từ. `+item().w.split(" ").map(w=>Array.from(w,c=>used.has(c.toUpperCase())?c:"_").join(" ")).join(", "));
    return all-n;
  }
  function height(){
    /* mỗi quả nổ, Cacao hạ thấp dần; hết bóng thì ngồi trên đệm */
    const rig=$(".bl-rig",stage), small=matchMedia("(max-height:700px)").matches;
    rig.style.transform=`translateY(${(LIVES-left)*(small?4:5)}px)`;
    $(".bl-left",stage).textContent="Còn "+left+" bóng";
  }
  function round(){
    used=new Set(); left=LIVES; over=false;
    const it=item(), words=it.w.split(" ").length;
    $("#blR",v).textContent=(r+1)+"/"+total;
    stage.innerHTML=`<span class="bl-left"></span><div class="bl-cush"></div><div class="bl-rig">${balloonSvg()}<div class="bl-cat">${mascot("happy",70)||"🐱"}</div></div>`;
    $("#blClue",v).innerHTML=`<small>${esc(CATS[it.cat])} · ${words>1?"cụm "+words+" từ":"1 từ"}</small>${esc(it.vi)}`;
    keys.forEach(b=>{ b.disabled=false; b.className="bl-key"; });
    kb.style.display=""; endBox.innerHTML="";
    answer(); height(); window.scrollTo(0,0); show();
  }
  /* màn hình thấp: bàn phím dính đáy che ô chữ → cuộn cho bóng bay lên đầu */
  function show(){
    if($("#blAns",v).getBoundingClientRect().bottom>kb.getBoundingClientRect().top) stage.scrollIntoView({block:"start"});
  }
  function guess(ch){
    if(over||gone()||used.has(ch)) return;
    used.add(ch);
    const b=keys.find(k=>k.dataset.c===ch), ok=has(ch);
    b.disabled=true; b.classList.add(ok?"hit":"out");
    if(ok){
      answer(); buzz(10);
      if(solvedAll()) finish(true); else sfx("right");
    } else {
      left--;
      const g=$(`.bl-b[data-b="${left}"]`,stage); if(g) g.classList.add("pop");
      sfx("wrong"); buzz(30); height();
      if(!left) finish(false);
    }
  }
  function finish(win){
    over=true;
    const it=item(), gain=win?10+5*left:0;
    score+=gain; done.push({it,win});
    answer(); $("#blS",v).textContent=score;
    if(win) sfx("level");
    const cat=$(".bl-cat",stage); cat.innerHTML=mascot(win?"cheer":"love",70)||"🐱";
    keys.forEach(b=>b.disabled=true); kb.style.display="none";
    const last=r+1>=total;
    endBox.innerHTML=`<div class="bl-card"><b>${win?`Cacao vẫn bay! +${gain}`:"Cacao đáp xuống đệm êm ru. Mình nhớ từ này nhé!"}</b><p lang="en">${esc(it.ex)}</p>
    <div class="bl-acts"><button type="button" class="btn ghost" data-say="${esc(it.w)}">🔊 Nghe từ</button><button type="button" class="btn ghost" data-say="${esc(it.ex)}">🔊 Nghe câu</button><button type="button" class="btn primary" id="blNext">${last?"Xem kết quả":"Câu tiếp ▶"}</button></div></div>`;
    $("#blNext",v).onclick=next;
    const at=r;
    A.later(()=>{ if(!gone()&&r===at&&over) speak(it.w); },400);
    endBox.firstElementChild.scrollIntoView({block:"nearest"});
  }
  function next(){
    if(!over||gone()) return;
    if(r+1>=total) end(); else { r++; round(); }
  }
  function cleanup(){ removeEventListener("keydown",onKey); removeEventListener("hashchange",cleanup); if(stop===cleanup) stop=null; }
  function onKey(e){
    if(gone()){ cleanup(); return; }
    if(e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
    if(/^[a-z]$/i.test(e.key)) guess(e.key.toUpperCase());
    else if(e.key==="Enter"&&over&&!e.target.closest("button,a")){ e.preventDefault(); next(); }
  }
  function end(){
    cleanup();
    const wins=done.filter(d=>d.win).length;
    const prev=best(level), nb=score>prev;
    if(nb&&A.state){ A.state.flags=A.state.flags||{}; A.state.flags.balloonBest={...bests(),[level]:score}; }
    const xp=5+wins*4; A.addXP&&A.addXP(xp); A.save&&A.save(); sfx("level"); if(wins===total&&A.confetti) A.confetti();
    v.innerHTML=`<div class="bl-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot(wins>=6?"cheer":wins>=3?"happy":"think",110,"float")}
    <div class="big">${score}</div><p>${nb?"Kỷ lục mới!":"Kỷ lục "+level+": "+prev}</p><p>Đoán đúng ${wins}/${total} · +${xp} XP</p>
    <div style="display:grid;gap:6px;margin-top:14px">${done.map(({it,win})=>`<div class="bl-res"><b lang="en">${win?"🎈":"📌"} ${esc(it.w)}</b><span>${esc(it.vi)}</span><button type="button" class="btn icon sm" data-say="${esc(it.w)}" aria-label="Nghe ${esc(it.w)}">🔊</button></div>`).join("")}</div>
    <div class="gm-row"><button class="btn primary" id="gmAgain">Chơi lại</button><button class="btn ghost" id="blLv">Đổi cấp độ</button><a class="btn ghost" href="#/train">Xong</a></div></section></div>`;
    $("#gmAgain",v).onclick=()=>play(v,level);
    $("#blLv",v).onclick=()=>menu(v);
    window.scrollTo(0,0);
  }

  keys.forEach(b=>b.onclick=()=>guess(b.dataset.c));
  stop=cleanup; addEventListener("keydown",onKey); addEventListener("hashchange",cleanup);
  round();
}
window.__balloonData={DATA,CATS};
})();
