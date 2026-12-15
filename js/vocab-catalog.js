/* Cacao English — vocabulary worlds. Topic data lives in js/vocab/<world>.js and loads on demand.
   Word line format inside a pack:  word|pos|nghĩa|emoji|example sentence|dịch câu ví dụ|word family */
window.VOCAB_WORLDS = [
 {id:"basics", name:"Nền tảng", en:"Foundations", e:"🌱", color:"#B8654A", level:"A1", files:["basics","basics2","basics3"], blurb:"Những từ dùng mỗi ngày: bản thân, nhà, đồ ăn, thời gian, màu sắc.", topics:[
  ["me","Bản thân & gia đình","🫂"],["home","Nhà cửa & sinh hoạt","🏠"],["food","Ăn uống","🍜"],["time","Số đếm, ngày giờ","⏰"],
  ["colors","Màu sắc & hình dạng","🎨"],["clothes","Quần áo & phụ kiện","👕"],["routine","Một ngày của tôi","☀️"],["animals","Con vật quen thuộc","🐶"],
  ["school","Ở trường","🏫"],["jobs","Nghề nghiệp quen thuộc","👩‍🍳"],["verbs","Động từ hằng ngày","🏃"],["adjectives","Tính từ cơ bản","✨"]]},
 {id:"life", name:"Đời sống", en:"Everyday Life", e:"🏙️", color:"#C98A2E", level:"A2", files:["life","life2","life3"], blurb:"Mua sắm, sức khoẻ, thành phố, sở thích, lễ hội.", topics:[
  ["shopping","Mua sắm & tiền bạc","🛍️"],["health","Sức khoẻ & cơ thể","🩺"],["city","Thành phố & địa điểm","🏙️"],["hobbies","Sở thích","🎸"],
  ["sports","Thể thao","⚽"],["arts","Âm nhạc & nghệ thuật","🎭"],["festivals","Lễ hội & dịp đặc biệt","🎉"],["kitchen","Nấu ăn & bếp","🍳"],
  ["banking","Ngân hàng & giấy tờ","🏦"],["beauty","Làm đẹp & chăm sóc bản thân","💅"],["entertainment","Giải trí","🎬"],["services","Dịch vụ quanh ta","📮"]]},
 {id:"travel", name:"Du lịch", en:"Travel", e:"✈️", color:"#5B7FA6", level:"A2", files:["travel","travel2","travel3"], blurb:"Từ sân bay tới khách sạn, nhà hàng và lúc gặp sự cố.", topics:[
  ["travel","Đi lại & phương tiện","🚆"],["hotel","Khách sạn & chỗ ở","🏨"],["restaurant","Nhà hàng & gọi món","🍽️"],["sightseeing","Tham quan","📸"],
  ["emergency","Sự cố khi đi xa","🆘"],["japan","Du lịch Nhật Bản","🗾"],["outdoors","Cắm trại & dã ngoại","🏕️"],["beach","Biển & đảo","🏖️"],
  ["planning","Lên kế hoạch chuyến đi","🗺️"],["roadtrip","Phượt & đường dài","🏍️"],["abroad","Sống ở nước ngoài","🌏"],["asia","Du lịch châu Á","🛕"]]},
 {id:"people", name:"Con người", en:"People & Feelings", e:"💞", color:"#C2566E", level:"B1", files:["people","people2","people3"], blurb:"Cảm xúc, tính cách, các mối quan hệ và cách bày tỏ ý kiến.", topics:[
  ["feelings","Cảm xúc","💗"],["personality","Tính cách & ngoại hình","🪞"],["relationships","Các mối quan hệ","🤝"],["communication","Giao tiếp","💬"],
  ["opinions","Bày tỏ ý kiến","🗣️"],["lifeevents","Các cột mốc cuộc đời","🎓"],["mindset","Thói quen & tư duy","🧠"],["character","Phẩm chất & giá trị","⭐"],
  ["conflict","Bất đồng & làm lành","🕊️"],["encouragement","Khen ngợi & động viên","👏"],["lifestyle","Lối sống","🌿"],["wellbeing","Sức khoẻ tinh thần","🧘"]]},
 {id:"work", name:"Công sở", en:"Work", e:"💼", color:"#7B5E3A", level:"B1", files:["work","work2","work3"], blurb:"Văn phòng, họp hành, email, thuyết trình, phỏng vấn.", topics:[
  ["work","Công việc & văn phòng","💼"],["meetings","Cuộc họp","📅"],["email","Email & văn bản","📧"],["presenting","Thuyết trình","📊"],
  ["jobhunt","Tìm việc & phỏng vấn","🔍"],["leadership","Quản lý & dẫn dắt","🧭"],["negotiation","Đàm phán","🤝"],["service","Chăm sóc khách hàng","🎧"],
  ["phonecalls","Gọi điện công việc","📞"],["projects","Quản lý dự án","🗂️"],["remote","Làm việc từ xa","🏠"],["careergrowth","Phát triển sự nghiệp","📈"]]},
 {id:"business", name:"Kinh doanh", en:"Business", e:"📈", color:"#2F6F6A", level:"B2", files:["business","business2","business3"], blurb:"Kinh tế, marketing, thương mại điện tử, tài chính, chuỗi cung ứng.", topics:[
  ["economy","Kinh doanh & kinh tế","📈"],["marketing","Marketing","📣"],["ecommerce","Thương mại điện tử","🛒"],["sales","Bán hàng","💰"],
  ["finance","Tài chính & kế toán","🧾"],["startup","Khởi nghiệp","🚀"],["logistics","Kho vận & chuỗi cung ứng","🚚"],["legal","Hợp đồng & pháp lý","⚖️"],
  ["amazon","Bán hàng trên Amazon & Wayfair","📦"],["negotiation2","Nhà cung cấp & mua hàng","🧾"],["investment","Tài chính cá nhân","🐷"],["meetingsb2b","Đối tác & B2B","🤝"]]},
 {id:"tech", name:"Công nghệ", en:"Technology", e:"💻", color:"#3E6E8E", level:"B1", files:["tech","tech2","tech3"], blurb:"Thiết bị, mạng xã hội, AI, lập trình, bảo mật.", topics:[
  ["tech","Công nghệ & mạng xã hội","📱"],["ai","Trí tuệ nhân tạo & dữ liệu","🤖"],["coding","Lập trình","👨‍💻"],["security","An toàn mạng","🔐"],
  ["gadgets","Đồ công nghệ","🎧"],["gaming","Trò chơi điện tử","🎮"],["science","Khoa học","🔬"],["space","Vũ trụ","🚀"],
  ["smartphone","Dùng điện thoại","📱"],["socialmedia","Đời sống mạng xã hội","🤳"],["ecom_tools","Công cụ làm việc số","🗃️"],["future","Công nghệ tương lai","🛸"]]},
 {id:"academic", name:"Học thuật & IELTS", en:"Academic", e:"🎓", color:"#6B5BA8", level:"B2", files:["academic","academic2","academic3"], blurb:"Từ vựng hay gặp trong bài thi và bài đọc học thuật.", topics:[
  ["study","Giáo dục & học tập","🎓"],["linkers","Từ nối & lập luận","🔗"],["environment","Môi trường (IELTS)","🌍"],["urban","Đô thị hoá","🏗️"],
  ["globalization","Toàn cầu hoá","🌐"],["media","Truyền thông & báo chí","📰"],["healthcare","Y tế & sức khoẻ cộng đồng","🏥"],["research","Nghiên cứu & số liệu","📊"],
  ["crime_ielts","Tội phạm & xã hội (IELTS)","🛡️"],["technology_ielts","Công nghệ (IELTS)","💻"],["work_ielts","Việc làm (IELTS)","💼"],["writing_task","Cụm từ IELTS Writing","🖊️"]]},
 {id:"society", name:"Xã hội & văn hoá", en:"Society & Culture", e:"🏛️", color:"#8C6B4A", level:"B2", files:["society","society2","society3"], blurb:"Văn hoá, lịch sử, truyền thống, pháp luật, cộng đồng.", topics:[
  ["culture","Văn hoá & phong tục","🏮"],["history","Lịch sử","🏛️"],["government","Nhà nước & công dân","🏢"],["law","Luật pháp & tội phạm","⚖️"],
  ["community","Cộng đồng & thiện nguyện","🤲"],["vietnam","Việt Nam trong tiếng Anh","🪷"],["family2","Gia đình hiện đại","🏡"],["generations","Các thế hệ","👵"],
  ["religion","Tín ngưỡng & nghi lễ","🕯️"],["equality","Bình đẳng & quyền","⚖️"],["urbanlife","Đời sống đô thị hiện đại","🌃"],["media2","Người ảnh hưởng & văn hoá mạng","🤳"]]},
 {id:"nature", name:"Thiên nhiên", en:"Nature & Science", e:"🌿", color:"#4E8A63", level:"B1", files:["nature","nature2","nature3"], blurb:"Thời tiết, động thực vật, đại dương, năng lượng, thiên tai.", topics:[
  ["nature","Môi trường & thời tiết","🌦️"],["wildlife","Động vật hoang dã","🦁"],["plants","Cây cối & vườn","🌻"],["ocean","Đại dương","🌊"],
  ["energy","Năng lượng","⚡"],["disasters","Thiên tai","🌪️"],["body","Cơ thể & y học","🫀"],["farm","Nông trại & nông nghiệp","🚜"],
  ["landscape","Địa hình & phong cảnh","🏔️"],["insects","Côn trùng & bò sát","🐞"],["weather2","Hiện tượng thời tiết","⛈️"],["recycling","Sống xanh, không rác thải","♻️"]]},
 {id:"homelife", name:"Nhà & gia đình", en:"Home Life", e:"🏡", color:"#A0704F", level:"A2", files:["homelife","homelife2","homelife3"], blurb:"Việc nhà, nuôi dạy con, thú cưng, sửa chữa, chuyển nhà.", topics:[
  ["chores","Việc nhà","🧹"],["parenting","Nuôi dạy con","🧸"],["pets","Thú cưng","🐱"],["repair","Sửa chữa trong nhà","🔧"],
  ["furniture","Nội thất","🛋️"],["moving","Thuê & chuyển nhà","📦"],["garden","Làm vườn","🪴"],["neighbors","Hàng xóm & khu phố","🏘️"],
  ["bathroom","Phòng tắm & phòng ngủ","🛁"],["kitchen2","Đồ dùng nhà bếp","🔌"],["safety_home","An toàn trong nhà","🧯"],["family_time","Thời gian bên gia đình","🧺"]]},
 {id:"speak", name:"Nói tự nhiên", en:"Natural English", e:"🗣️", color:"#5E8A5A", level:"B1", files:["speak","speak2","speak3"], blurb:"Cụm động từ, thành ngữ, kết hợp từ, small talk, câu lịch sự.", topics:[
  ["phrasal","Cụm động từ thông dụng","🧩"],["idioms","Thành ngữ hay dùng","💡"],["collocations","Kết hợp từ","🔗"],["smalltalk","Small talk","☕"],
  ["polite","Nói lịch sự","🙏"],["reactions","Phản ứng & cảm thán","😮"],["prepositions","Giới từ","📍"],["irregular","Động từ bất quy tắc","🔁"],
  ["questions","Đặt câu hỏi","❓"],["fillers","Nói tự nhiên như người bản xứ","💬"],["phrasal2","Cụm động từ nâng cao","🧩"],["slang","Tiếng lóng thông dụng","😎"]]}
];
