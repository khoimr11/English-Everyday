/* Cacao English: "Đoán câu bằng emoji", route #/game/emoji (nhìn emoji, chọn câu tiếng Anh đúng)
   Kỷ lục: state.flags.emojiBest = {A2:điểm, B1:điểm, B2:điểm} */
(function(){
const A=window.App; if(!A||!A.route) return;
const {route,view,$,$$,esc}=A;
const ROUNDS=10, SECS=20;
/* mỗi dòng: emoji|câu đúng|sai 1|sai 2|sai 3|nghĩa tiếng Việt
   Câu sai phải lệch một chi tiết nhìn thấy được trong emoji, hoặc sai thì / giới từ rõ ràng. */
const RAW={
A2:`🌧️🏃🚌|I ran to the bus in the rain.|I walked to the bus in the sun.|I ran to the train in the rain.|I ran to the bus on the rain.|Mình chạy ra xe buýt dưới trời mưa.
⏰😴🏃|I slept too long, so now I am in a hurry.|I woke up early, so now I am relaxing.|I slept too long, so now I am in bed.|I am sleep too long, so now I hurry.|Mình ngủ quên nên giờ đang phải vội.
👩🍳🍲|She is cooking soup.|She is eating a cake.|She is cooking rice and fish.|She cooking a soup now.|Cô ấy đang nấu canh.
🐶⚽🌳|The dog is playing with a ball near the tree.|The cat is playing with a ball near the tree.|The dog is sleeping next to the car.|The dog is play with a ball near the tree.|Con chó đang chơi bóng gần gốc cây.
📚🌙☕|I study at night with a cup of coffee.|I study in the morning with a glass of milk.|I watch TV at night with a cup of coffee.|I study on night with a cup of coffee.|Mình học bài buổi tối bên ly cà phê.
🛒🍎🍌|We are buying apples and bananas.|We are selling apples and oranges.|We are buying bread and eggs.|We are buy apples and bananas.|Chúng mình đang mua táo và chuối.
🚲🏫🌞|He rides his bike to school on sunny days.|He takes the bus to school on rainy days.|He rides his bike to work at night.|He rides his bike to school in sunny days.|Ngày nắng bạn ấy đạp xe đến trường.
🎂🎁🎉|We are having a birthday party.|We are having an important exam.|We are cleaning the house after dinner.|We having a birthday party.|Chúng mình đang tổ chức tiệc sinh nhật.
🤒🛏️💊|I am sick, so I am in bed with some medicine.|I am happy, so I am dancing in the living room.|I am hungry, so I am in the kitchen.|I am sick, so I am on bed with some medicine.|Mình bị ốm nên nằm trên giường và uống thuốc.
✈️🏖️😎|We are flying to the beach for our holiday.|We are driving to the mountains for work.|We are flying to the city for a meeting.|We are flying to the beach in our holiday.|Chúng mình đang bay ra biển nghỉ mát.
📱🔋❌|My phone battery is dead.|My phone is brand new and fully charged.|My laptop screen is broken.|My phone battery are dead.|Điện thoại của mình hết pin rồi.
🌅🪥🚿|In the morning, I brush my teeth and take a shower.|At night, I wash the dishes and watch TV.|In the morning, I brush my hair and eat breakfast.|At the morning, I brush my teeth and take a shower.|Buổi sáng mình đánh răng rồi tắm.
👨🚗🔧|He is fixing his car.|He is washing his bike.|He is selling his car.|He fixing his car now.|Anh ấy đang sửa ô tô.
🍕📞🛵|I ordered a pizza by phone.|I made a pizza at home.|I ordered some noodles at a restaurant.|I ordered a pizza with phone.|Mình gọi điện đặt một cái pizza.
👧🎹🎶|The girl is playing the piano.|The girl is playing the guitar.|The boy is playing football.|The girl is play the piano.|Cô bé đang chơi đàn piano.
☔🚪🤦|I forgot my umbrella at home.|I brought my umbrella to the beach.|I lost my wallet on the bus.|I forget my umbrella at home yesterday.|Mình để quên ô ở nhà.
🧑‍🌾🌱💧|The farmer is watering the young plants.|The farmer is cutting down a big tree.|The doctor is drinking a glass of water.|The farmer is water the young plants.|Bác nông dân đang tưới cây non.
🐱🪑😴|The cat is sleeping on the chair.|The cat is jumping out of the window.|The dog is eating under the table.|The cat sleeping on the chair now.|Con mèo đang ngủ trên ghế.
🏊☀️😄|I love swimming when it is sunny.|I hate running when it is cold.|I love fishing when it is cloudy.|I love swim when it is sunny.|Mình thích đi bơi khi trời nắng.
👨‍👩‍👧🍽️🏠|The family is having dinner at home.|The family is having a picnic in the park.|The students are having lunch at school.|The family is having dinner in home.|Cả nhà đang ăn tối ở nhà.
🔑❓🚪|I cannot find my key to open the door.|I have my key, so the door is open.|I cannot find my shoes under the bed.|I cannot to find my key to open the door.|Mình không tìm thấy chìa khóa để mở cửa.
🥵🌞🥤|It is very hot, so I am having a cold drink.|It is very cold, so I am having hot tea.|It is raining, so I am staying inside.|It is very hot, so I am have a cold drink.|Trời nóng quá nên mình uống đồ lạnh.
🧹🛋️✨|I cleaned the living room.|I painted the bedroom.|I bought a new table for the kitchen.|I have clean the living room.|Mình đã dọn sạch phòng khách.
👩‍⚕️🏥👶|The doctor is looking after a baby at the hospital.|The teacher is reading to a baby at home.|The doctor is looking after an old man at the hospital.|The doctor is looking a baby at the hospital.|Bác sĩ đang chăm một em bé ở bệnh viện.
💻📧👔|She is writing emails at work.|She is playing games at home.|She is making phone calls in the park.|She is writing emails in work.|Chị ấy đang viết email ở chỗ làm.
🎬🍿👫|We are watching a movie together.|We are reading books alone.|We are going to a concert together.|We are watch a movie together.|Chúng mình đang cùng xem phim.
❄️🧥🧣|It is cold, so I am wearing a coat and a scarf.|It is hot, so I am wearing shorts and a T-shirt.|It is cold, so I am taking off my coat.|It is cold, so I am wear a coat and a scarf.|Trời lạnh nên mình mặc áo khoác và quàng khăn.
👴📰☕|The old man reads the newspaper with his coffee.|The old man watches football with a beer.|The young boy reads a comic with his milk.|The old man reading the newspaper with his coffee.|Ông cụ vừa đọc báo vừa uống cà phê.
🚶🐕🌙|I walk my dog in the evening.|I feed my cat in the morning.|I ride a horse in the afternoon.|I walk my dog on the evening.|Buổi tối mình dắt chó đi dạo.
💰🏦👛|He is putting money in the bank.|He is spending money at the market.|He is looking for his wallet at home.|He is put money in the bank.|Anh ấy đang gửi tiền vào ngân hàng.`,
B1:`⏰🚦🚗😓|I was late because I got stuck in traffic.|I was early because the roads were empty.|I was late because I missed my flight.|I was late because of I got stuck in traffic.|Mình đến muộn vì bị kẹt xe.
📅🤝☕|I am meeting a client for coffee this week.|I am cancelling a meeting with my boss.|I am having dinner with my family tonight.|I am meeting with a client since coffee this week.|Tuần này mình hẹn khách đi uống cà phê.
📦🚚🏠✅|The package has been delivered to my house.|The package is still waiting in the warehouse.|The package was sent back to the shop.|The package has delivered to my house.|Kiện hàng đã được giao đến nhà mình.
💻💥😱|My computer crashed while I was working.|I bought a new computer for work.|My phone rang while I was sleeping.|My computer crashed during I was working.|Máy tính bị sập lúc mình đang làm việc.
🧳🛂✈️|We are going through passport control before our flight.|We are unpacking our bags after getting home.|We are buying train tickets at the station.|We are going through passport control before of our flight.|Chúng mình đang qua cửa kiểm tra hộ chiếu trước chuyến bay.
🍽️🤢🍤|The shrimp made me feel sick.|The chicken tasted really delicious.|I am allergic to milk, so I skipped dessert.|The shrimp made me to feel sick.|Ăn tôm xong mình thấy buồn nôn.
👩‍💼📊👏|Her presentation went really well.|Her report was full of mistakes.|She fell asleep during the meeting.|Her presentation go really well yesterday.|Bài thuyết trình của chị ấy rất thành công.
🔋📱🔌☕|I am charging my phone at a café.|I left my phone in a taxi.|I am taking photos of my coffee.|I am charging my phone since a café.|Mình đang sạc điện thoại ở quán cà phê.
🛍️👕📏↩️|I returned the shirt because it was the wrong size.|I kept the shirt because it fit perfectly.|I returned the shoes because they were dirty.|I returned the shirt because of it was the wrong size.|Mình trả lại cái áo vì không đúng cỡ.
🏋️📅💪|I have been going to the gym regularly.|I have just quit the gym.|I have been playing chess every day.|I have been go to the gym regularly.|Dạo này mình đi tập gym đều đặn.
🌧️🏟️❌|The match was cancelled because of the heavy rain.|The match went ahead in beautiful sunshine.|The concert was moved because of the noise.|The match was cancelled because the heavy rain of.|Trận đấu bị hủy vì mưa to.
👨‍🍳🔥🚨|He burnt the food and set off the alarm.|He cooked a lovely meal for his guests.|He put out a fire in the garden.|He has burn the food and set off the alarm.|Anh ấy nấu cháy đồ ăn làm chuông báo động kêu.
📄✍️🤝💼|She signed the contract and got the job.|She tore up the letter and left the company.|She applied for a loan at the bank.|She sign the contract and got the job yesterday.|Cô ấy ký hợp đồng và nhận được việc.
🚗⛽0️⃣🛣️|We ran out of petrol on the way.|We filled up the tank before leaving.|We could not find our car in the car park.|We ran out from petrol on the way.|Xe hết xăng giữa đường.
🧑‍🎓📖🌙📝|He stayed up late revising for the exam.|He went to bed early after the exam.|He stayed up late playing video games.|He stayed up late to revising for the exam.|Cậu ấy thức khuya ôn thi.
💇✂️😍|I am really happy with my new haircut.|I am upset about my broken glasses.|I want to grow my hair much longer.|I am really happy of my new haircut.|Mình rất ưng kiểu tóc mới.
📞🔇🤫|Please put your phone on silent.|Please turn the music up.|Please call me back after lunch.|Please to put your phone on silent.|Làm ơn để điện thoại im lặng.
👶😴🤫🚪|Close the door quietly because the baby is sleeping.|Open the door quickly because the baby is crying.|Lock the door because nobody is at home.|Close the door quietly because the baby sleeping.|Đóng cửa nhẹ thôi vì em bé đang ngủ.
💳❌🛒|My card was declined at the checkout.|I paid for everything with cash.|I found a credit card in the trolley.|My card was decline at the checkout.|Thẻ của mình bị từ chối lúc thanh toán.
🗺️📱🤷|We got lost even though we had a map on our phone.|We arrived easily because a friend drove us.|We lost our phone at the museum.|We got lost even we had a map on our phone.|Có bản đồ trên điện thoại mà chúng mình vẫn lạc.
🌱🥗🚫🥩|She has given up eating meat.|She has started eating more steak.|She has given up drinking coffee.|She has given up to eat meat.|Cô ấy đã bỏ ăn thịt.
🖨️📄⚠️|The printer is out of order again.|The new printer works perfectly.|The air conditioner is leaking again.|The printer is out from order again.|Máy in lại hỏng rồi.
💸🐷📈|I am saving up a little more each month.|I am spending all my salary on clothes.|I am borrowing money from my friends.|I am saving up a little more in each months.|Mỗi tháng mình để dành thêm một chút.
🤧🌸💊|I take medicine for my allergy to flowers.|I buy flowers for my mother every spring.|I take medicine for my broken leg.|I take medicine for my allergy with flowers.|Mình uống thuốc vì bị dị ứng phấn hoa.
👫💬😠➡️🤗|They made up after having an argument.|They broke up after a long phone call.|They have never disagreed about anything.|They made up after have an argument.|Cãi nhau xong họ đã làm hòa.
🏠📦🚚👋|We are moving out of our old house.|We are decorating our new office.|We are waiting for some guests to arrive.|We are move out of our old house.|Chúng mình đang chuyển khỏi nhà cũ.
🎤😰👥|I get nervous when I speak in front of people.|I feel relaxed when I sing alone at home.|I get bored when I listen to long speeches.|I get nervous when I speak in front people.|Mình run khi phải nói trước đông người.
📸🌄⛰️🥾|We took some photos while hiking in the mountains.|We painted a picture while sitting on the beach.|We watched a film about climbing at home.|We took some photos during hiking in the mountains.|Chúng mình chụp ảnh trong lúc leo núi.
👨‍💻🏠👕🩳|He works from home in comfortable clothes.|He wears a suit to the office every day.|He is looking for a job at a clothing shop.|He work from home in comfortable clothes.|Anh ấy làm việc ở nhà, ăn mặc thoải mái.
🚿🥶🔧|There is no hot water, so we need a repairman.|The water is nice and warm this morning.|The fridge is broken, so we need a new one.|There is no hot water, so we need to a repairman.|Không có nước nóng, phải gọi thợ sửa thôi.`,
B2:`📅⏳😰📄|I am struggling to meet the deadline for this report.|I handed in the report well ahead of schedule.|I am struggling to find a date for our holiday.|I am struggling to meeting the deadline for this report.|Mình đang chật vật để kịp hạn nộp báo cáo.
📉💼✂️|The company is cutting costs because sales have dropped.|The company is hiring because sales have doubled.|The company is moving because the rent has gone up.|The company is cutting costs because of sales have dropped.|Công ty cắt giảm chi phí vì doanh số giảm.
🗣️🏷️⬇️🤝|We managed to negotiate a better price.|We refused to pay and walked away.|We managed to borrow money from the bank.|We managed negotiating a better price.|Chúng tôi đã thương lượng được giá tốt hơn.
🌙💻☕🔁|I have been working overtime all week.|I have been on leave all week.|I have been sleeping really well lately.|I have been worked overtime all week.|Cả tuần nay mình làm thêm giờ.
🤔💡📣|She came up with a brilliant idea for the campaign.|She copied an old advert from a competitor.|She forgot to prepare anything for the meeting.|She came up to a brilliant idea for the campaign.|Cô ấy nghĩ ra một ý tưởng rất hay cho chiến dịch.
📦🔍❗↩️|The goods were sent back after failing the quality check.|The goods passed inspection and went straight to the shops.|The goods were lost somewhere at sea.|The goods were sent back after fail the quality check.|Lô hàng bị trả lại vì không đạt kiểm tra chất lượng.
🧑‍🤝‍🧑🧊😄|The new colleagues played a game to break the ice.|The old friends had an argument about money.|The chef served ice cream to the customers.|The new colleagues played a game for break the ice.|Đồng nghiệp mới chơi trò chơi để phá băng.
📈🛒🎉|Online sales have gone through the roof this month.|Online sales have collapsed this month.|Our website has been down all month.|Online sales have went through the roof this month.|Doanh số online tháng này tăng vọt.
🗓️➡️🌧️⛺|We had to put off the camping trip because of the weather.|We enjoyed the camping trip despite the heat.|We booked a hotel to celebrate the sunshine.|We had to put off the camping trip because the weather of.|Chúng tôi phải hoãn chuyến cắm trại vì thời tiết.
👨‍💼🚪📦👋|He handed in his notice and cleared his desk.|He got promoted and moved into a bigger office.|He delivered a parcel to the reception desk.|He handed in his notice and clear his desk yesterday.|Anh ấy nộp đơn nghỉ việc và dọn bàn.
💻🔒❓🆘|I am locked out of my account and need support.|I have just created a strong new password.|My laptop was stolen from the car.|I am locking out of my account and need support.|Mình không đăng nhập được tài khoản và cần hỗ trợ.
🚗💥🚓📝|The police took a statement after the accident.|The mechanic gave my car its yearly service.|The police stopped us for speeding.|The police has taken a statement after the accident.|Cảnh sát ghi lời khai sau vụ tai nạn.
🌍♻️🛍️|We should cut down on plastic to protect the environment.|We should buy more plastic bags to save time.|We should save electricity to lower our bills.|We should cut down of plastic to protect the environment.|Ta nên giảm dùng nhựa để bảo vệ môi trường.
⭐👎💬😞|The customer left a negative review online.|The customer recommended us to all their friends.|The customer asked for a catalogue by post.|The customer left a negative review in online.|Khách để lại đánh giá xấu trên mạng.
🧾🔢❌🔁|I had to redo the invoice because the figures were wrong.|I sent the invoice on time and got paid at once.|I had to reprint the poster because the colours were faded.|I had to redo the invoice because of the figures were wrong.|Mình phải làm lại hóa đơn vì số liệu sai.
🏃⏱️✈️🚪|We reached the gate just before it closed.|We waited at the gate for hours with nothing to do.|We missed the last train home.|We reached to the gate just before it closed.|Chúng tôi đến cửa ra máy bay ngay trước giờ đóng.
👩‍🏫🧑‍💼📚|She is training the new member of staff.|She is interviewing a famous author.|She is asking her manager for a pay rise.|She is training to the new member of staff.|Chị ấy đang đào tạo nhân viên mới.
🤒💻🏠|He called in sick but still checked his emails from home.|He took a day off to go to the beach.|He went to the office despite having a broken leg.|He called in sick but still check his emails from home yesterday.|Anh ấy báo ốm nhưng vẫn check email ở nhà.
🔌⚡❌🕯️|The power went out, so we had to use candles.|The power came back, so we blew out the candles.|The water was cut off, so we bought bottled water.|The power went out, so we had to using candles.|Mất điện nên chúng tôi phải thắp nến.
📊🤷‍♂️🗣️🔁|Could you go over those figures again? I didn't follow.|Well done, those figures are perfectly clear to everyone.|Could you email me the photos from the party?|Could you go over those figures again? I didn't followed.|Anh nói lại số liệu được không? Tôi chưa theo kịp.
🍼👶🌙😩|The new parents are exhausted from getting up all night.|The new parents are refreshed after a long holiday.|The students are tired from studying all night.|The new parents are exhausted from get up all night.|Bố mẹ trẻ kiệt sức vì đêm nào cũng phải dậy.
🏗️📅🐢|The construction project is running behind schedule.|The construction project finished ahead of time.|The new building was sold before it opened.|The construction project is running behind of schedule.|Dự án xây dựng đang chậm tiến độ.
👕🧺🌧️🏃|I rushed to bring the washing in before it got soaked.|I hung the washing out to dry in the sunshine.|I rushed to the shop to buy a new shirt.|I rushed to bring the washing in before it get soaked.|Mình chạy vội ra lấy quần áo trước khi bị ướt.
📵🌳🧘|I switched off my phone to unwind in nature.|I spent the whole weekend scrolling in bed.|I joined an online fitness class in my office.|I switched off my phone for unwinding in the nature.|Mình tắt điện thoại để thư giãn giữa thiên nhiên.
💼👔🪞😬|She is rehearsing her answers before a job interview.|She is celebrating after a successful job interview.|He is choosing a present for his father.|She is rehearsing her answers before of a job interview.|Cô ấy tập trả lời trước buổi phỏng vấn xin việc.
🏠🔑🏦📝|They took out a mortgage to buy their first home.|They sold their house to pay off their debts.|They rented a small flat for the summer.|They took out a mortgage for buy their first home.|Họ vay ngân hàng để mua căn nhà đầu tiên.
🤝📑🌏🚢|We have just signed a deal to export our products overseas.|We have just cancelled an order from a local shop.|We have just booked a cruise for the staff.|We have just sign a deal to export our products overseas.|Chúng tôi vừa ký hợp đồng xuất khẩu sản phẩm.
🔁📧📭🙄|I have followed up twice but still haven't had a reply.|They answered my first email within minutes.|I have deleted all the old messages from my inbox.|I have followed up twice but still haven't have a reply.|Mình nhắc hai lần rồi mà vẫn chưa được trả lời.
🧑‍🔧🛗🚫🪜|The lift is out of service, so we have to take the stairs.|The lift has been repaired, so nobody uses the stairs.|The stairs are being painted, so we have to take the lift.|The lift is out of service, so we have to taking the stairs.|Thang máy hỏng nên phải đi thang bộ.
🎯📈🏆🥳|Our team exceeded its target and got a bonus.|Our team fell short of its target and lost the bonus.|Our team lost the football final on penalties.|Our team exceeded to its target and got a bonus.|Nhóm mình vượt chỉ tiêu và được thưởng.`
};
const DATA={};
Object.keys(RAW).forEach(lv=>{ DATA[lv]=RAW[lv].split("\n").map(l=>{ const p=l.split("|"); return {lv,em:p[0],en:p[1],o:p.slice(1,5),vi:p[5]}; }).filter(x=>x.vi&&new Set(x.o).size===4); });
const LV={A2:"Cơ bản",B1:"Trung cấp",B2:"Nâng cao"};

const mascot=(n,s,c)=>window.Fun&&Fun.mascot?Fun.mascot(n,s,c):"";
const sfx=n=>{ try{ window.Fun&&Fun.sfx&&Fun.sfx(n); }catch(e){} };
const buzz=p=>{ try{ window.Fun&&Fun.buzz&&Fun.buzz(p); }catch(e){} };
const speak=t=>{ try{ window.Speech&&Speech.speak&&Speech.speak(t); }catch(e){} };
const bests=()=>(A.state&&A.state.flags&&A.state.flags.emojiBest)||{};
const best=l=>+bests()[l]||0;
const myLevel=()=>{ const l=String((A.state&&A.state.profile&&A.state.profile.level)||""); return /^(B2|C)/.test(l)?"B2":/^B1/.test(l)?"B1":"A2"; };

function css(){
  if(document.getElementById("ejCss")) return;
  const s=document.createElement("style"); s.id="ejCss"; s.textContent=`
.ej-wrap{max-width:560px;margin:0 auto}
.ej-wrap .btn{min-height:44px}
.ej-stage{margin:10px 0;padding:18px 10px;border-radius:var(--r-xl);border:1px solid var(--stroke);box-shadow:var(--shadow);text-align:center;background:linear-gradient(180deg,#FBEFDD,#F1D6B8)}
[data-theme="dark"] .ej-stage{background:linear-gradient(180deg,#46342A,#33251E)}
.ej-em{font-size:clamp(34px,11vw,56px);line-height:1.3;white-space:nowrap;font-family:"Apple Color Emoji","Noto Color Emoji","Segoe UI Emoji",sans-serif}
.ej-ask{margin:8px 0 0;font-size:13px;font-weight:700;color:#6E412E}
[data-theme="dark"] .ej-ask{color:#F0D9C4}
.ej-wrap .gm-opts{grid-template-columns:1fr}
.ej-wrap .gm-opt{min-height:52px;overflow-wrap:anywhere;line-height:1.4}
.ej-en{font-size:17px;font-weight:800;margin:8px 0 4px;color:var(--ink);overflow-wrap:anywhere}
.ej-vi{margin:0;color:var(--ink2)}
.ej-acts{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0}
#ejNext{scroll-margin-bottom:110px}
.ej-levels{display:grid;gap:8px;margin:14px auto 0;max-width:360px}
.ej-levels .btn{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;min-height:52px}
.ej-res{display:flex;align-items:center;gap:10px;text-align:left;padding:8px 8px 8px 12px;border-radius:12px;border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font-size:14px;line-height:1.45}
.ej-res>div{flex:1;min-width:0;overflow-wrap:anywhere}
.ej-res small{display:block;color:var(--ink2)}`;
  document.head.appendChild(s);
}

let stop=null;  // gỡ phím của ván đang chơi
route(/^\/game\/emoji$/, ()=>{ css(); menu(view()); });

function menu(v){
  if(stop) stop();
  const mine=myLevel();
  v.innerHTML=`<div class="ej-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot("happy",110,"float")}
  <h1 class="display">Đoán câu bằng emoji</h1><p>Nhìn dãy emoji, chọn câu tiếng Anh đúng và khớp nhất. ${ROUNDS} câu một lượt, trả lời trong ${SECS} giây để được cộng điểm thưởng.</p>
  <div class="ej-levels">${Object.keys(LV).map(l=>`<button class="btn ${l===mine?"primary":"ghost"}" data-lv="${l}"><b>${l} · ${LV[l]}</b><span>Kỷ lục ${best(l)}</span></button>`).join("")}</div></section></div>`;
  $$("[data-lv]",v).forEach(b=>b.onclick=()=>{ sfx("tap"); play(v,b.dataset.lv); });
}

const recent={};  // tránh lặp câu giữa các lượt trong cùng phiên
function deal(lv){
  const seen=recent[lv]||(recent[lv]=new Set());
  let free=DATA[lv].filter(x=>!seen.has(x));
  if(free.length<ROUNDS){ seen.clear(); free=DATA[lv].slice(); }
  const out=A.shuffle(free.slice()).slice(0,ROUNDS); out.forEach(x=>seen.add(x)); return out;
}

function play(v,level){
  if(stop) stop();
  const gen=A._gen, deck=deal(level), done=[];
  let n=0, score=0, right=0, streak=0, q=null, opts=[], left=SECS, over=true, tid=0;
  v.innerHTML=`<div class="ej-wrap">${A.backLink("/train","Thoát")}<div class="gm-top"><div class="gm-stat"><small>Câu</small><span id="ejN"></span></div>
  <div class="gm-stat" style="text-align:center"><small>Cấp độ</small><span>${level}</span></div>
  <div class="gm-stat" style="text-align:right"><small>Điểm</small><span id="ejS">0</span></div></div>
  <div class="gm-bar" aria-hidden="true"><i></i></div><div id="ejQ"></div><div id="ejA" aria-live="polite"></div></div>`;
  const box=$("#ejQ",v);
  const gone=()=>A._gen!==gen||!box.isConnected;
  const bar=()=>{ const b=$(".gm-bar i",v); if(b) b.style.transform=`scaleX(${left/SECS})`; };
  function tick(id){ if(id!==tid||over||gone()) return; left=Math.max(0,left-.25); bar(); if(left>0) A.later(()=>tick(id),250); }
  function round(){
    q=deck[n]; opts=A.shuffle(q.o.slice()); over=false; left=SECS; const id=++tid;
    $("#ejN",v).textContent=(n+1)+"/"+deck.length; bar(); $("#ejA",v).innerHTML="";
    box.innerHTML=`<div class="ej-stage"><div class="ej-em" role="img" aria-label="${esc(q.em)}">${q.em}</div><p class="ej-ask">Câu nào đúng với hình?</p></div>
    <div class="gm-opts">${opts.map((o,i)=>`<button type="button" class="gm-opt" data-i="${i}" lang="en">${esc(o)}</button>`).join("")}</div>`;
    $$(".gm-opt",v).forEach(b=>b.onclick=()=>pick(+b.dataset.i));
    window.scrollTo(0,0);
    A.later(()=>tick(id),250);
  }
  function pick(i){
    if(over||gone()||!opts[i]) return;
    over=true;
    const ok=opts[i]===q.en, bonus=ok?Math.ceil(left/SECS*10):0, gain=ok?10+bonus:0;
    if(ok){ right++; streak++; score+=gain; sfx(streak%3===0?"combo":"right"); buzz(12); }
    else { streak=0; sfx("wrong"); buzz([40,30,40]); }
    done.push({q,ok}); $("#ejS",v).textContent=score;
    $$(".gm-opt",v).forEach((b,j)=>{ b.disabled=true; if(opts[j]===q.en) b.classList.add("good"); else if(j===i) b.classList.add("bad"); });
    const last=n===deck.length-1;
    $("#ejA",v).innerHTML=`<div class="st-fb"><b>${ok?`+${gain}`+(bonus?` (thưởng nhanh +${bonus})`:""):"Chưa đúng rồi."}</b><p class="ej-en" lang="en">${esc(q.en)}</p><p class="ej-vi">${esc(q.vi)}</p></div>
    <div class="ej-acts"><button type="button" class="btn ghost" data-say="${esc(q.en)}">🔊 Nghe lại</button><button type="button" class="btn primary" id="ejNext">${last?"Xem kết quả":"Câu tiếp ▶"}</button></div>`;
    $("#ejNext",v).onclick=next;
    const at=n, line=q.en;
    A.later(()=>{ if(!gone()&&n===at&&over) speak(line); },300);
    $("#ejNext",v).scrollIntoView({block:"nearest"});
  }
  function next(){
    if(!over||gone()) return;
    if(n+1>=deck.length) end(); else { n++; round(); }
  }
  function cleanup(){ removeEventListener("keydown",onKey); removeEventListener("hashchange",cleanup); if(stop===cleanup) stop=null; }
  function onKey(e){
    if(gone()){ cleanup(); return; }
    if(e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
    if(/^[1-4]$/.test(e.key)) pick(+e.key-1);
    else if(e.key==="Enter"&&over&&!e.target.closest("button,a")){ e.preventDefault(); next(); }
  }
  function end(){
    cleanup(); tid++;
    const prev=best(level), nb=score>prev;
    if(nb&&A.state){ A.state.flags=A.state.flags||{}; A.state.flags.emojiBest={...bests(),[level]:score}; }
    const xp=5+right; A.addXP&&A.addXP(xp); A.save&&A.save(); sfx("level"); if(right===deck.length&&A.confetti) A.confetti();
    v.innerHTML=`<div class="ej-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot(right>=8?"cheer":right>=5?"happy":"think",110,"float")}
    <div class="big">${score}</div><p>${nb?"Kỷ lục mới!":"Kỷ lục "+level+": "+prev}</p><p>Đúng ${right}/${deck.length} câu · +${xp} XP</p>
    <div style="display:grid;gap:6px;margin-top:14px">${done.map(({q,ok})=>`<div class="ej-res"><div><span>${ok?"✅":"📌"} ${q.em}</span><br><b lang="en">${esc(q.en)}</b><small>${esc(q.vi)}</small></div><button type="button" class="btn icon sm" data-say="${esc(q.en)}" aria-label="Nghe ${esc(q.en)}">🔊</button></div>`).join("")}</div>
    <div class="gm-row"><button class="btn primary" id="gmAgain">Chơi lại</button><button class="btn ghost" id="ejLv">Đổi cấp độ</button><a class="btn ghost" href="#/train">Xong</a></div></section></div>`;
    $("#gmAgain",v).onclick=()=>play(v,level);
    $("#ejLv",v).onclick=()=>menu(v);
    window.scrollTo(0,0);
  }

  stop=cleanup; addEventListener("keydown",onKey); addEventListener("hashchange",cleanup);
  round();
}
window.__emojiData={DATA};
})();
