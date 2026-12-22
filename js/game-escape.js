/* Cacao English: "Thoát khỏi phòng" (English escape room), routes /game/escape and /game/escape/:room */
(function(){
const A=window.App; if(!A||!A.route) return;
const {route,view,$,$$,esc}=A;

/* Màu của các chữ số trong mã cửa */
const COL={blue:"#5B9BD5",red:"#E0705C",green:"#7FB069",yellow:"#E8C152"};
const VI={blue:"xanh dương",red:"đỏ",green:"xanh lá",yellow:"vàng"};

/* Loại câu đố: pick (đáp án đúng luôn đứng đầu, game tự xáo), map (chọn trên sơ đồ), digit, order (steps theo đúng thứ tự), listen */
const ROOMS=[
{id:"hotel",icon:"🏨",title:"Khách sạn Lotus lúc nửa đêm",sub:"Cửa chính đã khoá, quản lý đêm thì đi đâu mất.",col:"#C98A67",
 intro:"Cacao và bạn ngủ gật ở sảnh khách sạn. Lúc tỉnh dậy đã gần 12 giờ đêm, đèn tắt gần hết và cửa chính khoá chặt. Muốn ra ngoài, hai bạn phải lấy được thẻ từ và mã cửa.",
 puzzles:[
 {type:"pick",tag:"Đọc biển báo",story:"Ngay quầy lễ tân có một tấm biển nhỏ. Cacao rọi đèn vào.",
  en:"After 11 p.m., the front door is locked. If you need to leave, please collect a key card from the night manager's office.",
  q:"Muốn ra ngoài lúc này, bạn phải làm gì?",
  o:["Đến phòng quản lý đêm lấy thẻ từ","Đợi đến 11 giờ thì cửa tự mở","Gửi lại thẻ từ cho quản lý rồi đi","Gọi quản lý xuống mở cửa chính"],
  gain:{icon:"🗺️",name:"Sơ đồ"},say:"Please collect a key card from the night manager's office.",
  ex:"collect = đến lấy. \"If you need to leave\" nghĩa là \"nếu bạn cần ra ngoài\", còn \"is locked\" là đang bị khoá.",
  hint:"Để ý động từ collect và cụm a key card from…"},
 {type:"map",tag:"Làm theo chỉ dẫn",story:"Sơ đồ ghi đường đến phòng quản lý. Hai bạn đã lên cầu thang, rẽ trái và đang đứng ở đầu hành lang.",
  en:"Go up the stairs, turn left, and open the second door on your right.",
  q:"Bạn mở cửa nào?",
  map:{rows:[["C","D"],["A","B"]],ans:"D",you:"Bạn đứng đây, nhìn thẳng lên"},
  gain:{icon:"💳",name:"Thẻ từ"},say:"Open the second door on your right.",
  ex:"\"the second door on your right\" = cửa thứ hai phía tay phải. first, second, third dùng để đếm thứ tự.",
  hint:"Chỉ đếm cửa bên tay phải, từ gần đến xa."},
 {type:"digit",tag:"Giải câu đố",story:"Trong phòng quản lý có chiếc ngăn kéo màu xanh dương khoá số.",
  en:"The blue number is the number of days in a week, minus the number of wheels on a bicycle.",
  q:"Chữ số màu xanh dương là mấy?",ans:"5",
  gain:{digit:"5",col:"blue"},say:"The number of days in a week, minus the number of wheels on a bicycle.",
  ex:"minus = trừ đi. Một tuần có seven days, xe đạp có two wheels: 7 − 2 = 5.",
  hint:"days in a week là số ngày trong tuần, wheels là bánh xe."},
 {type:"listen",tag:"Nghe lời nhắn",story:"Điện thoại bàn nhấp nháy: quản lý đêm để lại lời nhắn.",
  q:"Bạn nghe thấy câu nào?",
  o:["The red number is on the third floor, not the thirteenth.","The red number is on the thirteenth floor, not the third.","The red number is on the third door, not the thirtieth.","The red number is on the first floor, not the third."],
  gain:{digit:"3",col:"red"},say:"The red number is on the third floor, not the thirteenth.",
  ex:"third (thứ 3) đọc ngắn, thirteenth (thứ 13) nhấn vào âm -TEENTH. Chữ số màu đỏ là 3.",
  hint:"Nghe kỹ số đầu tiên: nó ngắn hay có đuôi -teenth?"},
 {type:"order",tag:"Đọc hướng dẫn",story:"Thang máy mất điện. Trên hộp điện có tờ hướng dẫn bị xé thành bốn mảnh.",
  q:"Chạm các bước theo đúng thứ tự.",
  steps:["Before you touch anything else, open the grey box.","When the box is open, turn off the main switch and all the small ones.","Once every switch is off, count to ten.","Only then turn the main switch back on."],
  gain:{digit:"8",col:"green"},say:"Only then turn the main switch back on.",
  ex:"Before = trước khi, When = khi, Once = một khi đã, Only then = chỉ sau đó mới. Đèn thang máy sáng lên và hiện số 8 màu xanh lá.",
  hint:"Bước đầu có chữ Before, bước cuối có Only then."},
 {type:"pick",tag:"Nói cho lịch sự",story:"Bác bảo vệ đi tuần, tay cầm đèn pin. Bác nhớ chữ số cuối cùng.",
  q:"Bạn hỏi bác thế nào cho lịch sự?",
  o:["Excuse me, could you tell me the last number, please?","Hey, tell me the last number.","Give me the last number now.","You must say the last number to me."],
  gain:{digit:"2",col:"yellow"},say:"Excuse me, could you tell me the last number, please?",
  ex:"\"Excuse me\" để bắt chuyện, \"Could you… please?\" là cách nhờ lịch sự. Bác cười: \"Sure. The yellow number is two.\"",
  hint:"Tìm câu có Excuse me và could you."}
 ],
 door:{en:"Tap your key card. Then enter the numbers in this order: red, blue, yellow, green.",need:"Thẻ từ",hint:"red trước, rồi blue, yellow, cuối cùng là green."},
 win:"Đèn đổi sang xanh, cửa kính trượt mở. Gió đêm mát rượi và Cacao vươn vai một cái thật dài."},

{id:"office",icon:"🏢",title:"Tăng ca ở văn phòng",sub:"Toà nhà đóng cửa sớm mà hai bạn không hay.",col:"#8C8F6E",
 intro:"Bạn và Cacao mải làm báo cáo đến khuya. Cửa chính đã khoá, điện thoại sắp hết pin. Cả tầng chỉ còn đèn khẩn cấp và tiếng máy lạnh rì rì.",
 puzzles:[
 {type:"pick",tag:"Đọc email",story:"Máy tính còn sáng, có một email chưa đọc từ chị Lan.",
  en:"Hi all, the main doors will close early tonight. Anyone still working after 9 p.m. should leave through the back exit next to the kitchen.",
  q:"Nếu ở lại sau 9 giờ tối, bạn nên làm gì?",
  o:["Ra bằng lối sau cạnh bếp","Ra bằng cửa chính trước 9 giờ sáng","Ở lại trong bếp đến sáng","Đóng cửa sau trước khi về"],
  gain:{icon:"🔦",name:"Đèn pin"},say:"Leave through the back exit next to the kitchen.",
  ex:"leave through = đi ra qua, back exit = lối thoát phía sau, next to = ngay cạnh.",
  hint:"Để ý cụm back exit và next to the kitchen."},
 {type:"map",tag:"Tìm đồ vật",story:"Chị Lan để chìa khoá tủ trên một chiếc bàn. Cacao đọc mẩu giấy nhắn dán ở máy in.",
  en:"The key is on the desk between the window and the plant.",
  q:"Chìa khoá ở bàn nào?",
  map:{rows:[["Bàn A","🪟","Bàn B","🪴","Bàn C"]],ans:"Bàn B",you:"Dãy bàn cạnh máy in"},
  gain:{icon:"🔑",name:"Chìa tủ"},say:"The key is on the desk between the window and the plant.",
  ex:"between A and B = ở giữa A và B. Khác với next to (bên cạnh một thứ).",
  hint:"window là cửa sổ, plant là chậu cây."},
 {type:"digit",tag:"Giải câu đố",story:"Trong tủ có hộp nhỏ khoá một chữ số màu xanh dương.",
  en:"Think of a dozen. Cut it in half. Then add one. That is the blue number.",
  q:"Chữ số màu xanh dương là mấy?",ans:"7",
  gain:{digit:"7",col:"blue"},say:"Think of a dozen. Cut it in half. Then add one.",
  ex:"a dozen = một tá (12), cut it in half = chia đôi, add = cộng thêm: 12 ÷ 2 + 1 = 7.",
  hint:"a dozen là một tá, tức 12."},
 {type:"order",tag:"Đọc hướng dẫn",story:"Hệ thống cửa mất mạng. Bên cạnh bộ phát wifi có tờ hướng dẫn khởi động lại.",
  q:"Chạm các bước theo đúng thứ tự.",
  steps:["First of all, save your work on the computer.","After saving, unplug the router.","Leave it off for thirty seconds, then plug it back in.","Finally, wait until all the lights turn green."],
  gain:{digit:"4",col:"green"},say:"Unplug the router and wait for thirty seconds.",
  ex:"unplug = rút phích, plug back in = cắm lại, wait until = đợi cho đến khi. Đèn xanh sáng đủ 4 cái.",
  hint:"Lưu bài trước, rút điện sau. Finally luôn ở cuối."},
 {type:"listen",tag:"Nghe lời nhắn",story:"Chị Lan gửi một tin nhắn thoại.",
  q:"Bạn nghe thấy câu nào?",
  o:["The red number is nine. I changed it on Tuesday.","The red number is nine. I changed it on Thursday.","The red number is five. I changed it on Tuesday.","The red number is ninety. I checked it on Tuesday."],
  gain:{digit:"9",col:"red"},say:"The red number is nine. I changed it on Tuesday.",
  ex:"Tuesday (thứ Ba) và Thursday (thứ Năm) rất dễ nhầm: Thursday mở đầu bằng âm \"th\" đặt lưỡi giữa răng. nine có âm /n/ cuối, five kết thúc bằng /v/.",
  hint:"Nghe hai chỗ: con số, và ngày bắt đầu bằng âm t hay th."},
 {type:"pick",tag:"Nói cho lịch sự",story:"Có nút gọi nội bộ xuống phòng bảo vệ. Bác bảo vệ bắt máy.",
  q:"Bạn mở lời thế nào cho phải phép?",
  o:["I'm sorry to bother you, but could you help us with the back door?","Open the back door for us. Hurry up.","Why did you lock the door? Come here.","I want the door open right now."],
  gain:{digit:"0",col:"yellow"},say:"I'm sorry to bother you, but could you help us with the back door?",
  ex:"\"I'm sorry to bother you, but…\" = xin lỗi đã làm phiền, nhưng…, rất hợp khi nhờ ai đang bận. Bác đáp: \"No problem. The yellow number is zero.\"",
  hint:"Câu lịch sự thường xin lỗi trước rồi mới nhờ."}
 ],
 door:{en:"Unlock the panel with the small key. Enter the numbers in the alphabetical order of their colours.",need:"Chìa tủ",hint:"Xếp tên màu theo bảng chữ cái: blue, green, red, yellow."},
 win:"Cửa sau bật mở. Đèn đường hắt vào, Cacao ôm laptop chạy ra trước và hứa mai sẽ về đúng giờ."},

{id:"museum",icon:"🏛️",title:"Một đêm ở bảo tàng",sub:"Mặt nạ vàng nhìn theo, chuông báo động đang bật.",col:"#A76D5E",
 intro:"Buổi tham quan kết thúc lúc nào hai bạn không biết, vì còn đang ngắm xác ướp. Cổng đã đóng, chuông báo động đã bật. Phải ra ngoài mà không làm còi hú.",
 puzzles:[
 {type:"pick",tag:"Đọc biển báo",story:"Trước tủ kính có tấm biển. Cacao đang định chụp một tấm làm kỷ niệm.",
  en:"Please do not touch the exhibits. Photography is permitted, but only without flash.",
  q:"Biển báo cho phép điều gì?",
  o:["Được chụp ảnh nếu tắt đèn flash","Cấm chụp ảnh hoàn toàn","Được chạm vào hiện vật nếu nhẹ tay","Chỉ được chụp khi bật đèn flash"],
  gain:{icon:"📷",name:"Máy ảnh"},say:"Photography is permitted, but only without flash.",
  ex:"permitted = được phép, only without flash = chỉ khi không dùng flash. exhibits là các hiện vật trưng bày.",
  hint:"permitted nghĩa là được phép; without là không có."},
 {type:"map",tag:"Làm theo chỉ dẫn",story:"Một mẩu giấy của người trông kho chỉ chỗ giấu thẻ nhân viên. Hai bạn đang ở đầu dãy tranh.",
  en:"Walk past the third painting and stop at the next one.",
  q:"Thẻ nằm sau bức tranh nào?",
  map:{rows:[["🌻","🚢","🐎","🌙","🍎"]],ans:"🌙",you:"Đi từ trái sang phải →"},
  gain:{icon:"🪪",name:"Thẻ NV"},say:"Walk past the third painting and stop at the next one.",
  ex:"walk past = đi ngang qua, không dừng lại. the next one = cái kế tiếp, tức bức thứ tư.",
  hint:"Đi qua bức thứ ba chứ chưa dừng ở đó."},
 {type:"digit",tag:"Giải câu đố",story:"Trên bệ đá khắc một câu đố cổ.",
  en:"I am an odd number. Take away one letter and I become even. What number am I?",
  q:"Chữ số màu xanh dương là mấy?",ans:"7",
  gain:{digit:"7",col:"blue"},say:"Take away one letter and I become even.",
  ex:"odd = số lẻ, even = số chẵn. Bỏ chữ s trong seven thì còn even.",
  hint:"Viết tên tiếng Anh của các số lẻ ra, thử bỏ một chữ cái."},
 {type:"listen",tag:"Nghe thuyết minh",story:"Máy thuyết minh tự phát. Chữ số màu đỏ là chữ số cuối của năm được nhắc đến.",
  q:"Bạn nghe thấy câu nào?",
  o:["The golden mask was found in nineteen twenty-two.","The golden mask was found in nineteen thirty-two.","The golden mask was found in nineteen twenty-three.","The golden mask was lost in nineteen twenty-two."],
  gain:{digit:"2",col:"red"},say:"The golden mask was found in nineteen twenty-two.",
  ex:"Năm thường đọc theo từng cặp: 1922 = nineteen twenty-two. was found = được tìm thấy. Chữ số màu đỏ là 2.",
  hint:"Nghe kỹ phần sau của năm: twenty hay thirty, two hay three?"},
 {type:"order",tag:"Đọc hướng dẫn",story:"Bảng điều khiển báo động nằm sau tấm rèm, kèm hướng dẫn cho nhân viên.",
  q:"Chạm các bước theo đúng thứ tự.",
  steps:["Press the green button to wake up the screen.","As soon as the screen lights up, scan your staff card.","After the card is accepted, hold the red button.","Do not let go until you hear a long beep."],
  gain:{digit:"6",col:"green"},say:"Do not let go until you hear a long beep.",
  ex:"as soon as = ngay khi, scan = quét, hold = giữ, let go = buông tay. Màn hình hiện số 6 màu xanh lá.",
  hint:"Đánh thức màn hình trước. Buông tay là việc sau cùng."},
 {type:"pick",tag:"Nói cho lịch sự",story:"Ánh đèn pin lia tới. Ông bảo vệ già giật mình khi thấy hai bạn.",
  q:"Bạn giải thích thế nào?",
  o:["Excuse me, sir. I'm afraid we got locked in. Could you possibly let us out?","Old man, we are inside. Let us out.","It is your fault. Open the door.","We stay here. You go and find the key."],
  gain:{digit:"4",col:"yellow"},say:"I'm afraid we got locked in. Could you possibly let us out?",
  ex:"\"I'm afraid…\" ở đây là \"e là…\", dùng để báo tin không hay cho nhẹ nhàng. got locked in = bị nhốt. Ông gật đầu: \"Of course. The yellow number is four.\"",
  hint:"Tìm câu có sir và Could you possibly."}
 ],
 door:{en:"Show your staff card. First the yellow number, then the blue one. After that, green. The red one goes last.",need:"Thẻ NV",hint:"yellow → blue → green → red."},
 win:"Cánh cửa gỗ nặng từ từ mở ra, còi không kêu tiếng nào. Cacao ngoái lại, hình như chiếc mặt nạ vàng vừa nháy mắt."}
];
const ORDER={hotel:["red","blue","yellow","green"],office:["blue","green","red","yellow"],museum:["yellow","blue","green","red"]};
const codeOf=r=>(ORDER[r.id]||[]).map(c=>{ const p=r.puzzles.find(p=>p.gain&&p.gain.col===c); return p?p.gain.digit:""; }).join("");

const CSS=`
.esc-scene{--ink:#F6ECDD;--ink2:rgba(246,236,221,.86);--ink3:rgba(246,236,221,.66);--surface-hi:#3B3040;--stroke:rgba(246,236,221,.18);--accent:#F0B073;--good:#9CCB86;--bad:#EE8D75;
  position:relative;isolation:isolate;overflow:hidden;overflow:clip;border-radius:var(--r-xl);padding:18px 16px 20px;color:var(--ink);background:radial-gradient(130% 80% at 50% 0%,#3A2F45 0%,#221B28 55%,#17121A 100%);border:1px solid rgba(240,176,115,.24);box-shadow:0 22px 44px -24px rgba(20,8,30,.75)}
.esc-light{position:absolute;left:0;top:0;width:1600px;height:1600px;margin:-800px 0 0 -800px;pointer-events:none;z-index:3;
  background:radial-gradient(circle closest-side,rgba(255,213,150,.13) 0,rgba(255,200,130,.05) 12%,rgba(0,0,0,0) 20%,rgba(6,3,10,.34) 46%,rgba(6,3,10,.38) 100%);transition:transform .45s var(--ease);will-change:transform}
.esc-in{position:relative;z-index:1;animation:escIn .4s var(--ease) both}
.esc-tag{font-size:11px;font-weight:800;letter-spacing:.1em;text-transform:uppercase;color:var(--accent)}
.esc-story{margin:6px 0 12px;color:var(--ink2);line-height:1.55}
.esc-note{margin:0 0 12px;padding:14px;border-radius:var(--r-md);background:#F4E9D2;color:#33261D;font-size:18px;font-weight:600;line-height:1.5;box-shadow:0 10px 22px -12px rgba(0,0,0,.8);transform:rotate(-.6deg);overflow-wrap:anywhere}
.esc-q{font-weight:800;margin:0;color:var(--ink)}
.esc-scene .gm-opt{line-height:1.4;overflow-wrap:anywhere}
.esc-scene .gm-opt[disabled]{cursor:default}
.esc-scene .gm-opt.good{background:#36502F;border-color:var(--good)}
.esc-scene .gm-opt.bad{background:#5A2C27;border-color:var(--bad);animation:escShake .35s}
.esc-scene .st-fb{background:rgba(156,203,134,.16);border:1px solid rgba(156,203,134,.35);line-height:1.55}
.esc-scene .st-fb.warn{background:rgba(240,176,115,.14);border-color:rgba(240,176,115,.4)}
.esc-scene .btn.ghost{color:var(--ink);background:rgba(255,255,255,.08)!important;border-color:var(--stroke)}
.esc-map{margin-top:12px;padding:10px;border-radius:var(--r-md);border:1px dashed var(--stroke);background:rgba(255,255,255,.04)}
.esc-map .esc-mr{display:flex;gap:6px;margin-bottom:8px;justify-content:space-between}
.esc-map .gm-opt{flex:1;min-width:0;padding:8px 2px;min-height:58px}
.esc-map.hall .gm-opt{flex:0 0 38%}
.esc-map .esc-deco{align-self:center;font-size:24px}
.esc-map small{display:block;text-align:center;color:var(--ink3);font-size:12px}
.esc-slots{display:flex;gap:8px;justify-content:center;margin:12px 0 10px}
.esc-slots i{width:48px;height:58px;border-radius:12px;border:2px solid var(--stroke);display:grid;place-items:center;font-style:normal;font-size:28px;font-weight:800;background:rgba(0,0,0,.3)}
.esc-slots.bad i{border-color:var(--bad);animation:escShake .35s}
.esc-slots.good i{border-color:var(--good);color:var(--good)}
.esc-pad{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}
.esc-pad .gm-opt{padding:0;font-size:20px;min-height:48px}
.esc-steps .gm-opt{display:flex;align-items:center;gap:10px;text-align:left}
.esc-steps .gm-opt b{flex:none;width:26px;height:26px;border-radius:50%;border:2px solid var(--stroke);display:grid;place-items:center;font-size:13px}
.esc-steps .gm-opt.good b{border-color:var(--good)}
.esc-inv{display:flex;flex-wrap:wrap;gap:6px;align-items:center;min-height:52px;margin:0 0 10px;padding:8px;border-radius:var(--r-lg);border:1px solid var(--stroke);background:var(--surface-hi)}
.esc-inv>small{color:var(--ink3);font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;margin:0 4px}
.esc-item{display:inline-flex;align-items:center;gap:5px;padding:4px 9px;border-radius:999px;border:1px solid var(--stroke);font-size:12px;font-weight:700;color:var(--ink);white-space:nowrap}
.esc-item i{width:10px;height:10px;border-radius:50%}
.esc-item b{font-size:16px}
.esc-item.new{animation:escPop .6s var(--spring) both}
.esc-gain{display:block;width:max-content;max-width:80%;margin-left:auto;margin-right:auto;text-align:center;font-size:40px;font-weight:800;margin-top:12px;animation:escPop .6s var(--spring) both}
.esc-gain small{display:block;font-size:13px;color:var(--ink2)}
.esc-tools{display:flex;justify-content:space-between;gap:8px;margin-top:10px;flex-wrap:wrap}
.esc-rooms{display:grid;gap:10px;margin-top:12px}
.esc-room{display:flex;gap:12px;align-items:center;padding:14px;text-decoration:none;color:var(--ink);border-left:5px solid var(--c)!important}
.esc-room>span{font-size:36px;flex:none}
.esc-room div{min-width:0}
.esc-room b{display:block}
.esc-room small{display:block;color:var(--ink2);line-height:1.45}
.esc-stars{color:#C98F1E;letter-spacing:2px;font-weight:800}
.esc-doorbox{position:relative;width:150px;height:200px;margin:8px auto 14px;perspective:600px;border:6px solid #6B5038;border-bottom-width:0;border-radius:80px 80px 0 0;background:#100B12}
.esc-glow{position:absolute;inset:0;border-radius:74px 74px 0 0;background:radial-gradient(90% 80% at 50% 70%,#FFF4CF,#F0B073 55%,#8A4B2E);opacity:0;transition:opacity .9s .5s}
.esc-door{position:absolute;inset:0;border-radius:74px 74px 0 0;background:linear-gradient(100deg,#8D6645,#6A4830 60%,#53361F);transform-origin:left center;transition:transform 1.2s var(--ease) .5s;display:grid;place-items:center;font-size:34px}
.esc-door:after{content:"";position:absolute;right:14px;top:56%;width:14px;height:14px;border-radius:50%;background:#F4D58A}
.esc-doorbox.open .esc-door{transform:rotateY(-104deg)}
.esc-doorbox.open .esc-glow{opacity:1}
@keyframes escIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes escPop{0%{opacity:0;transform:scale(.2) rotate(-12deg)}60%{opacity:1;transform:scale(1.18) rotate(4deg)}100%{opacity:1;transform:none}}
@keyframes escShake{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
@media (prefers-reduced-motion:reduce){.esc-in,.esc-item.new,.esc-gain,.esc-scene .gm-opt.bad,.esc-slots.bad i{animation:none}.esc-light,.esc-door,.esc-glow{transition:none}}
`;
function style(){ if(document.getElementById("esc-css")) return; const s=document.createElement("style"); s.id="esc-css"; s.textContent=CSS; document.head.appendChild(s); }

const flags=()=>A.state.flags||(A.state.flags={});
const results=()=>flags().escape||(flags().escape={});
const runs=()=>flags().escapeRun||(flags().escapeRun={});
const starStr=n=>"★★★".slice(0,n)+"☆☆☆".slice(0,3-n);
const mascot=(m,s)=>window.Fun&&Fun.mascot?Fun.mascot(m,s,"float"):"🐱";
const sfx=n=>{ window.Fun&&Fun.sfx&&Fun.sfx(n); };
const speak=(t,o)=>{ window.Speech&&Speech.speak&&Speech.speak(t,o); };
const clock=s=>Math.floor(s/60)+":"+String(s%60).padStart(2,"0");

route(/^\/game\/escape$/, ()=>{
  style();
  const v=view(), res=results(), rn=runs();
  const total=ROOMS.reduce((n,r)=>n+((res[r.id]&&res[r.id].stars)||0),0);
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot("think",100)}
  <h1 class="display">Thoát khỏi phòng</h1><p>Cacao và bạn bị khoá lại giữa đêm. Đọc, nghe và hiểu tiếng Anh để tìm mã mở cửa.</p>
  <p>Tổng số sao: <b class="esc-stars">${total}/${ROOMS.length*3}</b></p></section>
  <div class="esc-rooms">${ROOMS.map((r,i)=>{ const d=res[r.id], run=rn[r.id];
    return `<a class="glass esc-room" style="--c:${r.col}" href="#/game/escape/${r.id}"><span>${r.icon}</span><div><b>Màn ${i+1}: ${esc(r.title)}</b><small>${esc(r.sub)}</small>
    <small>${run&&run.i>0?`Đang dở: câu ${Math.min(run.i+1,r.puzzles.length)}/${r.puzzles.length}`:d&&d.done?`Đã thoát <span class="esc-stars">${starStr(d.stars||1)}</span>`:`${r.puzzles.length} câu đố`}</small></div></a>`; }).join("")}</div>`;
});

route(/^\/game\/escape\/([a-z]+)$/, id=>{
  const room=ROOMS.find(r=>r.id===id);
  if(!room){ location.hash="#/game/escape"; return; }
  style(); play(room);
});

function play(room){
  const v=view(), N=room.puzzles.length, saved=runs()[room.id];
  const run=Object.assign({i:0,hints:0,miss:0,sec:0,hinted:[]}, saved||{});
  run.i=Math.max(0,Math.min(N,run.i|0)); if(!Array.isArray(run.hinted)) run.hinted=[];
  let over=false;
  const keep=()=>{ runs()[room.id]=run; A.save(); };
  v.innerHTML=`${A.backLink("/game/escape","Chọn phòng")}
  <div class="gm-top"><div class="gm-stat"><small>${esc(room.title)}</small><span id="escN"></span></div>
  <button class="btn sm ghost" id="escClock" type="button" aria-label="Ẩn hoặc hiện đồng hồ"></button></div>
  <div class="gm-bar"><i></i></div>
  <div class="esc-inv" id="escInv" aria-live="polite"></div>
  <div class="esc-scene" id="escScene"><div class="esc-light" id="escLight"></div><div class="esc-in" id="escBody"></div></div>
  <div class="esc-tools"><button class="btn sm ghost" id="escRe" type="button">↺ Chơi lại từ đầu</button><button class="btn sm" id="escHint" type="button"></button></div>`;
  const scene=$("#escScene",v), light=$("#escLight",v), body=$("#escBody",v);
  const shine=(x,y)=>{ light.style.transform=`translate3d(${Math.round(x)}px,${Math.round(y)}px,0)`; };
  shine(scene.clientWidth/2||180,120);
  scene.addEventListener("pointerdown",e=>{ const r=scene.getBoundingClientRect(); shine(e.clientX-r.left,e.clientY-r.top); });
  function drawClock(){ const b=$("#escClock",v); if(b) b.textContent=flags().escapeNoClock?"⏱️ Hiện giờ":"⏱️ "+clock(run.sec); }
  $("#escClock",v).onclick=()=>{ flags().escapeNoClock=!flags().escapeNoClock; A.save(); drawClock(); };
  (function tick(){ A.later(()=>{ if(over) return; if(document.visibilityState==="visible") run.sec++; drawClock(); tick(); },1000); })();
  $("#escRe",v).onclick=()=>{ delete runs()[room.id]; A.save(); A.render(); };
  $("#escHint",v).onclick=hint;
  function hintLabel(){ const b=$("#escHint",v); if(b) b.textContent=`💡 Gợi ý (còn ${Math.max(0,3-run.hints)})`; }
  function hint(){
    if(over) return;
    const key=run.i, p=room.puzzles[key], text=p?p.hint:room.door.hint;
    if(!run.hinted.includes(key)){
      if(run.hints>=3){ A.toast("Hết gợi ý cho phòng này rồi."); return; }
      run.hints++; run.hinted.push(key); keep(); hintLabel();
    }
    A.toast("💡 "+text);
    let box=$("#escHintBox",body); if(!box){ box=document.createElement("div"); box.id="escHintBox"; box.className="st-fb warn"; body.appendChild(box); }
    box.textContent="💡 "+text;
  }
  function inventory(fresh){
    const got=room.puzzles.slice(0,run.i).map((p,k)=>({g:p.gain,n:k===fresh}));
    $("#escInv",v).innerHTML=`<small>Túi đồ</small>`+(got.length?got.map(({g,n})=>g.digit
      ?`<span class="esc-item${n?" new":""}"><i style="background:${COL[g.col]}"></i>${g.col} <b>${g.digit}</b></span>`
      :`<span class="esc-item${n?" new":""}">${g.icon} ${esc(g.name)}</span>`).join(""):`<span style="color:var(--ink3);font-size:13px">Chưa có gì</span>`);
  }
  function progress(){
    $("#escN",v).textContent=run.i<N?`Câu đố ${run.i+1}/${N}`:"Cửa thoát";
    $(".gm-bar i",v).style.transform=`scaleX(${run.i/N})`; hintLabel();
  }
  function fresh(html){
    body.classList.remove("esc-in"); void body.offsetWidth; body.classList.add("esc-in"); body.innerHTML=html;
    const top=scene.getBoundingClientRect().top; if(top<0) scene.scrollIntoView({block:"start"});
    shine(scene.clientWidth/2||180,120);
  }
  function miss(msg){ run.miss++; keep(); sfx("wrong"); if(msg) A.toast(msg); }

  function solved(p){
    const k=run.i; run.i++; keep(); sfx("right"); progress(); inventory(k);
    const g=p.gain;
    const box=document.createElement("div"); box.className="esc-in";
    box.innerHTML=`<div class="esc-gain">${g.digit?`<span style="color:${COL[g.col]}">${g.digit}</span><small>Bạn được chữ số màu ${VI[g.col]} (${g.col})</small>`:`${g.icon}<small>Bạn nhận được: ${esc(g.name)}</small>`}</div>
    <div class="st-fb">${esc(p.ex)}<div style="margin-top:8px"><button class="btn sm ghost" type="button" id="escSay">🔊 ${esc(p.say)}</button></div></div>
    <div class="gm-row"><button class="btn primary" type="button" id="escNext">${run.i<N?"Đi tiếp":"Đến cửa thoát"}</button></div>`;
    const hb=$("#escHintBox",body); if(hb) hb.remove();
    body.appendChild(box);
    const sb=$("#escSay",box); sb.style.whiteSpace="normal"; sb.style.textAlign="left"; sb.onclick=()=>speak(p.say);
    $("#escNext",box).onclick=()=>step();
    A.later(()=>{ if(box.isConnected) box.scrollIntoView({block:"nearest",behavior:"smooth"}); },60);
  }

  function step(){
    progress(); inventory(-1);
    const p=room.puzzles[run.i];
    if(!p) return door();
    const intro=run.i===0?`<div style="display:flex;gap:10px;align-items:center;margin-bottom:12px">${mascot("wow",64)}<p class="esc-story" style="margin:0;min-width:0">${esc(room.intro)}</p></div>`:"";
    let h=`${intro}<div class="esc-tag">${esc(p.tag)}</div><p class="esc-story">${esc(p.story)}</p>${p.en?`<div class="esc-note" lang="en">${esc(p.en)}</div>`:""}`;
    if(p.type==="listen"){
      const noSound=window.Speech&&!Speech.ttsOK&&!(Speech.hasClip&&Speech.hasClip(p.say));
      h+=`<div class="gm-row" style="margin:0 0 12px"><button class="btn primary" type="button" id="escPlay">🔊 Nghe</button><button class="btn ghost" type="button" id="escSlow">🐢 Chậm</button></div>
      ${noSound?`<div class="esc-note" lang="en">${esc(p.say)}</div>`:""}`;
    }
    h+=`<p class="esc-q">${esc(p.q)}</p>`;
    if(p.type==="pick"||p.type==="listen") h+=`<div class="gm-opts">${A.shuffle(p.o.map((t,j)=>({t,j}))).map(o=>`<button class="gm-opt" type="button" data-j="${o.j}">${esc(o.t)}</button>`).join("")}</div>`;
    if(p.type==="map") h+=`<div class="esc-map${p.map.rows.length>1?" hall":""}">${p.map.rows.map(r=>`<div class="esc-mr">${r.map(c=>/^[🪟🪴]$/u.test(c)?`<span class="esc-deco">${c}</span>`:`<button class="gm-opt" type="button" data-c="${esc(c)}">${p.map.rows.length>1?"🚪 ":""}${esc(c)}</button>`).join("")}</div>`).join("")}<small>${p.map.rows.length>1?"⬆️ ":""}${esc(p.map.you)}</small></div>`;
    if(p.type==="digit") h+=`<div class="esc-slots" id="escSlots"><i>?</i></div>${pad()}`;
    if(p.type==="order") h+=`<div class="gm-opts esc-steps">${mixed(p.steps).map(o=>`<button class="gm-opt" type="button" data-j="${o.j}" lang="en"><b></b><span>${esc(o.t)}</span></button>`).join("")}</div>`;
    fresh(h);
    let done=false;
    const finish=()=>{ done=true; $$("button[data-j],button[data-c],button[data-d]",body).forEach(x=>x.disabled=true); solved(p); };
    if(p.type==="listen"){
      $("#escPlay",body).onclick=()=>speak(p.say);
      $("#escSlow",body).onclick=()=>speak(p.say,{slow:true});
      const n=run.i; if((A.state.settings||{}).autoplay!==false) A.later(()=>{ if(run.i===n&&!over) speak(p.say); },450);
    }
    if(p.type==="pick"||p.type==="listen") $$(".gm-opt",body).forEach(b=>b.onclick=()=>{ if(done) return;
      if(+b.dataset.j===0){ b.classList.add("good"); finish(); } else { b.classList.add("bad"); b.disabled=true; miss("Chưa đúng, thử lại nhé."); } });
    if(p.type==="map") $$(".gm-opt",body).forEach(b=>b.onclick=()=>{ if(done) return;
      if(b.dataset.c===p.map.ans){ b.classList.add("good"); finish(); } else { b.classList.add("bad"); b.disabled=true; miss("Chỗ này không có gì. Đọc lại câu tiếng Anh nhé."); } });
    if(p.type==="digit") $$(".esc-pad .gm-opt",body).forEach(b=>b.onclick=()=>{ if(done) return;
      const s=$("#escSlots",body), i=$("i",s); i.textContent=b.dataset.d; s.classList.remove("bad","good"); void s.offsetWidth;
      if(b.dataset.d===p.ans){ s.classList.add("good"); finish(); } else { s.classList.add("bad"); miss("Ổ khoá không nhúc nhích."); } });
    if(p.type==="order"){ let at=0; $$(".gm-opt",body).forEach(b=>b.onclick=()=>{ if(done) return;
      if(+b.dataset.j===at){ b.classList.remove("bad"); b.classList.add("good"); b.disabled=true; $("b",b).textContent=++at; if(at===p.steps.length) finish(); else sfx("right"); }
      else { b.classList.remove("bad"); void b.offsetWidth; b.classList.add("bad"); miss("Chưa đến bước này."); A.later(()=>b.classList.remove("bad"),600); } }); }
  }

  function door(){
    const d=room.door, code=codeOf(room); let typed="", done=false;
    fresh(`<div class="esc-tag">Cửa thoát</div><p class="esc-story">Đủ đồ rồi, ${esc(d.need)} đã sẵn trong túi. Cạnh cửa có bảng số và một dòng chữ.</p>
    <div class="esc-doorbox" id="escDoor"><div class="esc-glow"></div><div class="esc-door">🔒</div></div>
    <div class="esc-note" lang="en">${esc(d.en)}</div>
    <div class="esc-slots" id="escSlots">${"<i></i>".repeat(code.length)}</div>${pad(true)}`);
    const slots=$("#escSlots",body), draw=()=>$$("i",slots).forEach((i,k)=>i.textContent=typed[k]||"");
    $$(".esc-pad .gm-opt",body).forEach(b=>b.onclick=()=>{ if(done) return;
      const k=b.dataset.d; slots.classList.remove("bad");
      if(k==="x"){ typed=typed.slice(0,-1); draw(); return; }
      if(typed.length>=code.length) typed="";
      typed+=k; draw();
      if(typed.length<code.length) return;
      if(typed!==code){ void slots.offsetWidth; slots.classList.add("bad"); miss("Sai mã. Đọc lại thứ tự các màu."); typed=""; A.later(draw,500); return; }
      done=true; over=true; slots.classList.add("good"); sfx("right");
      $$(".esc-pad .gm-opt",body).forEach(x=>x.disabled=true);
      const box=$("#escDoor",body); $(".esc-door",box).textContent="🔓"; box.classList.add("open");
      box.scrollIntoView({block:"center",behavior:"smooth"});
      const out=award();
      A.later(()=>escaped(out),matchMedia("(prefers-reduced-motion: reduce)").matches?300:2000);
    });
  }

  function award(){
    const bad=run.hints+run.miss, stars=bad<=1?3:bad<=5?2:1;
    const res=results(), old=res[room.id], first=!(old&&old.done), xp=first?30:10;
    res[room.id]={done:true,stars:Math.max(stars,(old&&old.stars)||0)};
    delete runs()[room.id]; A.addXP(xp); A.save();
    return {stars,xp,hints:run.hints,miss:run.miss,sec:run.sec};
  }
  function escaped(o){
    const next=ROOMS.find(r=>!(results()[r.id]&&results()[r.id].done));
    v.innerHTML=`${A.backLink("/game/escape","Chọn phòng")}<section class="glass gm-end esc-in">${mascot("cheer",110)}
    <h1 class="display">Thoát rồi!</h1><p>${esc(room.win)}</p>
    <div class="big esc-stars" aria-label="${o.stars} trên 3 sao">${starStr(o.stars)}</div>
    <p>${flags().escapeNoClock?"":`Thời gian ${clock(o.sec)} · `}${o.miss} lần nhầm · ${o.hints} gợi ý</p><p><b>+${o.xp} XP</b></p>
    <div class="gm-row">${next?`<a class="btn primary" href="#/game/escape/${next.id}">Phòng tiếp theo</a>`:`<a class="btn primary" href="#/game/escape">Chọn phòng</a>`}<button class="btn ghost" type="button" id="escAgain">Chơi lại</button></div></section>`;
    $("#escAgain",v).onclick=()=>A.render();
    window.scrollTo(0,0); sfx("level"); A.confetti&&A.confetti();
  }
  step();
}
function pad(del){
  return `<div class="esc-pad">${[1,2,3,4,5,6,7,8,9,0].map(n=>`<button class="gm-opt" type="button" data-d="${n}">${n}</button>`).join("")}${del?`<button class="gm-opt" type="button" data-d="x" style="grid-column:1/-1" aria-label="Xoá">⌫ Xoá</button>`:""}</div>`;
}
/* xáo các bước, không để trùng thứ tự đúng */
function mixed(steps){
  const a=steps.map((t,j)=>({t,j})); let m=A.shuffle(a);
  if(m.every((o,k)=>o.j===k)) m=m.slice(1).concat(m[0]);
  return m;
}
window.__escapeData={ROOMS,codeOf};
})();
