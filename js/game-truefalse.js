/* Cacao English: "Đúng hay sai? Nghe nhanh", route #/game/truefalse
   Nhìn tranh và chú thích, nghe một câu tiếng Anh, chạm ĐÚNG hoặc SAI. Một lượt 60 giây.
   Kỷ lục: state.flags.tfBest = {A2:điểm, B1:điểm, B2:điểm} */
(function(){
const A=window.App; if(!A||!A.route) return;
const {route,view,$,$$,esc}=A;
const SECS=60;

/* mỗi dòng: emoji|chú thích (đúng với tranh)|câu đọc|T hoặc F|giải thích
   Câu F chỉ sai đúng một chi tiết: giờ, con số, giới từ / vị trí, hoặc chủ ngữ. */
const RAW={
A2:`🧑‍🍳🍜🕗|Đầu bếp nấu phở lúc 8 giờ sáng|The chef cooks pho at eight o'clock in the morning.|T|eight o'clock in the morning = 8 giờ sáng.
🐱📦⬇️|Con mèo nằm trong cái hộp|The cat is under the box.|F|Con mèo ở TRONG hộp: in the box, không phải under.
👩📖☕|Cô gái đọc sách và uống cà phê|The girl is reading a book and drinking coffee.|T|reading a book = đọc sách, drinking coffee = uống cà phê.
🍎🍎🍎|Có ba quả táo trên bàn|There are four apples on the table.|F|Tranh có ba quả: three apples, không phải four.
👨🚲🏢|Anh ấy đạp xe đi làm|He goes to work by bike.|T|by bike = bằng xe đạp.
🐶🌳😴|Con chó ngủ dưới gốc cây|The dog is sleeping under the tree.|T|under the tree = dưới gốc cây.
👦⚽🕔|Cậu bé đá bóng lúc 5 giờ chiều|The boy plays football at seven in the evening.|F|Lúc 5 giờ chiều: at five, không phải seven.
👵🌷💧|Bà đang tưới hoa|My grandfather is watering the flowers.|F|Người tưới hoa là bà: grandmother, không phải grandfather.
🔑🛋️👆|Chìa khóa nằm trên ghế sofa|The keys are on the sofa.|T|on the sofa = ở trên ghế sofa.
👨‍👩‍👧‍👦🍲🕖|Cả nhà ăn tối lúc 7 giờ|The family has dinner at seven o'clock.|T|have dinner = ăn tối, seven = 7.
🐟🐟🫙|Có hai con cá trong bể|There are two fish in the tank.|T|two fish: số nhiều của fish vẫn là fish.
👩‍⚕️🏥🌙|Cô y tá làm việc ban đêm|The nurse works in the morning.|F|Cô ấy làm ban đêm: at night, không phải in the morning.
🚌🏫⬅️|Xe buýt đỗ trước cổng trường|The bus is in front of the school.|T|in front of = ở phía trước.
👦🥛🛏️|Em bé uống sữa trước khi đi ngủ|The boy drinks milk after he wakes up.|F|Em bé uống trước khi ngủ: before he goes to bed.
🌧️👧☂️|Cô bé cầm ô đi dưới mưa|The girl has an umbrella because it is raining.|T|umbrella = cái ô, it is raining = trời đang mưa.
🐈🪑⬇️|Con mèo ở dưới cái ghế|The cat is on the chair.|F|Con mèo ở DƯỚI ghế: under the chair, không phải on.
👨‍🏫🧒🧒📚|Thầy giáo dạy hai học sinh|The teacher has three students.|F|Chỉ có hai học sinh: two students, không phải three.
🛒🥚🥚|Mẹ mua mười quả trứng ở chợ|Mum buys twelve eggs at the market.|F|Mẹ mua mười quả: ten, không phải twelve.
🧔🚗🧽|Bố rửa ô tô vào Chủ nhật|Dad washes the car on Sunday.|T|on Sunday = vào Chủ nhật.
👩‍🍳🎂🎈|Chị làm bánh sinh nhật|My brother is making a birthday cake.|F|Người làm bánh là chị: my sister, không phải my brother.
📱🛏️⬇️|Điện thoại nằm dưới gầm giường|The phone is under the bed.|T|under the bed = dưới gầm giường.
🏃‍♂️🌅🕕|Anh ấy chạy bộ lúc 6 giờ sáng|He runs at six o'clock in the morning.|T|six in the morning = 6 giờ sáng.
👫🎬🍿|Hai bạn xem phim ở rạp|Three friends are watching a film.|F|Chỉ có hai bạn: two friends, không phải three.
🐦🌳⬆️|Con chim đậu trên cây|The bird is in the tree.|T|Chim đậu trên cành cây thì nói in the tree.
👧🎹🎶|Bé gái chơi đàn piano|The boy is playing the piano.|F|Người chơi đàn là bé gái: the girl, không phải the boy.
👨🛒🍞|Ông mua bánh mì ở tiệm|The old man is buying bread.|T|buying bread = mua bánh mì.
🖼️🛋️⬆️|Bức tranh treo phía trên ghế sofa|The picture is above the sofa.|T|above = phía trên, không chạm vào.
🏊‍♀️🌊☀️|Cô ấy bơi ở biển vào mùa hè|She swims in the sea in winter.|F|Cô ấy bơi vào mùa hè: in summer, không phải in winter.
🐕🐕🐕🏃|Ba con chó đang chạy|Three dogs are running.|T|three dogs = ba con chó.
👶😭🌙|Em bé khóc vào ban đêm|The baby is crying in the morning.|F|Em bé khóc ban đêm: at night, không phải in the morning.
🍌🧺➡️|Quả chuối nằm cạnh cái giỏ|The banana is in the basket.|F|Quả chuối nằm CẠNH giỏ: next to, không phải in.
👨‍🌾🐄🐄|Bác nông dân nuôi hai con bò|The farmer has five cows.|F|Bác có hai con: two cows, không phải five.
💇‍♀️✂️🕙|Cô ấy cắt tóc lúc 10 giờ|She gets a haircut at ten o'clock.|T|get a haircut = đi cắt tóc, ten = 10.
🚦🚶‍♂️🔴|Người đàn ông đứng chờ đèn đỏ|The man is waiting at the red light.|T|wait at the red light = chờ đèn đỏ.
👩💻🏠|Chị Lan làm việc ở nhà|Lan works at a bank.|F|Chị Lan làm ở nhà: at home, không phải at a bank.
🎒📕⬇️|Quyển sách ở trong ba lô|The book is in the backpack.|T|in the backpack = trong ba lô.
🧒🦷🪥|Cậu bé đánh răng buổi sáng|The boy brushes his teeth in the evening.|F|Cậu đánh răng buổi sáng: in the morning.
🌳🏠🌳|Ngôi nhà nằm giữa hai cái cây|The house is between two trees.|T|between = ở giữa hai vật.
👩‍👧🛍️👗|Mẹ mua váy cho con gái|The mother is buying a dress for her son.|F|Mua váy cho con gái: her daughter, không phải her son.
⏰😴🕘|Chủ nhật anh ấy ngủ đến 9 giờ|On Sunday he sleeps until six o'clock.|F|Anh ấy ngủ đến 9 giờ: nine, không phải six.`,

B1:`✈️🕤🧳|Chuyến bay đã cất cánh lúc 9 giờ 30|The flight took off at half past nine.|T|take off = cất cánh, half past nine = 9 giờ 30.
👨‍💼📧📧📧|Anh ấy đã gửi ba email sáng nay|He has sent thirty emails this morning.|F|Chỉ ba email: three, không phải thirty.
🏦↔️🏤|Ngân hàng nằm đối diện bưu điện|The bank is opposite the post office.|T|opposite = đối diện.
👩‍🍳🍲🔥|Mẹ đang nấu canh thì mất điện|Dad was cooking soup when the power went out.|F|Người đang nấu là mẹ: Mum, không phải Dad.
🧒📏⬆️|Em trai cao hơn chị gái|The boy is taller than his sister.|T|taller than = cao hơn.
🚗⛽🕳️|Xe hết xăng giữa đường|The car has run out of petrol.|T|run out of = hết, cạn.
📅🎓2️⃣|Cô ấy tốt nghiệp hai năm trước|She graduated two months ago.|F|Hai NĂM trước: two years ago, không phải two months.
🐱🚪🔙|Con mèo trốn sau cánh cửa|The cat is hiding behind the door.|T|behind = phía sau.
👨‍🔧🚿🕑|Thợ sửa ống nước sẽ đến lúc 2 giờ chiều|The plumber is coming at twelve o'clock.|F|Hẹn lúc 2 giờ chiều: two, không phải twelve.
🏨🛏️3️⃣|Họ đặt phòng khách sạn ba đêm|They have booked a room for three nights.|T|for three nights = trong ba đêm.
🌉🚶‍♀️🌊|Cô ấy đi bộ qua cầu|She is walking across the bridge.|T|walk across = đi ngang qua.
👧📚🕚|Bạn ấy học đến 11 giờ đêm qua|She studied until eleven o'clock last night.|T|until eleven = cho đến 11 giờ.
🧥🌡️❄️|Hôm nay lạnh hơn hôm qua|Today is warmer than yesterday.|F|Hôm nay LẠNH hơn: colder, không phải warmer.
👨‍👩‍👦🏖️🗓️|Gia đình đi Đà Nẵng tuần trước|The family went to Da Nang last week.|T|last week = tuần trước.
💼🚇📱|Ông Nam để quên cặp trên tàu|Mr Nam left his bag at the office.|F|Quên trên tàu: on the train, không phải at the office.
🍕🍕8️⃣|Pizza được cắt thành tám miếng|The pizza has been cut into eight slices.|T|cut into eight slices = cắt thành tám miếng.
🧑‍🎨🖌️🏠|Bố đã sơn xong tường bếp|Dad has just painted the bedroom wall.|F|Bố sơn tường BẾP: the kitchen wall, không phải bedroom.
📦🚚📅|Gói hàng sẽ đến vào thứ Sáu|The parcel will arrive on Friday.|T|on Friday = vào thứ Sáu.
👩‍💻🕔🏃‍♀️|Chị ấy thường tan làm lúc 5 giờ|She usually finishes work at nine.|F|Tan làm lúc 5 giờ: at five, không phải nine.
🗺️🏫➡️🏥|Bệnh viện ở bên phải trường học|The hospital is to the right of the school.|T|to the right of = ở bên phải của.
🎸👦3️⃣|Cậu ấy học guitar được ba năm rồi|He has been learning the guitar for three years.|T|for three years = được ba năm.
🛫👵🇯🇵|Bà chưa bao giờ đi Nhật|My grandmother has been to Japan twice.|F|Bà chưa từng đi Nhật: has never been to Japan.
🚧🚌🔁|Vì sửa đường, xe buýt phải đi vòng|The bus has to take another route because of the roadworks.|T|roadworks = công trình sửa đường.
👨‍🍳🥚4️⃣|Công thức cần bốn quả trứng|The recipe needs two eggs.|F|Cần bốn quả: four eggs, không phải two.
🧒🚴🌳|Các con đạp xe quanh hồ|The children are cycling around the lake.|T|around the lake = quanh hồ.
☂️🚕🌧️|Trời mưa nên họ bắt taxi|They took a bus because it was raining.|F|Họ đi taxi: a taxi, không phải a bus.
🏢🛗5️⃣|Văn phòng ở tầng năm|The office is on the fourth floor.|F|Tầng năm: the fifth floor, không phải fourth.
👩‍⚕️💊🍽️|Bác sĩ dặn uống thuốc sau bữa ăn|You should take the medicine before meals.|F|Uống SAU bữa ăn: after meals, không phải before.
⚽🏆2️⃣|Đội nhà thắng hai không|The home team won two nil.|T|two nil = hai không.
👔🧺🕐|Anh ấy phải nộp báo cáo trước 1 giờ|He must hand in the report before three o'clock.|F|Hạn là trước 1 giờ: one, không phải three.
🐕📮🏃|Con chó đuổi theo người đưa thư|The postman is chasing the dog.|F|Con CHÓ đuổi người đưa thư: the dog is chasing the postman.
📸🗼👫|Một người lạ chụp ảnh giúp hai bạn|A stranger is taking a photo of the two friends.|T|take a photo of = chụp ảnh ai.
🪟🌬️📄|Gió thổi tờ giấy bay ra ngoài cửa sổ|The paper blew out of the window.|T|out of the window = ra ngoài cửa sổ.
👨‍🏫🗣️🤫|Cô giáo bảo học sinh đừng nói chuyện|The teacher told the students to stop talking.|T|tell someone to stop = bảo ai ngừng làm gì.
🛋️🚪🔙|Ghế sofa được đặt giữa hai cửa sổ|The sofa is opposite the two windows.|F|Sofa ở GIỮA hai cửa sổ: between, không phải opposite.
🎂👧🔟|Bé Mai vừa tròn mười tuổi|Mai has just turned twelve.|F|Mai tròn mười tuổi: ten, không phải twelve.
🧑‍🚒🔥🏚️|Lính cứu hỏa đã dập tắt đám cháy|The firefighters have put out the fire.|T|put out a fire = dập lửa.
🚆🕠⏳|Tàu bị trễ nửa tiếng|The train is delayed by an hour.|F|Trễ nửa tiếng: half an hour, không phải an hour.
👩‍🦱🥗🚭|Chị ấy đã bỏ ăn thịt|Her husband has given up eating meat.|F|Người bỏ thịt là chị ấy: she, không phải her husband.
🏞️⛺🌲|Họ cắm trại cạnh con sông|They are camping far from the river.|F|Họ cắm trại CẠNH sông: beside the river, không phải far from.`,

B2:`📊📉🗓️|Doanh số quý này giảm 15%|Sales have fallen by fifteen percent this quarter.|T|fall by = giảm đi một lượng.
🏗️🌉📅|Cây cầu được xây xong năm ngoái|The bridge was completed last month.|F|Xong từ năm ngoái: last year, không phải last month.
👨‍💼🤝🖊️|Giám đốc đã ký hợp đồng trước khi kế toán đến|The accountant had already signed the contract when the director arrived.|F|Người ký trước là giám đốc: hai chủ ngữ bị đảo.
🚆💨🕗|Khi cô ấy đến ga lúc 8 giờ thì tàu đã đi rồi|By the time she reached the station, the train had left.|T|had left = đã rời đi trước đó.
⏳👩‍💻3️⃣|Cô ấy đã viết báo cáo suốt ba tiếng|She has been working on the report for eight hours.|F|Mới ba tiếng: three hours, không phải eight.
🏛️🔒🔧|Bảo tàng đang đóng cửa để sửa chữa|The museum is being renovated, so it is closed.|T|is being renovated = đang được sửa.
💡🤝👥|Ý tưởng đó do thực tập sinh đề xuất|The idea was put forward by the manager.|F|Thực tập sinh đề xuất: the intern, không phải the manager.
🌧️❌⚽|Trận đấu bị hoãn vì mưa|The match was put off because of the rain.|T|put off = hoãn lại.
📦↩️7️⃣|Khách được đổi trả trong vòng bảy ngày|Items can be returned within thirty days.|F|Chỉ trong bảy ngày: seven, không phải thirty.
🧑‍🔬🧪🔟|Thí nghiệm được lặp lại mười lần|The experiment was repeated two times.|F|Lặp lại mười lần: ten times, không phải two.
🚗🔧👨‍🔧|Anh ấy thuê thợ sửa xe cho mình|He had his car repaired at a garage.|T|have something done = nhờ người khác làm.
📱🔋🪫|Nếu pin không hết thì cô ấy đã gọi rồi|She would have called if her battery hadn't died.|T|Câu điều kiện loại 3: thực tế pin đã hết nên không gọi.
🏢🕴️🔟|Cuộc họp bị dời từ 9 giờ sang 10 giờ|The meeting has been moved from ten to nine.|F|Dời TỪ 9 SANG 10: from nine to ten.
👨‍🌾🌾🌊|Lũ đã phá hỏng gần hết mùa màng|Most of the crops were damaged by the flood.|T|most of = phần lớn.
🛣️🚧⬅️|Cửa hàng ở ngay trước khi tới cầu vượt|The shop is just beyond the flyover.|F|Trước khi tới cầu vượt: just before, không phải beyond.
🎤👏🧑‍🎓|Cả hội trường đứng dậy vỗ tay cho diễn giả|The speaker received a standing ovation.|T|standing ovation = đứng dậy vỗ tay.
💰📈2️⃣|Giá thuê nhà đã tăng gấp đôi|The rent has tripled.|F|Tăng gấp đôi: doubled, không phải tripled.
🧳🛂⏱️|Hành khách phải có mặt hai tiếng trước giờ bay|Passengers are required to arrive three hours before departure.|F|Có mặt trước hai tiếng: two hours, không phải three.
👩‍💼📞🙅‍♀️|Trợ lý nói sếp đang họp, không nghe máy được|The assistant said her boss was in a meeting.|T|Câu tường thuật: is chuyển thành was.
🏥👶🕒|Em bé chào đời lúc 3 giờ sáng|The baby was born at three in the afternoon.|F|3 giờ SÁNG: in the morning, không phải in the afternoon.
🚴‍♂️🚗🐢|Kẹt xe nên đi xe đạp còn nhanh hơn ô tô|Cycling turned out to be quicker than driving.|T|turn out = hóa ra.
🖨️📄📄|Máy in hết giấy nên tài liệu chưa được in|The documents haven't been printed yet.|T|haven't been printed yet = chưa được in.
🎓📜🥇|Chị ấy được trao học bổng toàn phần|Her brother was awarded a full scholarship.|F|Người nhận là chị ấy: she, không phải her brother.
🏠🌳⬅️|Bãi đỗ xe nằm phía sau tòa nhà|The car park is located at the rear of the building.|T|at the rear of = ở phía sau.
🧾💳5️⃣|Đơn hàng trên năm trăm nghìn được miễn phí giao|Delivery is free on orders over five million dong.|F|Trên năm trăm NGHÌN: five hundred thousand, không phải five million.
🌋🏃‍♂️🏘️|Dân làng đã được sơ tán kịp thời|The villagers were evacuated in time.|T|in time = kịp lúc.
📉🏭👷|Công ty phải cắt giảm hai mươi nhân viên|The company had to lay off twelve workers.|F|Cắt giảm hai mươi người: twenty, không phải twelve.
🕰️🏫🔔|Lẽ ra anh ấy phải đến lúc 8 giờ nhưng 9 giờ mới tới|He was supposed to arrive at eight.|T|be supposed to = lẽ ra phải.
🛠️🛗🚶|Thang máy hỏng nên họ phải đi cầu thang bộ|They had to take the stairs as the lift was out of order.|T|out of order = bị hỏng.
🌡️🤒🏠|Cô ấy bị sốt nên sếp nhất định bắt cô ấy ở nhà|Her boss insisted that he stay at home.|F|Người được bảo ở nhà là cô ấy: she, không phải he.
🧑‍⚖️📑✅|Đề xuất đã được hội đồng thông qua|The proposal was approved by the manager.|F|Hội đồng thông qua: by the board, không phải by the manager.
📚🔇🚫|Trong thư viện không được phép ăn uống|Eating and drinking are not allowed in the library.|T|not allowed = không được phép.
🚁🏔️🧗|Người leo núi được cứu bằng trực thăng|The climber was rescued by boat.|F|Cứu bằng trực thăng: by helicopter, không phải by boat.
🗳️📋6️⃣|Sáu trong mười người được hỏi thích làm từ xa|Six out of ten people surveyed prefer remote work.|T|six out of ten = sáu trên mười.
🛫🌫️🕓|Chuyến bay bị hoãn đến 4 giờ vì sương mù|The flight has been put off until six o'clock.|F|Hoãn đến 4 giờ: four, không phải six.
🎨🖼️🔍|Bức tranh được cho là đã hơn hai trăm năm tuổi|The painting is believed to be over two hundred years old.|T|is believed to be = được cho là.
👨‍👩‍👧🏡🔑|Họ mới chuyển đến nhà mới chưa đầy một tuần|They have been living in the new house for less than a week.|T|less than a week = chưa đầy một tuần.
🚇⬇️🏙️|Đường hầm chạy bên dưới trung tâm thành phố|The tunnel runs above the city centre.|F|Đường hầm chạy BÊN DƯỚI: beneath, không phải above.
🧑‍💻🔐❗|Tin tặc đã đánh cắp dữ liệu khách hàng|The customer data was stolen by a former employee.|F|Thủ phạm là tin tặc: hackers, không phải a former employee.
🍽️🧍🧍⌛|Vì không đặt bàn trước nên họ phải chờ bốn mươi phút|Had they booked a table, they might not have had to wait.|T|Had they booked = If they had booked: họ đã không đặt bàn nên phải chờ.`
};

const DATA={};
for(const l in RAW) DATA[l]=RAW[l].split("\n").map(r=>{ const [em,cap,en,tf,why]=r.split("|"); return {em,cap,en,ok:tf==="T",why}; });
const LV={A2:"Câu ngắn, việc hằng ngày",B1:"Thì quá khứ, so sánh, vị trí",B2:"Bị động, điều kiện, cụm động từ"};

const mascot=(n,s,c)=>window.Fun&&Fun.mascot?Fun.mascot(n,s,c):"";
const sfx=n=>{ try{ window.Fun&&Fun.sfx&&Fun.sfx(n); }catch(e){} };
const buzz=p=>{ try{ window.Fun&&Fun.buzz&&Fun.buzz(p); }catch(e){} };
const speak=(t,slow)=>{ try{ if(window.Speech) Speech.speak(t,slow?{slow:true}:{}); }catch(e){} };
const hush=()=>{ try{ window.Speech&&Speech.stop&&Speech.stop(); }catch(e){} };
const canHear=t=>{ const S=window.Speech; return !!S&&!!(S.ttsOK||(S.hasClip&&S.hasClip(t))); };
const bests=()=>(A.state.flags&&A.state.flags.tfBest)||{};
const best=l=>+bests()[l]||0;
const mult=c=>Math.min(3,1+Math.floor(c/4));

function css(){
  if(document.getElementById("tfCss")) return;
  const s=document.createElement("style"); s.id="tfCss"; s.textContent=`
.tf-wrap{max-width:560px;margin:0 auto}
.tf-wrap .btn{min-height:44px}
.tf-card{margin:8px 0;padding:14px 12px;border-radius:var(--r-xl);border:1px solid var(--stroke);border-bottom:8px solid #6E412E;box-shadow:var(--shadow);text-align:center;background:linear-gradient(180deg,#FFF6EA,#EBCFA6);color:#4A2E22}
[data-theme="dark"] .tf-card{background:linear-gradient(180deg,#46342A,#33251E);color:#F6E4D1}
.tf-em{font-size:clamp(36px,12vw,58px);line-height:1.3;white-space:nowrap;font-family:"Apple Color Emoji","Noto Color Emoji","Segoe UI Emoji",sans-serif}
.tf-cap{margin:6px 0 0;font-size:15px;font-weight:700;line-height:1.45;overflow-wrap:anywhere}
.tf-text{margin:6px 0 0;font-size:15px;font-weight:600}
.tf-combo{min-height:26px;text-align:center;font-weight:800;font-size:15px;color:#8A4B2D}
[data-theme="dark"] .tf-combo{color:#F0C49C}
.tf-audio{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:4px 0 10px}
.tf-audio [aria-pressed="true"]{background:#6E412E;color:#FFF6EA;border-color:#4A2E22}
.tf-pick{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.tf-btn{min-height:76px;border-radius:var(--r-lg);border:0;border-bottom:5px solid rgba(0,0,0,.28);font:inherit;font-size:22px;font-weight:800;color:#fff;cursor:pointer;touch-action:manipulation}
.tf-btn[data-a="1"]{background:#4F7A4A}
.tf-btn[data-a="0"]{background:#A6493A}
.tf-btn:active{transform:translateY(2px)}
.tf-btn:disabled{cursor:default;opacity:.45}
.tf-btn.sel:disabled{opacity:1}
.tf-fb{margin-top:10px;text-align:center;font-weight:700;font-size:15px;color:var(--ink2);min-height:24px}
.tf-why{text-align:left;margin-top:6px;padding:11px 13px;border-radius:var(--r-md);background:color-mix(in oklab,#EBCFA6 35%,var(--surface-hi));color:var(--ink);font-size:14px;line-height:1.5;font-weight:600}
.tf-why b{display:block;font-size:16px;overflow-wrap:anywhere}
#tfNext{width:100%;min-height:50px;margin-top:8px;scroll-margin-bottom:110px}
.tf-levels{display:grid;gap:8px;margin:14px auto 0;max-width:380px}
.tf-levels .btn{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;min-height:56px;text-align:left}
.tf-levels small{display:block;font-weight:600;opacity:.8}
.tf-res{display:block;width:100%;text-align:left;padding:9px 12px;border-radius:12px;border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font:inherit;font-size:14px;line-height:1.45;cursor:pointer;overflow-wrap:anywhere}
.tf-res span{display:block;color:var(--ink2)}`;
  document.head.appendChild(s);
}

let stopGame=null, slowOn=false;
route(/^\/game\/truefalse$/, ()=>{ if(stopGame) stopGame(); css(); menu(view()); });

function menu(v){
  v.innerHTML=`<div class="tf-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot("happy",110,"float")}
  <h1 class="display">Đúng hay sai? Nghe nhanh</h1><p>Xem tranh và chú thích, nghe một câu tiếng Anh rồi chạm ĐÚNG hoặc SAI. Bạn có ${SECS} giây, đúng liên tiếp được nhân điểm. Đồng hồ dừng khi xem giải thích.</p>
  <div class="tf-levels">${Object.keys(LV).map((l,i)=>`<button class="btn ${i?"ghost":"primary"}" data-lv="${l}"><span><b>${l}</b><small>${LV[l]}</small></span><span>Kỷ lục ${best(l)}</span></button>`).join("")}</div></section></div>`;
  $$("[data-lv]",v).forEach(b=>b.onclick=()=>{ sfx("tap"); play(v,b.dataset.lv); });
}

const seen=new Set();   /* tránh lặp câu giữa các lượt trong cùng phiên */
function play(v,level){
  if(stopGame) stopGame();
  const gen=A._gen, hash=location.hash;
  let queue=[], q=null, score=0, right=0, total=0, combo=0, top=0, left=SECS, raf=0, last=0, turn=0, shown=0;
  let locked=true, paused=false, stopped=false;
  const missed=[];

  v.innerHTML=`<div class="tf-wrap">${A.backLink("/train","Thoát")}<div class="gm-top"><div class="gm-stat"><small>Điểm</small><span id="tfS">0</span></div>
  <div class="gm-stat" style="text-align:center"><small>Cấp độ</small><span>${level}</span></div>
  <div class="gm-stat" style="text-align:right"><small>Còn</small><span id="tfT">${SECS}s</span></div></div>
  <div class="gm-bar" aria-hidden="true"><i id="tfBar"></i></div><div class="tf-combo" id="tfC" aria-live="polite"></div>
  <div id="tfCard"></div>
  <div class="tf-audio"><button type="button" class="btn primary" id="tfRe">🔊 Nghe lại</button><button type="button" class="btn ghost" id="tfSlow" aria-pressed="${slowOn}">🐢 Đọc chậm</button></div>
  <div class="tf-pick"><button type="button" class="tf-btn" data-a="1">✓ ĐÚNG</button><button type="button" class="tf-btn" data-a="0">✗ SAI</button></div>
  <div class="tf-fb" id="tfF" aria-live="polite"></div></div>`;
  const bar=$("#tfBar",v);

  const gone=()=>A._gen!==gen||location.hash!==hash||!bar.isConnected;
  function cleanup(){
    if(stopped) return; stopped=true; if(raf) cancelAnimationFrame(raf); raf=0;
    removeEventListener("hashchange",onHash); removeEventListener("keydown",onKey);
    if(stopGame===cleanup) stopGame=null;
  }
  const onHash=()=>{ if(location.hash!==hash) cleanup(); };
  /* dt bị chặn trên nên chuyển sang tab khác không mất giờ */
  function frame(now){
    raf=0; if(stopped) return; if(gone()){ cleanup(); return; }
    const dt=document.hidden?0:Math.min(.1,Math.max(0,(now-(last||now))/1000)); last=now;
    if(!paused){
      left-=dt; bar.style.transform=`scaleX(${Math.max(0,left/SECS)})`; $("#tfT",v).textContent=Math.max(0,Math.ceil(left))+"s";
      if(left<=0){ end(); return; }
    }
    raf=requestAnimationFrame(frame);
  }

  function deal(){
    let free=DATA[level].filter(x=>!seen.has(x));
    if(!free.length){ DATA[level].forEach(x=>seen.delete(x)); free=DATA[level].filter(x=>x!==q); }
    return A.shuffle(free);
  }
  function round(){
    if(!queue.length) queue=deal();
    q=queue.pop(); seen.add(q); locked=false; paused=false; shown=Date.now(); const my=++turn;
    $("#tfCard",v).innerHTML=`<div class="tf-card"><div class="tf-em" role="img" aria-label="${esc(q.cap)}">${q.em}</div><p class="tf-cap">${esc(q.cap)}</p>${canHear(q.en)?"":`<p class="tf-text" lang="en">${esc(q.en)}</p>`}</div>`;
    $$(".tf-btn",v).forEach(b=>{ b.disabled=false; b.classList.remove("sel"); });
    const f=$("#tfF",v); f.innerHTML="";
    A.later(()=>{ if(my===turn&&!stopped&&!gone()) speak(q.en,slowOn); },150);
  }

  function answer(val){
    /* bỏ qua cú chạm đúp lọt sang câu mới */
    if(locked||stopped||gone()||Date.now()-shown<300) return;
    locked=true; total++; const ok=val===q.ok, my=turn;
    $$(".tf-btn",v).forEach(b=>{ b.disabled=true; if((b.dataset.a==="1")===val) b.classList.add("sel"); });
    hush();
    if(ok){
      right++; combo++; top=Math.max(top,combo);
      const gain=10*mult(combo); score+=gain; sfx(combo%4===0?"combo":"right"); buzz(12);
      $("#tfF",v).textContent=`Chính xác! +${gain}`;
      A.later(()=>{ if(my===turn&&!stopped&&!gone()) round(); },700);
    } else {
      combo=0; paused=true; sfx("wrong"); buzz([40,30,40]); missed.push(q);
      const line=q;
      $("#tfF",v).innerHTML=`Chưa đúng. Đáp án là <b>${q.ok?"ĐÚNG":"SAI"}</b>.<div class="tf-why"><b lang="en">“${esc(q.en)}”</b>${esc(q.why)}</div><button type="button" class="btn primary" id="tfNext">Câu tiếp ▶</button>`;
      const at=Date.now();
      $("#tfNext",v).onclick=()=>{ if(stopped||gone()||my!==turn||Date.now()-at<500) return; hush(); round(); window.scrollTo(0,0); };
      A.later(()=>{ if(my===turn&&!stopped&&!gone()) speak(line.en,slowOn); },450);
      $("#tfNext",v).scrollIntoView({block:"nearest"});
    }
    $("#tfS",v).textContent=score;
    $("#tfC",v).textContent=combo>1?`🔥 Combo ${combo} · điểm x${mult(combo)}`:"";
  }

  function onKey(e){
    if(gone()){ cleanup(); return; }
    if(e.repeat||e.ctrlKey||e.metaKey||e.altKey) return;
    const k=e.key.toLowerCase();
    if(k==="1"||k==="arrowleft") answer(true);
    else if(k==="2"||k==="arrowright") answer(false);
    else if(k==="r") speak(q.en,slowOn);
    else if(k==="enter"&&paused&&!e.target.closest("button,a")){ const n=$("#tfNext",v); if(n){ e.preventDefault(); n.click(); } }
  }

  function end(){
    cleanup(); turn++; hush();
    const prev=best(level), nb=score>prev;
    if(nb) A.state.flags.tfBest={...bests(),[level]:score};
    /* trả lời sai bị trừ để bấm bừa không lời XP */
    const xp=total?Math.max(2,Math.min(40,3+right*2-(total-right))):0;
    if(xp&&A.addXP) A.addXP(xp); A.save&&A.save(); sfx("level"); if(nb&&A.confetti) A.confetti();
    v.innerHTML=`<div class="tf-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot(right>=12?"cheer":right>=6?"happy":"think",110,"float")}
    <div class="big">${score}</div><p>${nb?"Kỷ lục mới!":"Kỷ lục "+level+": "+prev}</p><p>Đúng ${right}/${total} câu · Combo dài nhất ${top} · +${xp} XP</p>
    ${missed.length?`<h2 style="font-size:16px;margin:18px 0 8px;color:var(--ink)">Câu nên nghe lại (${missed.length})</h2><div style="display:grid;gap:6px">${missed.map((m,i)=>`<button type="button" class="tf-res" data-m="${i}"><span>${m.em} ${esc(m.cap)}</span><b lang="en">🔊 ${esc(m.en)}</b><span>${m.ok?"ĐÚNG":"SAI"} · ${esc(m.why)}</span></button>`).join("")}</div>`:""}
    <div class="gm-row"><button class="btn primary" id="gmAgain">Chơi lại</button><button class="btn ghost" id="tfLv">Đổi cấp độ</button><a class="btn ghost" href="#/train">Xong</a></div></section></div>`;
    $$("[data-m]",v).forEach(b=>b.onclick=()=>speak(missed[+b.dataset.m].en,slowOn));
    $("#gmAgain",v).onclick=()=>play(v,level);
    $("#tfLv",v).onclick=()=>menu(v);
    window.scrollTo(0,0);
  }

  $("#tfRe",v).onclick=()=>{ if(!stopped&&q) speak(q.en,slowOn); };
  $("#tfSlow",v).onclick=e=>{ slowOn=!slowOn; e.currentTarget.setAttribute("aria-pressed",String(slowOn)); if(q) speak(q.en,slowOn); };
  $$(".tf-btn",v).forEach(b=>b.onclick=()=>answer(b.dataset.a==="1"));
  stopGame=cleanup; addEventListener("hashchange",onHash); addEventListener("keydown",onKey);
  window.scrollTo(0,0);
  round(); raf=requestAnimationFrame(frame);
}
window.__truefalseData=DATA;
})();
