/* Cacao English: story "Cacao ở London" (5 chương), routes /story/london and /story/london/:n */
(function(){
const A=window.App, {route,view,$,$$,esc}=A;

/* who: [icon, tên hiển thị] */
const WHO={Cacao:["🐱","Cacao"],Officer:["👮","Officer"],Staff:["💂","Station staff"],Priya:["👩🏽","Priya"],Diego:["🧔🏻","Diego"],Ollie:["🧢","Ollie"],Green:["👵","Mrs. Green"],Rosa:["👩‍🍳","Rosa"]};

/* Loại cảnh: talk (chọn câu đáp), listen (nghe), speak (nói), order (xếp câu), sign (đọc biển).
   talk: ok = câu đúng, x = [[câu sai, chuyện gì xảy ra, giải thích]]. listen, sign: phần tử đầu của o là đáp án. */
const C=[
{t:"Hạ cánh ở Heathrow",sub:"Qua cửa kiểm tra hộ chiếu và tìm đường xuống Tube",ic:"✈️",m:"wow",bg:"sky",
 intro:"Sau mười mấy tiếng bay, Cacao đã đặt chân xuống London, thành phố trong giấc mơ. Trời xám, gió lạnh, còn tim thì đập thình thịch.",
 end:"Cacao đã lên tàu Piccadilly về trung tâm. Ngoài cửa sổ, những ngôi nhà gạch nâu đầu tiên của London đang lướt qua.",
 S:[
 {ty:"sign",h:"Xếp hàng ở sân bay",bg:"sky",m:"think",pr:["✈️","🧳","🛂"],
  n:"Xuống máy bay, Cacao thấy một tấm biển to ngay trước hai hàng người.",
  sg:{k:"dark",lines:["UK Border","All other passports →","← UK passports"]},say:"All other passports, this way, please.",
  q:"Cacao mang hộ chiếu Việt Nam. Bạn ấy nên đi hàng nào?",o:["Hàng bên phải: All other passports","Hàng bên trái: UK passports","Đi thẳng, không cần xếp hàng"],
  e:"\"All other passports\" là tất cả hộ chiếu còn lại. \"UK passports\" chỉ dành cho hộ chiếu Anh."},
 {ty:"talk",h:"Mục đích chuyến đi",bg:"sky",m:"worried",pr:["🛂","📄","🔍"],
  n:"Đến lượt Cacao. Anh nhân viên nhìn hộ chiếu, rồi nhìn đôi tai mèo, rồi lại nhìn hộ chiếu.",
  L:[["Officer","Good morning. What's the purpose of your visit?","Chào buổi sáng. Mục đích chuyến đi của bạn là gì?"]],
  ok:"I'm here to study at a university for a year.",r:["Officer","Lovely. And where will you be staying?","Tốt. Thế bạn sẽ ở đâu?"],
  x:[["My purpose is very big dream.","Anh nhân viên nhướn mày: \"Một giấc mơ to cỡ nào?\" Cả hàng phía sau bắt đầu ngó lên.","Họ hỏi mục đích nhập cảnh. Trả lời cụ thể: \"I'm here to study\" hoặc \"I'm here on holiday\"."],
     ["Yes, I visit. Thank you very much.","Anh ấy chờ tiếp. Cacao cũng chờ. Hai bên nhìn nhau mười giây im lặng.","\"What...?\" là câu hỏi lấy thông tin, không trả lời bằng \"Yes\". Hãy nói rõ mục đích."]],
  e:"\"I'm here to + động từ\" là cách nói mục đích gọn và tự nhiên nhất."},
 {ty:"listen",h:"Anh nhân viên nói nhanh",bg:"sky",m:"think",pr:["🛂","👂","📅"],
  n:"Anh ấy hỏi thêm một câu, giọng Anh khá nhanh. Bạn nghe giúp Cacao nhé.",who:"Officer",
  line:"How long are you going to stay in the UK?",
  o:["How long are you going to stay in the UK?","How old are you going to be in the UK?","How long did it take to get to the UK?"],
  vi:"Bạn định ở lại Anh bao lâu?",e:"\"How long ... stay\" hỏi thời gian lưu trú. Trả lời: \"For one year.\""},
 {ty:"speak",h:"Trả lời rõ ràng",bg:"sky",m:"happy",pr:["🛂","🎙️","🏠"],
  n:"Cacao hít một hơi. Nói chậm, rõ, không cần vội.",
  line:"I'm staying at a hostel in Camden.",vi:"Mình ở một nhà trọ (hostel) tại Camden.",r:["Officer","Brilliant. Enjoy your stay.","Tuyệt. Chúc bạn có thời gian vui vẻ."]},
 {ty:"order",h:"Hỏi đường xuống Tube",bg:"tube",m:"happy",pr:["🚇","🧳","❓"],
  n:"Đóng dấu xong! Giờ phải tìm tàu điện ngầm, người London gọi là \"the Tube\".",
  s:"Excuse me, where is the Tube station?",vi:"Xin lỗi, ga tàu điện ngầm ở đâu ạ?",e:"Mở đầu bằng \"Excuse me\", rồi \"where is + nơi cần tìm?\"."},
 {ty:"sign",h:"Luật thang cuốn",bg:"tube",m:"wow",pr:["🚇","🧳","↕️"],
  n:"Thang cuốn dài hun hút. Cacao đứng giữa lối, và một người vội vã hắng giọng sau lưng.",
  sg:{k:"tube",lines:["Please stand on the right"]},say:"Please stand on the right.",
  q:"Biển yêu cầu gì?",o:["Ai đứng yên thì đứng bên phải, chừa bên trái cho người đi","Chỉ được đứng bên trái","Cấm đứng trên thang cuốn"],
  e:"Ở ga London, đứng bên phải và đi bộ bên trái. \"Stand on the right\" = đứng phía bên phải."},
 {ty:"talk",h:"Mua đường đi",bg:"tube",m:"think",pr:["💳","🚇","🗺️"],
  n:"Ở cổng soát vé, Cacao chưa biết trả tiền thế nào.",
  L:[["Staff","You all right there? Do you need a hand?","Bạn ổn chứ? Cần giúp một tay không?"]],
  ok:"Yes, please. Can I pay with my bank card here?",r:["Staff","Sure. Just tap in here and tap out when you leave.","Được chứ. Chạm thẻ khi vào và chạm lại khi ra."],
  x:[["No, I have two hands already.","Anh ấy bật cười, vỗ tay khen câu đùa rồi... đi mất. Cacao vẫn đứng ngoài cổng.","\"Need a hand?\" nghĩa là \"cần giúp không?\", không phải hỏi bạn có mấy tay."],
     ["I want buy the Tube.","Anh ấy tròn mắt: cả hệ thống tàu điện ngầm hiện không bán đâu.","Cần \"want to buy\", và thứ cần mua là vé (ticket), không phải \"the Tube\"."]],
  e:"\"Can I pay with...?\" dùng để hỏi cách thanh toán. \"Tap in / tap out\" là chạm thẻ khi vào và ra."}
]},
{t:"Đêm đầu ở hostel",sub:"Nhận phòng và làm quen bạn cùng phòng",ic:"🛏️",m:"happy",bg:"room",
 intro:"Kéo vali qua hai con phố, Cacao đến một hostel nhỏ có cánh cửa xanh. Bên trong ấm áp và thơm mùi bánh mì nướng.",
 end:"Đèn tắt. Diego khò khò ở giường trên. Cacao cuộn tròn và nghĩ: ngày mai sẽ đi khám phá Camden.",
 S:[
 {ty:"talk",h:"Quầy lễ tân",bg:"room",m:"happy",pr:["🛎️","🔑","🧳"],
  n:"Chị lễ tân Priya ngẩng lên, cười rất tươi.",
  L:[["Priya","Hi there! Are you checking in?","Chào bạn! Bạn đến nhận phòng phải không?"]],
  ok:"Yes, I have a booking under the name Cacao.",r:["Priya","Found it! A bed in a four-person room.","Thấy rồi! Một giường trong phòng bốn người."],
  x:[["Yes, I am a booking.","Priya cố nhịn cười: \"Chào bạn Booking, rất vui được gặp.\"","\"I am a booking\" là \"tôi là một đơn đặt phòng\". Phải nói \"I have a booking\"."],
     ["Check me, please.","Priya lấy kính lúp ra soi Cacao từ đầu đến đuôi. \"Ổn, không có bọ chét.\"","Nhận phòng là \"check in\". \"Check me\" nghĩa là kiểm tra chính bạn."]],
  e:"\"I have a booking under the name...\" là câu chuẩn khi nhận phòng."},
 {ty:"listen",h:"Số phòng",bg:"room",m:"think",pr:["🔑","🚪","🔢"],
  n:"Priya đưa chìa khóa và nói số phòng. Nghe kỹ kẻo gõ nhầm cửa người lạ.",who:"Priya",
  line:"You're in room thirteen, on the second floor.",
  o:["You're in room thirteen, on the second floor.","You're in room thirty, on the second floor.","You're in room thirteen, on the seventh floor."],
  vi:"Bạn ở phòng 13, lầu 2.",e:"thir-TEEN nhấn âm sau, THIR-ty nhấn âm đầu. Người Anh gọi tầng trệt là \"ground floor\", nên \"second floor\" là lầu 2 (miền Bắc gọi là tầng 3)."},
 {ty:"sign",h:"Nội quy bếp",bg:"room",m:"think",pr:["🍳","🧽","🥛"],
  n:"Đi ngang bếp chung, Cacao thấy một tờ giấy dán trên tủ lạnh.",
  sg:{k:"note",lines:["Kitchen rules","Label your food.","Wash up after yourself.","Quiet after 11 p.m."]},say:"Label your food and wash up after yourself.",
  q:"Cacao có một hộp sữa muốn cất tủ lạnh. Cần làm gì?",o:["Dán tên lên hộp sữa","Uống hết trước 11 giờ đêm","Để sữa trong phòng ngủ"],
  e:"\"Label\" là dán nhãn, ghi tên. \"Wash up\" là rửa bát. \"Quiet after 11 p.m.\" là giữ yên lặng sau 11 giờ đêm."},
 {ty:"talk",h:"Bạn cùng phòng",bg:"room",m:"wow",pr:["🛏️","🎸","🧦"],
  n:"Phòng 13. Một anh chàng đang ôm đàn guitar, xung quanh là rất nhiều chiếc tất lẻ.",
  L:[["Diego","Hey! I'm Diego, from Mexico. You must be my new roommate.","Chào! Mình là Diego, người Mexico. Chắc bạn là bạn cùng phòng mới."]],
  ok:"Nice to meet you, Diego. I'm Cacao, from Vietnam.",r:["Diego","Vietnam! I love pho. You have to teach me the word properly.","Việt Nam! Mình mê phở. Bạn phải dạy mình đọc từ đó cho đúng."],
  x:[["How old are you, and are you married?","Diego ôm chặt cây đàn và lùi lại một bước.","Với người mới gặp ở phương Tây, hỏi tuổi và hôn nhân dễ bị xem là tò mò quá mức."],
     ["I am Vietnam. You are Mexico.","Diego gật gù: \"Cuộc gặp cấp nhà nước đầu tiên trong đời mình.\"","Nói quê quán: \"I'm from Vietnam\", không phải \"I am Vietnam\"."]],
  e:"Công thức làm quen: chào, xưng tên, rồi \"I'm from + nước\"."},
 {ty:"speak",h:"Xin mật khẩu Wi-Fi",bg:"room",m:"worried",pr:["📶","📱","🔐"],
  n:"Phải nhắn về nhà ngay. Câu quan trọng nhất của mọi du khách là đây.",
  line:"Could you tell me the Wi-Fi password, please?",vi:"Bạn cho mình xin mật khẩu Wi-Fi được không?",r:["Diego","It's on the fridge, under the banana magnet.","Nó ở trên tủ lạnh, dưới cục nam châm quả chuối."]},
 {ty:"order",h:"Thỏa thuận cái đèn",bg:"night",m:"sleepy",pr:["💡","🌙","🛏️"],
  n:"11 giờ đêm, Diego còn đọc sách, đèn sáng choang. Cacao muốn nhờ một cách lịch sự.",
  s:"Do you mind if I turn off the light?",vi:"Mình tắt đèn có phiền bạn không?",e:"\"Do you mind if I + động từ?\" là cách xin phép rất lịch sự."},
 {ty:"talk",h:"Nghe câu trả lời",bg:"night",m:"think",pr:["💡","📖","💤"],
  n:"Diego trả lời. Coi chừng, câu này dễ hiểu ngược.",
  L:[["Diego","Not at all. Would you mind waking me up at seven?","Không phiền chút nào. Bạn gọi mình dậy lúc 7 giờ được không?"]],
  ok:"Sure, no problem. I'll wake you up at seven.",r:["Diego","You're a legend. Good night!","Bạn đỉnh thật. Ngủ ngon!"],
  x:[["Yes, I mind very much.","Diego xịu mặt, vặn đèn sáng hơn một nấc rồi đọc tiếp.","\"Would you mind...?\" hỏi \"bạn có phiền không?\". Trả lời \"Yes, I mind\" tức là từ chối."],
     ["Seven? Thank you, I am fine.","Sáng hôm sau Diego ngủ đến trưa và nhỡ luôn buổi tham quan.","Đây là lời nhờ gọi dậy, không phải lời hỏi thăm. Cần đồng ý hoặc từ chối."]],
  e:"Đồng ý với \"Would you mind...?\": \"Sure, no problem\" hoặc \"Not at all\"."}
]},
{t:"Lạc đường ở Camden",sub:"Hỏi đường giữa khu chợ đông nghịt",ic:"🗺️",m:"worried",bg:"camden",
 intro:"Camden rực rỡ: nhà sơn đủ màu, quầy đồ cổ, mùi đồ ăn từ khắp thế giới. Cacao mải ngắm đến mức điện thoại hết pin lúc nào không hay.",
 end:"Cacao về đến hostel trước khi trời mưa to, tay cầm một chiếc bánh quế và tờ tuyển nhân viên của một quán cà phê ở Soho.",
 S:[
 {ty:"talk",h:"Chặn một người qua đường",bg:"camden",m:"worried",pr:["🔋","🗺️","❗"],
  n:"Màn hình đen thui. Cacao phải hỏi người thật. Một bà cụ dắt chú chó nhỏ đi ngang.",
  L:[["Green","Oh, hello, love. You look a bit lost.","Ồ, chào cưng. Trông cháu có vẻ lạc đường."]],
  ok:"I am, actually. Could you help me find Camden Town station?",r:["Green","Of course. It's not far at all.","Được chứ. Không xa đâu."],
  x:[["Give me the station now.","Chú chó sủa. Bà cụ kéo dây và đi thẳng không ngoái lại.","Câu mệnh lệnh nghe rất gắt. Dùng \"Could you help me...?\"."],
     ["I am losing. Where am I station?","Bà cụ an ủi: \"Thua keo này ta bày keo khác, cưng ạ.\"","Lạc đường là \"I'm lost\", không phải \"I'm losing\" (đang thua)."]],
  e:"\"I am, actually\" rồi nhờ bằng \"Could you help me find...?\". \"Love\" là cách gọi thân mật của người Anh."},
 {ty:"listen",h:"Chỉ đường",bg:"camden",m:"think",pr:["🚶","🔀","🐶"],
  n:"Bà Green vừa chỉ tay vừa nói. Bạn nghe cho chắc nhé.",who:"Green",
  line:"Go straight on, then turn left at the bridge.",
  o:["Go straight on, then turn left at the bridge.","Go straight on, then turn right at the bridge.","Go straight on, then turn left at the fridge."],
  vi:"Đi thẳng, rồi rẽ trái ở chỗ cây cầu.",e:"\"Straight on\" là đi thẳng (cách nói Anh). Chú ý left/right và bridge/fridge."},
 {ty:"speak",h:"Nhắc lại cho chắc",bg:"camden",m:"happy",pr:["🌉","🎙️","👈"],
  n:"Mẹo hay khi hỏi đường: nhắc lại chỉ dẫn để người ta sửa nếu mình nghe sai.",
  line:"So I turn left at the bridge. Is that right?",vi:"Vậy là cháu rẽ trái ở cây cầu, đúng không ạ?",r:["Green","That's it. You can't miss it.","Đúng rồi. Không thể trượt được đâu."]},
 {ty:"sign",h:"Biển bên bờ kênh",bg:"camden",m:"think",pr:["🚧","🛶","🌧️"],
  n:"Đi một đoạn, Cacao gặp tấm biển vàng chắn ngang lối đi bên kênh.",
  sg:{k:"warn",lines:["Footpath closed","Please use the bridge"]},say:"Footpath closed. Please use the bridge.",
  q:"Cacao phải làm gì?",o:["Đi vòng qua cầu vì lối đi bộ đang đóng","Đi tiếp vì lối đi chỉ đóng với xe","Đứng chờ vì cầu đang đóng"],
  e:"\"Footpath closed\" là lối đi bộ đóng. \"Please use the bridge\" là xin đi qua cầu."},
 {ty:"order",h:"Hỏi khoảng cách",bg:"camden",m:"sleepy",pr:["🚶","⏱️","🐾"],
  n:"Bốn cái chân bắt đầu mỏi. Cacao hỏi anh bán hàng tên Ollie.",
  s:"How far is it from here?",vi:"Từ đây đến đó bao xa?",e:"\"How far is it from here?\" hỏi khoảng cách. \"How long does it take?\" hỏi thời gian."},
 {ty:"talk",h:"Anh bán bánh quế",bg:"camden",m:"wow",pr:["🧇","🍓","💷"],
  n:"Ollie bảo chỉ mất năm phút, rồi giơ chiếc bánh quế nóng hổi lên.",
  L:[["Ollie","About five minutes' walk, mate. Fancy a waffle for the road?","Đi bộ chừng năm phút thôi bạn. Làm cái bánh quế mang theo không?"]],
  ok:"Go on then. How much is it?",r:["Ollie","Four pounds fifty. Strawberries are free today.","Bốn bảng rưỡi. Hôm nay tặng dâu."],
  x:[["No, I don't fancy you.","Cả dãy hàng \"ồ\" lên. Ollie ôm ngực giả vờ tan nát trái tim.","\"Fancy someone\" là thích, phải lòng ai đó. Từ chối đồ ăn thì nói \"No, thanks. I'm fine.\""],
     ["Yes, I am very fancy.","Ollie cúi chào: \"Vậy xin mời quý ngài sang trọng.\" Rồi tính giá gấp đôi.","\"Fancy a...?\" nghĩa là \"muốn một ... không?\", không phải khen sang chảnh."]],
  e:"\"Fancy + món?\" là lời mời kiểu Anh. \"Go on then\" nghĩa là \"ừ, vậy lấy một cái\"."},
 {ty:"listen",h:"Một tin tốt",bg:"camden",m:"proud",pr:["☕","📰","✨"],
  n:"Gói bánh xong, Ollie đưa kèm một tờ rơi và nói thêm.",who:"Ollie",
  line:"My friend's café in Soho is looking for weekend staff.",
  o:["My friend's café in Soho is looking for weekend staff.","My friend's café in Soho is closing at the weekend.","My friend is looking for a café in Soho this weekend."],
  vi:"Quán cà phê của bạn mình ở Soho đang tìm nhân viên cuối tuần.",e:"\"Looking for staff\" là đang tuyển người. \"Weekend staff\" là nhân viên làm cuối tuần."}
]},
{t:"Phỏng vấn ở Soho",sub:"Xin việc bán thời gian tại một quán cà phê",ic:"☕",m:"proud",bg:"cafe",
 intro:"Soho đông vui, đèn neon nhấp nháy. Trước quán cà phê nhỏ màu mận chín, Cacao vuốt lại lông cổ và đẩy cửa bước vào.",
 end:"Rosa gọi ngay chiều hôm đó: Cacao được nhận! Tin vui thế này phải rủ cả hội ra sông Thames ăn mừng.",
 S:[
 {ty:"sign",h:"Tờ thông báo tuyển người",bg:"cafe",m:"think",pr:["📋","☕","🥐"],
  n:"Trên cửa kính dán một tờ giấy. Cacao đọc lại lần cuối trước khi vào.",
  sg:{k:"note",lines:["We're hiring!","Part-time barista","Weekends only","No experience needed"]},say:"We're hiring a part-time barista for weekends.",
  q:"Thông tin nào ĐÚNG?",o:["Làm bán thời gian vào cuối tuần, chưa có kinh nghiệm vẫn được","Làm toàn thời gian cả tuần","Bắt buộc đã có kinh nghiệm pha chế"],
  e:"\"Part-time\" là bán thời gian. \"No experience needed\" là không yêu cầu kinh nghiệm."},
 {ty:"talk",h:"Câu chào đầu tiên",bg:"cafe",m:"happy",pr:["🤝","☕","🪑"],
  n:"Chị quản lý Rosa lau tay vào tạp dề rồi mời Cacao ngồi.",
  L:[["Rosa","Thanks for coming in. So, tell me a bit about yourself.","Cảm ơn bạn đã đến. Giới thiệu đôi chút về mình đi."]],
  ok:"I'm Cacao. I'm a student, and I enjoy talking to people.",r:["Rosa","Great. That matters a lot in a café.","Tốt. Ở quán cà phê điều đó quan trọng lắm."],
  x:[["I like sleeping and fish.","Rosa ghi vào sổ: \"Coi chừng ngủ gật cạnh quầy cá hồi.\"","Trong phỏng vấn, hãy nói điều liên quan đến công việc: bạn là ai, giỏi gì."],
     ["I don't know. What do you want?","Không khí đóng băng. Máy pha cà phê cũng ngừng kêu.","Nghe như đang gây sự. \"Tell me about yourself\" là lúc giới thiệu bản thân."]],
  e:"Ba ý gọn: tên, đang làm gì, điểm mạnh. \"Enjoy + V-ing\"."},
 {ty:"order",h:"Vì sao chọn quán",bg:"cafe",m:"think",pr:["❤️","☕","📝"],
  n:"Rosa hỏi vì sao Cacao muốn làm ở đây.",
  L:[["Rosa","Why would you like to work here?","Sao bạn muốn làm ở đây?"]],
  s:"I love the friendly atmosphere in your café.",vi:"Mình rất thích bầu không khí thân thiện ở quán chị.",e:"Khen một điều cụ thể của quán thuyết phục hơn \"I need money\"."},
 {ty:"listen",h:"Ca làm việc",bg:"cafe",m:"think",pr:["🗓️","⏰","☕"],
  n:"Rosa nói về ca làm. Con số ở đây rất quan trọng.",who:"Rosa",
  line:"The shift starts at eight and finishes at two.",
  o:["The shift starts at eight and finishes at two.","The shift starts at eight and finishes at ten.","The shop starts at eight and finishes at two."],
  vi:"Ca làm bắt đầu lúc 8 giờ và kết thúc lúc 2 giờ.",e:"\"Shift\" là ca làm, khác \"shop\" là cửa hàng."},
 {ty:"talk",h:"Câu hỏi về giấy tờ",bg:"cafe",m:"worried",pr:["🛂","📄","✅"],
  n:"Câu này nhà tuyển dụng ở Anh nào cũng hỏi.",
  L:[["Rosa","Do you have the right to work in the UK?","Bạn có được phép đi làm ở Anh không?"]],
  ok:"Yes, my visa allows me to work part-time. I can show you.",r:["Rosa","Perfect. Bring the documents on Saturday.","Tuyệt. Thứ Bảy mang giấy tờ đến nhé."],
  x:[["Yes, I always turn right at work.","Rosa bật cười đến suýt đổ ly latte, rồi hỏi lại lần nữa, chậm hơn.","\"The right to work\" là quyền được đi làm, không phải rẽ phải."],
     ["Don't worry about it.","Rosa đóng sổ lại. Đó đúng là câu làm người ta lo nhất.","Câu hỏi về giấy tờ cần trả lời thẳng và có bằng chứng."]],
  e:"Ngoài đời, hãy kiểm tra kỹ visa của bạn có cho phép đi làm và được làm bao nhiêu giờ."},
 {ty:"speak",h:"Điểm mạnh của bạn",bg:"cafe",m:"proud",pr:["💪","🎙️","⭐"],
  n:"Cơ hội tỏa sáng. Nói thật tự tin nhé.",
  L:[["Rosa","What are you good at?","Bạn giỏi điều gì?"]],
  line:"I'm a quick learner and I work well in a team.",vi:"Mình học nhanh và làm việc nhóm tốt.",r:["Rosa","Exactly what we need.","Đúng người quán đang cần."]},
 {ty:"talk",h:"Bạn có câu hỏi nào không",bg:"cafe",m:"happy",pr:["❓","☕","🤝"],
  n:"Cuối buổi, Rosa hỏi Cacao có thắc mắc gì không.",
  L:[["Rosa","Do you have any questions for me?","Bạn có câu hỏi nào cho mình không?"]],
  ok:"Yes. Will there be any training for new staff?",r:["Rosa","There will. I'll teach you latte art myself.","Có chứ. Mình sẽ tự dạy bạn vẽ latte."],
  x:[["When is my first holiday?","Rosa nhìn lịch: \"Bạn còn chưa có ngày làm đầu tiên mà.\"","Đừng hỏi nghỉ phép ngay buổi phỏng vấn. Hỏi về công việc, đào tạo, đội nhóm."],
     ["Can I have the coffee machine?","Rosa đứng chắn trước chiếc máy pha, ánh mắt đề phòng.","\"Can I have...\" là xin được lấy. Muốn xin dùng thử: \"Can I try using...?\""]],
  e:"Hỏi về đào tạo cho thấy bạn nghiêm túc: \"Will there be any training?\"."}
]},
{t:"Đêm bên sông Thames",sub:"Ăn mừng cùng những người bạn mới",ic:"🎆",m:"cheer",bg:"thames",
 intro:"Đèn vàng thắp dọc bờ sông, tháp đồng hồ Big Ben sáng rực. Diego, Priya, Rosa và cả bà Green đều đã đến.",
 end:"",
 S:[
 {ty:"talk",h:"Cả hội đến đủ",bg:"thames",m:"cheer",pr:["🌉","🎉","🌙"],
  n:"Diego vẫy tay từ xa, cây guitar đeo sau lưng.",
  L:[["Diego","There you are! Congratulations on the new job!","Đây rồi! Chúc mừng bạn có việc mới!"]],
  ok:"Thanks so much! I couldn't have done it without you all.",r:["Priya","Aw, don't make me cry on the riverbank.","Ôi, đừng làm mình khóc ngay bờ sông."],
  x:[["You're welcome.","Diego ngơ ra: rốt cuộc ai vừa chúc mừng ai?","\"You're welcome\" để đáp lời cảm ơn. Được chúc mừng thì nói \"Thank you\"."],
     ["Same to you!","Diego mừng rỡ: \"Mình cũng có việc mới á? Lương bao nhiêu?\"","\"Same to you\" dùng đáp lời chúc chung như \"Have a nice day\"."]],
  e:"\"I couldn't have done it without you\" = không có các bạn thì mình không làm được."},
 {ty:"sign",h:"Bến thuyền",bg:"thames",m:"think",pr:["⛴️","🎫","🕘"],
  n:"Cả hội định đi thuyền ngắm đêm. Cacao đọc bảng giờ ở bến.",
  sg:{k:"dark",lines:["Night River Cruise","Last boat: 9:30 p.m.","Board 10 minutes early"]},say:"The last boat leaves at half past nine.",
  q:"Muộn nhất mấy giờ cả hội nên lên thuyền?",o:["9:20 tối","9:30 tối","9:40 tối"],
  e:"\"Board 10 minutes early\" là lên thuyền sớm 10 phút: 9:30 trừ 10 phút là 9:20."},
 {ty:"listen",h:"Tiếng chuông Big Ben",bg:"thames",m:"wow",pr:["🕰️","🔔","🌃"],
  n:"Chuông Big Ben ngân lên, bà Green ghé tai kể chuyện, giọng lẫn trong gió.",who:"Green",
  line:"I've lived in London for forty years, and I still love this view.",
  o:["I've lived in London for forty years, and I still love this view.","I've lived in London for fourteen years, and I still love this view.","I left London forty years ago, but I still love this view."],
  vi:"Bà sống ở London bốn mươi năm rồi mà vẫn mê khung cảnh này.",e:"FOR-ty nhấn âm đầu, four-TEEN nhấn âm sau. \"I've lived ... for\" là đã sống và vẫn đang sống."},
 {ty:"order",h:"Nhờ chụp ảnh",bg:"thames",m:"happy",pr:["📸","🌉","👥"],
  n:"Khoảnh khắc này phải lưu lại. Cacao nhờ một người đi ngang.",
  s:"Would you mind taking a photo of us?",vi:"Bạn chụp giúp bọn mình một tấm được không?",e:"\"Would you mind + V-ing?\" là lời nhờ rất lịch sự."},
 {ty:"talk",h:"Câu hỏi của Rosa",bg:"thames",m:"think",pr:["🥂","✨","🌙"],
  n:"Trên boong thuyền, Rosa hỏi một câu khiến Cacao phải ngẫm.",
  L:[["Rosa","So, is London like you imagined?","Thế London có giống bạn tưởng tượng không?"]],
  ok:"It's even better, because of the people I've met.",r:["Diego","Okay, now I'm crying too.","Rồi, giờ đến mình khóc."],
  x:[["Yes, I imagine London every day.","Rosa nheo mắt: \"Bạn đang đứng giữa London mà.\"","Câu hỏi so sánh thực tế với tưởng tượng trước đây, nên trả lời về trải nghiệm bây giờ."],
     ["London is very like.","Cả thuyền cố đoán: rất thích cái gì cơ?","\"Like\" trong câu hỏi nghĩa là \"giống như\". Không nói \"very like\"."]],
  e:"\"Even better\" = còn tuyệt hơn. \"The people I've met\" = những người mình đã gặp."},
 {ty:"listen",h:"Bài hát của Diego",bg:"thames",m:"love",pr:["🎸","🎶","🌊"],
  n:"Diego gảy đàn và hát một câu tự chế, chỉ hát đúng một lần.",who:"Diego",
  line:"Wherever you go, you'll always have friends by the river.",
  o:["Wherever you go, you'll always have friends by the river.","Whenever you go, you'll always have fish by the river.","Wherever you go, you'll always have friends by the window."],
  vi:"Dù bạn đi đâu, bên dòng sông này bạn luôn có bạn bè.",e:"\"Wherever\" = bất cứ nơi đâu. \"Whenever\" = bất cứ khi nào."},
 {ty:"order",h:"Lời cảm ơn",bg:"thames",m:"proud",pr:["💛","🎤","🎆"],
  n:"Mọi người đồng thanh: \"Phát biểu! Phát biểu!\"",
  s:"Thank you for making me feel at home.",vi:"Cảm ơn mọi người đã khiến mình thấy như ở nhà.",e:"\"Feel at home\" là thấy thoải mái như ở nhà. Sau \"for\" dùng V-ing."},
 {ty:"speak",h:"Nâng ly mừng London",bg:"thames",m:"cheer",pr:["🥂","🎆","🌉"],
  n:"Pháo hoa bắn lên trên sông. Đến lượt bạn và Cacao nói câu kết.",
  line:"This is the best night of my life!",vi:"Đây là đêm tuyệt nhất đời mình!",r:["Green","Cheers to Cacao, our newest Londoner!","Cạn ly vì Cacao, cư dân London mới nhất!"]}
]}
];

/* ---------- tiến độ ---------- */
const data=()=>{ const f=A.state.flags; if(!f.london||typeof f.london!=="object") f.london={ch:{}}; if(!f.london.ch) f.london.ch={}; return f.london; };
const chap=i=>data().ch[i+1]||{done:false,stars:0};
const open=i=>i===0||!!chap(i-1).done;
const starStr=n=>"★★★".slice(0,n)+"☆☆☆".slice(0,3-n);

/* ---------- giao diện ---------- */
function css(){
  if(document.getElementById("ldCss")) return;
  const s=document.createElement("style"); s.id="ldCss";
  s.textContent=`
.ld-wrap{max-width:640px;margin:0 auto}
.ld-wrap .gm-opt{text-align:left;line-height:1.4}
.st-scene.ld-scene{position:relative;height:190px;min-height:0;display:flex;align-items:flex-end;justify-content:center;gap:10px;padding:14px 14px 10px;margin:0;border-radius:var(--r-xl);border:1px solid var(--stroke);overflow:hidden;isolation:isolate}
.ld-scene .st-props{z-index:2}.ld-scene>.mwrap{position:relative;z-index:2}.ld-scene .st-who{position:relative;z-index:2;font-size:56px}
.ld-bg{position:absolute;inset:0;z-index:0;overflow:hidden;pointer-events:none}.ld-bg i{position:absolute;display:block}
.ld-sky{background:linear-gradient(180deg,#8d9aa8,#c3ccd4 60%,#dfe3e6)}
.ld-room{background:linear-gradient(180deg,#e9c99a,#d9ad7c 68%,#9a6b47 68%,#85593a)}
.ld-night{background:linear-gradient(180deg,#232744,#3b3a5e 68%,#4a3528 68%,#3a291f)}
.ld-camden{background:linear-gradient(180deg,#a9bccb 0 42%,transparent 42%),linear-gradient(90deg,#c65d4a 0 20%,#e0a13c 20% 40%,#3f8e8a 40% 60%,#7b5a9e 60% 80%,#4d7fb3 80%)}
.ld-cafe{background:linear-gradient(180deg,#6b2f45,#8d4256 65%,#c89a6b 65%,#a87b50)}
.ld-tube{background:linear-gradient(180deg,#efe9df 0 55%,#c8102e 55% 72%,#1b1b1f 72%)}
.ld-thames{background:linear-gradient(180deg,#0b1030,#1f2a5c 62%,#0a1838 62%,#132a55)}
.ld-cloud{width:110px;height:30px;border-radius:30px;background:rgba(255,255,255,.75);left:0;top:38px;animation:ldDrift 22s linear infinite}
.ld-cloud.b{top:80px;width:80px;height:22px;animation-duration:31s;animation-delay:-14s;opacity:.7}
.ld-rain{width:2px;height:13px;border-radius:2px;background:rgba(255,255,255,.55);top:0;animation:ldRain 1.3s linear infinite}
.ld-train{left:0;bottom:6px;width:150px;height:26px;border-radius:12px 18px 4px 4px;background:repeating-linear-gradient(90deg,#f4f0e6 0 14px,#c8102e 14px 22px);animation:ldTrain 5s linear infinite}
.ld-lamp{width:120px;height:120px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,226,150,.75),transparent);top:-20px;left:calc(50% - 60px);animation:ldGlow 4s ease-in-out infinite}
.ld-dot{width:6px;height:6px;border-radius:50%;background:#ffd678;box-shadow:0 0 8px 2px rgba(255,205,100,.7);animation:ldGlow 2.4s ease-in-out infinite}
.ld-refl{width:3px;height:26px;border-radius:3px;background:linear-gradient(#ffd678,transparent);animation:ldGlow 3s ease-in-out infinite}
.ld-ben{right:11%;bottom:38%;width:22px;height:88px;background:#c9a54e;border-radius:3px 3px 0 0;opacity:.9}
.ld-ben:before{content:"";position:absolute;left:0;bottom:100%;border:11px solid transparent;border-top:0;border-bottom:20px solid #c9a54e}
.ld-ben:after{content:"";position:absolute;left:4px;top:8px;width:14px;height:14px;border-radius:50%;background:#fff8dc}
.ld-fw{width:7px;height:7px;border-radius:50%;animation:ldFw 2.2s ease-out infinite}
@keyframes ldDrift{from{transform:translateX(-130px)}to{transform:translateX(660px)}}
@keyframes ldRain{from{transform:translateY(-20px);opacity:.9}to{transform:translateY(190px);opacity:.2}}
@keyframes ldTrain{0%{transform:translateX(-170px)}60%,100%{transform:translateX(660px)}}
@keyframes ldGlow{0%,100%{opacity:.35}50%{opacity:1}}
@keyframes ldFw{0%{transform:translate(0,0) scale(.4);opacity:0}15%{opacity:1}100%{transform:translate(var(--x),var(--y)) scale(1);opacity:0}}
.ld-n{margin:12px 0 0;color:var(--ink2);line-height:1.55}
.ld-wrap .st-line{text-align:left}
.ld-say{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:14px 0}
.ld-sign{margin:14px auto;padding:16px;max-width:360px;border-radius:14px;text-align:center;font-weight:800;line-height:1.7;font-size:17px}
.ld-sign div:first-child{font-size:20px}
.ld-sign.dark{background:#1d2130;color:#ffd84d;border:3px solid #ffd84d}
.ld-sign.tube{background:#fff;color:#12235c;border:3px solid #c8102e;border-top-width:14px}
.ld-sign.note{background:#fdf6d8;color:#3d2e1c;border:1px dashed #a8875a;transform:rotate(-1deg)}
.ld-sign.warn{background:#ffc928;color:#1d1a12;border:4px solid #1d1a12}
.ld-ans,.ld-bank{display:flex;flex-wrap:wrap;gap:8px;min-height:52px;margin:10px 0}
.ld-ans{padding:8px;border:2px dashed var(--stroke);border-radius:var(--r-lg)}
.ld-chip{font:inherit;font-weight:700;font-size:16px;min-height:42px;padding:8px 13px;border-radius:999px;border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);cursor:pointer}
.ld-chip[disabled]{opacity:.3}
.ld-ans .ld-chip[disabled]{opacity:1}
.ld-target{font-size:20px;font-weight:700;color:var(--ink);text-align:center;margin:12px 0 4px;line-height:1.45}
.ld-w-ok{color:var(--good)}.ld-w-sub{color:var(--warn)}.ld-w-miss{color:var(--bad);text-decoration:underline}
.ld-oops{margin-top:10px;padding:10px 12px;border-radius:var(--r-md);background:color-mix(in oklab,var(--bad) 18%,var(--surface-hi));color:var(--ink);font-size:14px;line-height:1.5}
.ld-oops b{display:block}
.ld-oops.go{animation:ldShake .4s var(--ease)}
@keyframes ldShake{20%{transform:translateX(-7px)}45%{transform:translateX(6px)}70%{transform:translateX(-3px)}}
.ld-stars{font-size:38px;letter-spacing:6px;color:#d99a1c;margin:6px 0}
.ld-end{position:relative;overflow:hidden}
.ld-end .st-scene{margin-bottom:12px}
.ld-friends{display:flex;justify-content:center;gap:8px;font-size:36px;margin:8px 0}
.ld-friends span{animation:ldHop 1.4s ease-in-out infinite}
@keyframes ldHop{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
.ld-ic{font-size:30px;width:44px;text-align:center;flex:none}
@media (prefers-reduced-motion:reduce){.ld-bg i,.ld-friends span,.ld-oops.go,.ld-wrap .st-line{animation:none!important}.ld-train,.ld-rain,.ld-fw{display:none!important}}`;
  document.head.appendChild(s);
}
function backdrop(k){
  const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join("");
  let h="";
  if(k==="sky"||k==="camden") h=`<i class="ld-cloud"></i><i class="ld-cloud b"></i>`+many(k==="sky"?14:6,i=>`<i class="ld-rain" style="left:${(i*37+5)%100}%;animation-delay:-${(i*.23)%1.3}s"></i>`);
  else if(k==="tube") h=`<i class="ld-train"></i>`;
  else if(k==="room"||k==="cafe") h=`<i class="ld-lamp"></i>`;
  else if(k==="night") h=many(8,i=>`<i class="ld-dot" style="left:${(i*29+7)%96}%;top:${6+(i*17)%48}%;width:3px;height:3px;animation-delay:-${i*.4}s"></i>`);
  else if(k==="thames") h=`<i class="ld-ben"></i>`+many(12,i=>`<i class="ld-dot" style="left:${3+i*8.3}%;top:58%;animation-delay:-${i*.33}s"></i>`)+many(8,i=>`<i class="ld-refl" style="left:${6+i*12}%;top:68%;animation-delay:-${i*.5}s"></i>`);
  return `<div class="ld-bg ld-${k}" aria-hidden="true">${h}</div>`;
}
function fireworks(){
  const cols=["#ffd34d","#ff6b6b","#6fd3ff","#b98cff"]; let h="";
  [[20,34],[52,22],[76,40]].forEach((p,b)=>{ for(let i=0;i<10;i++){ const a=i/10*Math.PI*2;
    h+=`<i class="ld-fw" style="left:${p[0]}%;top:${p[1]}%;background:${cols[(b+i)%4]};--x:${Math.round(Math.cos(a)*46)}px;--y:${Math.round(Math.sin(a)*46)}px;animation-delay:${b*.6}s"></i>`; } });
  return `<div class="ld-bg" aria-hidden="true">${h}</div>`;
}
const lineHTML=(l,i=0)=>`<div class="st-line" role="button" tabindex="0" data-ld="${esc(l[1])}" style="animation-delay:${i*.25}s"><b>${WHO[l[0]][0]} ${esc(WHO[l[0]][1])} · 🔊</b><div class="st-en">${esc(l[1])}</div><div class="st-vi">${esc(l[2])}</div></div>`;
function bindSay(root){ $$("[data-ld]",root).forEach(e=>{ e.onclick=()=>Speech.speak(e.dataset.ld); e.onkeydown=ev=>{ if(ev.key==="Enter"||ev.key===" "){ ev.preventDefault(); Speech.speak(e.dataset.ld); } }; }); }
const sfx=n=>window.Fun&&Fun.sfx&&Fun.sfx(n);

/* ---------- danh sách chương ---------- */
route(/^\/story\/london$/, ()=>{
  css();
  const done=C.filter((c,i)=>chap(i).done).length, stars=C.reduce((a,c,i)=>a+(chap(i).stars||0),0), next=C.findIndex((c,i)=>!chap(i).done);
  view().innerHTML=`<div class="ld-wrap">${A.backLink("/train","Luyện tập")}<section><div class="eyebrow">Truyện tương tác · ${C.length} chương</div><h1 class="display">Cacao ở London</h1>
  <p class="muted">Cacao mơ đến London từ lâu lắm rồi, và hôm nay giấc mơ thành thật. Giúp bạn ấy qua sân bay, nhận phòng, tìm đường, đi phỏng vấn và kết bạn bằng tiếng Anh.</p></section>
  <div class="st-scene ld-scene">${backdrop(done===C.length?"thames":"sky")}${Fun.mascot(done===C.length?"cheer":"love",110,"float")}<span class="st-who" aria-hidden="true">🇬🇧</span></div>
  <div class="gm-bar" style="margin-top:14px" role="progressbar" aria-valuemin="0" aria-valuemax="${C.length}" aria-valuenow="${done}"><i style="transform:scaleX(${done/C.length})"></i></div>
  <p class="muted" style="margin:0 0 12px">Đã xong <b>${done}/${C.length}</b> chương · <b>${stars}/${C.length*3}</b> sao</p>
  <div class="st-list ld-list">${C.map((c,i)=>{ const p=chap(i), o=open(i); return `<a href="#/story/london/${i+1}" class="${o?"":"lock"}" ${o?"":'aria-disabled="true" tabindex="-1"'}><span class="ld-ic">${o?c.ic:"🔒"}</span><div><b>Chương ${i+1}: ${esc(c.t)}</b><div class="muted">${esc(c.sub)}</div><div class="muted">${p.done?`${starStr(p.stars)} · Chơi lại`:i===next?`Tiếp theo · ${c.S.length} cảnh`:"Chưa mở"}</div></div></a>`; }).join("")}</div></div>`;
});

/* ---------- chơi một chương ---------- */
route(/^\/story\/london\/(\d+)$/, n=>{
  const ci=(+n)-1, ch=C[ci];
  if(!ch||!open(ci)){ A.later(()=>{ location.hash="#/story/london"; },0); return; }
  css();
  const v=view(), gen=A._gen; let k=-1, miss=0, rec=null;
  const alive=()=>A._gen===gen;
  const stopRec=()=>{ if(rec){ const r=rec; rec=null; try{ r.stop(); }catch(e){} } };
  addEventListener("hashchange",stopRec,{once:true});
  v.innerHTML=`<div class="ld-wrap">${A.backLink("/story/london","Danh sách chương")}<div id="ldStage"></div></div>`;
  const stage=$("#ldStage",v);

  function intro(){
    stage.innerHTML=`<section class="glass gm-end"><div class="st-scene ld-scene">${backdrop(ch.bg)}${Fun.mascot(ch.m,110,"float")}<span class="st-who" aria-hidden="true">${ch.ic}</span></div>
    <div class="eyebrow" style="margin-top:12px">Chương ${ci+1} · ${ch.S.length} cảnh</div><h1 class="display">${esc(ch.t)}</h1><p>${esc(ch.intro)}</p>
    <div class="gm-row"><button class="btn primary" id="ldGo" type="button">Bắt đầu</button></div></section>`;
    $("#ldGo",stage).onclick=()=>step();
  }
  function step(){
    stopRec(); Speech.stop(); k++;
    if(k>=ch.S.length) return finish();
    const s=ch.S[k];
    const others=[...new Set([...(s.L||[]).map(l=>l[0]),s.who,s.r&&s.r[0]].filter(x=>x&&x!=="Cacao"))];
    stage.innerHTML=`<div class="st-dots" aria-label="Cảnh ${k+1}/${ch.S.length}">${ch.S.map((_,j)=>`<i class="${j<=k?"on":""}"></i>`).join("")}</div>
    <div class="st-scene ld-scene">${backdrop(s.bg)}<div class="st-props" aria-hidden="true">${s.pr.map(e=>`<span>${e}</span>`).join("")}</div>${Fun.mascot(s.m,100,"float")}<span class="st-who" aria-hidden="true">${others.map(x=>WHO[x][0]).join("")}</span></div>
    <h2 class="display" style="margin:14px 0 0">Cảnh ${k+1}: ${esc(s.h)}</h2><p class="ld-n">${esc(s.n)}</p>
    ${s.L?`<div class="st-lines">${s.L.map(lineHTML).join("")}</div>`:""}<div id="ldQ"></div>`;
    bindSay(stage);
    ({talk,listen,speak,order,sign})[s.ty](s,$("#ldQ",stage));
    window.scrollTo(0,0);
  }
  /* khối kết quả đúng + nút đi tiếp */
  function solved(q,s,note,say){
    const reply=s.r?`<div class="st-lines">${lineHTML(s.r)}</div>`:"";
    q.insertAdjacentHTML("beforeend",`${note?`<div class="st-fb">${esc(note)}</div>`:""}${reply}<div class="gm-row"><button class="btn primary" id="ldNext" type="button">${k===ch.S.length-1?"Kết thúc chương":"Cảnh tiếp theo"}</button></div>`);
    bindSay(q);
    $("#ldNext",q).onclick=step;
    if(say) Speech.speak(say);
  }
  function oops(q,title,text){
    let w=$(".ld-oops",q); if(!w){ w=document.createElement("div"); w.className="ld-oops"; w.setAttribute("aria-live","polite"); q.appendChild(w); }
    w.innerHTML=`${title?`<b>${esc(title)}</b>`:""}${esc(text)}`;
    w.classList.remove("go"); void w.offsetWidth; w.classList.add("go");
  }
  /* danh sách lựa chọn dùng chung; opts: {t, ok, c, e} */
  function choices(q,head,opts,onOk){
    q.insertAdjacentHTML("beforeend",`<div class="st-q">${esc(head)}</div><div class="gm-opts">${opts.map((o,j)=>`<button class="gm-opt" type="button" data-j="${j}">${esc(o.t)}</button>`).join("")}</div>`);
    $$(".gm-opt",q).forEach(b=>b.onclick=()=>{ const o=opts[+b.dataset.j];
      if(!o.ok){ miss++; b.classList.add("bad"); b.disabled=true; sfx("wrong"); oops(q,o.c,o.e); return; }
      $$(".gm-opt",q).forEach(x=>x.disabled=true); b.classList.add("good"); sfx("right"); const w=$(".ld-oops",q); if(w) w.remove(); onOk(); });
  }
  function talk(s,q){
    choices(q,"Cacao nên đáp thế nào?",A.shuffle([{t:s.ok,ok:true},...s.x.map(x=>({t:x[0],c:x[1],e:"Vì sao chưa ổn: "+x[2]}))]),()=>solved(q,s,s.e,s.ok));
  }
  function listen(s,q){
    q.innerHTML=`<div class="ld-say"><button class="btn primary" id="ldPlay" type="button">🔊 Nghe</button><button class="btn" id="ldSlow" type="button">🐢 Nghe chậm</button></div>`;
    $("#ldPlay",q).onclick=()=>Speech.speak(s.line);
    $("#ldSlow",q).onclick=()=>Speech.speak(s.line,{slow:true});
    const me=k; A.later(()=>{ if(alive()&&k===me) Speech.speak(s.line); },350);
    choices(q,`${WHO[s.who][1]} vừa nói gì?`,A.shuffle(s.o.map((t,j)=>({t,ok:j===0,e:"Chưa đúng. Bấm 🐢 để nghe chậm rồi chọn lại."}))),()=>solved(q,s,`${s.vi} ${s.e}`));
  }
  function sign(s,q){
    q.innerHTML=`<div class="ld-sign ${s.sg.k}">${s.sg.lines.map(l=>`<div>${esc(l)}</div>`).join("")}</div><div class="ld-say"><button class="btn sm" type="button" data-ld="${esc(s.say)}">🔊 Nghe đọc biển</button></div>`;
    bindSay(q);
    choices(q,s.q,A.shuffle(s.o.map((t,j)=>({t,ok:j===0,e:"Chưa đúng. Đọc lại từng dòng trên biển nhé."}))),()=>solved(q,s,s.e));
  }
  function order(s,q){
    const words=s.s.split(" "); let bank=A.shuffle(words.map((w,i)=>({w,i}))), picked=[], fin=false;
    if(bank.every((b,i)=>b.w===words[i])) bank.reverse();
    q.innerHTML=`<div class="st-q">Xếp từ thành câu: "${esc(s.vi)}"</div><div class="ld-ans" aria-label="Câu của bạn"></div><div class="ld-bank"></div><div id="ldOr"></div>`;
    const ans=$(".ld-ans",q), bk=$(".ld-bank",q), out=$("#ldOr",q);
    const draw=()=>{
      ans.innerHTML=picked.map((b,j)=>`<button class="ld-chip" type="button" data-p="${j}" ${fin?"disabled":""}>${esc(b.w)}</button>`).join("");
      bk.innerHTML=fin?"":bank.map((b,j)=>`<button class="ld-chip" type="button" data-b="${j}" ${picked.includes(b)?"disabled":""}>${esc(b.w)}</button>`).join("");
      $$("[data-p]",ans).forEach(e=>e.onclick=()=>{ picked.splice(+e.dataset.p,1); out.innerHTML=""; draw(); });
      $$("[data-b]",bk).forEach(e=>e.onclick=()=>{ picked.push(bank[+e.dataset.b]); draw(); if(picked.length===words.length) check(); });
    };
    function check(){
      if(picked.map(b=>b.w).join(" ")===s.s){ fin=true; draw(); out.innerHTML=""; sfx("right"); solved(out,s,s.e,s.s); }
      else { miss++; sfx("wrong"); out.innerHTML=""; oops(out,"Câu nghe hơi lộn xộn.","Chạm vào từ ở khung trên để gỡ ra rồi xếp lại. Gợi ý: câu bắt đầu bằng \""+words[0]+"\"."); }
    }
    draw();
  }
  function speak(s,q){
    q.innerHTML=`<div class="ld-target">${esc(s.line)}</div><p class="muted" style="text-align:center;margin:0">${esc(s.vi)}</p>
    <div class="ld-say"><button class="btn" type="button" data-ld="${esc(s.line)}">🔊 Nghe mẫu</button>${Speech.srOK?`<button class="btn primary" id="ldMic" type="button">🎙️ Nói</button>`:""}<button class="btn ghost" id="ldSkip" type="button">Bỏ qua</button></div>
    <div id="ldRes" aria-live="polite">${Speech.srOK?"":`<p class="muted" style="text-align:center">Trình duyệt này không nhận giọng nói. Bạn đọc to câu trên một lần rồi bấm "Bỏ qua" nhé.</p>`}</div><div id="ldDone"></div>`;
    bindSay(q);
    const mic=$("#ldMic",q), res=$("#ldRes",q), done=$("#ldDone",q), skip=$("#ldSkip",q); let passed=false;
    const pass=note=>{ if(passed) return; passed=true; skip.hidden=true; solved(done,s,note); };
    skip.onclick=()=>{ stopRec(); if(mic){ mic.disabled=true; mic.classList.remove("rec"); mic.textContent="🎙️ Nói"; } pass(""); };
    if(mic) mic.onclick=async()=>{
      if(rec){ try{ rec.stop(); }catch(e){} return; }
      mic.classList.add("rec"); mic.textContent="⏺ Đang nghe… (bấm để dừng)"; Speech.stop();
      let h=null; try{ h=Speech.listen({}); }catch(e){}
      let r=null;
      if(h){ rec=h; A.later(()=>{ if(rec===h) try{ h.stop(); }catch(e){} },Math.max(4500,s.line.split(" ").length*800));
        try{ r=await h.promise; }catch(e){} }
      /* đã rời cảnh hoặc bấm bỏ qua trong lúc ghi âm */
      if(!alive()||!mic.isConnected||mic.disabled) return;
      rec=null; mic.classList.remove("rec"); mic.textContent="🎙️ Nói lại";
      let sc=null; try{ sc=Speech.score(s.line,r||{alts:[]}); }catch(e){}
      sc=sc||{heard:"",total:0,perWord:[]};
      if(!sc.heard){ res.innerHTML=`<div class="ld-oops">Chưa nghe rõ. Kiểm tra quyền micro rồi thử lại, hoặc bấm "Bỏ qua".</div>`; return; }
      res.innerHTML=`<div class="st-fb"><b>${sc.total}/100</b> · ${sc.perWord.map(w=>`<span class="ld-w-${w.s}">${esc(w.w)}</span>`).join(" ")}<div class="muted">Máy nghe: ${esc(sc.heard)}</div>${sc.total<60&&!passed?"<div>Nghe mẫu rồi nói lại nhé, từ gạch chân là từ chưa nghe thấy.</div>":""}</div>`;
      if(sc.total>=60){ sfx("right"); pass("Nói tốt lắm!"); } else sfx("wrong");
    };
  }
  function finish(){
    const stars=miss<=1?3:miss<=4?2:1, d=data(), old=d.ch[ci+1]||{done:false,stars:0};
    const xp=old.done?Math.max(0,stars-old.stars)*5:20+stars*5;
    d.ch[ci+1]={done:true,stars:Math.max(stars,old.stars||0)};
    A.save(); if(xp) A.addXP(xp);
    const final=ci===C.length-1, total=C.reduce((a,c,i)=>a+(chap(i).stars||0),0);
    const score=`<div class="ld-stars" aria-label="${stars} trên 3 sao">${starStr(stars)}</div><p class="muted">${miss?`Chọn nhầm ${miss} lần`:"Không sai lần nào"}${xp?` · +${xp} XP`:""}</p>`;
    stage.innerHTML=final?`<section class="glass gm-end ld-end" id="ldEnd"><div class="st-scene ld-scene">${backdrop("thames")}${fireworks()}${Fun.mascot("cheer",120,"float")}</div>
      <div class="eyebrow">Hết truyện</div><h1 class="display">Giấc mơ London đã thành thật!</h1>
      <div class="ld-friends" aria-label="Diego, Priya, Rosa và bà Green">${["Diego","Priya","Rosa","Green"].map((w,j)=>`<span style="animation-delay:${j*.18}s">${WHO[w][0]}</span>`).join("")}</div>
      <p>Từ quầy hộ chiếu đến boong thuyền trên sông Thames, Cacao đã tự nói tiếng Anh suốt cả chặng đường, và bạn đi cùng bạn ấy từng câu một.</p>
      ${lineHTML(["Cacao","London, I made it. And this is only the beginning.","London ơi, mình làm được rồi. Và đây mới chỉ là khởi đầu."])}
      ${score}<p>Tổng cộng: <b>${total}/${C.length*3}</b> sao</p>
      <div class="gm-row"><a class="btn primary" href="#/story/london">Xem hành trình</a><a class="btn" href="#/train">Về trang luyện tập</a></div></section>`
    :`<section class="glass gm-end ld-end" id="ldEnd"><div class="st-scene ld-scene">${backdrop(ch.S[ch.S.length-1].bg)}${Fun.mascot("proud",120,"float")}</div>
      <div class="eyebrow">Hoàn thành chương ${ci+1}</div><h1 class="display">${esc(ch.t)}</h1>${score}<p>${esc(ch.end)}</p>
      <div class="gm-row"><a class="btn primary" href="#/story/london/${ci+2}">Chương ${ci+2}</a><a class="btn" href="#/story/london">Danh sách chương</a></div></section>`;
    bindSay(stage); window.scrollTo(0,0); sfx("level");
    if(final) A.later(()=>A.confetti&&A.confetti(),250);
  }
  intro();
});

/* mọi câu tiếng Anh có thể được đọc thành tiếng (dùng khi tạo audio) */
const AUDIO=()=>[...new Set(C.flatMap((c,ci)=>[...c.S.flatMap(s=>[...(s.L||[]).map(l=>l[1]),s.ty==="talk"?s.ok:null,s.ty==="order"?s.s:null,s.line,s.say,s.r&&s.r[1]]),ci===C.length-1?"London, I made it. And this is only the beginning.":null]).filter(Boolean))];
window.StoryLondon={chapters:C,audioLines:AUDIO};
})();
