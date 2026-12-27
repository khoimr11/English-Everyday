/* Cacao English — Nói chuyện xã giao (small talk): nghe, chọn, tránh câu hỏi kém duyên, nói.
   10 chủ đề, mỗi chủ đề 8 mẫu câu, 3 câu hỏi tiếp theo và một lượt luyện 10 câu (3 nghe, 3 đáp lại, 2 nên tránh, 2 nói theo).
   Mẫu câu:   [tiếng Anh, nghĩa tiếng Việt, sắc thái c|n|f]
   Đáp lại:   Q(ngữ cảnh, [ĐÚNG, sai, sai], giải thích)  (app tự xáo thứ tự)
   Nên tránh: Q(ngữ cảnh, [CÂU NÊN TRÁNH, ổn, ổn], giải thích) */
(function(){
const A = window.App; if (!A) return;
const {route,view,$,$$,esc} = A;
if (!document.querySelector('link[href*="css/drill.css"]')){ const l=document.createElement("link"); l.rel="stylesheet"; l.href="css/drill.css"; document.head.appendChild(l); }
if (!document.getElementById("st-css")){ const s=document.createElement("style"); s.id="st-css"; s.textContent=`
.st{padding-bottom:110px}
#stNx{scroll-margin-bottom:120px}
.st-card{padding:6px 16px;border-radius:var(--r-lg);border:1px solid var(--stroke);background:var(--surface-hi);margin:12px 0}
.st-ex{display:flex;gap:10px;align-items:flex-start;padding:12px 0;border-top:1px solid var(--stroke);text-align:left}
.st-ex:first-child{border-top:0}
.st-ex .btn{flex:0 0 auto;min-width:44px;min-height:44px}
.st-ex div{min-width:0;overflow-wrap:anywhere}.st-ex b{display:block;font-weight:600;line-height:1.4}.st-ex span{font-size:13px;color:var(--ink3)}
.st-tone{display:inline-block;margin-left:6px;padding:1px 8px;border-radius:99px;border:1px solid var(--stroke);font-size:11.5px;font-style:normal;font-weight:700;color:var(--ink2);white-space:nowrap}
.st-tone.c{background:color-mix(in oklab,var(--good) 16%,transparent)}.st-tone.f{background:color-mix(in oklab,var(--accent) 18%,transparent)}
.st-h{margin:20px 0 0;font-size:17px}
.st-q{font-size:18px;font-weight:700;line-height:1.5}
.st-say{font-size:22px;font-weight:700;line-height:1.45;overflow-wrap:anywhere}
.st-sub{margin-top:6px;font-size:14px;color:var(--ink3)}
.st-row{display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin-top:12px}
.st-row .btn{min-height:44px}
.st-mic.rec{background:var(--bad);color:#fff}
.st-heard{margin-top:10px;text-align:center;line-height:1.7;overflow-wrap:anywhere}
.st-heard .ok{color:var(--good);font-weight:700}.st-heard .bad{color:var(--bad);font-weight:700;text-decoration:underline}
.st-why{margin-top:14px;padding:14px 16px;border-radius:var(--r-md);border:1px solid var(--stroke);border-left:4px solid var(--accent);background:var(--surface-hi);line-height:1.5}
.st-why b.ok{color:var(--good)}.st-why b.no{color:var(--bad)}
.st-why .st-ex{border:0;padding:10px 0 0}
.st-tip{margin:12px 0;padding:12px 16px;border-radius:var(--r-md);border:1px solid var(--stroke);border-left:4px solid var(--accent);background:var(--surface-hi);font-size:14px;line-height:1.55}
`; document.head.appendChild(s); }

const Q = (c,o,why) => ({c,o,why});
const TONE = {c:"Thân mật", n:"Trung tính", f:"Trang trọng"};

const TOPICS = [
{id:"weather", e:"⛅", name:"Thời tiết", sub:"Câu mở chuyện an toàn nhất",
 tip:"Thời tiết là đề tài ai cũng nói được. Người ta khen “Nice day” thì chỉ cần đồng tình và thêm một ý nhỏ, không cần phân tích dự báo.",
 p:[["Lovely day, isn't it?","Trời đẹp nhỉ?","n"],
  ["It's really hot today, isn't it?","Hôm nay nóng thật nhỉ?","n"],
  ["Looks like it's going to rain.","Trông như sắp mưa rồi.","n"],
  ["I'm so glad it's cooled down.","Mừng quá, trời mát lại rồi.","c"],
  ["Did you get caught in the rain?","Bạn có bị mắc mưa không?","c"],
  ["I could do with some sunshine.","Giá mà có chút nắng thì tốt.","c"],
  ["What's the weather like where you are?","Thời tiết chỗ anh/chị thế nào?","n"],
  ["I hope you're enjoying the pleasant weather.","Mong anh/chị đang tận hưởng thời tiết dễ chịu.","f"]],
 f:[["Is it usually like this at this time of year?","Mùa này trời thường thế này à?"],
  ["Do you prefer hot or cold weather?","Bạn thích trời nóng hay lạnh?"],
  ["Are you doing anything outdoors this weekend?","Cuối tuần bạn có đi đâu ngoài trời không?"]],
 q:[Q("Đứng chờ thang máy, một người hàng xóm nói: “Lovely day, isn't it?”",["It really is. Perfect for a walk.","No. Why are you asking me?","The elevator is made of metal."],"Đồng tình rồi thêm một ý nhỏ để người kia dễ nói tiếp."),
  Q("Đồng nghiệp bước vào, người ướt sũng. Bạn muốn hỏi thăm.",["Oh no, did you get caught in the rain?","You look terrible today.","Why didn't you check the weather, silly?"],"Hỏi thăm nhẹ nhàng, không chê ngoại hình hay trách người ta."),
  Q("Khách nước ngoài gọi video và than: “It's freezing here.”",["Really? It's boiling here in Vietnam!","That is your problem, not mine.","Yes, I would like some coffee."],"So sánh thời tiết hai nơi là cách nối chuyện rất tự nhiên."),
  Q("Trời mấy hôm nay âm u. Người bán cà phê nói: “This weather again!”",["I know. I could do with some sunshine.","Weather is a scientific subject.","I don't care about your feelings."],"I know ở đây nghĩa là “đúng thế”, thể hiện sự đồng cảm.")],
 a:[Q("Đang nói chuyện thời tiết nóng với người mới quen.",["It's hot. Have you put on weight? You're sweating a lot.","It's so humid today, isn't it?","Do you prefer summer or winter?"],"Nhận xét cân nặng là rất bất lịch sự, kể cả khi nói đùa."),
  Q("Đang đứng dưới mái hiên trú mưa cùng một người lạ.",["It's pouring. So, where exactly do you live?","It's really coming down, isn't it?","Did you manage to bring an umbrella?"],"Hỏi địa chỉ cụ thể của người lạ khiến họ thấy không an toàn."),
  Q("Trò chuyện với đối tác về mùa đông ở nước họ.",["Cold winters must be hard at your age. How old are you?","Do you get much snow there?","What do people do there in winter?"],"Đừng hỏi tuổi, cũng đừng gán tuổi tác vào chuyện sức khỏe.")]},
{id:"weekend", e:"🗓️", name:"Kế hoạch cuối tuần", sub:"Hỏi thứ Sáu, hỏi thăm thứ Hai",
 tip:"Thứ Sáu hỏi “Any plans?”, thứ Hai hỏi “How was your weekend?”. Trả lời ngắn một hai câu rồi hỏi lại. Đừng gặng xem họ đi với ai.",
 p:[["Any plans for the weekend?","Cuối tuần có dự định gì không?","c"],
  ["How was your weekend?","Cuối tuần của bạn thế nào?","n"],
  ["Did you get up to anything fun?","Có làm gì vui không?","c"],
  ["Nothing much, just taking it easy.","Không có gì mấy, nghỉ ngơi thôi.","c"],
  ["I'm thinking of checking out that new café.","Mình đang tính ghé quán cà phê mới đó.","n"],
  ["It flew by, as usual.","Vèo cái là hết, như mọi khi.","c"],
  ["That sounds like a great way to spend it.","Nghỉ cuối tuần như vậy thì tuyệt quá.","n"],
  ["I hope you have a relaxing weekend.","Chúc anh/chị cuối tuần thư giãn.","f"]],
 f:[["Oh nice, where did you go?","Hay quá, bạn đi đâu vậy?"],
  ["How did it go?","Mọi chuyện thế nào?"],
  ["Would you recommend it?","Bạn thấy có đáng thử không?"]],
 q:[Q("Chiều thứ Sáu, đồng nghiệp hỏi: “Any plans for the weekend?”",["Not much, just catching up on sleep. You?","Why do you need to know that?","Yes, I was born in Hanoi."],"Trả lời ngắn rồi hỏi lại “You?” để chuyện đi tiếp."),
  Q("Sáng thứ Hai, sếp hỏi: “How was your weekend?”",["Really good, thanks. How about yours?","It is Monday today, obviously.","I will tell you all my problems now."],"Câu trả lời tích cực, gọn, rồi hỏi lại là vừa đủ."),
  Q("Đồng nghiệp kể họ vừa đi cắm trại.",["That sounds fun! Where did you go?","Camping is a waste of money.","OK. Anyway, I'm busy."],"Khen một câu rồi hỏi thêm cho thấy bạn đang nghe."),
  Q("Một người bạn nói cuối tuần chỉ nằm nhà xem phim.",["Sometimes that's exactly what you need.","How boring. You should get a life.","You must be very lazy then."],"Đừng chê cách người khác nghỉ ngơi.")],
 a:[Q("Đồng nghiệp bảo cuối tuần sẽ đi ăn tối ngoài.",["Who are you going with? Is it a date?","Nice. Have you got a place in mind?","Sounds lovely. Enjoy your dinner!"],"Gặng hỏi đi với ai, có phải hẹn hò không là xen vào chuyện riêng."),
  Q("Người mới quen kể họ vừa đi mua sắm cuối tuần.",["How much did you spend? You must earn a lot.","Did you find anything good?","Which part of town did you go to?"],"Hỏi tiêu bao nhiêu, lương cao không là chuyện tiền bạc, nên tránh."),
  Q("Đồng nghiệp kể cuối tuần đã đi tập gym.",["Good. You really need to lose some weight.","Oh nice, do you go often?","What kind of exercise do you enjoy?"],"Không bao giờ góp ý cân nặng của người khác.")]},
{id:"food", e:"🍜", name:"Ăn uống", sub:"Khen món, giới thiệu quán, mời ăn",
 tip:"Khen món của người khác bằng mùi vị hoặc hình thức. Tránh câu kiểu “Ăn nhiều thế không sợ béo à?”, người phương Tây thấy rất khó chịu.",
 p:[["That looks delicious. What is it?","Trông ngon quá. Món gì vậy?","c"],
  ["Have you tried any local dishes yet?","Bạn đã thử món địa phương nào chưa?","n"],
  ["You have to try the spring rolls.","Bạn nhất định phải thử nem cuốn.","c"],
  ["I know a great place just around the corner.","Mình biết một quán ngon ngay gần đây.","n"],
  ["Are you into spicy food?","Bạn có ăn cay được và thích không?","c"],
  ["Is there anything you don't eat?","Có món gì bạn không ăn được không?","n"],
  ["Would you like to join us for lunch?","Anh/chị đi ăn trưa cùng chúng tôi nhé?","n"],
  ["I'd be delighted to recommend a few restaurants.","Tôi rất sẵn lòng giới thiệu vài nhà hàng.","f"]],
 f:[["What's the food like in your city?","Đồ ăn ở thành phố bạn thế nào?"],
  ["Do you enjoy cooking?","Bạn có thích nấu ăn không?"],
  ["What's your go-to comfort food?","Món ruột khiến bạn thấy dễ chịu là gì?"]],
 q:[Q("Khách nước ngoài hỏi: “What should I try while I'm here?”",["You have to try pho. It's great for breakfast.","I don't know why you came here.","Food is something that people eat."],"Gợi ý một món cụ thể kèm một lý do ngắn."),
  Q("Đồng nghiệp mời bạn ăn thử bánh tự làm và bạn thấy ngon.",["This is really good. Did you make it?","It's all right, I've had better.","Too sweet. You should learn to bake."],"Khen thật lòng rồi hỏi thêm một câu."),
  Q("Bạn sắp đặt bàn cho đối tác và cần biết họ kiêng gì.",["Is there anything you don't eat?","Why can't you eat normal food?","You will eat what we order."],"Hỏi về món không ăn được là chu đáo, không cần hỏi lý do."),
  Q("Người ta mời bạn thêm một phần nữa nhưng bạn no rồi.",["No, thank you. I'm full, but it was lovely.","No. Take it away from me.","Why are you forcing me to eat?"],"Cảm ơn, nói mình no và khen món là cách từ chối khéo.")],
 a:[Q("Ăn trưa cùng một đồng nghiệp mới.",["Should you really be eating that with your figure?","That smells great. What did you get?","Do you usually bring your own lunch?"],"Bình luận vóc dáng khi người ta đang ăn là rất xúc phạm."),
  Q("Đối tác nói họ ăn chay.",["Is that why you look so thin and pale?","No problem. I know a good vegetarian place.","Are there any dishes you especially like?"],"Đừng nhận xét ngoại hình hay đoán sức khỏe từ cách ăn."),
  Q("Người mới quen kể về một nhà hàng sang họ vừa đi.",["That place is pricey. What's your salary?","Oh, how was the food?","What would you recommend there?"],"Không hỏi lương, dù đang nói chuyện đắt rẻ.")]},
{id:"travel", e:"✈️", name:"Du lịch", sub:"Chuyến đi, nơi muốn đến, khách mới bay sang",
 tip:"Hỏi “Have you been to…?” rồi để người ta kể. Đừng hỏi chuyến đi tốn bao nhiêu hay lấy tiền đâu mà đi nhiều.",
 p:[["Have you been anywhere nice lately?","Dạo này bạn có đi đâu hay không?","c"],
  ["Is this your first time in Vietnam?","Đây là lần đầu anh/chị đến Việt Nam à?","n"],
  ["How was your flight?","Chuyến bay của anh/chị thế nào?","n"],
  ["I've always wanted to go there.","Mình muốn đến đó từ lâu rồi.","n"],
  ["What was the highlight of your trip?","Điều đáng nhớ nhất trong chuyến đi là gì?","n"],
  ["You should definitely visit Hoi An.","Bạn nhất định nên đến Hội An.","c"],
  ["I'm still getting over the jet lag.","Mình vẫn chưa hết lệch múi giờ.","c"],
  ["I hope you have a pleasant stay.","Chúc anh/chị có kỳ lưu trú vui vẻ.","f"]],
 f:[["How long were you there?","Bạn ở đó bao lâu?"],
  ["What did you like most about it?","Bạn thích nhất điều gì ở đó?"],
  ["Where are you hoping to go next?","Lần tới bạn muốn đi đâu?"]],
 q:[Q("Bạn đón đối tác ở công ty sáng hôm sau khi họ hạ cánh.",["How was your flight? Did you get some rest?","You look awful. Did you even sleep?","Your plane ticket was expensive, right?"],"Hỏi về chuyến bay và nghỉ ngơi, không chê vẻ mệt mỏi."),
  Q("Khách hỏi: “Where should I go if I only have one free day?”",["You could visit Ninh Binh. It's beautiful.","One day is useless. Don't bother.","I have never had a free day."],"Gợi ý một nơi cụ thể, đi được trong ngày."),
  Q("Đồng nghiệp nói họ vừa đi Nhật về.",["Oh, I've always wanted to go. How was it?","So what? Many people go there.","You should be working, not travelling."],"Thể hiện hứng thú rồi mời họ kể."),
  Q("Khách nói đây là lần đầu họ đến Việt Nam.",["Welcome! What would you like to see?","Why did it take you so long?","Then you know nothing about us."],"Chào mừng và hỏi mở là cách đón khách ấm áp.")],
 a:[Q("Đồng nghiệp kể về chuyến đi châu Âu.",["Wow, how could you afford that on your salary?","What was the best part?","Which city did you like most?"],"Hỏi lấy tiền đâu ra là đụng đến lương và tài chính riêng."),
  Q("Trò chuyện với người ngồi cạnh trên máy bay.",["Which hotel and room number are you staying in?","Are you travelling for work or for fun?","Have you been there before?"],"Hỏi khách sạn và số phòng của người lạ gây mất an toàn."),
  Q("Khách nữ kể rằng họ thường đi du lịch một mình.",["Aren't you a bit old to still be single?","That sounds exciting. Where was your last trip?","Do you have a favourite place so far?"],"Tuổi tác và chuyện độc thân đều là chuyện riêng.")]},
{id:"work", e:"💼", name:"Công việc (câu hỏi an toàn)", sub:"Làm gì, làm bao lâu, dạo này bận không",
 tip:"Hỏi công việc thì ổn, hỏi lương thì không. Cũng nên tránh hỏi vì sao họ nghỉ chỗ cũ hay còn đi làm đến bao giờ.",
 p:[["So, what do you do?","Bạn làm công việc gì vậy?","n"],
  ["How long have you been there?","Bạn làm ở đó bao lâu rồi?","n"],
  ["What does a typical day look like for you?","Một ngày làm việc bình thường của bạn ra sao?","n"],
  ["How's work treating you?","Công việc dạo này ổn chứ?","c"],
  ["It's been pretty hectic lately.","Dạo này bận tối mắt.","c"],
  ["What do you enjoy most about it?","Bạn thích nhất điều gì ở công việc đó?","n"],
  ["I work in e-commerce, mostly online sales.","Mình làm thương mại điện tử, chủ yếu bán hàng online.","n"],
  ["May I ask which company you're with?","Cho tôi hỏi anh/chị đang công tác ở công ty nào ạ?","f"]],
 f:[["How did you get into that line of work?","Cơ duyên nào đưa bạn đến nghề đó?"],
  ["What are you working on at the moment?","Hiện giờ bạn đang làm việc gì?"],
  ["Is this your busy season?","Đây có phải mùa bận của bên bạn không?"]],
 q:[Q("Ở hội chợ, một người lạ hỏi: “So, what do you do?”",["I'm in e-commerce. How about you?","I wake up, then I go to sleep.","That is a company secret, goodbye."],"Nói lĩnh vực của mình thật gọn rồi hỏi lại."),
  Q("Người quen than: “Work's been crazy lately.”",["Sounds busy. I hope it calms down soon.","Maybe you're just slow at your job.","Good. I'm very free these days."],"Một câu cảm thông ngắn là đủ."),
  Q("Người kia nói họ làm nhiếp ảnh sản phẩm.",["Interesting! How did you get into that?","Is that a real job?","Anyone with a phone can do that."],"Hỏi cơ duyên vào nghề giúp người ta có chuyện để kể."),
  Q("Bạn muốn biết khách đại diện cho công ty nào, một cách trang trọng.",["May I ask which company you're with?","Who pays you?","Tell me your company now."],"May I ask…? làm câu hỏi mềm và lịch sự hơn.")],
 a:[Q("Vừa quen một người ở buổi giao lưu nghề nghiệp.",["So how much do you make a month?","What kind of projects do you work on?","How long have you been in this field?"],"Lương là chuyện rất riêng, đừng hỏi."),
  Q("Người kia cho biết họ vừa đổi việc.",["Did your last boss fire you?","How's the new job going?","What are you enjoying about the new role?"],"Hỏi có bị đuổi việc không làm người ta bẽ mặt."),
  Q("Trò chuyện với một đối tác đã làm trong ngành lâu năm.",["When are you going to retire? How old are you?","You must have seen a lot of changes.","What do you like about this industry?"],"Hỏi tuổi và chuyện nghỉ hưu dễ bị hiểu là chê họ già.")]},
{id:"hobbies", e:"🎨", name:"Sở thích", sub:"Lúc rảnh làm gì, rủ chơi cùng",
 tip:"Người ta kể sở thích lạ thì cứ tò mò hỏi thêm, đừng chê hay hỏi “Làm cái đó được bao nhiêu tiền?”.",
 p:[["What do you do in your free time?","Lúc rảnh bạn làm gì?","n"],
  ["I'm really into photography.","Mình mê chụp ảnh lắm.","c"],
  ["I've recently taken up running.","Gần đây mình bắt đầu tập chạy.","n"],
  ["How did you get started?","Bạn bắt đầu thế nào vậy?","n"],
  ["I'm not very good at it, but I enjoy it.","Mình chơi không giỏi nhưng thích.","c"],
  ["I've been meaning to try that.","Mình định thử môn đó mãi.","c"],
  ["You should come along sometime.","Hôm nào đi cùng cho vui.","c"],
  ["Do you have any particular interests outside work?","Ngoài công việc, anh/chị có mối quan tâm nào không?","f"]],
 f:[["How often do you get to do it?","Bạn hay làm việc đó cỡ bao lâu một lần?"],
  ["What got you interested in it?","Điều gì khiến bạn thích nó?"],
  ["Any tips for a beginner?","Có mẹo gì cho người mới không?"]],
 q:[Q("Đồng nghiệp hỏi: “What do you do in your free time?”",["I'm really into cooking. How about you?","I don't have to answer that.","Free time is the time that is free."],"Nêu một sở thích cụ thể rồi hỏi lại."),
  Q("Người kia nói họ mới tập leo núi trong nhà.",["Cool! I've been meaning to try that.","You'll probably fall and get hurt.","That's only for children."],"Cho thấy bạn hứng thú, đừng dội nước lạnh."),
  Q("Được khen ảnh đẹp, bạn muốn đáp khiêm tốn mà tự nhiên.",["Thanks! I'm still learning, but I enjoy it.","No, it's ugly. You're lying.","Of course. I'm the best there is."],"Cảm ơn trước, rồi khiêm tốn vừa phải."),
  Q("Bạn muốn rủ một người cũng thích chạy bộ tham gia nhóm.",["You should come along sometime.","You must run with us or else.","Go and run somewhere else."],"come along sometime là lời rủ thoải mái, không ép.")],
 a:[Q("Người kia nói họ thích đạp xe.",["Is that to lose weight? You should do more.","How far do you usually ride?","Do you have a favourite route?"],"Đừng gắn sở thích thể thao với cân nặng."),
  Q("Người kia khoe mới mua máy ảnh.",["What did it cost? Can you really afford it?","What do you like to shoot?","How are you finding it so far?"],"Hỏi có đủ tiền mua không là thiếu tế nhị."),
  Q("Một đồng nghiệp lớn tuổi nói họ đang học nhảy.",["Dancing? At your age?","That's great. What style is it?","How long have you been learning?"],"Câu “ở tuổi này mà còn…” là chê tuổi tác.")]},
{id:"family", e:"🏡", name:"Gia đình (nhẹ nhàng)", sub:"Chỉ hỏi sâu khi người ta tự kể",
 tip:"Đợi người ta nhắc đến gia đình rồi mới hỏi tiếp. Tránh hỏi bao giờ cưới, sao chưa có con, ai kiếm tiền nhiều hơn.",
 p:[["Do you have family nearby?","Bạn có người nhà ở gần không?","n"],
  ["How's your family doing?","Gia đình bạn khỏe cả chứ?","n"],
  ["How are the kids?","Mấy đứa nhỏ thế nào rồi?","c"],
  ["I'm visiting my parents this weekend.","Cuối tuần này mình về thăm bố mẹ.","n"],
  ["We try to have dinner together every Sunday.","Nhà mình cố ăn tối cùng nhau mỗi Chủ nhật.","n"],
  ["They must be so proud of you.","Chắc cả nhà tự hào về bạn lắm.","n"],
  ["Say hi to your family for me.","Cho mình gửi lời hỏi thăm cả nhà nhé.","c"],
  ["Please give my best wishes to your family.","Cho tôi gửi lời chúc tốt đẹp đến gia đình anh/chị.","f"]],
 f:[["How old are your kids now?","Các con bạn giờ mấy tuổi rồi?"],
  ["Do you get to see them often?","Bạn có hay được gặp họ không?"],
  ["Do you have any family traditions?","Nhà bạn có nếp sinh hoạt truyền thống nào không?"]],
 q:[Q("Đồng nghiệp từng kể có con nhỏ. Sáng nay bạn hỏi thăm.",["How are the kids?","Why do you have so many kids?","Who looks after them? Not you?"],"How are the kids? là câu hỏi thăm ấm áp khi bạn đã biết họ có con."),
  Q("Người kia nói: “My daughter just started school.”",["Oh, how exciting! How is she liking it?","School is very expensive for you.","I don't really like children."],"Vui cùng họ rồi hỏi một câu nhẹ về bé."),
  Q("Bạn bè nói cuối tuần này sẽ về thăm bố mẹ.",["That's nice. Say hi to them for me.","Again? Can't you live alone?","Are they going to give you money?"],"Gửi lời hỏi thăm là cách đáp đẹp lòng."),
  Q("Cuối thư gửi đối tác thân thiết dịp Tết, bạn muốn chúc gia đình họ.",["Please give my best wishes to your family.","Say yo to your folks.","Your family can have some wishes."],"Câu trang trọng hợp với thư từ công việc.")],
 a:[Q("Một đồng nghiệp nói họ đã kết hôn được vài năm.",["So why don't you have children yet?","How did you two meet, if you don't mind me asking?","Do you have family living nearby?"],"Chuyện con cái có thể rất nhạy cảm, tuyệt đối đừng gặng."),
  Q("Người mới quen nói họ còn độc thân.",["Still single? How old are you now?","Do you live near your family?","So what keeps you busy these days?"],"Hỏi tuổi kèm chuyện độc thân gây áp lực, nhất là với người phương Tây."),
  Q("Đang nói chuyện về công việc của vợ hoặc chồng người kia.",["Who earns more, you or your partner?","What sort of work does your partner do?","Do they enjoy their job?"],"So lương giữa hai vợ chồng là câu hỏi quá riêng tư.")]},
{id:"hometown", e:"🏞️", name:"Quê quán", sub:"Bạn đến từ đâu, ở đó có gì hay",
 tip:"Hỏi “Where are you from?” là bình thường. Đừng hỏi vặn “Không, quê gốc thật cơ” vì dễ bị hiểu là kỳ thị.",
 p:[["Where are you from originally?","Quê gốc của bạn ở đâu?","n"],
  ["I grew up in a small town near Hue.","Mình lớn lên ở một thị trấn nhỏ gần Huế.","n"],
  ["What's it like there?","Ở đó thế nào?","c"],
  ["It's famous for its seafood.","Chỗ đó nổi tiếng về hải sản.","n"],
  ["Do you go back often?","Bạn có hay về quê không?","n"],
  ["I moved to the city for work.","Mình lên thành phố để đi làm.","n"],
  ["It's much quieter than here.","Ở đó yên tĩnh hơn đây nhiều.","n"],
  ["I'd love to hear more about your hometown.","Tôi rất muốn nghe thêm về quê của anh/chị.","f"]],
 f:[["What do you miss most about it?","Bạn nhớ nhất điều gì ở quê?"],
  ["What should visitors see there?","Khách đến đó nên xem gì?"],
  ["Has it changed much?","Nơi đó có thay đổi nhiều không?"]],
 q:[Q("Người mới quen hỏi: “Where are you from?”",["I'm from Da Nang. Have you been there?","I am from my mother.","Why? Are you checking on me?"],"Nêu nơi mình đến từ rồi hỏi lại một câu."),
  Q("Người kia kể quê họ ở một làng ven biển.",["That sounds lovely. What's it like there?","So your family must be poor.","Villages are boring places."],"Hỏi mở để họ kể về nơi mình yêu quý."),
  Q("Bạn được hỏi vì sao chuyển lên thành phố.",["I moved here for work a few years ago.","That is none of your business.","The city moved to me."],"Một câu trả lời đơn giản, đủ ý là được."),
  Q("Đồng nghiệp nước ngoài nói họ nhớ nhà.",["That's understandable. What do you miss most?","Then why don't you just go home?","Stop complaining and work."],"Công nhận cảm xúc rồi hỏi nhẹ để họ chia sẻ.")],
 a:[Q("Người kia nói họ đến từ Canada nhưng có nét châu Á.",["No, but where are you really from?","Which part of Canada?","What's it like living there?"],"“Really from” ngụ ý họ không phải người Canada thật, rất dễ gây tổn thương."),
  Q("Người kia kể về thị trấn nơi họ lớn lên.",["Is everyone there poor? How much do your parents earn?","What's the town known for?","Do you still have friends there?"],"Hỏi giàu nghèo và thu nhập của bố mẹ là khiếm nhã."),
  Q("Vừa biết hai người cùng quê.",["Great! So what year were you born?","No way! Which part?","Small world! Do you go back much?"],"Ở Việt Nam hỏi năm sinh để xưng hô là thường, nhưng tiếng Anh không cần và người ta ngại.")]},
{id:"ending", e:"👋", name:"Kết thúc cuộc trò chuyện", sub:"Rút lui mà vẫn ấm áp",
 tip:"Người nói tiếng Anh thường báo trước một nhịp (“Anyway…”, “Well…”) rồi mới chào. Đứng dậy đi luôn bị coi là cụt lủn.",
 p:[["Anyway, I'd better get going.","Thôi, mình phải đi đây.","c"],
  ["It was really nice talking to you.","Nói chuyện với bạn vui lắm.","n"],
  ["I should let you get back to work.","Mình không làm phiền bạn làm việc nữa.","n"],
  ["Well, I won't keep you.","Thôi, mình không giữ bạn lâu.","c"],
  ["Let's catch up again soon.","Hôm nào gặp nói chuyện tiếp nhé.","c"],
  ["Enjoy the rest of your day.","Chúc bạn một ngày vui.","n"],
  ["Would you excuse me for a moment?","Xin phép anh/chị cho tôi vắng một lát.","f"],
  ["It's been a pleasure speaking with you.","Rất hân hạnh được trò chuyện với anh/chị.","f"]],
 f:[["Before I go, how can I reach you?","Trước khi đi, mình liên lạc với bạn bằng cách nào?"],
  ["Are you on LinkedIn?","Bạn có dùng LinkedIn không?"],
  ["Will you be here tomorrow?","Mai bạn có ở đây không?"]],
 q:[Q("Đang nói chuyện vui thì bạn sắp đến giờ họp.",["Anyway, I'd better get going. I have a meeting.","Stop. I'm leaving.","You talk too much. Goodbye."],"Anyway… báo hiệu kết thúc, kèm lý do ngắn là rất lịch sự."),
  Q("Bạn thấy đồng nghiệp đang bận mà hai người đã nói khá lâu.",["I should let you get back to work.","Get back to work right now.","You never do any work."],"I should let you… nói như thể bạn nghĩ cho họ."),
  Q("Người kia chào: “It was nice talking to you.”",["You too. Enjoy the rest of your day!","Yes, it was nice for you.","OK."],"You too rồi thêm lời chúc là đáp lại đầy đủ."),
  Q("Ở tiệc đối tác, bạn muốn tạm rời nhóm một cách trang trọng.",["Would you excuse me for a moment?","I'm bored, so I'm off.","Move. I need to go."],"Would you excuse me…? là cách xin phép rời đi chuẩn mực.")],
 a:[Q("Sắp chào tạm biệt người mới gặp lần đầu.",["Before you go, what's your home address?","Are you on LinkedIn?","Shall we swap email addresses?"],"Mới quen thì xin kênh liên lạc công việc, đừng hỏi địa chỉ nhà."),
  Q("Người kia nói họ phải đi ngay.",["Why? Where are you going and who with?","No worries. See you around.","Sure, I won't keep you."],"Người ta muốn đi thì để họ đi, đừng tra hỏi."),
  Q("Chào tạm biệt một đồng nghiệp lâu ngày mới gặp.",["Bye. You've put on weight, by the way!","Bye. Let's catch up again soon.","Great to see you. Take care."],"Câu về cân nặng quen tai ở Việt Nam nhưng nói bằng tiếng Anh rất dễ làm mất lòng.")]},
{id:"followup", e:"💬", name:"Giữ cho chuyện tiếp tục", sub:"Hỏi tiếp, tỏ ra quan tâm",
 tip:"Công thức dễ nhớ: phản ứng một câu, hỏi tiếp một câu, góp thêm một ý của mình. Hỏi dồn liên tục sẽ giống phỏng vấn.",
 p:[["Oh really? Tell me more.","Thật hả? Kể thêm đi.","c"],
  ["That sounds amazing!","Nghe tuyệt quá!","c"],
  ["How did that go?","Chuyện đó rồi sao?","n"],
  ["What happened next?","Sau đó thế nào?","n"],
  ["No way! Are you serious?","Không thể nào! Thật á?","c"],
  ["I know what you mean.","Mình hiểu ý bạn.","n"],
  ["Speaking of travel, have you been to Sapa?","Nhân nói chuyện du lịch, bạn đi Sa Pa chưa?","n"],
  ["That's very interesting. Could you tell me more?","Thú vị quá. Anh/chị kể thêm được không?","f"]],
 f:[["What made you decide to do that?","Điều gì khiến bạn quyết định làm vậy?"],
  ["And how did you feel about it?","Rồi bạn thấy sao?"],
  ["So what's the plan now?","Vậy giờ bạn tính sao?"]],
 q:[Q("Bạn kia kể: “I finally ran my first 10K!”",["That's amazing! How did it feel?","Ten is not a big number.","Anyway, I had noodles today."],"Chúc mừng rồi hỏi cảm nhận của họ."),
  Q("Người kia nói: “The traffic this morning was a nightmare.”",["I know what you mean. Which way did you come?","You should wake up earlier.","I like cars very much."],"Đồng cảm trước, hỏi tiếp sau, đừng vội khuyên."),
  Q("Đang nói về đồ ăn, bạn muốn chuyển sang chuyện du lịch cho mượt.",["Speaking of food, have you been to Hue?","Stop. New topic: travel.","Food is finished. Travel now."],"Speaking of… giúp đổi đề tài mà không bị đứt mạch."),
  Q("Đồng nghiệp đang kể dở một chuyện ly kỳ.",["No way! What happened next?","Can you finish quickly?","I've heard better stories."],"Câu cảm thán cộng câu hỏi khuyến khích họ kể tiếp.")],
 a:[Q("Người kia kể họ vừa mua căn hộ.",["Congratulations! How much was it?","Congratulations! Are you excited to move in?","That's big news! What's the area like?"],"Hỏi giá nhà là chuyện tiền bạc, để họ tự nói nếu muốn."),
  Q("Người kia kể dạo này mệt vì công việc.",["You do look older. How old are you now?","That sounds tough. Are you getting any rest?","I'm sorry to hear that. Is it a busy period?"],"Chê trông già và hỏi tuổi làm người ta buồn thêm."),
  Q("Người kia nói họ đang ăn kiêng.",["About time! How much do you weigh?","How's it going so far?","Good for you. Found any nice recipes?"],"Cân nặng là chuyện riêng, kể cả khi họ nhắc đến ăn kiêng.")]}
];

const BASE = "/practice/smalltalk";
const SPEAK_PASS = 70;
const chip = t => `<i class="st-tone ${t}">${TONE[t]}</i>`;
const say = t => `<button class="btn icon sm" type="button" data-say="${esc(t)}" aria-label="Nghe">${A.ic("speaker")}</button>`;
const card = ([en,vi,t]) => `<div class="st-ex">${say(en)}<div><b>${esc(en)}</b><span>${esc(vi)}</span>${chip(t)}</div></div>`;
const best = id => ((A.state.flags.smalltalk||{})[id]);
const hasSR = () => !!(window.Speech && Speech.srOK);
const sfx = n => { try{ Fun.sfx(n); }catch(e){} };
const speak = (t,slow) => { try{ Speech.speak(t,{slow:!!slow}); }catch(e){} };

/* 10 câu: 3 nghe, 3 đáp lại, 2 nên tránh, 2 nói theo; xen kẽ để không lặp một dạng liên tục */
function buildRound(u){
  const p = A.shuffle(u.p.slice());
  const listen = p.slice(0,3).map(x=>({t:"listen", x, opts:A.shuffle([x, ...A.shuffle(u.p.filter(y=>y!==x)).slice(0,3)])}));
  const speaking = p.slice(3,5).map(x=>({t:"speak", x}));
  const pick = (list,t,n) => A.shuffle(list.slice()).slice(0,n).map(x=>({t, x, opts:A.shuffle(x.o.slice())}));
  const reply = pick(u.q,"reply",3), avoid = pick(u.a,"avoid",2);
  const out = [];
  for (let k=0;k<3;k++) for (const list of [listen,reply,avoid,speaking]) if (list[k]) out.push(list[k]);
  return out;
}

route(/^\/practice\/smalltalk$/, ()=>{
  const v=view();
  const done=TOPICS.filter(u=>best(u.id)!=null).length;
  v.innerHTML=`<div class="st">${A.backLink("/train","Luyện tập")}<div class="eyebrow">Small talk</div><h1 class="display">Nói chuyện xã giao</h1><p class="sub">10 chủ đề để bắt chuyện, giữ chuyện và chào tạm biệt. Mỗi chủ đề có 8 mẫu câu và một lượt luyện 10 câu. Bạn đã luyện ${done}/${TOPICS.length} chủ đề.</p>
    <div class="st-tip">💡 Mới quen thì đừng hỏi lương, tuổi hay cân nặng. Ở Việt Nam đó có thể là hỏi thăm, còn trong tiếng Anh dễ bị coi là tọc mạch hoặc khiếm nhã.</div>
    <div class="dr-list">${TOPICS.map(u=>{ const b=best(u.id); return `<a class="dr-row" href="#${BASE}/${u.id}"><span class="e">${u.e}</span><span class="t"><b>${esc(u.name)}</b><span>${esc(u.sub)}</span></span><span class="dr-best ${b==null?"none":""}">${b==null?"Chưa làm":"Tốt nhất "+b+"/10"}</span></a>`; }).join("")}</div></div>`;
});

route(/^\/practice\/smalltalk\/(\w+)$/, id=>{
  const v=view(); const u=TOPICS.find(x=>x.id===id);
  if(!u){ v.innerHTML=`${A.backLink(BASE,"Nói chuyện xã giao")}<p class="sub">Không tìm thấy chủ đề này.</p>`; return; }
  const back=A.backLink(BASE,"Nói chuyện xã giao");
  const top=()=>window.scrollTo({top:0,behavior:"instant"});
  const gen=A._gen; const gone=()=>A._gen!==gen;
  let mic=null, step=0;   // step: đổi mỗi khi sang màn khác, để bỏ qua kết quả micro đến muộn
  const stopMic=()=>{ step++; const h=mic; mic=null; if(h){ try{ h.stop(); }catch(e){} } };
  const leave=()=>{ stopMic(); removeEventListener("hashchange",leave); };
  addEventListener("hashchange",leave);

  const lesson=()=>{
    stopMic();
    v.innerHTML=`<div class="st">${back}<div class="eyebrow">Mẫu câu</div><h1 class="display">${esc(u.name)}</h1><p class="sub">Bấm loa để nghe, đọc theo vài lần rồi vào luyện.</p>
      <div class="st-tip">💡 ${esc(u.tip)}</div>
      <div class="st-card">${u.p.map(card).join("")}</div>
      <h2 class="st-h">Câu hỏi tiếp theo</h2>
      <div class="st-card">${u.f.map(([en,vi])=>`<div class="st-ex">${say(en)}<div><b>${esc(en)}</b><span>${esc(vi)}</span></div></div>`).join("")}</div>
      <div class="dr-acts"><button class="btn primary lg" id="stGo" type="button">Luyện 10 câu</button></div></div>`;
    $("#stGo",v).onclick=quiz;
  };

  const quiz=()=>{
    const qs=buildRound(u); let i=0, score=0; const missed=[];
    const show=()=>{
      stopMic();
      const it=qs[i], my=step; let body;
      if(it.t==="listen"){
        const noTTS=!(window.Speech && Speech.ttsOK);
        body=`<div class="dr-q"><div class="dr-mode">Nghe rồi chọn câu bạn nghe được</div><button class="dr-ear" id="stPlay" type="button" aria-label="Nghe">🔊</button>
          <div class="st-row"><button class="btn sm" id="stSlow" type="button">🐢 Nghe chậm</button></div>${noTTS?`<div class="st-sub">Nếu máy không phát được tiếng, chọn câu có nghĩa: ${esc(it.x[1])}</div>`:""}</div>
          <div class="dr-opts">${it.opts.map((o,k)=>`<button class="opt" type="button" data-k="${k}">${esc(o[0])}</button>`).join("")}</div>`;
      } else if(it.t==="reply"||it.t==="avoid"){
        body=`<div class="dr-q"><div class="dr-mode">${it.t==="reply"?"Chọn câu đáp tự nhiên nhất":"Câu nào nên tránh vì quá riêng tư hoặc khiếm nhã?"}</div><div class="st-q">${esc(it.x.c)}</div></div>
          <div class="dr-opts">${it.opts.map((o,k)=>`<button class="opt" type="button" data-k="${k}">${esc(o)}</button>`).join("")}</div>`;
      } else {
        body=`<div class="dr-q"><div class="dr-mode">Nói theo</div><div class="st-say">${esc(it.x[0])}</div><div class="st-sub">${esc(it.x[1])} ${chip(it.x[2])}</div>
          <div class="st-row"><button class="btn sm" id="stPlay" type="button">🔊 Nghe mẫu</button><button class="btn sm" id="stSlow" type="button">🐢 Nghe chậm</button></div></div>
          <div id="stAct"></div><div class="st-heard" id="stHeard" aria-live="polite"></div>`;
      }
      v.innerHTML=`<div class="st">${back}<div class="dr-top"><div class="dr-bar"><i style="width:${i/qs.length*100}%"></i></div><div class="dr-n">${i+1}/${qs.length}</div></div>${body}<div id="stFb" aria-live="polite"></div></div>`;
      top();

      const nextBtn=()=>`<div class="dr-acts"><button class="btn primary" id="stNx" type="button">${i+1<qs.length?"Câu tiếp":"Xem kết quả"}</button></div>`;
      const go=()=>{ i++; i<qs.length?show():end(); };
      const bindNext=()=>{ const nx=$("#stNx",v); nx.onclick=go; nx.scrollIntoView({behavior:"smooth",block:"nearest"}); };

      if(it.t==="listen"||it.t==="speak"){
        $("#stPlay",v).onclick=()=>{ stopListening(); speak(it.x[0]); };
        $("#stSlow",v).onclick=()=>{ stopListening(); speak(it.x[0],true); };
      }
      if(it.t==="listen") A.later(()=>{ if(!gone() && step===my) speak(it.x[0]); },300);

      if(it.t!=="speak"){
        $$(".opt",v).forEach(b=>b.onclick=()=>{
          const k=+b.dataset.k;
          const right=it.t==="listen"?it.opts.indexOf(it.x):it.opts.indexOf(it.x.o[0]);
          const ok=k===right;
          $$(".opt",v).forEach((o,j)=>{ o.disabled=true; if(j===right) o.classList.add("right"); });
          if(!ok) b.classList.add("wrong");
          const en=it.t==="listen"?it.x[0]:it.x.o[0];
          const found=u.p.find(p=>p[0]===en);
          const note=it.t==="listen"?`${esc(it.x[1])} ${chip(it.x[2])}`:`${esc(it.x.why)}`;
          if(ok) score++; else missed.push({en, vi:it.t==="listen"?it.x[1]:it.x.why, yours:(it.t==="avoid"?"Câu trên là câu nên tránh. ":"")+"Bạn chọn: "+(it.t==="listen"?it.opts[k][0]:it.opts[k])});
          sfx(ok?"right":"wrong");
          $("#stFb",v).innerHTML=`<div class="st-why"><b class="${ok?"ok":"no"}">${ok?"Đúng rồi!":"Chưa đúng."}</b><div>${note}</div><div class="st-ex">${say(en)}<div><b>${esc(en)}</b>${it.t==="reply"&&found?`<span>${esc(found[1])}</span>${chip(found[2])}`:""}${it.t==="avoid"?`<span>Câu nên tránh</span>`:""}</div></div></div>${nextBtn()}`;
          bindNext();
        });
        return;
      }

      /* ---------- nói theo ---------- */
      const act=$("#stAct",v), heard=$("#stHeard",v);
      let top1=null, settled=false;
      const settle=(ok,yours)=>{
        if(settled) return; settled=true;
        if(ok) score++; else missed.push({en:it.x[0], vi:it.x[1], yours});
      };
      const selfCheck=note=>{
        stopMic();
        act.innerHTML=`${note?`<p class="small muted" style="text-align:center">${note}</p>`:""}<p class="st-sub" style="text-align:center">Đọc to câu trên, nghe lại mẫu để so rồi tự chấm.</p>
          <div class="dr-acts"><button class="btn primary" id="stYes" type="button">Mình nói ổn</button><button class="btn" id="stNo" type="button">Cần luyện thêm</button></div>`;
        $("#stYes",act).onclick=()=>{ settle(true); sfx("right"); go(); };
        $("#stNo",act).onclick=()=>{ settle(false,"Bạn tự đánh giá là cần luyện thêm."); go(); };
      };
      if(!hasSR()){ selfCheck("Trình duyệt này chưa nhận dạng được giọng nói."); return; }

      const drawMic=()=>{
        act.innerHTML=`<div class="st-row"><button class="btn primary lg st-mic" id="stRec" type="button">🎙️ ${top1==null?"Nói":"Nói lại"}</button>${top1==null?`<button class="btn sm ghost" id="stSelf" type="button">Không dùng micro, tự chấm</button>`:""}</div>`;
        const self=$("#stSelf",act); if(self) self.onclick=()=>{ heard.innerHTML=""; selfCheck(); };
        $("#stRec",act).onclick=listen;
      };
      const listen=async()=>{
        if(mic){ try{ mic.stop(); }catch(e){} return; }
        const b=$("#stRec",act); try{ Speech.stop(); }catch(e){}
        let h=null; try{ h=Speech.listen({}); }catch(e){}
        if(!h){ selfCheck("Chưa mở được micro."); return; }
        mic=h; const turn=step;
        b.classList.add("rec"); b.textContent="⏺ Đang nghe… (bấm để dừng)";
        A.later(()=>{ if(mic===h){ try{ h.stop(); }catch(e){} } }, Math.max(5000, it.x[0].split(" ").length*800));
        let r=null; try{ r=await h.promise; }catch(e){}
        if(gone() || step!==turn) return;
        mic=null;
        if(r && /not-allowed|service-not-allowed|audio-capture|network|language-not-supported/.test(r.error||"") && !(r.alts||[]).length){ selfCheck("Micro hoặc dịch vụ nhận dạng giọng nói đang không dùng được."); return; }
        let sc=null; try{ sc=Speech.score(it.x[0], r||{alts:[]}); }catch(e){}
        if(!sc || !sc.heard){ drawMic(); heard.innerHTML=`<span class="small muted">Chưa nghe rõ. Bạn thử nói lại nhé.</span>`; return; }
        const first=top1==null; top1=Math.max(top1||0, sc.total);
        const ok=top1>=SPEAK_PASS; if(first||ok) sfx(ok?"right":"wrong");
        drawMic();
        heard.innerHTML=`<div>${sc.perWord.map(w=>`<span class="${w.s==="ok"?"ok":"bad"}">${esc(w.w)}</span>`).join(" ")}</div><div class="small muted">Máy nghe được: ${esc(sc.heard)}</div>`;
        $("#stFb",v).innerHTML=`<div class="st-why"><b class="${sc.total>=SPEAK_PASS?"ok":"no"}">${sc.total}/100</b> · ${sc.total>=SPEAK_PASS?"Nghe rõ rồi đấy!":ok?"Lần trước đã đạt, câu này vẫn được tính.":`Cần từ ${SPEAK_PASS} điểm. Nghe chậm rồi nói lại nhé.`}</div>${nextBtn()}`;
        bindNext();
        $("#stNx",v).onclick=()=>{ settle(top1>=SPEAK_PASS,`Điểm nói: ${top1}/100`); go(); };
      };
      drawMic();
    };
    /* bấm nghe mẫu thì tắt micro trước, để máy không thu cả tiếng mẫu */
    function stopListening(){
      if(!mic) return; stopMic();
      const b=$("#stRec",v); if(b){ b.classList.remove("rec"); b.textContent="🎙️ Nói"; }
    }

    const end=()=>{
      stopMic();
      const f=A.state.flags; f.smalltalk=f.smalltalk||{}; const prev=f.smalltalk[u.id]; const isBest=prev==null||score>prev; if(isBest) f.smalltalk[u.id]=score;
      const n=qs.length, xp=5+score;
      A.addXP(xp); A.save();
      if(score>=n*.8){ try{ A.confetti(); Fun.sfx("level"); }catch(e){} }
      const msg=score===n?"Trọn điểm, quá đỉnh!":score>=n*.8?"Rất tốt!":score>=n*.5?"Khá ổn, làm thêm một lượt nữa nhé.":"Chưa chắc lắm, nghe lại các mẫu câu rồi thử lại nhé.";
      const next=TOPICS[TOPICS.indexOf(u)+1];
      const review=missed.map(m=>`<div class="st-ex">${say(m.en)}<div><b>${esc(m.en)}</b><span>${esc(m.vi)}</span><br><span>${esc(m.yours)}</span></div></div>`).join("");
      v.innerHTML=`<div class="st">${back}<div class="dr-end"><div class="dr-big">${score>=n*.8?"🎉":score>=n*.5?"👍":"💪"}</div><div class="dr-score">${score}/${n}</div><p class="sub">${msg}${isBest&&prev!=null?" Kỷ lục mới của chủ đề này.":""}</p><p class="muted small">+${xp} XP</p>
        ${missed.length?`<h3 style="text-align:left;margin:18px 0 0">Câu cần xem lại (${missed.length})</h3><div class="st-card">${review}</div>`:`<p class="muted">Không sai câu nào.</p>`}
        <div class="dr-acts">${next?`<a class="btn primary" href="#${BASE}/${next.id}">Chủ đề tiếp: ${esc(next.name)}</a>`:""}<button class="btn" id="stAgain" type="button">Luyện lại</button><button class="btn" id="stRead" type="button">Xem lại mẫu câu</button><a class="btn" href="#${BASE}">Chọn chủ đề khác</a></div></div></div>`;
      top();
      $("#stAgain",v).onclick=quiz;
      $("#stRead",v).onclick=()=>{ lesson(); top(); };
    };
    show();
  };
  lesson();
});
})();
