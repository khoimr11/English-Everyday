/* Cacao English — Từ nối (however, although, so…).
   8 bài, mỗi bài 1 thẻ quy tắc (dấu câu, vị trí) + ví dụ nghe được, lỗi người Việt hay mắc và 12 câu (4 câu mỗi dạng).
   G(câu có ___, [ĐÚNG, sai, sai], giải thích) — chọn từ nối
   S([các phần của câu], vị trí phần sai (từ 0), phần sửa lại, giải thích) — tìm chỗ sai
   R(hai câu rời, [ĐÚNG, sai, sai], giải thích) — ghép câu, chọn bản đúng nhất */
(function(){
const A = window.App; if (!A) return;
const {route,view,$,$$,esc} = A;
if (!document.querySelector('link[href*="css/drill.css"]')){ const l=document.createElement("link"); l.rel="stylesheet"; l.href="css/drill.css"; document.head.appendChild(l); }
if (!document.getElementById("lk-css")){ const s=document.createElement("style"); s.id="lk-css"; s.textContent=`
.lk{padding-bottom:110px}
#lkNx{scroll-margin-bottom:120px}
.lk-card{padding:18px 16px;border-radius:var(--r-lg);border:1px solid var(--stroke);background:var(--surface-hi);margin:12px 0}
.lk-card h3{margin:0 0 6px;font-size:18px}
.lk-card p{margin:0 0 6px;line-height:1.55}
.lk-ex{display:flex;gap:10px;align-items:center;padding:10px 0;border-top:1px solid var(--stroke)}
.lk-ex:last-child{padding-bottom:0}
.lk .btn{min-height:44px}
.lk-q,.lk-ex div,.lk-mis,.lk-why,.lk-rv>div{overflow-wrap:anywhere}
.lk-ex .btn{flex:0 0 auto;min-width:44px;min-height:44px}
.lk-ex div{min-width:0}.lk-ex b{display:block;font-weight:600;line-height:1.4}.lk-ex span{font-size:13px;color:var(--ink3)}
.lk-q{font-size:20px;font-weight:700;line-height:1.45}
.lk-why{margin-top:14px;padding:14px 16px;border-radius:var(--r-md);border:1px solid var(--stroke);border-left:4px solid var(--accent);background:var(--surface-hi);line-height:1.5}
.lk-why b.ok{color:var(--good)}.lk-why b.no{color:var(--bad)}
.lk-why .lk-ex{border:0;padding:10px 0 0}
.lk-rv{display:grid;gap:10px;text-align:left;margin:10px 0}
.lk-rv>div{padding:12px 14px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);line-height:1.5}
.lk-rv .lk-ex{border:0;padding:0 0 6px}
.lk-rv small{display:block;color:var(--ink3)}
.lk-mis{padding:10px 0;border-top:1px solid var(--stroke);line-height:1.5}
.lk-mis s{color:var(--bad)}.lk-mis b{color:var(--good)}.lk-mis span{display:block;font-size:13px;color:var(--ink3)}
`; document.head.appendChild(s); }

const C = (h,vi,ex) => ({h,vi,ex});
const G = (q,o,why) => ({t:"g",q,o,why});
const S = (p,bad,fix,why) => ({t:"s",p,bad,fix,why});
const R = (q,o,why) => ({t:"r",q,o,why});

const UNITS = [
{id:"add", e:"➕", name:"Thêm ý", sub:"and, also, too, as well, in addition, moreover",
 card:C("Mỗi từ đứng một chỗ","<b>and</b> nối hai ý trong cùng một câu. <b>also</b> thường đứng trước động từ chính, sau <b>be</b> hoặc sau trợ động từ. <b>too</b> và <b>as well</b> đứng cuối câu. <b>In addition</b> và <b>Moreover</b> hay đứng đầu câu mới, có dấu phẩy theo sau, nghe trang trọng. <b>As well as</b> và <b>In addition to</b> đi với danh từ hoặc V-ing.",
  [["She speaks English, and she also speaks Japanese.","Cô ấy nói tiếng Anh, và còn nói cả tiếng Nhật."],["I'd like a coffee, and a sandwich too.","Cho tôi một cà phê, thêm một bánh mì kẹp nữa."],["The room is small. In addition, it is very noisy.","Phòng nhỏ. Thêm vào đó, phòng rất ồn."],["As well as cooking, he does the shopping.","Ngoài nấu ăn, anh ấy còn đi chợ."]]),
 mis:[["I also like it too.","I like it too.","Chỉ cần một trong hai: also hoặc too."],["In addition of the price, I like the design.","In addition to the price, I like the design.","Cụm đúng là in addition to."],["She works as well as studies at night.","She works, and she studies at night as well.","Muốn nói “và còn” ở cuối câu thì dùng as well; as well as đi với danh từ hoặc V-ing."]],
 qs:[
  G("My brother plays the guitar. He ___ sings.",["also","too","as well"],"Vị trí trước động từ chính là của also. too và as well đứng cuối câu."),
  G("I love Da Nang, and my parents love it ___.",["too","and","moreover"],"Cuối câu, nghĩa “cũng”: too."),
  G("___ the free delivery, you get a two-year warranty.",["In addition to","In addition","Moreover"],"Phía sau là danh từ “the free delivery” nên cần in addition to."),
  G("The flat is cheap. ___, it is near the station.",["Moreover","In addition to","As well as"],"Thêm một ưu điểm nữa: Moreover, có dấu phẩy. In addition to và As well as còn cần một cụm từ theo sau."),
  S(["He can play golf,","and he can","swim as well as."],2,"swim as well.","Cuối câu dùng as well. as well as cần thêm thứ gì đó phía sau."),
  S(["In addition of","his salary,","he gets a bonus."],0,"In addition to","Cụm đúng là in addition to."),
  S(["As well as","answer emails,","she takes phone calls."],1,"answering emails,","Sau as well as là V-ing."),
  S(["The course is useful.","Moreover of,","it is free."],1,"Moreover,","Moreover đứng một mình rồi đến dấu phẩy, không thêm of."),
  R("The phone is light. It has a great camera.",["The phone is light, and it also has a great camera.","The phone is light, and it has also a great camera too.","The phone is light, as well as it has a great camera."],"also đứng trước động từ chính has. as well as không dùng để nối hai mệnh đề có chủ ngữ như thế này."),
  R("Tom can cook. His wife can cook.",["Tom can cook, and his wife can too.","Tom can cook, and his wife too can't.","Tom can cook, and also his wife can as well too."],"Lặp ý “cũng” thì dùng “and … can too”, không nhồi nhiều từ cùng nghĩa."),
  R("The job pays well. It offers flexible hours.",["The job pays well. In addition, it offers flexible hours.","The job pays well, in addition it offers flexible hours.","The job pays well. In addition to, it offers flexible hours."],"In addition mở đầu câu mới và có dấu phẩy theo sau. Trong văn viết chuẩn, dấu phẩy không đủ để nối hai câu."),
  R("We sell cameras. We repair them.",["As well as selling cameras, we repair them.","As well as we sell cameras, we repair them.","As well as sell cameras, we repair them."],"As well as + V-ing.")
 ]},
{id:"contrast", e:"⚖️", name:"Đối lập", sub:"but, however, although, despite, whereas",
 card:C("Nhìn phía sau là câu hay danh từ","<b>but</b> nối hai vế, có dấu phẩy phía trước. <b>however</b> mở đầu câu mới (sau dấu chấm hoặc chấm phẩy) và có dấu phẩy theo sau. <b>although, though, even though</b> + mệnh đề (chủ ngữ + động từ). <b>despite, in spite of</b> + danh từ hoặc V-ing. <b>whereas</b> so sánh hai người, hai vật khác nhau.",
  [["It was expensive, but I bought it.","Nó đắt, nhưng tôi vẫn mua."],["The plan is good. However, it costs too much.","Kế hoạch hay. Tuy nhiên, nó tốn quá nhiều."],["Although I was tired, I finished the report.","Dù mệt, tôi vẫn làm xong báo cáo."],["Despite the traffic, we arrived on time.","Bất chấp kẹt xe, chúng tôi vẫn đến đúng giờ."]]),
 mis:[["Although it was late, but we kept working.","Although it was late, we kept working.","Tiếng Việt nói “tuy… nhưng”, tiếng Anh chỉ dùng một trong hai."],["Despite he was ill, he came.","Although he was ill, he came.","despite không đi với mệnh đề. Cũng nói được: Despite being ill, he came."],["It's cheap, however it breaks easily.","It's cheap; however, it breaks easily.","Trong văn viết chuẩn, trước however cần dấu chấm hoặc chấm phẩy, dấu phẩy là chưa đủ."]],
 qs:[
  G("The bag is small, ___ it holds a lot.",["but","despite","however"],"Nối hai mệnh đề sau dấu phẩy: but. Trong văn viết chuẩn, however cần dấu chấm hoặc chấm phẩy phía trước."),
  G("___ it was raining, they went for a run.",["Although","Despite","However"],"Phía sau là mệnh đề it was raining: Although."),
  G("___ her bad cold, she came to work.",["In spite of","Even though","But"],"Phía sau là cụm danh từ her bad cold: in spite of."),
  G("I wanted to join you; ___, I had another meeting.",["however","but","although"],"Sau dấu chấm phẩy và trước dấu phẩy: however."),
  S(["Although the food was good, but","the service","was very slow."],0,"Although the food was good,","Đã có Although thì không dùng but."),
  S(["Despite she studied hard,","she didn't","pass the test."],0,"Although she studied hard,","Sau chỗ này là mệnh đề she studied hard nên dùng Although."),
  S(["The hotel","was lovely, however it was","far from the beach."],1,"was lovely, but it was","Trong văn viết chuẩn, dấu phẩy không đủ cho however. Dùng but, hoặc đặt dấu chấm phẩy trước however."),
  S(["He went out","in spite","the heavy rain."],1,"in spite of","Cụm đầy đủ là in spite of. Còn despite thì không có of."),
  R("The laptop is old. It works well.",["Although the laptop is old, it works well.","Although the laptop is old, but it works well.","Despite the laptop is old, it works well."],"Although + mệnh đề, vế sau không thêm but."),
  R("We left early. We missed the flight.",["We left early. However, we missed the flight.","We left early, however we missed the flight.","We left early. Despite, we missed the flight."],"Trong văn viết chuẩn, However mở đầu câu mới và có dấu phẩy. despite không đứng một mình như vậy."),
  R("Lan likes tea. Her husband likes coffee.",["Lan likes tea, whereas her husband likes coffee.","Lan likes tea, despite her husband likes coffee.","Lan likes tea, however her husband likes coffee."],"So sánh sở thích của hai người: whereas."),
  R("He felt nervous. He gave a great talk.",["Despite feeling nervous, he gave a great talk.","Despite of feeling nervous, he gave a great talk.","Even though feeling nervous, but he gave a great talk."],"Despite + V-ing, không có of.")
 ]},
{id:"cause", e:"❓", name:"Nguyên nhân", sub:"because, because of, since, as, due to",
 card:C("Câu hay cụm danh từ?","<b>because, since, as</b> + mệnh đề. <b>because of, due to</b> + danh từ. <b>since</b> và <b>as</b> hay dùng khi người nghe đã biết lý do, thường đặt đầu câu. Vế lý do đứng trước thì có dấu phẩy, đứng sau <b>because</b> thì thường không cần.",
  [["I stayed home because I was sick.","Tôi ở nhà vì bị ốm."],["The flight was late because of the fog.","Chuyến bay trễ vì sương mù."],["Since you're here, let's start.","Bạn đến rồi thì mình bắt đầu nhé."],["The shop is shut due to repairs.","Cửa hàng đóng cửa do sửa chữa."]]),
 mis:[["Because of it rained, we stayed in.","Because it rained, we stayed in.","because of không đi với mệnh đề."],["Because I was busy, so I didn't call.","Because I was busy, I didn't call.","Không dùng cặp “bởi vì… nên” trong tiếng Anh."],["Due to the price is high, we can't buy it.","Due to the high price, we can't buy it.","due to đi với cụm danh từ."]],
 qs:[
  G("We cancelled the picnic ___ the storm.",["because of","because","so"],"the storm là danh từ: because of."),
  G("He went to bed early ___ he had a headache.",["because","because of","due to"],"he had a headache là mệnh đề: because."),
  G("___ you already know the team, I'll skip the introductions.",["Since","Because of","Due to"],"Lý do người nghe đã biết, theo sau là mệnh đề: Since."),
  G("The delay was ___ a problem at the port.",["due to","because","since"],"Sau was, trước cụm danh từ: due to."),
  S(["The match","was stopped","because of it was too dark."],2,"because it was too dark.","Phía sau là mệnh đề it was too dark: because."),
  S(["As it was Sunday, so","the bank","was shut."],0,"As it was Sunday,","Đã có As thì không thêm so."),
  S(["The road is closed","due to","of the floods."],2,"the floods.","Sau due to không thêm of."),
  S(["She","got the job","because her excellent English."],2,"because of her excellent English.","Phía sau chỉ là cụm danh từ her excellent English: because of."),
  R("The lift is broken. We have to use the stairs.",["As the lift is broken, we have to use the stairs.","As the lift is broken, so we have to use the stairs.","Because of the lift is broken, we have to use the stairs."],"As + mệnh đề, vế sau không có so."),
  R("Sales dropped. The reason was the bad weather.",["Sales dropped because of the bad weather.","Sales dropped because the bad weather.","The bad weather dropped because of sales."],"Lý do là một cụm danh từ: because of. Đừng đảo nguyên nhân với kết quả."),
  R("I didn't answer. I was driving.",["I didn't answer because I was driving.","I didn't answer because of I was driving.","I was driving because I didn't answer."],"Đang lái xe là lý do, đặt sau because."),
  R("There was heavy traffic. The meeting started late.",["The meeting started late due to heavy traffic.","The meeting started late due to there was heavy traffic.","There was heavy traffic because the meeting started late."],"due to + cụm danh từ.")
 ]},
{id:"result", e:"🎯", name:"Kết quả", sub:"so, therefore, as a result, that's why",
 card:C("so nối câu, therefore mở câu","<b>so</b> nối hai vế, có dấu phẩy phía trước. <b>therefore</b> (trang trọng) và <b>as a result</b> mở đầu câu mới hoặc đứng sau dấu chấm phẩy, có dấu phẩy theo sau. <b>That's why</b> + mệnh đề, hay dùng khi nói chuyện. Nhớ: vế sau các từ này là <b>kết quả</b>, không phải lý do.",
  [["I was hungry, so I made some noodles.","Tôi đói nên đã nấu mì."],["The data is old. Therefore, we need a new survey.","Dữ liệu đã cũ. Do đó, chúng ta cần khảo sát mới."],["He skipped practice. As a result, he lost.","Anh ấy bỏ tập. Kết quả là thua."],["My phone died. That's why I didn't reply.","Điện thoại hết pin. Thế nên tôi không trả lời."]]),
 mis:[["It was late, therefore we left.","It was late. Therefore, we left.","Trong văn viết chuẩn, therefore không nối hai câu chỉ bằng dấu phẩy."],["As result, we lost money.","As a result, we lost money.","Đừng quên mạo từ a."],["I was tired. That's because I went to bed.","I was tired. That's why I went to bed.","That's why + kết quả, còn That's because + lý do."]],
 qs:[
  G("It was getting dark, ___ we went home.",["so","because","therefore"],"Nối hai vế sau dấu phẩy, vế sau là kết quả: so. Trong văn viết chuẩn, therefore không đứng sau dấu phẩy để nối hai vế."),
  G("Our costs have risen. ___, we must change our prices.",["Therefore","So that","Because"],"Mở câu mới nêu kết quả, có dấu phẩy: Therefore."),
  G("I missed the last bus. ___ I took a taxi.",["That's why","That's because","Because of"],"Đi taxi là kết quả: That's why."),
  G("Sales fell sharply; ___, the company cut its budget.",["as a result","because","although"],"Giữa dấu chấm phẩy và dấu phẩy, nêu hậu quả: as a result."),
  S(["The shop","was shut, therefore we","went somewhere else."],1,"was shut, so we","Trong văn viết chuẩn, dấu phẩy không đủ cho therefore. Dùng so, hoặc đổi dấu phẩy thành chấm phẩy và viết therefore."),
  S(["He didn't set an alarm.","As result,","he overslept."],1,"As a result,","Cụm đúng là as a result."),
  S(["I love animals.","That's because","I became a vet."],1,"That's why","Trở thành bác sĩ thú y là kết quả nên dùng That's why."),
  S(["It was very hot,","so because we","stayed indoors."],1,"so we","Chỉ nêu kết quả bằng so, không chồng thêm because."),
  R("The file was too big. I couldn't send it.",["The file was too big, so I couldn't send it.","The file was too big, so that's why because I couldn't send it.","I couldn't send the file, so it was too big."],"File quá nặng là nguyên nhân, không gửi được là kết quả sau so."),
  R("The road was flooded. The bus took another route.",["The road was flooded. As a result, the bus took another route.","The road was flooded, as a result the bus took another route.","The road was flooded. As a result of, the bus took another route."],"Trong văn viết chuẩn, As a result mở câu mới và có dấu phẩy, không có of."),
  R("Demand is high. We will order more stock.",["Demand is high; therefore, we will order more stock.","Demand is high, therefore, we will order more stock.","Demand is high; therefore of, we will order more stock."],"Mẫu trong văn viết trang trọng: dấu chấm phẩy, therefore, rồi dấu phẩy."),
  R("She practises every day. Her English is good.",["She practises every day. That's why her English is good.","She practises every day. That's why is her English good.","Her English is good. That's why she practises every day, because so."],"That's why + chủ ngữ + động từ, không đảo như câu hỏi.")
 ]},
{id:"sequence", e:"🪜", name:"Trình tự", sub:"first, then, after that, finally, meanwhile",
 card:C("Kể theo thứ tự","Dùng <b>First</b> mở đầu, rồi <b>then</b> hoặc <b>After that</b>, kết bằng <b>Finally</b>. <b>Meanwhile</b> là “trong lúc đó”. <b>First, After that, Finally, Meanwhile</b> đứng đầu câu thì có dấu phẩy. <b>then</b> một mình không nối được hai câu bằng dấu phẩy, hãy viết <b>and then</b>. <b>after</b> đi với danh từ, mệnh đề hoặc V-ing.",
  [["First, wash the rice.","Đầu tiên, vo gạo."],["Add water, and then turn on the cooker.","Cho nước vào rồi bật nồi."],["After that, wait for thirty minutes.","Sau đó, đợi ba mươi phút."],["Meanwhile, you can make the soup.","Trong lúc đó, bạn có thể nấu canh."]]),
 mis:[["Firstly of all, open the app.","First of all, open the app.","Nói First of all hoặc Firstly, không trộn hai cái."],["After that the meeting, we had lunch.","After the meeting, we had lunch.","Trước danh từ dùng after. After that đứng một mình."],["At the end, we found the key.","In the end, we found the key.","In the end là “cuối cùng thì”; at the end cần of + một thứ gì đó."]],
 qs:[
  G("First, open the box. ___, check that nothing is missing.",["Then","After","During"],"Bước tiếp theo, đứng đầu câu: Then. after và during cần thứ gì theo sau."),
  G("___ lunch, we'll look at the figures.",["After","Afterwards","Then"],"Trước danh từ lunch: After."),
  G("Nam is cooking dinner. ___, his sister is setting the table.",["Meanwhile","During","While"],"Hai việc cùng lúc, đứng đầu câu có dấu phẩy: Meanwhile."),
  G("We waited for two hours, and ___ the bus arrived.",["finally","final","in the end of"],"Cần trạng từ: finally."),
  S(["First of all,","turn off the power.","After, unplug the cable."],2,"After that, unplug the cable.","Trong văn viết chuẩn, after không đứng một mình trước dấu phẩy: After that."),
  S(["We visited","the museum, after that we","had dinner."],1,"the museum, and after that we","Trong văn viết chuẩn, dấu phẩy không đủ để nối hai câu, cần thêm and."),
  S(["During you were out,","a customer","called."],0,"While you were out,","during đi với danh từ, còn trước mệnh đề dùng while."),
  S(["Mix the flour and eggs.","Then add milk.","Final, cook the pancakes."],2,"Finally, cook the pancakes.","Đầu câu cần trạng từ Finally, final là tính từ."),
  R("I had a shower. I went to bed.",["I had a shower, and then I went to bed.","I had a shower, after that I went to bed.","I had a shower, after I went to bed that."],"Nối hai câu bằng and then. Trong văn viết chuẩn, after that không nối được hai câu chỉ với dấu phẩy."),
  R("We finished the report. We sent it to the client.",["After finishing the report, we sent it to the client.","After finished the report, we sent it to the client.","After that finishing the report, we sent it to the client."],"after + V-ing."),
  R("Boil the water. Add the noodles.",["First, boil the water. Then add the noodles.","First, boil the water, finally to add the noodles.","At first of, boil the water. Then add the noodles."],"Hai bước: First… Then…"),
  R("The chef was making the sauce. I was cutting the vegetables.",["The chef was making the sauce. Meanwhile, I was cutting the vegetables.","The chef was making the sauce, meanwhile I was cutting the vegetables.","The chef was making the sauce. Meanwhile of, I was cutting the vegetables."],"Trong văn viết chuẩn, Meanwhile mở câu mới và có dấu phẩy.")
 ]},
{id:"example", e:"🔎", name:"Ví dụ và giải thích lại", sub:"for example, such as, in other words",
 card:C("Đưa ví dụ cho đúng kiểu","<b>such as</b> đứng ngay trước danh sách ví dụ (danh từ hoặc V-ing), không có dấu phẩy sau nó. <b>For example</b> mở đầu một câu đầy đủ, có dấu phẩy theo sau. <b>In other words</b> nói lại ý vừa nêu cho dễ hiểu hơn, cũng có dấu phẩy. Đã dùng such as thì không cần <b>etc.</b>",
  [["I enjoy outdoor sports such as cycling and swimming.","Tôi thích các môn ngoài trời như đạp xe và bơi."],["You can save money. For example, you can cook at home.","Bạn có thể tiết kiệm. Ví dụ, bạn có thể nấu ăn ở nhà."],["He's between jobs. In other words, he's not working now.","Anh ấy đang chờ việc. Nói cách khác, hiện giờ anh ấy không đi làm."]]),
 mis:[["I like fruit such as mango, banana, etc.","I like fruit such as mangoes and bananas.","such as đã hàm ý còn nhiều, không thêm etc."],["For example as Japan and Korea.","For example, Japan and Korea.","Không nói for example as."],["Other word, we are late.","In other words, we are late.","Cụm cố định là in other words."]],
 qs:[
  G("The shop sells accessories ___ tripods and camera bags.",["such as","for example of","as example"],"Trước danh sách ví dụ: such as."),
  G("There are many ways to stay fit. ___, you can walk to work.",["For example","Such as","Such"],"Mở đầu một câu đầy đủ, có dấu phẩy: For example."),
  G("The restaurant has closed for good. ___, it will never open again.",["In other words","For example","Such as"],"Vế sau nói lại cùng một ý: In other words."),
  G("I'd like to visit a country ___ Japan.",["such as","for example","in other words"],"Ví dụ gắn liền với danh từ, không có dấu phẩy: such as."),
  S(["She speaks several languages,","such as","French, Thai, etc."],2,"French and Thai.","Đã có such as thì bỏ etc."),
  S(["Some jobs are stressful.","For example of,","nursing is hard work."],1,"For example,","Không có of sau for example trong câu này."),
  S(["The offer ends tonight.","In other word,","you need to order today."],1,"In other words,","words phải ở số nhiều."),
  S(["I do a lot of housework,","such as","cook and clean."],2,"cooking and cleaning.","Sau such as, hành động ở dạng V-ing."),
  R("Some animals sleep during the day. Bats are one of them.",["Some animals, such as bats, sleep during the day.","Some animals, for example of bats, sleep during the day.","Some animals sleep during the day, such as bats sleep."],"such as + danh từ, đặt ngay sau nhóm được nêu ví dụ."),
  R("This app is useful. You can use it to practise speaking.",["This app is useful. For example, you can use it to practise speaking.","This app is useful, such as you can use it to practise speaking.","This app is useful. For example as you can use it to practise speaking."],"Ví dụ là cả một câu: dùng For example, không dùng such as."),
  R("The product is out of stock. You can't buy it now.",["The product is out of stock. In other words, you can't buy it now.","The product is out of stock, in other words you can't buy it now.","The product is out of stock. In another words, you can't buy it now."],"Trong văn viết chuẩn, In other words mở câu mới và có dấu phẩy."),
  R("We need basic items. These are pens and paper.",["We need basic items such as pens and paper.","We need basic items such as pens and paper, etc.","We need basic items for example as pens and paper."],"such as + ví dụ, không thêm etc.")
 ]},
{id:"condition", e:"🔀", name:"Điều kiện", sub:"if, unless, as long as, in case",
 card:C("Nếu, trừ khi, miễn là, phòng khi","<b>if</b> = nếu. <b>unless</b> = trừ khi (if… not). <b>as long as</b> = miễn là. <b>in case</b> = phòng khi, chuẩn bị trước cho việc có thể xảy ra. Nói về tương lai, vế sau các từ này dùng thì hiện tại, không dùng <b>will</b>. Vế điều kiện đứng đầu câu thì có dấu phẩy.",
  [["If you're free, come with us.","Nếu rảnh thì đi cùng tụi mình."],["I won't go unless you go.","Bạn không đi thì tôi cũng không đi."],["You can stay as long as you're quiet.","Bạn ở lại được, miễn là giữ yên lặng."],["Take a jacket in case it gets cold.","Mang áo khoác phòng khi trời lạnh."]]),
 mis:[["If it will rain, we'll stay home.","If it rains, we'll stay home.","Sau if nói tương lai dùng thì hiện tại."],["Unless you don't hurry, you'll be late.","Unless you hurry, you'll be late.","unless đã có nghĩa phủ định."],["In case of you need help, call me.","If you need help, call me.","in case of chỉ đi với danh từ, ví dụ in case of fire."]],
 qs:[
  G("We hate playing in the mud, so we'll cancel the match ___ it rains.",["if","unless","in case of"],"Mưa thì huỷ: if. in case of không đi với mệnh đề."),
  G("You won't pass the exam ___ you start studying.",["unless","if","in case"],"Trừ khi bắt đầu học, nếu không sẽ trượt: unless."),
  G("You can borrow my bike ___ you bring it back by six.",["as long as","unless","in case"],"Điều kiện kèm theo khi cho mượn: as long as (miễn là)."),
  G("Take some cash ___ the shop doesn't accept cards.",["in case","unless","so"],"Phòng khi cửa hàng không nhận thẻ: in case."),
  S(["If you","will see Mai,","please say hello."],1,"see Mai,","Sau if không dùng will khi nói chuyện tương lai."),
  S(["Unless we don't","leave now,","we'll miss the train."],0,"Unless we","unless đã phủ định sẵn, không thêm don't."),
  S(["Please","call this number","in case of you get lost."],2,"if you get lost.","Trước mệnh đề dùng if. in case of chỉ đi với danh từ."),
  S(["I'll save you a seat","in case you","will arrive late."],2,"arrive late.","Sau in case dùng thì hiện tại."),
  R("Maybe you don't book now. Then you won't get a ticket.",["You won't get a ticket unless you book now.","You won't get a ticket unless you don't book now.","Unless you won't get a ticket, you book now."],"unless + khẳng định = if… not."),
  R("It might be sunny. I'm taking sunscreen to be ready.",["I'm taking sunscreen in case it's sunny.","I'm taking sunscreen in case it will be sunny.","I'm taking sunscreen unless it's sunny."],"Chuẩn bị trước: in case + thì hiện tại."),
  R("You may use the meeting room. You must keep it clean.",["You may use the meeting room as long as you keep it clean.","You may use the meeting room unless you keep it clean.","As long as you may use the meeting room, you keep it clean."],"Điều kiện là giữ sạch, đặt sau as long as."),
  R("Perhaps the parcel arrives today. I will text you then.",["If the parcel arrives today, I'll text you.","If the parcel will arrive today, I'll text you.","If the parcel arrives today I text you will."],"If + hiện tại, mệnh đề chính will.")
 ]},
{id:"email", e:"📧", name:"Từ nối trong email công việc", sub:"regarding, as mentioned, in addition, however, therefore",
 card:C("Ngắn, rõ, đúng dấu câu","<b>Regarding</b> + danh từ để nêu chủ đề, sau cụm đó có dấu phẩy. <b>As mentioned</b> nhắc lại điều đã nói. <b>In addition</b> thêm ý, <b>However</b> nêu trở ngại, <b>Therefore</b> nêu đề xuất hay kết luận. Ba từ sau mở đầu câu mới và có dấu phẩy. Mỗi đoạn vài từ nối là đủ.",
  [["Regarding your order, we shipped it this morning.","Về đơn hàng của anh chị, chúng tôi đã gửi sáng nay."],["As mentioned in my last email, the deadline is Friday.","Như đã đề cập trong email trước, hạn là thứ Sáu."],["However, two items are out of stock.","Tuy nhiên, có hai mặt hàng đã hết."],["Therefore, we suggest a later delivery date.","Vì vậy, chúng tôi đề xuất lùi ngày giao."]]),
 mis:[["Regarding to your request, …","Regarding your request, …","Không có to sau regarding."],["As I mentioned above that the price has changed.","As I mentioned above, the price has changed.","Dùng dấu phẩy, không thêm that."],["We received your form, however a page is missing.","We received your form. However, a page is missing.","Trong văn viết chuẩn, cần tách câu trước However."]],
 qs:[
  G("___ your question about delivery, we ship on weekdays only.",["Regarding","Regard","About of"],"Nêu chủ đề đang trả lời: Regarding + danh từ."),
  G("___ in our meeting, the launch will be in June.",["As mentioned","As mention","Like mentioning"],"Nhắc lại điều đã nói: As mentioned."),
  G("We have received your order. ___, one item is out of stock.",["However","Therefore","Regarding"],"Tin không vui trái với ý trước: However."),
  G("The venue is fully booked on Friday. ___, we suggest moving the event to Monday.",["Therefore","However","In addition to"],"Từ lý do dẫn đến đề xuất: Therefore."),
  S(["Regarding to","your invoice,","we will check it today."],0,"Regarding","Sau regarding không có to."),
  S(["As mentioning","in my last email,","the price has changed."],0,"As mentioned","Cụm đúng là as mentioned."),
  S(["The report is ready.","In addition of,","I have attached the figures."],1,"In addition,","In addition mở câu thì đi thẳng tới dấu phẩy."),
  S(["We would","love to help, however we","need more information."],1,"love to help, but we","Trong văn viết chuẩn, dấu phẩy không đủ cho however. Dùng but, hoặc đặt dấu chấm trước However."),
  R("We can offer a discount. The order must be over 100 units.",["We can offer a discount. However, the order must be over 100 units.","We can offer a discount, however the order must be over 100 units.","We can offer a discount. Despite, the order must be over 100 units."],"Nêu điều kiện hạn chế. Trong văn viết chuẩn, However mở câu mới và có dấu phẩy."),
  R("The system will be updated tonight. Please save your work.",["The system will be updated tonight. Therefore, please save your work.","The system will be updated tonight, therefore please save your work.","The system will be updated tonight. Because, please save your work."],"Trong văn viết chuẩn, Therefore mở câu mới để nêu việc cần làm và có dấu phẩy."),
  R("The new price starts in May. It includes free delivery.",["The new price starts in May. In addition, it includes free delivery.","The new price starts in May, in addition it includes free delivery.","The new price starts in May. In addition to, it includes free delivery."],"Trong văn viết chuẩn, In addition mở câu mới để thêm thông tin và có dấu phẩy."),
  R("I want to write about the contract. We need one more signature.",["Regarding the contract, we need one more signature.","Regarding to the contract, we need one more signature.","Regarding we need one more signature, the contract."],"Regarding + chủ đề, dấu phẩy, rồi đến nội dung.")
 ]}
];

const cap = s => s.charAt(0).toUpperCase()+s.slice(1);
const full = x => x.t==="r" ? x.o[0] : cap((x.t==="s" ? x.p.map((t,i)=>i===x.bad?x.fix:t).join(" ") : x.q.replace("___",x.o[0])).replace(/\s+/g," ").trim());
const ans = x => x.t==="s" ? x.p[x.bad] : x.o[0];
const fixText = x => x.t==="s" ? `“${x.p[x.bad]}” → “${x.fix}”` : "";
const MODE = {g:"Chọn từ nối đúng",s:"Tìm chỗ sai",r:"Ghép câu: chọn bản đúng nhất"};
const say = t => `<button class="btn icon sm" data-say="${esc(t)}" aria-label="Nghe">${A.ic("speaker")}</button>`;
const best = id => ((A.state.flags.linkers||{})[id]);
const BASE = "/practice/linkers";
const TITLE = "Từ nối: however, although, so…";

route(/^\/practice\/linkers$/, ()=>{
  const v=view();
  const done=UNITS.filter(u=>best(u.id)!=null).length;
  v.innerHTML=`<div class="lk">${A.backLink("/train","Luyện tập")}<div class="eyebrow">Bài học và luyện tập</div><h1 class="display">${esc(TITLE)}</h1><p class="sub">8 bài về cách thêm ý, đối lập, nêu lý do, kết quả, trình tự, ví dụ, điều kiện và viết email. Đọc quy tắc, nghe ví dụ rồi làm 12 câu. Bạn đã làm ${done}/${UNITS.length} bài.</p>
    <div class="dr-list">${UNITS.map(u=>{ const b=best(u.id); return `<a class="dr-row" href="#${BASE}/${u.id}"><span class="e">${u.e}</span><span class="t"><b>${esc(u.name)}</b><span>${esc(u.sub)}</span></span><span class="dr-best ${b==null?"none":""}">${b==null?"Chưa làm":"Tốt nhất "+b+"/"+u.qs.length}</span></a>`; }).join("")}</div></div>`;
});

route(/^\/practice\/linkers\/(\w+)$/, id=>{
  const v=view(); const u=UNITS.find(x=>x.id===id);
  if(!u){ v.innerHTML=`${A.backLink(BASE,TITLE)}<p class="sub">Không tìm thấy bài này.</p>`; return; }
  const back=A.backLink(BASE,TITLE);
  const top=()=>window.scrollTo({top:0,behavior:"instant"});

  const lesson=()=>{
    const c=u.card;
    v.innerHTML=`<div class="lk">${back}<div class="eyebrow">Bài học</div><h1 class="display">${esc(u.name)}</h1>
      <div class="lk-card"><h3>${esc(c.h)}</h3><p>${c.vi}</p>${c.ex.map(([en,vi])=>`<div class="lk-ex">${say(en)}<div><b>${esc(en)}</b><span>${esc(vi)}</span></div></div>`).join("")}</div>
      <div class="lk-card"><h3>Lỗi người Việt hay mắc</h3>${u.mis.map(([no,yes,note])=>`<div class="lk-mis"><s>${esc(no)}</s><br><b>${esc(yes)}</b><span>${esc(note)}</span></div>`).join("")}</div>
      <div class="dr-acts"><button class="btn primary lg" id="lkGo">Làm ${u.qs.length} câu</button></div></div>`;
    $("#lkGo",v).onclick=quiz;
  };

  const quiz=()=>{
    const qs=A.shuffle(u.qs.slice()); let i=0, score=0; const missed=[];
    const show=()=>{
      const x=qs[i], spot=x.t==="s";
      /* phần câu "tìm chỗ sai" giữ thứ tự trong câu, còn lại xáo trộn */
      const opts = spot ? x.p.map((t,k)=>[String(k),t]) : A.shuffle(x.o.slice()).map(o=>[o,o]);
      const right = spot ? String(x.bad) : x.o[0];
      v.innerHTML=`<div class="lk">${back}<div class="dr-top"><div class="dr-bar"><i style="width:${i/qs.length*100}%"></i></div><div class="dr-n">${i+1}/${qs.length}</div></div><div class="dr-q"><div class="dr-mode">${MODE[x.t]}</div><div class="lk-q">${esc(spot?x.p.join(" "):x.q)}</div></div><div class="dr-opts">${opts.map(([val,text])=>`<button class="opt" data-o="${esc(val)}">${esc(text)}</button>`).join("")}</div><div id="lkFb" aria-live="polite"></div></div>`;
      top();
      $$(".opt",v).forEach(b=>b.onclick=()=>{
        const ok=b.dataset.o===right;
        $$(".opt",v).forEach(o=>{ o.disabled=true; if(o.dataset.o===right) o.classList.add("right"); });
        if(ok) score++; else { b.classList.add("wrong"); missed.push({x,picked:b.textContent}); }
        try{ Fun.sfx(ok?"right":"wrong"); }catch(e){}
        const s=full(x);
        $("#lkFb",v).innerHTML=`<div class="lk-why"><b class="${ok?"ok":"no"}">${ok?"Đúng rồi!":"Chưa đúng."}</b>${spot?`<div>Sửa: ${esc(fixText(x))}</div>`:""}<div>${esc(x.why)}</div><div class="lk-ex">${say(s)}<div><b>${esc(s)}</b></div></div></div>
          <div class="dr-acts"><button class="btn primary" id="lkNx">${i+1<qs.length?"Câu tiếp":"Xem kết quả"}</button></div>`;
        const nx=$("#lkNx",v); nx.onclick=()=>{ i++; i<qs.length?show():end(); };
        nx.scrollIntoView({behavior:"smooth",block:"nearest"});
      });
    };

    const end=()=>{
      const f=A.state.flags; f.linkers=f.linkers||{}; const prev=f.linkers[u.id]; const isBest=prev==null||score>prev; if(isBest) f.linkers[u.id]=score;
      const n=qs.length, xp=5+score;
      A.addXP(xp); A.save();
      if(score>=n*.8){ try{ A.confetti(); Fun.sfx("level"); }catch(e){} }
      const msg=score===n?"Trọn điểm, quá đỉnh!":score>=n*.8?"Rất tốt!":score>=n*.5?"Khá ổn, làm thêm một lượt nữa nhé.":"Chưa chắc lắm, đọc lại quy tắc rồi thử lại nhé.";
      const next=UNITS[UNITS.indexOf(u)+1];
      const review=missed.map(({x,picked})=>{
        const s=full(x);
        return `<div><div class="lk-ex">${say(s)}<div><b>${esc(s)}</b></div></div><small>Bạn chọn: ${esc(picked)} · ${x.t==="s"?"Sửa: "+esc(fixText(x)):"Đáp án: "+esc(ans(x))}</small>${esc(x.why)}</div>`;
      }).join("");
      v.innerHTML=`<div class="lk">${back}<div class="dr-end"><div class="dr-big">${score>=n*.8?"🎉":score>=n*.5?"👍":"💪"}</div><div class="dr-score">${score}/${n}</div><p class="sub">${msg}${isBest&&prev!=null&&score>prev?" Kỷ lục mới của bài này.":""}</p><p class="muted small">+${xp} XP</p>
        ${missed.length?`<h3 style="text-align:left;margin:18px 0 0">Xem lại câu sai (${missed.length})</h3><div class="lk-rv">${review}</div>`:`<p class="muted">Không sai câu nào.</p>`}
        <div class="dr-acts">${next?`<a class="btn primary" href="#${BASE}/${next.id}">Bài tiếp: ${esc(next.name)}</a>`:""}<button class="btn" id="lkAgain">Làm lại bài này</button><button class="btn" id="lkRead">Đọc lại quy tắc</button><a class="btn" href="#${BASE}">Chọn bài khác</a></div></div></div>`;
      top();
      $("#lkAgain",v).onclick=quiz;
      $("#lkRead",v).onclick=()=>{ lesson(); top(); };
    };
    show();
  };
  lesson();
});
})();
