/* Cacao English — Nghe ý chính: 36 đoạn ngắn, 1 câu ý chính + 2 câu chi tiết mỗi đoạn (/listen-gist). */
(function(){
const A = window.App; if(!A) return;
const {route,view,$,$$,esc} = A;
if(!document.getElementById("lg-style")){
  const st=document.createElement("style"); st.id="lg-style";
  st.textContent=`
.lg-wrap{max-width:680px;margin:0 auto}
.lg-box{padding:16px;box-sizing:border-box;max-width:100%;margin-bottom:12px}
.lg-tools{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:12px 0}
.lg-tools .btn[aria-pressed=true],.lg-bar .btn[aria-pressed=true]{background:var(--ink)!important;color:var(--surface-hi)!important;border-color:var(--ink)}
.lg-sum{display:flex;gap:14px;align-items:center;flex-wrap:wrap;font-size:13px;color:var(--ink2)}
.lg-sum b{display:block;font-size:22px;color:var(--ink);line-height:1.2}
.lg-list{display:grid;gap:10px}
.lg-card{display:flex;align-items:center;gap:12px;padding:13px 14px;border-radius:var(--r-lg);text-decoration:none;color:var(--ink);box-sizing:border-box;max-width:100%;transition:transform .2s}
.lg-card:active{transform:scale(.98)}
.lg-ic{width:44px;height:44px;border-radius:14px;display:grid;place-items:center;font-size:22px;flex:none;background:color-mix(in srgb,var(--lgc) 24%,var(--surface-hi))}
.lg-card .t{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.lg-card .t b{overflow-wrap:anywhere}
.lg-card .t span{font-size:12.5px;color:var(--ink3)}
.lg-sc{font-size:13px;font-weight:700;color:var(--ink3);white-space:nowrap;text-align:right}
.lg-sc.ok{color:var(--good)}.lg-sc.mid{color:var(--warn)}
.lg-lv{display:inline-block;font-size:11px;font-weight:800;border-radius:999px;padding:2px 8px;background:color-mix(in srgb,var(--lgc) 30%,var(--surface-hi));color:var(--ink)}
.lg-A2{--lgc:var(--good)}.lg-B1{--lgc:var(--warn)}.lg-B2{--lgc:var(--accent)}
.lg-player{text-align:center}
.lg-face{font-size:40px;line-height:1.2}
.lg-eq{display:flex;justify-content:center;align-items:flex-end;gap:4px;height:38px;margin:8px 0}
.lg-eq i{width:5px;height:100%;border-radius:4px;background:var(--accent);transform-origin:bottom;transform:scaleY(.16);opacity:.45;transition:transform .2s}
.lg-player.on .lg-eq i{opacity:1;animation:lgEq .9s ease-in-out infinite}
.lg-eq i:nth-child(3n){animation-delay:-.3s!important}.lg-eq i:nth-child(3n+1){animation-delay:-.6s!important;animation-duration:.7s!important}.lg-eq i:nth-child(4n){animation-duration:1.15s!important}
@keyframes lgEq{0%,100%{transform:scaleY(.18)}50%{transform:scaleY(1)}}
.lg-bar{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:8px}
.lg-st{font-size:13px;color:var(--ink3);min-height:20px;margin-top:8px}
.lg-steps{display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:10px}
.lg-steps[hidden]{display:none}
.lg-steps button{width:44px;height:44px;border-radius:50%;border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font:inherit;font-weight:700;cursor:pointer}
.lg-steps button.now{background:var(--accent);color:var(--accent-ink)}
.lg-q{margin:0;font-size:16px;line-height:1.45;color:var(--ink)}
.lg-q small{display:block;font-size:11px;font-weight:800;letter-spacing:.06em;color:var(--accent);text-transform:uppercase}
.lg-box .gm-opts{margin-top:10px}
.lg-box .gm-opt{text-align:left;font-size:15px;font-weight:600;line-height:1.35}
.lg-box .gm-opt.sel{border-color:var(--accent);box-shadow:inset 0 0 0 2px var(--accent)}
.lg-box .gm-opt:disabled{color:var(--ink);cursor:default}
.lg-ln{display:flex;gap:10px;padding:9px 0;border-bottom:1px dashed var(--stroke);align-items:flex-start}
.lg-ln:last-child{border:0}
.lg-ln button{flex:none;width:36px;height:36px;border-radius:50%;border:0;background:var(--surface-lo);color:var(--ink);cursor:pointer;padding:0}
.lg-ln div{min-width:0;overflow-wrap:anywhere;line-height:1.55;font-size:15.5px;color:var(--ink)}
.lg-ln div span{display:block;font-size:13.5px;color:var(--ink3);margin-top:2px}
.lg-hl{background:color-mix(in srgb,var(--warn) 28%,transparent);color:inherit;border-radius:4px;padding:0 2px;font-weight:700}
.lg-kp{padding:8px 0;border-bottom:1px dashed var(--stroke);font-size:14px;color:var(--ink2);line-height:1.5}
.lg-kp:last-child{border:0}.lg-kp b{color:var(--ink)}
.lg-res{animation:lgIn .45s ease both}
@keyframes lgIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.lg-res,.lg-player.on .lg-eq i{animation:none}.lg-player.on .lg-eq i{transform:scaleY(.6)}}
`;
  document.head.appendChild(st);
}

/* ---------- data: đáp án đúng luôn đứng đầu (a:0), được trộn khi hiển thị ---------- */
const TYPES={vm:["📞","Tin nhắn thoại"],an:["🚉","Thông báo ga, sân bay"],wx:["🌦️","Bản tin thời tiết"],ad:["🛍️","Quảng cáo cửa hàng"],mt:["💼","Cập nhật trong họp"],pc:["🎙️","Mở đầu podcast"],tg:["🧭","Hướng dẫn viên"],tc:["🍎","Giáo viên dặn dò"]};
const Q=(q,o)=>({q,o,a:0});
const G=o=>Q("Mục đích chính là gì?",o);
const C=(id,lv,ty,t,s,q,k)=>({id,lv,ty,t,s,q,k});
const D=[
/* ---------- A2 ---------- */
C("a01","A2","vm","Lịch nha sĩ",[
["Hello, this is Anna from Green Street Dental Clinic.","Xin chào, tôi là Anna ở Phòng khám Nha khoa Green Street."],
["I'm calling about your appointment on Tuesday.","Tôi gọi về lịch hẹn của bạn vào thứ Ba."],
["The dentist is sick, so we need to move it to Friday at ten o'clock.","Bác sĩ bị ốm nên chúng tôi cần dời sang thứ Sáu lúc mười giờ."],
["Please call us back before five today.","Vui lòng gọi lại cho chúng tôi trước năm giờ hôm nay."]],
[G(["To change the time of an appointment","To ask for payment for a visit","To offer a job at the clinic"]),
Q("Lịch hẹn mới là khi nào?",["Friday at ten o'clock","Tuesday at ten o'clock","Friday at five o'clock"]),
Q("Vì sao phải đổi lịch?",["The dentist is sick","The clinic is closed for repairs","The patient is on holiday"])],
[["I'm calling about","Câu mở đầu khi nói lý do gọi điện: tôi gọi về việc…"],["move it to","dời (lịch hẹn) sang lúc khác"],["call us back","gọi lại cho chúng tôi"]]),
C("a02","A2","an","Đổi sân ga",[
["Attention, please.","Xin quý khách chú ý."],
["The 8:20 train to Riverside will leave from platform four today, not platform two.","Chuyến tàu 8:20 đi Riverside hôm nay sẽ khởi hành từ sân ga số 4, không phải sân ga số 2."],
["The train is about fifteen minutes late because of a problem with a door.","Tàu trễ khoảng mười lăm phút do trục trặc ở một cửa toa."],
["We are sorry for the delay.","Chúng tôi xin lỗi vì sự chậm trễ."]],
[G(["To tell passengers about a platform change and a delay","To sell tickets for a new train","To tell passengers the station is closing"]),
Q("Tàu sẽ chạy từ sân ga nào?",["Platform four","Platform two","Platform fifteen"]),
Q("Vì sao tàu trễ?",["There is a problem with a door","There is heavy snow","The driver is late"])],
[["Attention, please","Xin chú ý (mở đầu thông báo công cộng)"],["platform","sân ga"],["because of","bởi vì (+ danh từ)"]]),
C("a03","A2","wx","Cuối tuần thời tiết",[
["Good morning, and here is your weekend weather.","Chào buổi sáng, sau đây là thời tiết cuối tuần."],
["Saturday will be sunny and warm, with a high of twenty-six degrees.","Thứ Bảy trời nắng ấm, cao nhất hai mươi sáu độ."],
["On Sunday, heavy rain will arrive in the afternoon.","Chủ nhật, mưa lớn sẽ đến vào buổi chiều."],
["If you want to have a picnic, Saturday is the better day.","Nếu bạn muốn đi dã ngoại, thứ Bảy là ngày thích hợp hơn."]],
[G(["To describe the weather for the weekend","To invite people to a picnic club","To warn drivers about traffic"]),
Q("Nhiệt độ cao nhất hôm thứ Bảy là bao nhiêu?",["26 degrees","16 degrees","36 degrees"]),
Q("Khi nào có mưa lớn?",["Sunday afternoon","Saturday morning","Sunday morning"])],
[["with a high of","nhiệt độ cao nhất là…"],["heavy rain","mưa to (không nói \"big rain\")"],["the better day","ngày thích hợp hơn (so sánh giữa hai ngày)"]]),
C("a04","A2","ad","Tiệm bánh khai trương",[
["Come to Sunny Bakery on Market Street!","Hãy đến tiệm bánh Sunny trên phố Market!"],
["This week we are opening our new shop, and every customer gets a free cup of coffee.","Tuần này chúng tôi khai trương cửa hàng mới, mỗi khách được tặng một cốc cà phê miễn phí."],
["All bread is half price after six in the evening.","Toàn bộ bánh mì giảm nửa giá sau sáu giờ tối."],
["We are open every day from seven in the morning.","Chúng tôi mở cửa hằng ngày từ bảy giờ sáng."]],
[G(["To advertise a new bakery shop","To look for a new baker","To teach people how to make bread"]),
Q("Mỗi khách được tặng gì?",["A cup of coffee","A loaf of bread","A piece of cake"]),
Q("Khi nào bánh mì giảm nửa giá?",["After six in the evening","Before seven in the morning","All day on Sunday only"])],
[["every customer gets","mỗi khách hàng đều được…"],["half price","nửa giá"],["open every day from","mở cửa hằng ngày từ…"]]),
C("a05","A2","tc","Bài tập về nhà",[
["OK, everyone, please listen before you go.","Cả lớp ơi, nghe cô dặn trước khi về nhé."],
["For homework, read pages twelve and thirteen in your book.","Bài tập về nhà: đọc trang 12 và 13 trong sách."],
["Then write five sentences about your family.","Sau đó viết năm câu về gia đình của các em."],
["Bring your work to class on Thursday, and don't forget your dictionary.","Mang bài đến lớp vào thứ Năm, và đừng quên mang từ điển."]],
[G(["To give the class their homework","To tell the class about an exam result","To invite students to meet a family"]),
Q("Học sinh cần viết mấy câu?",["Five","Twelve","Thirteen"]),
Q("Khi nào phải mang bài đến lớp?",["On Thursday","On Tuesday","Tomorrow morning"])],
[["before you go","trước khi các em về"],["For homework","Về bài tập ở nhà thì…"],["don't forget","đừng quên"]]),
C("a06","A2","tg","Thăm chợ cổ",[
["Welcome to the Old Town, everyone.","Chào mừng cả đoàn đến Phố Cổ."],
["We are now standing in front of the market, which is more than one hundred years old.","Chúng ta đang đứng trước khu chợ đã hơn một trăm năm tuổi."],
["You have thirty minutes to look around and buy souvenirs.","Quý vị có ba mươi phút để tham quan và mua quà lưu niệm."],
["Please meet me by the fountain at half past eleven.","Vui lòng gặp tôi ở đài phun nước lúc mười một giờ rưỡi."]],
[G(["To tell visitors about the market and where to meet","To sell tickets for a museum","To say the tour is cancelled"]),
Q("Du khách có bao nhiêu thời gian?",["Thirty minutes","Thirteen minutes","One hour"]),
Q("Đoàn gặp lại ở đâu?",["By the fountain","At the bus stop","Inside the market"])],
[["in front of","phía trước"],["look around","đi dạo xem xung quanh"],["half past eleven","11 giờ 30"]]),
C("a07","A2","vm","Rủ đi ăn tối",[
["Hi Tom, it's Lucy.","Chào Tom, Lucy đây."],
["Some of us are going to the new noodle place tonight, and I hope you can come.","Tối nay mấy đứa mình đi quán mì mới mở, mong cậu đi cùng."],
["We're meeting outside the cinema at seven.","Tụi mình hẹn trước rạp chiếu phim lúc bảy giờ."],
["You don't need much money because dinner is only about eight dollars.","Không cần mang nhiều tiền đâu vì bữa tối chỉ khoảng tám đô."],
["Send me a message, OK?","Nhắn tin cho mình nhé?"]],
[G(["To invite a friend to dinner","To ask a friend to lend money","To talk about a film"]),
Q("Họ hẹn gặp nhau ở đâu?",["Outside the cinema","Inside the restaurant","At Lucy's house"]),
Q("Bữa tối khoảng bao nhiêu tiền?",["Eight dollars","Eighteen dollars","Seven dollars"])],
[["Some of us","mấy người trong nhóm mình"],["We're meeting","hiện tại tiếp diễn chỉ lịch hẹn đã định"],["Send me a message","nhắn tin cho mình"]]),
C("a08","A2","an","Cổng ra máy bay",[
["Good afternoon, passengers for flight 305 to Da Nang.","Xin chào quý khách chuyến bay 305 đi Đà Nẵng."],
["We are now ready for boarding at gate twelve.","Chúng tôi sẵn sàng đón khách lên máy bay tại cổng 12."],
["Families with small children can get on the plane first.","Gia đình có trẻ nhỏ được lên trước."],
["Please have your passport and boarding pass ready.","Vui lòng chuẩn bị sẵn hộ chiếu và thẻ lên máy bay."]],
[G(["To ask passengers to start boarding","To announce that the flight is cancelled","To help a passenger find a lost bag"]),
Q("Lên máy bay ở cổng nào?",["Gate twelve","Gate three","Gate five"]),
Q("Ai được lên trước?",["Families with small children","People with large bags","Passengers without passports"])],
[["ready for boarding","sẵn sàng cho khách lên máy bay"],["get on the plane","lên máy bay"],["boarding pass","thẻ lên máy bay"]]),
C("a09","A2","ad","Giảm giá giày",[
["Do your feet need new shoes?","Đôi chân bạn cần giày mới?"],
["This Saturday and Sunday, all sports shoes at Stride Sports are twenty percent cheaper.","Thứ Bảy và Chủ nhật này, mọi giày thể thao tại Stride Sports giảm hai mươi phần trăm."],
["You can find us on the second floor of the Star Mall.","Cửa hàng chúng tôi ở tầng hai trung tâm thương mại Star."],
["Come early, because popular sizes sell fast!","Hãy đến sớm vì cỡ phổ biến bán rất nhanh!"]],
[G(["To tell people about a weekend shoe sale","To ask people to join a running race","To announce that a mall is closing"]),
Q("Giày thể thao được giảm bao nhiêu?",["20 percent","12 percent","50 percent"]),
Q("Cửa hàng nằm ở đâu?",["On the second floor of the Star Mall","Next to the Star Cinema","On the first floor of City Market"])],
[["twenty percent cheaper","rẻ hơn 20%"],["You can find us","chúng tôi ở…"],["sell fast","bán hết nhanh"]]),
C("a10","A2","mt","Máy in mới",[
["Morning, everyone, I have some quick news about the office.","Chào mọi người, tôi có tin nhanh về văn phòng."],
["Our new printer arrived yesterday, and it is next to the kitchen.","Máy in mới đã về hôm qua, đặt cạnh bếp."],
["To use it, you need a four-number code.","Muốn dùng máy, bạn cần mã gồm bốn chữ số."],
["Minh will send you your code by email this afternoon.","Minh sẽ gửi mã cho từng người qua email chiều nay."]],
[G(["To explain that there is a new printer to use","To say the kitchen will be closed","To welcome a new worker"]),
Q("Máy in đặt ở đâu?",["Next to the kitchen","Next to the front door","In the meeting room"]),
Q("Mã sẽ được gửi bằng cách nào?",["By email","By text message","On a paper note"])],
[["quick news","tin ngắn gọn"],["next to","bên cạnh"],["by email","qua email"]]),
C("a11","A2","pc","Podcast nấu ăn",[
["Hi, and welcome to Easy Kitchen, the show for busy people.","Chào bạn đến với Easy Kitchen, chương trình dành cho người bận rộn."],
["My name is Sam, and I love simple food.","Tôi là Sam, tôi mê các món đơn giản."],
["Today I'm going to show you how to make a tasty soup in twenty minutes.","Hôm nay tôi sẽ chỉ bạn cách nấu món súp ngon trong hai mươi phút."],
["You only need eggs, tomatoes and a little salt.","Bạn chỉ cần trứng, cà chua và một chút muối."]],
[G(["To introduce an episode about cooking a quick soup","To advertise a new restaurant","To talk about growing vegetables"]),
Q("Nấu món súp mất bao lâu?",["20 minutes","12 minutes","2 hours"]),
Q("Nguyên liệu nào được nhắc đến?",["Tomatoes","Potatoes","Chicken"])],
[["the show for busy people","chương trình dành cho người bận rộn"],["how to make","cách làm (món gì)"],["You only need","bạn chỉ cần"]]),
C("a12","A2","vm","Giao hàng",[
["Hello, this is a message from Quick Delivery.","Xin chào, đây là tin nhắn từ Quick Delivery."],
["We tried to bring your package at two o'clock, but nobody was home.","Chúng tôi giao kiện hàng lúc hai giờ nhưng không có ai ở nhà."],
["We left it with your neighbour in flat six.","Chúng tôi đã gửi nó cho hàng xóm của bạn ở căn hộ số 6."],
["Please pick it up this evening.","Vui lòng qua lấy trong tối nay."]],
[G(["To say where a package is now","To ask someone to pay for a package","To tell someone their order is cancelled"]),
Q("Kiện hàng đang ở đâu?",["With the neighbour in flat six","At the post office","Outside the front door"]),
Q("Người giao đến lúc mấy giờ?",["Two o'clock","Six o'clock","Twelve o'clock"])],
[["nobody was home","không có ai ở nhà"],["left it with","gửi lại cho (ai)"],["pick it up","đến lấy"]]),
/* ---------- B1 ---------- */
C("b01","B1","vm","Hỏi thuê phòng họp",[
["Hi, this is David Cooper from the Lakeside Hotel, returning your call about the meeting room.","Chào bạn, tôi là David Cooper ở khách sạn Lakeside, gọi lại về việc thuê phòng họp."],
["The large room is already booked on the fifteenth, but it's free on the sixteenth.","Phòng lớn đã có người đặt ngày 15 nhưng còn trống ngày 16."],
["It holds up to forty people and costs two hundred dollars for the day, including coffee.","Phòng chứa tối đa bốn mươi người, giá hai trăm đô một ngày, gồm cả cà phê."],
["If that date works for you, please confirm by Wednesday.","Nếu ngày đó phù hợp, vui lòng xác nhận trước thứ Tư."]],
[G(["To offer another date for a meeting room","To complain about an unpaid bill","To cancel a hotel bedroom"]),
Q("Phòng lớn còn trống ngày nào?",["The sixteenth","The fifteenth","The fourteenth"]),
Q("Giá thuê đã bao gồm gì?",["Coffee","Lunch","A projector"])],
[["returning your call","gọi lại theo cuộc gọi của bạn"],["It holds up to","chứa được tối đa"],["If that date works for you","nếu ngày đó tiện cho bạn"]]),
C("b02","B1","an","Hoãn chuyến bay",[
["This is an announcement for passengers on flight 728 to Singapore.","Thông báo dành cho hành khách chuyến bay 728 đi Singapore."],
["Due to strong winds, departure has been delayed until 4:45.","Do gió mạnh, giờ khởi hành lùi đến 4 giờ 45."],
["You can collect a free meal voucher at the information desk near gate nine.","Quý khách có thể nhận phiếu ăn miễn phí tại quầy thông tin gần cổng 9."],
["Please stay in the departure area and check the screens for updates.","Vui lòng ở trong khu vực chờ khởi hành và theo dõi cập nhật trên màn hình."]],
[G(["To inform passengers about a delay and what to do","To call the last passengers onto the plane","To advertise the airport restaurants"]),
Q("Vì sao chuyến bay bị hoãn?",["Strong winds","Heavy fog","A technical problem"]),
Q("Nhận phiếu ăn ở đâu?",["At the information desk near gate nine","At the check-in counter","From the staff on the plane"])],
[["Due to","do, vì (trang trọng hơn \"because of\")"],["has been delayed until","bị hoãn đến"],["meal voucher","phiếu ăn"]]),
C("b03","B1","wx","Cảnh báo bão",[
["Here's the latest from the weather desk.","Sau đây là tin mới nhất từ ban thời tiết."],
["A storm is moving in from the east and should reach the coast late tonight.","Một cơn bão đang tiến vào từ phía đông, dự kiến đến bờ biển khuya nay."],
["We're expecting very strong winds, so fishing boats are advised to stay in the harbour.","Dự báo gió rất mạnh nên tàu cá được khuyên ở lại cảng."],
["The rain should clear by Thursday morning, leaving cooler temperatures behind.","Mưa sẽ tạnh trước sáng thứ Năm, để lại nền nhiệt mát hơn."]],
[G(["To warn listeners about a coming storm","To report on a fishing competition","To recommend places for a beach holiday"]),
Q("Tàu cá được khuyên làm gì?",["Stay in the harbour","Sail east","Return on Thursday"]),
Q("Sau khi mưa tạnh, thời tiết thế nào?",["Cooler","Hotter","Just as windy"])],
[["is moving in","đang tiến vào (mây, bão)"],["are advised to","được khuyến cáo nên"],["should clear by","dự kiến tạnh/quang trước…"]]),
C("b04","B1","ad","Thẻ phòng gym",[
["Tired of saying you'll start exercising next month?","Chán cảnh cứ hẹn tháng sau mới tập?"],
["At Core Fitness, you can try any class for free during your first week.","Tại Core Fitness, bạn được học thử miễn phí mọi lớp trong tuần đầu tiên."],
["Join before the end of March and you won't pay the usual thirty-dollar joining fee.","Đăng ký trước cuối tháng 3, bạn được miễn phí gia nhập 30 đô."],
["We're just two minutes' walk from Central Station, and we stay open until midnight.","Chúng tôi cách ga Trung tâm chỉ hai phút đi bộ và mở cửa đến nửa đêm."]],
[G(["To encourage people to join a gym","To explain how to train for a marathon","To announce new train times"]),
Q("Đăng ký trước cuối tháng 3 được lợi gì?",["No joining fee","A free month","Half-price classes"]),
Q("Phòng tập mở cửa đến mấy giờ?",["Midnight","Ten at night","Nine at night"])],
[["Tired of","chán ngán việc (+ V-ing)"],["joining fee","phí gia nhập"],["two minutes' walk from","cách… hai phút đi bộ"]]),
C("b05","B1","mt","Tiến độ website",[
["Let me give you a quick update on the new website.","Để tôi cập nhật nhanh về website mới."],
["The design is finished, and the team is now adding the product photos.","Phần thiết kế đã xong, nhóm đang đưa ảnh sản phẩm lên."],
["However, the payment page still has some bugs, so we've moved the launch from May the third to May the tenth.","Tuy nhiên trang thanh toán còn lỗi nên chúng ta dời ngày ra mắt từ 3/5 sang 10/5."],
["I'll need two volunteers to help with testing next week.","Tuần sau tôi cần hai người tình nguyện hỗ trợ kiểm thử."]],
[G(["To report progress on the website and a new launch date","To present last month's sales figures","To introduce a new designer to the team"]),
Q("Ngày ra mắt mới là khi nào?",["May the tenth","May the third","May the second"]),
Q("Vì sao phải dời ngày?",["The payment page has bugs","The design is not finished","The photos are missing"])],
[["a quick update on","cập nhật nhanh về"],["launch","ngày ra mắt / tung ra"],["volunteers","người tình nguyện nhận việc"]]),
C("b06","B1","pc","Podcast giấc ngủ",[
["Welcome back to Better Days, the podcast about small changes that improve your life.","Chào mừng trở lại Better Days, podcast về những thay đổi nhỏ giúp cuộc sống tốt hơn."],
["I'm your host, Nina, and this week we're talking about sleep.","Tôi là Nina, tuần này chúng ta nói về giấc ngủ."],
["I used to look at my phone until one in the morning, and I felt terrible.","Trước đây tôi xem điện thoại đến một giờ sáng và thấy rất mệt."],
["Later, a sleep doctor will explain why a regular bedtime matters so much.","Lát nữa, một bác sĩ chuyên về giấc ngủ sẽ giải thích vì sao đi ngủ đúng giờ lại quan trọng đến vậy."]],
[G(["To introduce an episode about sleeping better","To sell a new kind of phone","To describe how to become a doctor"]),
Q("Trước đây Nina thường làm gì?",["Look at the phone until late","Work night shifts","Drink coffee at midnight"]),
Q("Bác sĩ sẽ giải thích điều gì?",["Why a regular bedtime is important","Which phone is safest","How to wake up without an alarm"])],
[["I used to","trước đây tôi thường (nay không còn)"],["your host","người dẫn chương trình"],["matters so much","quan trọng đến vậy"]]),
C("b07","B1","tg","Tham quan lâu đài",[
["Before we go inside the castle, I'd like to mention a few things.","Trước khi vào lâu đài, tôi xin lưu ý vài điều."],
["The stairs in the tower are very narrow, so please leave large bags in the lockers by the entrance.","Cầu thang trong tháp rất hẹp nên quý vị vui lòng để túi lớn trong tủ gửi đồ cạnh lối vào."],
["You're welcome to take photos in the garden, but not in the painting room, because the flash can damage the pictures.","Quý vị được chụp ảnh trong vườn nhưng không được chụp ở phòng tranh vì đèn flash có thể làm hỏng tranh."],
["The tour lasts about an hour and a half.","Chuyến tham quan kéo dài khoảng một tiếng rưỡi."]],
[G(["To explain the rules before a castle visit","To tell the life story of a king","To sell paintings to visitors"]),
Q("Vì sao không được chụp ảnh ở phòng tranh?",["The flash can damage the pictures","The room is too dark","The paintings are for sale"]),
Q("Chuyến tham quan kéo dài bao lâu?",["About 90 minutes","About 60 minutes","About two hours"])],
[["I'd like to mention","tôi xin lưu ý"],["You're welcome to","quý vị cứ thoải mái…"],["an hour and a half","một tiếng rưỡi"]]),
C("b08","B1","tc","Bài thuyết trình nhóm",[
["Right, let's talk about your group presentations.","Nào, chúng ta nói về bài thuyết trình nhóm."],
["Each group will have ten minutes, and every member needs to speak.","Mỗi nhóm có mười phút và thành viên nào cũng phải nói."],
["Choose a problem in your town and suggest at least two solutions.","Hãy chọn một vấn đề ở địa phương và đề xuất ít nhất hai giải pháp."],
["Send me your slides by Monday, so that I can check them before you present on Friday.","Gửi slide cho thầy trước thứ Hai để thầy xem trước khi các em trình bày vào thứ Sáu."]],
[G(["To give instructions for a group presentation","To give feedback on last week's test","To ask students to clean up the town"]),
Q("Mỗi nhóm cần đề xuất ít nhất mấy giải pháp?",["Two","Ten","Five"]),
Q("Hạn gửi slide là khi nào?",["Monday","Friday","Wednesday"])],
[["every member needs to speak","thành viên nào cũng phải nói"],["at least","ít nhất"],["so that I can","để tôi có thể"]]),
C("b09","B1","vm","Sửa xe xong",[
["Hello, Mrs. Tran, this is Mike from the garage.","Chào chị Tran, tôi là Mike ở gara."],
["Your car is ready, and you can collect it any time before six.","Xe của chị sửa xong rồi, chị có thể đến lấy bất cứ lúc nào trước sáu giờ."],
["We replaced the battery, but we also noticed that one of the front tyres is quite worn.","Chúng tôi đã thay ắc quy, nhưng cũng thấy một lốp trước khá mòn."],
["It's safe for now, although I'd change it within the next month.","Hiện vẫn an toàn, nhưng tôi khuyên nên thay trong vòng một tháng tới."]],
[G(["To say the car is ready and mention another problem","To ask permission to replace the engine","To sell the customer a new car"]),
Q("Gara đã thay bộ phận nào?",["The battery","A front tyre","The brakes"]),
Q("Mike khuyên khi nào nên thay lốp?",["Within the next month","Before six today","Next year"])],
[["collect it","đến lấy"],["quite worn","khá mòn"],["I'd change it","nếu là tôi thì tôi sẽ thay (lời khuyên nhẹ nhàng)"]]),
C("b10","B1","an","Ga tàu sửa chữa",[
["Ladies and gentlemen, please note that there will be engineering work on the Blue Line this weekend.","Kính thưa quý khách, xin lưu ý cuối tuần này tuyến Xanh sẽ được bảo trì."],
["No trains will run between Hill Park and the airport.","Tàu sẽ không chạy giữa Hill Park và sân bay."],
["Free buses will replace them, leaving from outside the main exit every ten minutes.","Xe buýt miễn phí sẽ chạy thay, xuất phát bên ngoài cửa ra chính mười phút một chuyến."],
["Please allow an extra half hour for your journey.","Quý khách nên dự trù thêm nửa tiếng cho chuyến đi."]],
[G(["To warn about weekend changes to a train line","To announce a new line to the airport","To remind people to buy a bus ticket"]),
Q("Xe buýt thay thế chạy bao lâu một chuyến?",["Every ten minutes","Every half hour","Every hour"]),
Q("Hành khách nên dự trù thêm bao nhiêu thời gian?",["Thirty minutes","Ten minutes","One hour"])],
[["please note that","xin lưu ý rằng"],["engineering work","công tác bảo trì đường sắt"],["allow an extra","dự trù thêm"]]),
C("b11","B1","ad","Chợ sách cũ",[
["Book lovers, this one is for you.","Các mọt sách ơi, tin này dành cho bạn."],
["The City Library is holding its yearly used book sale on the last Saturday of June.","Thư viện Thành phố tổ chức phiên chợ sách cũ thường niên vào thứ Bảy cuối cùng của tháng 6."],
["Paperbacks cost just one dollar, and children's books are two for one dollar.","Sách bìa mềm chỉ một đô, sách thiếu nhi một đô hai cuốn."],
["All the money goes towards new computers for our study room.","Toàn bộ số tiền sẽ dùng mua máy tính mới cho phòng tự học."]],
[G(["To invite people to a used book sale","To ask people to return late books","To offer computer lessons"]),
Q("Một đô mua được mấy cuốn sách thiếu nhi?",["Two","One","Three"]),
Q("Tiền bán sách dùng để làm gì?",["To buy new computers","To buy new books","To repair the roof"])],
[["this one is for you","tin này dành cho bạn"],["is holding","tổ chức (sự kiện)"],["goes towards","được dùng vào việc"]]),
C("b12","B1","mt","Phản hồi khách hàng",[
["I've been going through last month's customer feedback.","Tôi vừa xem hết phản hồi của khách hàng tháng trước."],
["Most people are happy with the product quality, but many say our replies are too slow.","Đa số hài lòng về chất lượng, nhưng nhiều người nói chúng ta trả lời quá chậm."],
["At the moment, it takes us two days on average to answer an email.","Hiện trung bình chúng ta mất hai ngày để trả lời một email."],
["From next Monday, I'd like us to reply within twenty-four hours.","Từ thứ Hai tuần sau, tôi muốn cả nhóm phản hồi trong vòng 24 giờ."]],
[G(["To ask the team to answer customers faster","To announce a lower product price","To plan a party for customers"]),
Q("Khách phàn nàn điều gì?",["Replies are too slow","Product quality is poor","Delivery costs too much"]),
Q("Hiện trung bình mất bao lâu để trả lời email?",["Two days","One day","One week"])],
[["going through","xem kỹ, rà soát"],["on average","tính trung bình"],["within twenty-four hours","trong vòng 24 giờ"]]),
/* ---------- B2 ---------- */
C("c01","B2","mt","Ngân sách marketing",[
["Just to bring everyone up to speed, the spring campaign performed better than we had forecast, especially among younger buyers.","Cập nhật để mọi người nắm được: chiến dịch mùa xuân đạt kết quả tốt hơn dự báo, nhất là với khách trẻ."],
["That said, our advertising costs rose by eighteen percent, which ate into most of the extra profit.","Tuy vậy, chi phí quảng cáo tăng 18%, ngốn gần hết phần lãi tăng thêm."],
["Rather than cutting the budget outright, I suggest we shift part of it from television to online video.","Thay vì cắt thẳng ngân sách, tôi đề xuất chuyển một phần từ truyền hình sang video trực tuyến."],
["I'll circulate a detailed proposal before our meeting on the twenty-first.","Tôi sẽ gửi đề xuất chi tiết cho mọi người trước cuộc họp ngày 21."]],
[G(["To review campaign results and suggest moving some spending","To announce that the campaign has failed and will stop","To request more staff for the sales team"]),
Q("Chi phí quảng cáo tăng bao nhiêu?",["18 percent","80 percent","21 percent"]),
Q("Người nói đề xuất gì?",["Moving some money from television to online video","Cutting the whole budget sharply","Raising prices for younger buyers"])],
[["bring everyone up to speed","cập nhật để mọi người nắm tình hình"],["That said","tuy vậy"],["ate into","ăn lẹm vào (lợi nhuận, tiền tiết kiệm)"]]),
C("c02","B2","pc","Podcast làm việc từ xa",[
["Hello and welcome to Work in Progress.","Chào mừng đến với Work in Progress."],
["A few years ago, working from home sounded like a dream to most office employees.","Vài năm trước, làm việc ở nhà nghe như giấc mơ với đa số dân văn phòng."],
["Yet many people now tell us they feel isolated and find it hard to switch off in the evening.","Thế nhưng giờ nhiều người nói họ thấy cô lập và khó dứt khỏi công việc vào buổi tối."],
["In this episode, we'll hear from a manager who brought her team back to the office two days a week, and ask whether it actually helped.","Trong tập này, chúng ta nghe một nữ quản lý đã đưa nhóm trở lại văn phòng hai ngày mỗi tuần, và hỏi xem việc đó có thực sự hiệu quả."]],
[G(["To introduce a discussion about the downsides of remote work","To advertise office space for rent","To teach listeners how to apply for a management job"]),
Q("Nhiều người hiện gặp khó khăn gì?",["Feeling alone and being unable to stop working","Finding a quiet room","Paying for internet at home"]),
Q("Nhóm của vị quản lý lên văn phòng mấy ngày một tuần?",["Two","Three","Five"])],
[["Yet","thế nhưng"],["switch off","ngắt khỏi công việc, thư giãn"],["hear from","nghe chia sẻ từ (ai)"]]),
C("c03","B2","an","Đổi cổng bay",[
["May I have your attention, please, for passengers travelling to Frankfurt on flight 462.","Xin quý khách đi Frankfurt trên chuyến bay 462 chú ý."],
["Owing to a late incoming aircraft, this flight will now depart from gate thirty-one instead of gate eighteen.","Do máy bay đến muộn, chuyến này sẽ khởi hành từ cổng 31 thay vì cổng 18."],
["Boarding is expected to begin at twenty past nine.","Dự kiến bắt đầu lên máy bay lúc 9 giờ 20."],
["Passengers with tight connections should speak to a member of our staff, who will be happy to rebook them if necessary.","Hành khách có chuyến nối sát giờ nên liên hệ nhân viên để được đổi vé nếu cần."]],
[G(["To notify passengers of a gate change and a later departure","To make a final call for a flight that is leaving now","To tell passengers that the flight has been cancelled"]),
Q("Cổng khởi hành mới là cổng nào?",["Gate 31","Gate 18","Gate 13"]),
Q("Ai nên liên hệ nhân viên?",["People with little time to catch their next flight","People travelling with heavy luggage","Everyone who has not checked in"])],
[["Owing to","do, bởi (rất trang trọng)"],["instead of","thay vì"],["tight connections","chuyến bay nối sát giờ"]]),
C("c04","B2","wx","Đợt nắng nóng",[
["If you've been waiting for relief from the heat, I'm afraid you'll have to be patient.","Nếu bạn đang chờ trời dịu bớt nóng thì e là còn phải kiên nhẫn."],
["Temperatures inland could climb to thirty-nine degrees on Wednesday, while the coast will stay a few degrees cooler.","Thứ Tư, nhiệt độ trong đất liền có thể lên tới 39 độ, còn ven biển mát hơn vài độ."],
["Health officials are urging people to avoid outdoor exercise between eleven and four.","Giới chức y tế khuyến cáo tránh tập thể dục ngoài trời từ 11 giờ đến 4 giờ."],
["A change is likely by the weekend, although it may bring thunderstorms with it.","Thời tiết có thể đổi vào cuối tuần, dù có thể kèm theo dông."]],
[G(["To warn that the hot weather will continue for several days","To announce that the heatwave has just ended","To promote holidays on the coast"]),
Q("Người dân được khuyên tránh tập ngoài trời lúc nào?",["Between 11 and 4","Between 4 and 9","Before 11 only"]),
Q("Thay đổi cuối tuần có thể kèm theo gì?",["Thunderstorms","Thick fog","Snow"])],
[["relief from","sự dịu bớt khỏi (nóng, đau)"],["are urging people to","đang tha thiết khuyến cáo người dân"],["is likely","nhiều khả năng"]]),
C("c05","B2","vm","Mời phỏng vấn vòng hai",[
["Good afternoon, this is Rachel Kim from the recruitment team at Northfield.","Chào buổi chiều, tôi là Rachel Kim ở bộ phận tuyển dụng của Northfield."],
["We were impressed by your first interview and would like to invite you to a second round.","Chúng tôi ấn tượng với vòng phỏng vấn đầu và muốn mời bạn vào vòng hai."],
["This time you'll meet the department head, and you'll be asked to give a short presentation on how you would attract new clients.","Lần này bạn sẽ gặp trưởng phòng và cần trình bày ngắn về cách bạn thu hút khách hàng mới."],
["Could you let me know by Friday whether Tuesday morning or Thursday afternoon suits you better?","Bạn báo giúp tôi trước thứ Sáu là sáng thứ Ba hay chiều thứ Năm tiện hơn nhé?"]],
[G(["To invite a candidate to another interview","To offer the candidate the job","To explain why the application was rejected"]),
Q("Ứng viên phải trình bày về điều gì?",["How to attract new clients","Their university studies","How to cut department costs"]),
Q("Cần trả lời trước khi nào?",["Friday","Tuesday","Thursday"])],
[["We were impressed by","chúng tôi ấn tượng với"],["a second round","vòng hai"],["suits you better","tiện cho bạn hơn"]]),
C("c06","B2","ad","Cửa hàng đồ tái chế",[
["What if your old sofa didn't have to end up in a landfill?","Sẽ ra sao nếu chiếc sofa cũ của bạn không phải nằm ở bãi rác?"],
["At Second Life Furniture, we collect unwanted pieces, repair them and sell them at a fraction of the original price.","Second Life Furniture nhận đồ bạn không dùng nữa, sửa lại và bán với giá chỉ bằng một phần giá gốc."],
["Bring us an item this month and you'll receive a fifteen-pound voucher to spend in store.","Mang một món đến trong tháng này, bạn nhận phiếu mua hàng 15 bảng."],
["Better still, we'll pick up anything too big to carry, free of charge, within five miles.","Hơn nữa, đồ quá cồng kềnh sẽ được chúng tôi đến lấy miễn phí trong bán kính 5 dặm."]],
[G(["To encourage people to give and buy repaired furniture","To sell brand-new designer sofas","To recruit carpenters for a factory"]),
Q("Khách mang đồ đến trong tháng này được gì?",["A £15 voucher","£50 in cash","A free chair"]),
Q("Dịch vụ lấy đồ miễn phí áp dụng trong phạm vi nào?",["Within five miles","Within fifteen miles","Anywhere in the country"])],
[["end up in","rốt cuộc nằm ở"],["a fraction of","chỉ một phần nhỏ của"],["Better still","hay hơn nữa"]]),
C("c07","B2","tg","Khu bảo tồn rừng ngập mặn",[
["As we paddle into the mangroves, I'd ask you to keep your voices down.","Khi chèo vào rừng ngập mặn, mong quý vị nói khẽ."],
["These trees protect the villages behind us by absorbing much of the force of incoming waves.","Những cây này bảo vệ các làng phía sau bằng cách hấp thụ phần lớn sức mạnh của sóng."],
["Thirty years ago, most of this area had been cleared for shrimp farming.","Ba mươi năm trước, phần lớn khu này đã bị phá để nuôi tôm."],
["It was local families who replanted it, and thanks to their efforts, more than eighty species of bird have returned.","Chính các gia đình địa phương đã trồng lại rừng, và nhờ công sức ấy, hơn tám mươi loài chim đã quay về."]],
[G(["To explain the value and recovery of a mangrove forest","To give a lesson on how to farm shrimp","To warn visitors about dangerous animals"]),
Q("Trước đây rừng bị phá để làm gì?",["Shrimp farming","Building hotels","Growing rice"]),
Q("Ai đã trồng lại rừng?",["Local families","A foreign company","Groups of tourists"])],
[["keep your voices down","nói nhỏ lại"],["It was local families who","cấu trúc nhấn mạnh It was … who: chính … là người"],["thanks to","nhờ có"]]),
C("c08","B2","tc","Bài luận nghiên cứu",[
["Before you leave, a word about your research essays.","Trước khi về, cô nói đôi lời về bài luận nghiên cứu."],
["Several of you have been relying on a single website, and that simply won't be enough.","Một số em chỉ dựa vào đúng một trang web, như vậy là không đủ."],
["I expect at least four sources, two of which should be academic articles.","Cô yêu cầu ít nhất bốn nguồn, trong đó hai nguồn phải là bài báo khoa học."],
["The deadline has been extended to the eighth of December, but late work will lose five marks a day.","Hạn nộp được gia hạn đến ngày 8 tháng 12, nhưng nộp muộn sẽ bị trừ năm điểm mỗi ngày."]],
[G(["To clarify what is required for an essay","To announce the final marks for an essay","To recommend one particular website"]),
Q("Cần ít nhất mấy bài báo khoa học?",["Two","Four","Five"]),
Q("Nộp muộn thì sao?",["Five marks are lost each day","The essay is not accepted at all","Eight marks are lost each week"])],
[["a word about","đôi lời về"],["two of which","trong số đó có hai (mệnh đề quan hệ)"],["has been extended to","được gia hạn đến"]]),
C("c09","B2","mt","Chuyển văn phòng",[
["I know there have been rumours about the office move, so let me set the record straight.","Tôi biết đang có tin đồn về việc chuyển văn phòng, nên xin nói cho rõ."],
["We will be relocating to Harbour Road, but not until September.","Chúng ta sẽ chuyển đến đường Harbour, nhưng phải đến tháng 9."],
["Nobody's job is affected, and anyone whose commute gets significantly longer can apply to work from home two days a week.","Không ai bị ảnh hưởng công việc, và ai phải đi làm xa hơn đáng kể có thể xin làm ở nhà hai ngày mỗi tuần."],
["There'll be a question session on Thursday, so please bring your concerns.","Thứ Năm sẽ có buổi hỏi đáp, mọi người cứ nêu băn khoăn."]],
[G(["To correct rumours and explain the plan for moving","To tell staff that some jobs will be cut","To ask staff to vote against the move"]),
Q("Khi nào chuyển văn phòng?",["In September","On Thursday","Next week"]),
Q("Ai có thể xin làm ở nhà?",["People whose journey becomes much longer","All new employees","Only department heads"])],
[["set the record straight","nói cho rõ sự thật"],["not until","mãi đến… mới"],["commute","quãng đường đi làm"]]),
C("c10","B2","pc","Podcast lãng phí đồ ăn",[
["You're listening to The Hidden Cost, where we look at what everyday habits really add up to.","Bạn đang nghe The Hidden Cost, nơi chúng tôi xem những thói quen hằng ngày cộng lại thành điều gì."],
["Roughly a third of the food produced worldwide is never eaten.","Khoảng một phần ba lương thực sản xuất trên thế giới không bao giờ được ăn."],
["It's tempting to blame supermarkets, but in wealthier countries a large share is thrown away at home.","Người ta dễ đổ lỗi cho siêu thị, nhưng ở các nước giàu, một phần lớn bị vứt đi ngay tại nhà."],
["Today I'm joined by a chef who claims that better planning can halve what your family wastes.","Hôm nay khách mời của tôi là một đầu bếp cho rằng lên kế hoạch tốt hơn có thể giảm một nửa lượng đồ ăn gia đình bạn bỏ phí."]],
[G(["To introduce a programme about wasted food","To advertise a supermarket's new products","To announce a cooking competition"]),
Q("Bao nhiêu lương thực trên thế giới không được ăn?",["About one third","About one half","About one tenth"]),
Q("Theo đầu bếp, điều gì giúp giảm lãng phí?",["Better planning","Shopping every day","Buying a bigger fridge"])],
[["add up to","cộng lại thành"],["It's tempting to","người ta dễ có xu hướng"],["halve","giảm một nửa"]]),
C("c11","B2","vm","Đơn hàng bị lỗi",[
["Hello, it's Omar from Bright Office Supplies, and I'm calling about the chairs you ordered.","Xin chào, tôi là Omar ở Bright Office Supplies, gọi về số ghế bạn đặt."],
["I'm afraid six of the twenty arrived at our warehouse with scratched frames, so we don't want to send them out.","Rất tiếc, 6 trong 20 chiếc về kho bị trầy khung nên chúng tôi không muốn gửi đi."],
["We could deliver the other fourteen tomorrow and the rest in about ten days.","Chúng tôi có thể giao 14 chiếc còn lại vào ngày mai, số kia sau khoảng mười ngày."],
["Alternatively, you can wait for the whole order, and we'll waive the delivery charge.","Hoặc bạn chờ nhận đủ một lần, chúng tôi sẽ miễn phí giao hàng."]],
[G(["To explain a problem with an order and offer two options","To confirm that all the chairs were delivered","To persuade the customer to order desks as well"]),
Q("Bao nhiêu chiếc ghế bị lỗi?",["Six","Fourteen","Twenty"]),
Q("Nếu khách chờ nhận đủ một lần thì được gì?",["No delivery charge","A free extra chair","A discount on the next order"])],
[["I'm afraid","rất tiếc là (báo tin không vui)"],["Alternatively","hoặc là, một phương án khác"],["waive the delivery charge","miễn phí giao hàng"]]),
C("c12","B2","an","Sơ tán trung tâm thương mại",[
["Attention all shoppers: the fire alarm has been activated on the third floor.","Quý khách chú ý: chuông báo cháy đã kích hoạt ở tầng 3."],
["Although we have no confirmation of a fire, we must ask everyone to leave the building as a precaution.","Dù chưa xác nhận có cháy, chúng tôi đề nghị mọi người rời tòa nhà để đề phòng."],
["Please use the stairs rather than the lifts, and gather in the north car park.","Vui lòng đi thang bộ thay vì thang máy và tập trung ở bãi xe phía bắc."],
["Our staff will let you know as soon as it is safe to return.","Nhân viên sẽ báo ngay khi có thể quay lại an toàn."]],
[G(["To ask people to leave the building for safety","To announce that the shopping centre is closing for the night","To inform drivers that a car park is full"]),
Q("Mọi người tập trung ở đâu?",["In the north car park","On the third floor","Beside the lifts"]),
Q("Nên đi xuống bằng gì?",["The stairs","The lifts","The escalators"])],
[["has been activated","đã được kích hoạt"],["as a precaution","để đề phòng"],["rather than","thay vì"]])
];

/* ---------- state & audio ---------- */
const today = () => { const d=new Date(); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); };
const store = k => (A.state.flags[k] = A.state.flags[k] || {});
const best = () => store("gist");          // {clipId: điểm cao nhất 0..3}
const wrong = () => store("gistWrong");    // {clipId: [chỉ số câu sai lần gần nhất]}
const challenge = () => A.state.flags.gistChallenge !== false;
const revealed=new Set(); let tok=0, live=false, slow=false, level="", review=false, onStop=null;
const stopPlay = () => { tok++; const f=onStop; onStop=null; if(f) f(); if(live){ live=false; try{ window.Speech && Speech.stop && Speech.stop(); }catch(e){} try{ window.speechSynthesis && speechSynthesis.cancel(); }catch(e){} } };
window.addEventListener("hashchange",stopPlay);
const speak = t => { live=true; try{ return Speech.speak(t,{slow}); }catch(e){ return Promise.resolve(); } };
const queue = () => review ? D.filter(c=>wrong()[c.id]) : D.filter(c=>!level||c.lv===level);
const scCls = b => b===3?" ok":b!=null?" mid":"";

function hl(text,keys){
  const r=[];
  keys.forEach(([p])=>{ if(p.includes("…")) return; const i=text.toLowerCase().indexOf(p.toLowerCase()); if(i>=0) r.push([i,i+p.length]); });
  r.sort((a,b)=>a[0]-b[0]); let o="",at=0;
  r.forEach(([s,e])=>{ if(s<at) return; o+=esc(text.slice(at,s))+`<mark class="lg-hl">${esc(text.slice(s,e))}</mark>`; at=e; });
  return o+esc(text.slice(at));
}

/* ---------- danh sách ---------- */
function list(v){
  const b=best(), w=wrong(), badges=Object.keys(store("gistBadge")).length;
  const nW=D.filter(c=>w[c.id]).length; if(!nW) review=false;
  const done=D.filter(c=>b[c.id]!=null).length;
  const items=queue();
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<div class="lg-wrap"><div class="eyebrow">Luyện nghe</div><h1 class="display" style="margin:4px 0">Nghe ý chính</h1>
  <p class="sub">Tin nhắn thoại, thông báo sân bay, họp công ty… Nghe để nắm mục đích chính trước, rồi bắt chi tiết.</p>
  <section class="glass lg-box lg-sum" style="margin-top:12px"><span><b>${done}/${D.length}</b>đoạn đã nghe</span><span><b>${D.filter(c=>b[c.id]===3).length}</b>đoạn đúng trọn</span><span><b>🎯 ${badges}</b>huy hiệu thử thách</span></section>
  <div class="lg-tools" role="group" aria-label="Lọc theo trình độ">${[["","Tất cả"],["A2","A2"],["B1","B1"],["B2","B2"]].map(([k,t])=>`<button type="button" class="btn sm" data-l="${k}" aria-pressed="${!review&&level===k}">${t}</button>`).join("")}
  <button type="button" class="btn sm" id="lgRev" aria-pressed="${review}"${nW?"":" disabled"}>Luyện câu sai (${nW})</button></div>
  <div class="lg-list">${items.map(c=>`<a class="glass lg-card lg-${c.lv}" href="#/listen-gist/${c.id}"><span class="lg-ic" aria-hidden="true">${TYPES[c.ty][0]}</span><span class="t"><b>${esc(c.t)}</b><span><i class="lg-lv" style="font-style:normal">${c.lv}</i> ${TYPES[c.ty][1]}</span></span><span class="lg-sc${scCls(b[c.id])}">${store("gistBadge")[c.id]?"🎯 ":""}${b[c.id]!=null?b[c.id]+"/3":"Mới"}</span></a>`).join("")}</div></div>`;
  $$(".lg-tools [data-l]",v).forEach(x=>x.onclick=()=>{ review=false; level=x.dataset.l; list(v); });
  $("#lgRev",v).onclick=()=>{ review=!review; list(v); };
}

/* ---------- một đoạn nghe ---------- */
function clip(v,c){
  stopPlay();
  let plays=0, peeked=false, answered=false, step=false, extra=false;
  const sel=[null,null,null];
  const qs=c.q.map(q=>({q:q.q, opts:A.shuffle(q.o.map((t,i)=>({t,ok:i===q.a})))}));
  const prevWrong=(wrong()[c.id]||[]).slice();
  v.innerHTML=`${A.backLink("/listen-gist","Danh sách")}<div class="lg-wrap lg-${c.lv}">
  <section class="glass lg-box lg-player" id="lgP"><div class="lg-face" aria-hidden="true">${TYPES[c.ty][0]}</div>
    <div><span class="lg-lv">${c.lv}</span> <span class="sub" style="font-size:13px">${TYPES[c.ty][1]}</span></div><h2 style="margin:6px 0 0">${esc(c.t)}</h2>
    <div class="lg-eq" aria-hidden="true">${"<i></i>".repeat(15)}</div>
    <div class="lg-bar"><button type="button" class="btn primary" id="lgPlay">▶ Nghe</button><button type="button" class="btn sm" id="lgSlow" aria-pressed="${slow}">Chậm</button><button type="button" class="btn sm" id="lgStep" aria-pressed="false">Nghe từng câu</button></div>
    <div class="lg-steps" id="lgSteps" hidden>${c.s.map((s,i)=>`<button type="button" data-i="${i}" aria-label="Nghe câu ${i+1}">${i+1}</button>`).join("")}</div>
    <div class="lg-st" id="lgSt" aria-live="polite"></div>
    <div class="lg-bar"><button type="button" class="btn sm ghost" id="lgCh"></button></div></section>
  ${qs.map((q,n)=>`<section class="glass lg-box" data-q="${n}"><p class="lg-q"><small>${n?"Chi tiết "+n:"Ý chính"}${review&&prevWrong.includes(n)?" · lần trước sai":""}</small>${esc(q.q)}</p>
    <div class="gm-opts" role="group" aria-label="${esc(q.q)}">${q.opts.map((o,i)=>`<button type="button" class="gm-opt" data-o="${i}" aria-pressed="false">${esc(o.t)}</button>`).join("")}</div></section>`).join("")}
  <button type="button" class="btn primary block" id="lgGo" disabled>Trả lời cả 3 câu để chấm</button>
  <div id="lgRes" aria-live="polite"></div></div>`;
  const box=$("#lgP",v), btn=$("#lgPlay",v), st=$("#lgSt",v);
  const locked=()=>challenge()&&!answered&&plays>=3&&!extra;
  const idle=()=>{ box.classList.remove("on"); btn.dataset.on="0"; btn.textContent=plays?"↻ Nghe lại":"▶ Nghe"; btn.disabled=locked(); $$("#lgSteps button",v).forEach(b=>b.classList.remove("now")); };
  const note=()=>{ if(answered){ st.textContent=""; return; }
    st.textContent=!challenge()?"Nghe bao nhiêu lần cũng được":peeked?"Đã nghe từng câu: lượt này không tính huy hiệu":locked()?"Hết 3 lượt. Trả lời nhé, hoặc tắt thử thách để nghe thêm.":extra?"Đã tắt thử thách giữa chừng: lượt này không tính huy hiệu":`Thử thách 🎯: còn ${3-plays}/3 lượt nghe`; };
  const chBtn=()=>{ const b=$("#lgCh",v); b.textContent=challenge()?"🎯 Thử thách 3 lượt: Bật":"Thử thách 3 lượt: Tắt"; b.setAttribute("aria-pressed",challenge()); };
  /* phát lần lượt từng câu; tok đổi (dừng/chuyển trang) thì ngừng hàng đợi */
  function run(from,to,label){
    stopPlay(); const my=tok; onStop=()=>{ if(document.body.contains(btn)) idle(); };
    box.classList.add("on"); btn.dataset.on="1"; btn.textContent="■ Dừng"; btn.disabled=false;
    const go=i=>{ if(my!==tok||!document.body.contains(btn)) return;
      if(i>to){ onStop=null; live=false; idle(); note(); return; }
      if(label) st.textContent=`Đang phát câu ${i+1}/${c.s.length}`;
      $$("#lgSteps button",v).forEach(b=>b.classList.toggle("now",+b.dataset.i===i));
      speak(c.s[i][0]).then(()=>{ if(my!==tok) return; if(i>=to) go(i+1); else A.later(()=>go(i+1),slow?800:450); }); };
    go(from);
  }
  btn.onclick=()=>{
    if(btn.dataset.on==="1"){ stopPlay(); note(); return; }
    if(locked()) return;
    if(!answered) plays++;
    run(0,c.s.length-1,true);
  };
  $("#lgSlow",v).onclick=e=>{ slow=!slow; e.currentTarget.setAttribute("aria-pressed",slow); };
  $("#lgStep",v).onclick=e=>{ step=!step; e.currentTarget.setAttribute("aria-pressed",step); $("#lgSteps",v).hidden=!step; };
  $$("#lgSteps button",v).forEach(b=>b.onclick=()=>{ if(!answered) peeked=true; const i=+b.dataset.i; run(i,i,false); st.textContent=`Câu ${i+1}/${c.s.length}`+(!answered&&challenge()?" · lượt này không tính huy hiệu":""); });
  $("#lgCh",v).onclick=()=>{ if(challenge()&&plays>0&&!answered) extra=true; A.state.flags.gistChallenge=!challenge(); A.save(); chBtn(); if(btn.dataset.on!=="1") idle(); note(); };
  const go=$("#lgGo",v);
  $$("[data-q]",v).forEach(s=>{ const n=+s.dataset.q; $$(".gm-opt",s).forEach(o=>o.onclick=()=>{
    if(answered) return; sel[n]=+o.dataset.o;
    $$(".gm-opt",s).forEach(x=>{ x.classList.toggle("sel",x===o); x.setAttribute("aria-pressed",x===o); });
    if(sel.every(x=>x!=null)){ go.disabled=false; go.textContent="Nộp đáp án"; }
  }); });
  go.onclick=()=>{
    if(answered||sel.some(x=>x==null)) return;
    stopPlay(); answered=true;
    let ok=0; const miss=[];
    $$("[data-q]",v).forEach(s=>{ const n=+s.dataset.q, q=qs[n];
      if(q.opts[sel[n]].ok) ok++; else miss.push(n);
      $$(".gm-opt",s).forEach((o,i)=>{ o.disabled=true; o.classList.remove("sel");
        if(q.opts[i].ok){ o.classList.add("good"); o.textContent="✓ "+q.opts[i].t; }
        else if(i===sel[n]){ o.classList.add("bad"); o.textContent="✗ "+q.opts[i].t; } }); });
    const b=best(), w=wrong(), xpd=store("gistXP"), dd=today();
    if(b[c.id]==null||ok>b[c.id]) b[c.id]=ok;
    if(miss.length) w[c.id]=miss; else delete w[c.id];
    const badge=challenge()&&!revealed.has(c.id)&&!peeked&&!extra&&plays>=1&&plays<=3&&ok===3; revealed.add(c.id);
    const newBadge=badge&&!store("gistBadge")[c.id]; if(badge) store("gistBadge")[c.id]=1;
    let xp=0; if(xpd[c.id]!==dd){ xpd[c.id]=dd; xp=3+ok*2+(badge?2:0); A.addXP(xp); }
    A.save();
    window.Fun&&Fun.sfx&&Fun.sfx(ok===3?"level":ok?"right":"wrong");
    if(newBadge) A.confetti&&A.confetti();
    go.remove(); $("#lgCh",v).remove(); idle(); note();
    const items=queue(), at=D.indexOf(c);
    const next=items.find(x=>D.indexOf(x)>at)||items.find(x=>x.id!==c.id);
    $("#lgRes",v).innerHTML=`<div class="lg-res"><section class="glass gm-end" style="margin-bottom:12px">${window.Fun&&Fun.mascot?Fun.mascot(ok===3?"cheer":ok?"happy":"think",90,"float"):""}<div class="big">${ok}/3</div>
      <p>${ok===3?"Bắt trọn cả ý chính lẫn chi tiết!":miss.includes(0)?"Nghe lại và chú ý câu đầu: người nói đang muốn làm gì?":"Nắm được ý chính rồi, nghe lại để bắt chi tiết nhé."}</p>
      ${badge?"<p><b>🎯 Đạt huy hiệu thử thách 3 lượt!</b></p>":""}${xp?`<p>+${xp} XP</p>`:""}</section>
      <section class="glass lg-box"><h3 style="margin:0 0 4px">Bản ghi và bản dịch</h3>${c.s.map((s,i)=>`<div class="lg-ln"><button type="button" data-i="${i}" aria-label="Nghe câu ${i+1}">▶</button><div lang="en">${hl(s[0],c.k)}<span lang="vi">${esc(s[1])}</span></div></div>`).join("")}</section>
      <section class="glass lg-box"><h3 style="margin:0 0 4px">Cụm từ đáng nhớ</h3>${c.k.map(([p,n])=>`<div class="lg-kp"><b lang="en">${esc(p)}</b>: ${esc(n)}</div>`).join("")}</section>
      <div class="gm-row" style="margin-bottom:12px"><button type="button" class="btn ghost" id="lgAgain">Làm lại</button>${next?`<a class="btn primary" href="#/listen-gist/${next.id}">Đoạn tiếp theo</a>`:`<a class="btn primary" href="#/listen-gist">Về danh sách</a>`}</div></div>`;
    $$(".lg-ln button",v).forEach(x=>x.onclick=()=>{ const i=+x.dataset.i; run(i,i,false); });
    $("#lgAgain",v).onclick=()=>{ clip(v,c); window.scrollTo(0,0); };
    $("#lgRes",v).scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});
  };
  chBtn(); idle(); note();
}

route(/^\/listen-gist(?:\/([a-z0-9]+))?$/, id=>{
  stopPlay();
  const v=view();
  document.title="Nghe ý chính";
  if(!id) return list(v);
  const c=D.find(x=>x.id===id); if(!c) return A.go("/listen-gist");
  clip(v,c);
});
window.ListenGist={list:D};
})();
