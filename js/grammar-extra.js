/* Cacao English — 16 extra grammar topics (A1 → B2), appended into window.GRAMMAR / window.GRAMMAR_PRACTICE.
   Load after js/grammar-practice.js. No new routes: js/grammar.js renders them like any other topic.
   Questions are [question, correct, wrong, wrong, why]; grammar.js shuffles the options on screen.
   "—" as an option means "no word in the blank". */
(function(){
const G = window.GRAMMAR, P = window.GRAMMAR_PRACTICE;
if (!G || !P) return;

/* insert right after topic `after` so the hub grouping and the previous/next buttons stay sensible */
function add(after, t){
  if (G.some(x=>x.id===t.id)) return;
  const practice = t.practice.map(([q,c,w1,w2,why])=>({t:"mc",q,o:[c,w1,w2],a:0,why}));
  const quiz = t.quiz.map(([q,c,w1,w2])=>({q,o:[c,w1,w2],a:0}));
  delete t.practice; t.quiz = quiz;
  const i = G.findIndex(x=>x.id===after);
  G.splice(i<0 ? G.length : i+1, 0, t);
  P[t.id] = practice;
}

/* ───────── A1 ───────── */
add("adverb", {id:"adverbs-frequency", level:"A1", group:"Từ loại", name:"Trạng từ tần suất",
formula:"S + always/usually/often/sometimes/never + V · S + be + always/never… · Hỏi: How often do you + V?",
explain:"Trạng từ tần suất cho biết một việc xảy ra thường xuyên đến mức nào, từ always (luôn luôn) đến never (không bao giờ). Chúng đứng TRƯỚC động từ thường nhưng đứng SAU động từ to be. Cụm như every day hay twice a week thường đứng cuối câu.",
examples:[["I usually have breakfast at seven.","Tôi thường ăn sáng lúc bảy giờ."],["She is always on time.","Cô ấy luôn đúng giờ."],["We sometimes work from home.","Thỉnh thoảng chúng tôi làm việc ở nhà."],["He never drinks coffee at night.","Anh ấy không bao giờ uống cà phê buổi tối."],["How often do you check your email?","Bạn kiểm tra email bao lâu một lần?"]],
mistakes:["Đặt sai chỗ: “I go usually to work by bus” → “I usually go to work by bus”.","“He always is late” → “He is always late” (sau to be).","never đã mang nghĩa phủ định: “I don't never eat meat” → “I never eat meat”."],
quiz:[["Chọn câu đúng.","I often play football.","I play often football.","I am often play football."],["“She ___ late.” (không bao giờ)","is never","never be","does never"],["“___ do you exercise?” – “Three times a week.”","How often","How long","How many"]],
practice:[
["He ___ for work.","is never late","never late is","late never is","Trạng từ tần suất đứng sau to be: is never late."],
["I ___ emails in the morning.","usually answer","answer usually","am usually answer","Trạng từ đứng trước động từ thường, không thêm am."],
["My boss ___ at 8 a.m.","always arrives","arrives always","is always arrive","always đứng trước động từ thường; chủ ngữ số ít nên arrives."],
["We go to the cinema ___.","twice a month","two time a month","twice in month","“Hai lần một tháng” là twice a month."],
["___ do you go to the gym?","How often","How long","How much","Hỏi tần suất dùng How often."],
["She doesn't ___ eat breakfast.","usually","never","usual","Câu đã có doesn't nên không dùng never; usual là tính từ."],
["I have ___ been to Japan. I really want to go one day.","never","always","often","Câu sau cho thấy người nói chưa từng đi: never."],
["They ___ very busy on Mondays.","are usually","usually are being","do usually","busy là tính từ nên cần to be: are usually busy."]]});

add("to-be", {id:"imperative", level:"A1", group:"Thì động từ", name:"Câu mệnh lệnh và đề nghị Let's",
formula:"V (nguyên mẫu) + … · Don't + V · Please + V · Let's + V · Let's not + V",
explain:"Câu mệnh lệnh dùng để hướng dẫn, yêu cầu, cảnh báo. Câu bắt đầu thẳng bằng động từ nguyên mẫu, không có chủ ngữ. Phủ định thêm Don't. Muốn rủ ai cùng làm, dùng Let's + V. Thêm please cho lịch sự.",
examples:[["Open your books, please.","Mời mở sách ra."],["Don't touch the screen.","Đừng chạm vào màn hình."],["Let's take a short break.","Chúng ta nghỉ một chút đi."],["Be careful with that box.","Cẩn thận với cái hộp đó."],["Turn left at the traffic lights.","Rẽ trái ở chỗ đèn giao thông."]],
mistakes:["Thêm chủ ngữ hoặc to: “To close the door” → “Close the door”.","“Don't late” → “Don't be late” (late là tính từ, cần be).","“Let's to go” → “Let's go”."],
quiz:[["Câu nào đúng?","Don't be shy.","Don't shy.","Not be shy."],["“___ have lunch together.”","Let's","Let's to","Let"],["Yêu cầu lịch sự:","Please sit down.","Please to sit down.","Please sitting down."]],
practice:[
["___ late for the meeting!","Don't be","Don't","Not be","late là tính từ: Don't be late."],
["Let's ___ a taxi. It's raining.","take","to take","taking","Sau Let's là động từ nguyên mẫu."],
["___ quiet, please. The baby is sleeping.","Be","Are","Being","Mệnh lệnh với to be dùng Be."],
["___ your phone during the exam.","Don't use","Not use","No use","Phủ định: Don't + V."],
["Please ___ me the file before 5 p.m.","send","to send","sending","Please + V nguyên mẫu."],
["Let's ___ about work at dinner.","not talk","don't talk","no talk","Phủ định của Let's là Let's not + V."],
["___ straight on, then turn right.","Go","Going","Goes","Chỉ đường dùng động từ nguyên mẫu."],
["It's cold in here. ___ the window, please.","Close","Closes","Closed","Lời nhờ bắt đầu bằng động từ nguyên mẫu."]]});

add("pronoun", {id:"possessives", level:"A1", group:"Từ loại", name:"Sở hữu cách ’s và of",
formula:"người (số ít) + ’s → Lan’s bag · số nhiều tận cùng -s + ’ → my parents’ house · số nhiều bất quy tắc + ’s → children’s toys · vật: the … of … · Whose …?",
explain:"Để nói “cái gì của ai”, tiếng Anh đặt người sở hữu trước và thêm ’s: Lan's bag (túi của Lan), ngược thứ tự tiếng Việt. Danh từ số nhiều đã có -s chỉ thêm dấu ’. Với đồ vật, người ta thường dùng of: the door of the car. Hỏi “của ai” dùng Whose.",
examples:[["This is Lan's laptop.","Đây là máy tính của Lan."],["My parents' house is near the river.","Nhà bố mẹ tôi gần sông."],["The children's room is upstairs.","Phòng của bọn trẻ ở trên tầng."],["What is the price of this camera?","Giá của chiếc máy ảnh này là bao nhiêu?"],["Whose keys are these?","Chìa khóa này của ai?"]],
mistakes:["Giữ thứ tự tiếng Việt: “the car my father” → “my father's car”.","Thêm ’s vào danh từ số nhiều thường: “two cats's” → dùng two cats' khi nói đồ của hai con mèo.","Lẫn Whose và Who's (= who is / who has)."],
quiz:[["“Xe của bố tôi”","my father's car","the car my father","my father car"],["“___ bag is this?”","Whose","Who's","Who"],["Đồ chơi của bọn trẻ:","the children's toys","the childrens' toys","the childrens toys"]],
practice:[
["This is my ___ desk. Her name is Mai.","manager's","managers'","manager","Một người quản lý: thêm ’s."],
["My two sisters share a room. That is my ___ room.","sisters'","sister's","sisters's","Hai chị em, danh từ số nhiều tận cùng -s: chỉ thêm ’."],
["The ___ shoes are by the door.","children's","childrens'","childrens","children đã là số nhiều nên thêm ’s."],
["___ phone is ringing?","Whose","Who's","Who","Hỏi “điện thoại của ai” dùng Whose."],
["I like the colour ___ this sofa.","of","for","from","Với đồ vật: the colour of this sofa."],
["Have you met ___ wife?","Tom's","Tom","the wife of","Sở hữu của người: Tom's wife."],
["___ the woman in the blue shirt?","Who's","Whose","Who","Who's = Who is."],
["Our ___ names are Nam and Huy. They are both engineers.","neighbours'","neighbour's","neighbours's","Hai người hàng xóm: neighbours’."]]});

add("determiner", {id:"wh-questions", level:"A1", group:"Câu hỏi", name:"Câu hỏi với từ để hỏi (Wh- và How)",
formula:"Wh- + do/does/did + S + V? · Wh- + be + S? · Who/What làm chủ ngữ: Who + V? · How much/many/long/often + …?",
explain:"Câu hỏi lấy thông tin bắt đầu bằng What, Where, When, Why, Who, Which hoặc How, sau đó là trợ động từ rồi mới đến chủ ngữ. Riêng khi Who hoặc What chính là chủ ngữ thì không dùng do/does/did: Who called you?",
examples:[["Where do you work?","Bạn làm việc ở đâu?"],["What time does the shop open?","Cửa hàng mở cửa lúc mấy giờ?"],["Why did she leave early?","Sao cô ấy về sớm?"],["Who sent this email?","Ai gửi email này?"],["How long does delivery take?","Giao hàng mất bao lâu?"]],
mistakes:["Thiếu trợ động từ: “Where you live?” → “Where do you live?”","“What does this word mean?” chứ không phải “What means this word?”.","Sau did động từ về nguyên mẫu: “When did you came?” → “When did you come?”"],
quiz:[["Câu nào đúng?","Where does he live?","Where he lives?","Where does he lives?"],["“___ is this bag?” – “It's 200,000 dong.”","How much","How many","How long"],["Hỏi ai làm vỡ cốc:","Who broke the cup?","Who did break the cup?","Who did broke the cup?"]],
practice:[
["Where ___ you buy this jacket last week?","did","do","are","last week nên dùng did."],
["What time ___ the train leave every day?","does","do","is","Chủ ngữ số ít, hiện tại đơn: does."],
["___ are you late? – Because of the traffic.","Why","What","Who","Câu trả lời Because… nên hỏi Why."],
["How ___ people are there in your team?","many","much","long","people đếm được: How many."],
["Who ___ you that news?","told","did tell","did told","Who là chủ ngữ nên không dùng did."],
["___ do you go to work? – By bus.","How","What","Where","Hỏi phương tiện dùng How."],
["What does your sister ___?","do","does","doing","Đã có does nên động từ chính về nguyên mẫu."],
["___ colour do you prefer, black or white?","Which","Who","How","Chọn trong số lựa chọn có sẵn: Which."]]});

/* ───────── A2 ───────── */
add("quantifiers", {id:"too-enough", level:"A2", group:"Danh từ & mạo từ", name:"Too và enough",
formula:"too + adj/adv (+ for someone) + to V · too much + N không đếm được · too many + N số nhiều · adj/adv + enough (+ to V) · enough + N",
explain:"Too nghĩa là “quá”, mang ý tiêu cực: nhiều hơn mức mong muốn nên có vấn đề. Enough là “đủ”. Chú ý vị trí: enough đứng SAU tính từ, trạng từ (old enough) nhưng đứng TRƯỚC danh từ (enough money).",
examples:[["This bag is too heavy for me to carry.","Cái túi này nặng quá, tôi không mang nổi."],["He is old enough to drive.","Cậu ấy đủ tuổi lái xe."],["We don't have enough chairs.","Chúng ta không có đủ ghế."],["There are too many emails today.","Hôm nay có quá nhiều email."],["I spent too much money last month.","Tháng trước tôi tiêu quá nhiều tiền."]],
mistakes:["Đặt enough sai chỗ: “enough old” → “old enough”.","Dùng too thay cho very khi khen: “You are too kind” thì được, nhưng “This food is too delicious” nghe lạ; hãy nói “very delicious”.","“too much people” → “too many people”."],
quiz:[["“Anh ấy đủ cao”","He is tall enough.","He is enough tall.","He is too tall enough."],["“There is ___ noise here.”","too much","too many","too"],["“The coffee is ___ hot to drink.”","too","enough","very"]],
practice:[
["He isn't old ___ to drive.","enough","too","very","enough đứng sau tính từ."],
["This sofa is ___ big to go through the door.","too","enough","very","too + adj + to V: quá… nên không thể."],
["We have ___ time to finish, so don't worry.","enough","too","too many","enough đứng trước danh từ: đủ thời gian."],
["There are ___ cars on this road.","too many","too much","too","cars đếm được số nhiều: too many."],
["I drank ___ coffee and couldn't sleep.","too much","too many","enough of","coffee không đếm được: too much."],
["She didn't speak ___ for me to hear.","loudly enough","enough loudly","too loudly","enough đứng sau trạng từ."],
["The test was too difficult for us ___.","to pass","passing","that we pass","too + adj + for someone + to V."],
["Is the room ___ for twenty people?","big enough","enough big","too enough","tính từ + enough."]]});

add("adjective", {id:"ed-ing-adjectives", level:"A2", group:"Từ loại", name:"Tính từ đuôi -ed và -ing",
formula:"-ed: cảm xúc của người → I am bored · -ing: tính chất gây ra cảm xúc → The film is boring · interested in · excited about · tired of",
explain:"Tính từ đuôi -ed nói về cảm giác của ai đó. Tính từ đuôi -ing nói về người, vật, việc gây ra cảm giác đó. Vì vậy “I am boring” nghĩa là tôi là người nhạt nhẽo, khác hẳn “I am bored” là tôi đang chán.",
examples:[["I'm interested in this job.","Tôi quan tâm đến công việc này."],["The meeting was very boring.","Cuộc họp rất chán."],["We were surprised by the news.","Chúng tôi bất ngờ vì tin đó."],["It was a tiring day.","Đó là một ngày mệt mỏi."],["She is excited about her trip.","Cô ấy háo hức về chuyến đi."]],
mistakes:["“I am very boring” (tôi nhạt) → “I am very bored” (tôi chán).","“I'm interesting in music” → “I'm interested in music”.","“The news is very surprised” → “The news is very surprising”."],
quiz:[["“Tôi đang chán.”","I'm bored.","I'm boring.","I bore."],["“This book is really ___.”","interesting","interested","interest"],["“Are you ___ in photography?”","interested","interesting","interest"]],
practice:[
["The film was so ___ that I fell asleep.","boring","bored","bore","Bộ phim gây chán: boring."],
["I was ___ when I heard the price.","shocked","shocking","shock","Cảm xúc của người: shocked."],
["Working twelve hours a day is very ___.","tiring","tired","tire","Công việc gây mệt: tiring."],
["The kids are ___ about going to the beach.","excited","exciting","excite","Cảm xúc của bọn trẻ: excited."],
["His explanation was ___. Nobody understood it.","confusing","confused","confuse","Lời giải thích gây rối: confusing."],
["She looked ___ after the long flight.","exhausted","exhausting","exhaust","Người cảm thấy kiệt sức: exhausted."],
["I have some ___ news for you: we won the contract!","exciting","excited","excite","Tin gây háo hức: exciting."],
["We are very ___ with your service.","satisfied","satisfying","satisfy","Khách cảm thấy hài lòng: satisfied with."]]});

/* ───────── B1 ───────── */
add("suffix-class", {id:"adverbs-degree", level:"B1", group:"Từ loại", name:"Trạng từ chỉ mức độ",
formula:"very/really/quite/pretty + adj · a bit + adj (ý chê nhẹ) · absolutely + tính từ cực độ (amazing, exhausted) · much/far/a bit + so sánh hơn · quite a + adj + N",
explain:"Trạng từ mức độ cho biết tính chất mạnh hay nhẹ. Very đi với tính từ thường (very tired), còn absolutely đi với tính từ vốn đã mang nghĩa cực độ (absolutely exhausted). Trước so sánh hơn dùng much, far, a lot hoặc a bit, không dùng very.",
examples:[["The room is a bit small.","Phòng hơi nhỏ."],["I'm really glad to see you.","Tôi thật sự vui khi gặp bạn."],["The view was absolutely amazing.","Khung cảnh tuyệt vời không tả nổi."],["This model is much cheaper than that one.","Mẫu này rẻ hơn mẫu kia nhiều."],["It's quite a long way from here.","Từ đây đến đó khá xa."]],
mistakes:["“very better” → “much better”.","“very amazing” → “absolutely amazing”.","“I very like it” → “I really like it” hoặc “I like it very much”."],
quiz:[["“This one is ___ better.”","much","very","too much"],["“The food was ___ delicious.”","absolutely","very much","a lot"],["“I ___ enjoy my job.”","really","very","much too"]],
practice:[
["The new office is ___ bigger than the old one.","much","very","too","Trước so sánh hơn dùng much."],
["After the night shift, I was absolutely ___.","exhausted","tired","sleepy","absolutely đi với tính từ cực độ: exhausted."],
["I ___ like your new website.","really","very","too","really đứng trước động từ; very và too không đứng được ở đây."],
["It was ___ interesting talk.","quite an","a quite","an quite","quite đứng trước mạo từ: quite an interesting talk."],
["Could you speak ___ more slowly, please?","a bit","very","a few","a bit + so sánh hơn: chậm hơn một chút."],
["Thank you ___ for your support.","very much","very","much very","Thank you very much."],
["The weather today is very ___.","cold","freezing","boiling","very đi với tính từ thường; freezing, boiling đã là cực độ."],
["I'm afraid this price is ___ too high for us.","far","very","so","far too high = cao quá nhiều; very, so không đứng trước too."]]});

add("adverbs-degree", {id:"so-such", level:"B1", group:"Từ loại", name:"So và such",
formula:"so + adj/adv (+ that …) · such + a/an + adj + N số ít · such + adj + N số nhiều/không đếm được · so many/much/few/little + N",
explain:"So và such đều nhấn mạnh “quá, thật là”. So đứng trước tính từ hoặc trạng từ đứng một mình, such đứng trước một cụm có danh từ. Thêm that để nói kết quả: quá… đến nỗi…",
examples:[["The exam was so hard.","Bài thi khó thật."],["She is such a kind person.","Cô ấy là người thật tốt bụng."],["We had such good weather.","Chúng tôi gặp thời tiết thật đẹp."],["I was so tired that I skipped dinner.","Tôi mệt đến mức bỏ bữa tối."],["There were so many people at the fair.","Hội chợ đông người quá."]],
mistakes:["“so a nice day” → “such a nice day”.","“such nice” không có danh từ → “so nice”.","“such many people” → “so many people”."],
quiz:[["“It was ___ a great party.”","such","so","very"],["“The queue was ___ long that we left.”","so","such","too"],["“I have ___ much work.”","so","such","such a"]],
practice:[
["It was ___ a nice day that we walked home.","such","so","very","such + a + adj + N."],
["The box was ___ heavy that I couldn't lift it.","so","such","too","so + adj + that."],
["They are ___ friendly people.","such","so","such a","people là số nhiều nên không có a."],
["She speaks ___ quickly that I can't follow.","so","such","too","so + trạng từ + that."],
["We've had ___ many orders this week!","so","such","too much","so many + N số nhiều."],
["This is ___ useful information.","such","so","such a","information không đếm được: such, không có a."],
["Why are you ___ angry?","so","such","such a","Chỉ có tính từ, không có danh từ: so."],
["He has ___ a lot of experience.","such","so","very","such a lot of + N."]]});

add("modal-perfect", {id:"modal-deduction", level:"B1", group:"Động từ khuyết thiếu", name:"Suy đoán hiện tại: must, might, can't",
formula:"must + V/be: chắc hẳn là (~95%) · might/may/could + V/be: có thể là (~50%) · can't + V/be: không thể nào (~95% là không) · đang diễn ra: must/might be + V-ing",
explain:"Khi đoán về hiện tại dựa trên bằng chứng, dùng must nếu gần như chắc chắn đúng, can't nếu gần như chắc chắn sai, và might, may hoặc could nếu chưa rõ. Lưu ý: nghĩa “chắc là không” dùng can't, không dùng mustn't.",
examples:[["You've worked all night. You must be tired.","Bạn làm cả đêm. Chắc bạn mệt lắm."],["That can't be true.","Chuyện đó không thể là thật."],["She might be in a meeting.","Có thể cô ấy đang họp."],["They must be having lunch now.","Giờ này chắc họ đang ăn trưa."],["This could be the wrong address.","Có thể đây là địa chỉ sai."]],
mistakes:["“He mustn't be at home” (mustn't là cấm) → “He can't be at home”.","“Maybe he is can be busy” → “He might be busy”.","Quên be trước tính từ: “You must tired” → “You must be tired”."],
quiz:[["“Đèn tắt hết. Họ không thể ở nhà được.”","They can't be at home.","They mustn't be at home.","They don't must be at home."],["“He drives a Ferrari. He ___ be rich.”","must","can't","mustn't"],["“I'm not sure. It ___ rain later.”","might","must","can't"]],
practice:[
["Her lights are off and her car is gone. She ___ be at home.","can't","must","mustn't","Bằng chứng cho thấy không có nhà: can't."],
["He has been working since 6 a.m. He ___ be exhausted.","must","can't","mustn't","Gần như chắc chắn: must."],
["I'm not sure where Nam is. He ___ be in the meeting room.","might","must","can't","“I'm not sure” nên dùng might."],
["You've just eaten two bowls of pho. You ___ be hungry!","can't","must","might well","Vừa ăn hai tô thì không thể đói."],
["Listen, the baby is crying. He ___ be awake.","must","can't","mustn't","Nghe tiếng khóc nên chắc chắn đã thức."],
["Take an umbrella. It ___ rain this afternoon, but I'm not certain.","might","must","can't","Chưa chắc chắn: might."],
["The phone is ringing. It ___ be Mai. She said she would call now.","must","can't","mustn't","Có lý do mạnh để tin: must."],
["That man ___ be her father. He looks younger than she does!","can't","must","should","Trẻ hơn con thì không thể là bố."]]});

add("phrasal-verbs", {id:"phrasal-separable", level:"B1", group:"Cụm động từ & liên kết", name:"Cụm động từ tách được và không tách được",
formula:"Tách được: V + N + particle / V + particle + N · đại từ bắt buộc ở giữa: turn it off · Không tách: look after her · 3 từ không tách: look forward to it",
explain:"Với cụm tách được như turn on, pick up, fill in, danh từ đứng giữa hoặc đứng sau đều được, nhưng đại từ (it, them, me) bắt buộc đứng giữa. Với cụm không tách như look after, look for, run into, tân ngữ luôn đứng sau.",
examples:[["Please fill this form in.","Vui lòng điền vào mẫu này."],["Can you pick me up at the airport?","Bạn đón tôi ở sân bay được không?"],["Turn it off before you leave.","Tắt nó đi trước khi về."],["She looks after her grandmother.","Cô ấy chăm sóc bà."],["I'm looking forward to it.","Tôi rất mong chờ."]],
mistakes:["“turn off it” → “turn it off”.","“look my keys for” → “look for my keys”.","Sau look forward to là V-ing: “look forward to see you” → “look forward to seeing you”."],
quiz:[["Câu nào đúng?","Put it on.","Put on it.","It put on."],["“Who will look ___ the dog?” (chăm sóc)","after","up","into"],["“The form? Please fill ___.”","it in","in it","it on"]],
practice:[
["The music is too loud. Please ___.","turn it down","turn down it","turn it up","Đại từ đứng giữa; turn down là vặn nhỏ."],
["These shoes look nice. Can I ___?","try them on","try on them","try them in","try on tách được, đại từ đứng giữa."],
["My son is sick, so I have to ___.","look after him","look him after","look after to him","look after không tách được."],
["I don't know this word. I'll ___.","look it up","look up it","look it on","look up (tra cứu) tách được."],
["We can't meet today. Let's ___ until Friday.","put it off","put off it","put it out","put off (hoãn) tách được."],
["Have you seen my keys? I'm ___.","looking for them","looking them for","looking after them","look for (tìm) không tách được."],
["He offered me the job, but I ___.","turned it down","turned down it","turned it over","turn down (từ chối) tách được."],
["I'm really looking forward to ___ you.","meeting","meet","met","to ở đây là giới từ nên theo sau là V-ing."]]});

add("cond-1", {id:"time-clauses", level:"B1", group:"Câu điều kiện", name:"Mệnh đề thời gian nói về tương lai",
formula:"when / as soon as / before / after / until / unless + hiện tại đơn, S + will + V · after + hiện tại hoàn thành: after I have finished",
explain:"Sau when, as soon as, before, after, until, unless, ta dùng thì hiện tại dù đang nói về tương lai; will chỉ nằm ở mệnh đề còn lại. Unless nghĩa là “nếu… không”, nên bản thân nó đã phủ định.",
examples:[["I'll call you when I get home.","Về đến nhà tôi sẽ gọi bạn."],["We'll start as soon as she arrives.","Cô ấy đến là chúng ta bắt đầu ngay."],["Wait here until I come back.","Đợi ở đây đến khi tôi quay lại."],["I won't sign unless they change the price.","Tôi sẽ không ký nếu họ không đổi giá."],["Please check the file before you send it.","Kiểm tra tệp trước khi gửi nhé."]],
mistakes:["“When I will arrive, I will text you” → “When I arrive, I will text you”.","“unless you don't hurry” → “unless you hurry”.","“until” là “cho đến khi”, đừng lẫn với “when”."],
quiz:[["“I'll tell him when he ___.”","arrives","will arrive","arrived"],["“Nếu bạn không nhanh, bạn sẽ trễ.”","Unless you hurry, you'll be late.","Unless you don't hurry, you'll be late.","Unless you will hurry, you'll be late."],["“Don't leave ___ I get back.”","until","during","as soon"]],
practice:[
["I'll call you as soon as I ___ home.","get","will get","got","Sau as soon as dùng hiện tại đơn."],
["When the report is ready, I ___ it to you.","will send","send it will","sent","Mệnh đề chính nói về tương lai dùng will."],
["We can't start until the boss ___.","arrives","will arrive","arrive","Sau until dùng hiện tại; chủ ngữ số ít thêm -s."],
["___ you book now, you won't get a seat.","Unless","If","Until","Nếu không đặt ngay: Unless."],
["Turn off the lights before you ___.","leave","will leave","leaving","Sau before + chủ ngữ dùng hiện tại đơn."],
["After I ___ this email, I'll join you.","have finished","will finish","had finished","after + hiện tại hoàn thành để nói xong việc rồi mới làm."],
["Unless it ___, we'll eat outside.","rains","doesn't rain","will rain","unless đã phủ định, theo sau là khẳng định."],
["Keep this receipt ___ your package arrives.","until","by","during","Giữ cho đến khi hàng tới: until."]]});

add("reported-questions", {id:"indirect-questions", level:"B1", group:"Câu hỏi", name:"Câu hỏi gián tiếp lịch sự",
formula:"Could you tell me / Do you know + wh- + S + V? · câu hỏi Yes/No: Do you know if/whether + S + V? · không đảo ngữ, không dùng do/does/did",
explain:"Để hỏi lịch sự, ta mở đầu bằng Could you tell me… hoặc Do you know…, rồi phần sau viết theo trật tự câu kể: chủ ngữ trước, động từ sau, không dùng do/does/did. Câu hỏi có hay không thì thêm if hoặc whether.",
examples:[["Could you tell me where the station is?","Bạn chỉ giúp nhà ga ở đâu được không?"],["Do you know what time the bank opens?","Bạn có biết mấy giờ ngân hàng mở cửa không?"],["Can you tell me if this seat is free?","Cho tôi hỏi ghế này còn trống không?"],["I wonder why he left.","Không biết sao anh ấy nghỉ."],["Do you remember how much it cost?","Bạn nhớ cái đó giá bao nhiêu không?"]],
mistakes:["Giữ đảo ngữ: “Do you know where is he?” → “Do you know where he is?”","“Can you tell me what does it mean?” → “Can you tell me what it means?”","Quên if: “Do you know is it open?” → “Do you know if it is open?”"],
quiz:[["Câu nào đúng?","Do you know where she lives?","Do you know where does she live?","Do you know where lives she?"],["“Could you tell me ___ the shop is open?”","if","do","that if"],["“I wonder what ___.”","time it is","time is it","is the time it"]],
practice:[
["Could you tell me where ___?","the station is","is the station","does the station be","Trong câu hỏi gián tiếp: chủ ngữ + động từ."],
["Do you know what time ___?","the meeting starts","does the meeting start","starts the meeting","Không dùng does, động từ chia theo chủ ngữ."],
["Can you tell me ___ you have this in size M?","if","what","do","Câu hỏi có/không dùng if."],
["I'd like to know how much ___.","this costs","does this cost","costs this","Trật tự câu kể: this costs."],
["Do you remember where ___ the car?","we parked","did we park","parked we","Không dùng did; động từ ở quá khứ."],
["I wonder why ___ so quiet today.","he is","is he","does he","Trật tự câu kể: he is."],
["Could you explain what ___?","this word means","does this word mean","means this word","what + chủ ngữ + động từ."],
["Do you know ___ the manager is in today?","whether","what","which","whether = if, hỏi có hay không."]]});

add("linking-words", {id:"so-neither", level:"B1", group:"Cụm động từ & liên kết", name:"Đáp lại: So do I, Neither do I",
formula:"Đồng ý câu khẳng định: So + trợ động từ + S · đồng ý câu phủ định: Neither/Nor + trợ động từ + S · hoặc: Me too / Me neither",
explain:"Để nói “tôi cũng vậy”, dùng So kèm trợ động từ rồi mới đến chủ ngữ. Để nói “tôi cũng không”, dùng Neither hoặc Nor. Trợ động từ phải khớp với câu trước: be đáp be, can đáp can, hiện tại đơn đáp do/does, quá khứ đáp did.",
examples:[["I love coffee. So do I.","Tôi mê cà phê. Tôi cũng vậy."],["I'm really busy. So am I.","Tôi bận lắm. Tôi cũng thế."],["I can't swim. Neither can I.","Tôi không biết bơi. Tôi cũng không."],["She went home early. So did he.","Cô ấy về sớm. Anh ấy cũng vậy."],["I haven't seen that film. Neither have I.","Tôi chưa xem phim đó. Tôi cũng chưa."]],
mistakes:["“So I do” khi muốn nói “tôi cũng vậy” → “So do I”.","Sai trợ động từ: “I'm tired. So do I” → “So am I”.","Hai lần phủ định: “Neither don't I” → “Neither do I”."],
quiz:[["“I like tea.” – “___”","So do I.","So am I.","So I do."],["“I'm not hungry.” – “___”","Neither am I.","Neither do I.","So am I."],["“I saw it.” – “___”","So did I.","So do I.","So was I."]],
practice:[
["“I work in marketing.” – “So ___ I.”","do","am","did","Hiện tại đơn đáp bằng do."],
["“I'm from Hue.” – “So ___ I.”","am","do","are","Câu trước dùng be: am."],
["“I didn't sleep well.” – “Neither ___ I.”","did","do","was","Quá khứ đơn đáp bằng did."],
["“I can't drive.” – “___ can I.”","Neither","So","Either","Đồng ý câu phủ định: Neither."],
["“I have been to Da Nang.” – “So ___ I.”","have","did","am","Hiện tại hoàn thành đáp bằng have."],
["“I would love a holiday.” – “So ___ I.”","would","do","will","Trợ động từ would."],
["“My brother likes football.” – “So ___ mine.”","does","do","is","Chủ ngữ số ít, hiện tại đơn: does."],
["“I don't like spicy food.” – “Me ___.”","neither","too","so","Đáp ngắn cho câu phủ định: Me neither."]]});

add("present-continuous", {id:"stative-verbs", level:"B1", group:"Thì động từ", name:"Động từ trạng thái (không chia tiếp diễn)",
formula:"know, like, want, need, believe, understand, belong, own → dùng thì đơn · think/have/see: trạng thái → đơn, hành động → tiếp diễn",
explain:"Động từ trạng thái nói về suy nghĩ, cảm xúc, sở hữu nên thường không thêm -ing, kể cả khi đang đúng lúc này. Một số từ đổi nghĩa: I think (tôi cho là) khác I'm thinking (tôi đang suy nghĩ); I have (tôi có) khác I'm having lunch (tôi đang ăn trưa).",
examples:[["I know the answer now.","Giờ tôi biết câu trả lời rồi."],["She wants a new phone.","Cô ấy muốn điện thoại mới."],["This bag belongs to me.","Túi này là của tôi."],["I think you're right.","Tôi nghĩ bạn đúng."],["I'm thinking about changing jobs.","Tôi đang cân nhắc chuyển việc."]],
mistakes:["“I am knowing him” → “I know him”.","“I'm having two brothers” → “I have two brothers”.","“Are you understanding?” → “Do you understand?”"],
quiz:[["“Tôi cần giúp đỡ ngay bây giờ.”","I need help now.","I am needing help now.","I needing help now."],["“She ___ a car.” (sở hữu)","has","is having","having"],["“Be quiet, I ___.” (đang suy nghĩ)","am thinking","think so","thinks"]],
practice:[
["Sorry, I ___ what you mean.","don't understand","am not understanding","not understand","understand là động từ trạng thái."],
["This house ___ to my uncle.","belongs","is belonging","belong","belong không chia tiếp diễn; chủ ngữ số ít thêm -s."],
["We ___ lunch right now. Can I call you back?","are having","have","has","have lunch là hành động đang diễn ra."],
["He ___ two children.","has","is having","having","have chỉ sở hữu dùng thì đơn."],
["I ___ this song. Can you play it again?","love","am loving of","loves","love chỉ cảm xúc, chủ ngữ I không thêm -s."],
["What ___? You look worried.","are you thinking about","are you think about","you are thinking about","Hỏi đang nghĩ gì ngay lúc này."],
["I ___ this dress is too expensive. What's your opinion?","think","am thinking","thinks","think nghĩa “cho rằng” dùng thì đơn."],
["___ any help with those boxes?","Do you need","Are you needing","Need you are","need dùng thì đơn."]]});

/* ───────── B2 ───────── */
add("passive-all", {id:"causative", level:"B2", group:"Câu bị động", name:"Thể nhờ vả: have / get something done",
formula:"have/get + vật + V3: nhờ, thuê người làm · have + người + V (nguyên mẫu) · get + người + to V",
explain:"Khi không tự làm mà nhờ hoặc thuê người khác làm, dùng have hoặc get + đồ vật + V3: I had my hair cut (tôi đi cắt tóc). Nếu nêu người được nhờ: have someone do something, hoặc get someone to do something. Cấu trúc have something stolen còn chỉ việc không may xảy đến với mình.",
examples:[["I had my hair cut yesterday.","Hôm qua tôi đi cắt tóc."],["We're having the office painted.","Chúng tôi đang thuê sơn lại văn phòng."],["You should get your laptop checked.","Bạn nên đem máy đi kiểm tra."],["I'll have my assistant send you the file.","Tôi sẽ bảo trợ lý gửi tệp cho bạn."],["She had her phone stolen on the bus.","Cô ấy bị lấy mất điện thoại trên xe buýt."]],
mistakes:["“I cut my hair” nghĩa là tự cắt; đi tiệm phải nói “I had my hair cut”.","Sai thứ tự: “I had repaired my car” (tôi đã tự sửa) khác “I had my car repaired”.","“get him do it” → “get him to do it”."],
quiz:[["“Tôi thuê người sửa xe.”","I had my car repaired.","I had repaired my car.","I had my car repair."],["“We had the plumber ___ the pipe.”","fix","fixed","to fix"],["“I got him ___ me.”","to help","help","helped"]],
practice:[
["I had my car ___ yesterday.","repaired","repair","repairing","have + vật + V3."],
["She is going to have her eyes ___.","tested","test","to test","have + vật + V3."],
["I had the mechanic ___ my brakes.","check","checked","to check","have + người + V nguyên mẫu."],
["I got my assistant ___ the tickets.","to book","book","booked","get + người + to V."],
["We need to get the air conditioner ___.","fixed","fix","to fix","get + vật + V3."],
["He had his wallet ___ on holiday.","stolen","steal","stole","Việc không may: had + vật + V3."],
["How often do you ___?","have your teeth cleaned","have cleaned your teeth","have your teeth clean","have + vật + V3, đúng thứ tự."],
["I don't iron my shirts. I ___ at a shop.","have them ironed","have ironed them","have them iron","Thuê tiệm làm: have them ironed."]]});

add("cond-mixed", {id:"would-rather", level:"B2", group:"Câu nâng cao", name:"Would rather, had better, it's time",
formula:"would rather + V (than + V) · would rather + người khác + quá khứ đơn · had better (not) + V · It's time + S + quá khứ đơn · prefer + V-ing + to + V-ing",
explain:"Would rather là “thà, muốn… hơn”, theo sau là động từ nguyên mẫu. Khi muốn người khác làm gì, động từ lùi về quá khứ dù nói chuyện hiện tại. Had better là lời khuyên mạnh, có ý cảnh báo. It's time + quá khứ đơn nghĩa là “đến lúc phải… rồi”.",
examples:[["I'd rather stay home tonight.","Tối nay tôi muốn ở nhà hơn."],["I'd rather you didn't tell anyone.","Tôi mong bạn đừng kể với ai."],["You'd better leave now.","Bạn nên đi ngay đi."],["It's time we went home.","Đến lúc chúng ta về rồi."],["I prefer walking to driving.","Tôi thích đi bộ hơn lái xe."]],
mistakes:["“I'd rather to stay” → “I'd rather stay”.","“You had better to go” → “You had better go”.","“I prefer tea than coffee” → “I prefer tea to coffee”."],
quiz:[["“I'd rather ___ the bus.”","take","to take","taking"],["“You'd better ___ late.”","not be","don't be","not to be"],["“It's time you ___ to bed.”","went","will go","going"]],
practice:[
["I'd rather ___ at home tonight.","stay","to stay","staying","would rather + V nguyên mẫu."],
["You'd better ___ a coat. It's freezing.","take","to take","taking","had better + V nguyên mẫu."],
["We'd better ___ the client waiting.","not keep","don't keep","not to keep","Phủ định: had better not + V."],
["I'd rather you ___ here. It's a small room.","didn't smoke","not to smoke","not smoking","would rather + người khác + quá khứ đơn."],
["It's late. It's time we ___.","left","to leaving","leaving","It's time + S + quá khứ đơn."],
["I'd rather walk ___ take a taxi.","than","to","from","would rather A than B."],
["She prefers reading ___ watching TV.","to","than","from","prefer V-ing to V-ing."],
["___ you rather have tea or coffee?","Would","Do","Are","Câu hỏi: Would you rather…?"]]});
})();
