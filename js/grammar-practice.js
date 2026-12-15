/* Cacao English — Grammar practice bank: 8 items per topic in window.GRAMMAR.
   mc:    {t:"mc", q:"… ___ …", o:[options], a:index, why, say?}   ("—" = no word in the blank)
   fix:   {t:"fix", q:"sentence with one error", a:"corrected sentence", why, alt?:[other accepted answers]}
   order: {t:"order", words:[shuffled chips], a:"correct sentence", why?, alt?:[other accepted orders]} */
(function(){
const M = (q,o,a,why,x) => Object.assign({t:"mc",q,o,a,why}, x||{});
const F = (q,a,why,alt) => Object.assign({t:"fix",q,a,why}, alt?{alt}:{});
/* seeded shuffle so the chip order is stable between visits and never equals the answer */
let seed = 7;
const rnd = () => (seed = (seed*16807) % 2147483647) / 2147483647;
const chips = s => s.replace(/[.,!?;:"“”]/g,"").split(/\s+/).filter(Boolean);
const O = (a,why,alt) => {
  const w=chips(a); let s=w.slice();
  for (let k=0;k<12;k++){ for(let i=s.length-1;i>0;i--){ const j=Math.floor(rnd()*(i+1)); [s[i],s[j]]=[s[j],s[i]]; } if (s.join(" ")!==w.join(" ")) break; }
  return Object.assign({t:"order",words:s,a}, why?{why}:{}, alt?{alt}:{});
};

const P = {
/* ───────── TỪ LOẠI ───────── */
"noun":[
 M("I need some ___ about the new project.",["inform","information","informative"],1,"Sau “some” cần danh từ. “information” là danh từ, còn “inform” là động từ, “informative” là tính từ."),
 M("Our ___ starts at 9 a.m. tomorrow.",["meet","meeting","met"],1,"Sau tính từ sở hữu “our” phải là danh từ: meeting (cuộc họp)."),
 M("She is a ___ at a hospital in Da Nang.",["nurse","nursing","nurses"],0,"Sau “a” là danh từ đếm được số ít: a nurse."),
 M("Thank you for your ___.",["help","helpful","helpfully"],0,"Sau “your” cần danh từ. “help” vừa là động từ vừa là danh từ (sự giúp đỡ)."),
 F("My brother is engineer.","My brother is an engineer.","Nghề nghiệp là danh từ đếm được số ít nên cần a/an. “engineer” bắt đầu bằng nguyên âm nên dùng “an”."),
 F("Health is more important than rich.","Health is more important than wealth.","Sau “than” cần một danh từ để so với “health”. “rich” là tính từ, danh từ tương ứng là “wealth”.",["Health is more important than money.","Health is more important than riches."]),
 O("The manager gave us some good advice.","Chủ ngữ + động từ + người nhận (us) + danh từ (some good advice)."),
 O("My sister works at a bank in Hanoi.","Ai (My sister) + làm gì (works) + ở đâu (at a bank in Hanoi).")
],
"verb":[
 M("She ___ in a bank in Ho Chi Minh City.",["work","works","working"],1,"Chủ ngữ “she” ở hiện tại đơn thì động từ thêm -s: works."),
 M("I ___ very tired after work today.",["am","is","—"],0,"Tiếng Anh không bỏ động từ như câu “Tôi mệt” của tiếng Việt. Với “I” dùng “am”."),
 M("They ___ the answer to this question.",["know","knows","knowing"],0,"Chủ ngữ số nhiều “they” đi với động từ nguyên mẫu: know."),
 M("Please ___ the door when you leave.",["close","closed","closing"],0,"Câu yêu cầu, mệnh lệnh bắt đầu bằng động từ nguyên mẫu: Please close…"),
 F("My boss very busy this week.","My boss is very busy this week.","Câu đang thiếu động từ. “busy” là tính từ nên phải có “is” đứng trước."),
 F("He have two children.","He has two children.","Với he/she/it, “have” đổi thành “has”."),
 O("We have a meeting every Monday morning.","Cụm chỉ thời gian thường đứng cuối câu.",["Every Monday morning we have a meeting."]),
 O("The children are playing in the garden.","Hiện tại tiếp diễn: are + playing.")
],
"adjective":[
 M("We stayed in a ___ hotel near the beach.",["cheap","cheaply","cheapness"],0,"Tính từ đứng trước danh từ để mô tả nó: a cheap hotel."),
 M("This coffee smells ___.",["well","good","goodly"],1,"Sau động từ chỉ cảm giác như smell, taste, look, feel thì dùng tính từ, không dùng trạng từ."),
 M("The new office is very ___.",["modern","modernly","modernize"],0,"Sau “is very” cần một tính từ: modern."),
 M("I bought two ___ shirts for the trip.",["whites","white","whitely"],1,"Tính từ không bao giờ thêm -s, kể cả khi danh từ ở số nhiều: two white shirts."),
 F("She has a car red.","She has a red car.","Tính từ đứng TRƯỚC danh từ: a red car. Đừng đặt theo kiểu tiếng Việt “xe đỏ”."),
 F("You look tiredly today.","You look tired today.","Sau “look” (trông có vẻ) dùng tính từ: tired."),
 O("It was a long and boring meeting.","Hai tính từ nối bằng “and” đứng trước danh từ “meeting”."),
 O("Hoi An is a small and beautiful town.","a + tính từ + danh từ: a small and beautiful town.")
],
"adverb":[
 M("Please drive ___. The road is wet.",["careful","carefully","care"],1,"Bổ nghĩa cho động từ “drive” phải dùng trạng từ: carefully."),
 M("He speaks English very ___.",["good","well","best"],1,"Trạng từ của “good” là “well”."),
 M("I ___ check my email before breakfast.",["usually","usual","use"],0,"Trạng từ tần suất đứng trước động từ thường: usually check."),
 M("She works ___ to support her family.",["hardly","hard","hardness"],1,"“hard” vừa là tính từ vừa là trạng từ (chăm chỉ). “hardly” lại có nghĩa là “hầu như không”."),
 F("He finished the report quick.","He finished the report quickly.","Bổ nghĩa cho động từ “finished” cần trạng từ: quickly."),
 F("She always is late for meetings.","She is always late for meetings.","Trạng từ tần suất đứng SAU động từ “be”: is always."),
 O("I rarely eat breakfast at home.","rarely đứng trước động từ thường “eat”."),
 O("The bus arrived very late this morning.","Trạng từ “very late” theo sau động từ, cụm thời gian ở cuối câu.",["This morning the bus arrived very late."])
],
"pronoun":[
 M("My manager called ___ yesterday.",["I","me","my"],1,"Đứng sau động từ, làm tân ngữ, nên dùng “me”."),
 M("Is this laptop yours or ___?",["my","mine","me"],1,"Đứng một mình, không có danh từ theo sau, nên dùng đại từ sở hữu: mine."),
 M("Lan and ___ are going to Da Lat this weekend.",["I","me","myself"],0,"Đây là chủ ngữ của câu nên dùng “I”."),
 M("They organized the party ___.",["themselves","theirselves","them"],0,"Đại từ phản thân của “they” là themselves. Không có từ “theirselves”."),
 F("Please send the file to my colleague and I.","Please send the file to my colleague and me.","Sau giới từ “to” phải dùng đại từ tân ngữ: me. Nhiều người bản xứ cũng hay nói sai chỗ này."),
 F("This is my sister and that is she husband.","This is my sister and that is her husband.","Trước danh từ dùng tính từ sở hữu: her husband."),
 O("Can you give me your phone number?","give + người nhận (me) + vật (your phone number)."),
 O("Their office is bigger than ours.","ours = our office, nên không cần lặp lại danh từ.")
],
"preposition":[
 M("I'm interested ___ learning Japanese.",["in","on","at"],0,"Cụm cố định: interested in + danh từ hoặc V-ing."),
 M("She goes to work ___ motorbike.",["by","on","with"],0,"Nói về phương tiện đi lại dùng by: by motorbike, by bus, by car."),
 M("Thank you ___ your help.",["for","to","about"],0,"thank you for + danh từ hoặc V-ing."),
 M("After ___ lunch, we went back to the office.",["have","having","had"],1,"Sau giới từ “after” động từ phải ở dạng V-ing."),
 F("I'm good in English but bad at math.","I'm good at English but bad at math.","Cụm đúng là “good at” (giỏi về)."),
 F("Before go to bed, I always read a book.","Before going to bed, I always read a book.","Sau giới từ “before”, động từ phải ở dạng V-ing."),
 O("The keys are on the table next to the door.","on the table: trên bề mặt bàn · next to: bên cạnh."),
 O("We waited for the bus for twenty minutes.","wait for + người/vật · for + khoảng thời gian.")
],
"conjunction":[
 M("I wanted to call you, ___ my phone battery was dead.",["but","so","or"],0,"“but” nối hai ý trái ngược nhau."),
 M("It was raining, ___ we took a taxi.",["but","so","because"],1,"“so” chỉ kết quả: trời mưa nên chúng tôi đi taxi."),
 M("Would you like tea ___ coffee?",["and","or","but"],1,"Khi đưa ra lựa chọn thì dùng “or”."),
 M("She stayed home ___ she was sick.",["because","so","but"],0,"“because” nêu lý do: cô ấy ở nhà vì bị ốm."),
 F("Because I was tired, so I went to bed early.","Because I was tired, I went to bed early.","Tiếng Việt nói “Vì… nên…”, nhưng tiếng Anh chỉ dùng một liên từ. Bỏ “so” đi.",["I was tired, so I went to bed early.","I was tired so I went to bed early."]),
 F("Although the hotel was cheap, but it was very clean.","Although the hotel was cheap, it was very clean.","“Although” và “but” không đi chung trong một câu. Bỏ “but”.",["The hotel was cheap, but it was very clean."]),
 O("I like my job, but the salary is low.","but nối hai ý trái ngược."),
 O("Call me when you arrive at the airport.","when + mệnh đề chỉ thời điểm.",["When you arrive at the airport call me."])
],
"determiner":[
 M("___ book on the desk is mine.",["This","These","Those"],0,"“book” là số ít và ở gần nên dùng This."),
 M("Every employee ___ a laptop.",["have","has","having"],1,"Sau “every” là danh từ số ít nên động từ cũng chia số ít: has."),
 M("Could I have ___ water, please?",["a","some","many"],1,"“water” không đếm được. Trong lời xin, đề nghị thì dùng some."),
 M("___ shoes over there are very expensive.",["That","Those","This"],1,"“shoes” là số nhiều và ở xa (over there) nên dùng Those."),
 F("Each students has a locker.","Each student has a locker.","Sau “each” dùng danh từ số ít: each student."),
 F("I have no some money left.","I have no money left.","“no” đã mang nghĩa phủ định, không đi kèm “some”.",["I don't have any money left."]),
 O("These apples are from my grandmother's garden.","These + danh từ số nhiều + are."),
 O("Is there any milk in the fridge?","Câu hỏi với danh từ không đếm được: Is there any…?")
],
"suffix-class":[
 M("We need to make a ___ today.",["decide","decision","decisive"],1,"Sau “a” cần danh từ. Đuôi -sion là dấu hiệu của danh từ."),
 M("The staff were very ___ and polite.",["help","helpful","helpfully"],1,"Sau “very” cần tính từ. Đuôi -ful là đuôi tính từ."),
 M("Please read the instructions ___.",["careful","carefully","carefulness"],1,"Bổ nghĩa cho động từ “read” cần trạng từ. Đuôi -ly là đuôi trạng từ."),
 M("We should ___ our website for mobile users.",["optimize","optimization","optimal"],0,"Sau “should” cần động từ nguyên mẫu. Đuôi -ize là đuôi động từ."),
 F("Her kind made everyone feel welcome.","Her kindness made everyone feel welcome.","Sau “her” cần danh từ làm chủ ngữ. Thêm -ness: kindness."),
 F("The movie was very enjoy.","The movie was very enjoyable.","Sau “very” cần tính từ. enjoy + -able = enjoyable."),
 O("His explanation was clear and useful.","explanation (-tion) là danh từ, useful (-ful) là tính từ."),
 O("She answered the question confidently.","confidently (-ly) là trạng từ, bổ nghĩa cho “answered”.")
],
/* ───────── DANH TỪ & MẠO TỪ ───────── */
"countable":[
 M("Can you give me some ___ about the visa?",["advice","advices","an advice"],0,"“advice” không đếm được: không có a/an, không thêm -s."),
 M("How much ___ do you need for the trip?",["money","moneys","coins"],0,"“How much” đi với danh từ không đếm được: money."),
 M("I bought three ___ of bread.",["loaf","loaves","breads"],1,"“bread” không đếm được. Muốn đếm thì dùng đơn vị: three loaves of bread."),
 M("There ___ too much traffic in Hanoi these days.",["is","are","many"],0,"“traffic” không đếm được nên động từ chia số ít: is."),
 F("We need more furnitures for the new office.","We need more furniture for the new office.","“furniture” là danh từ không đếm được, không thêm -s."),
 F("I have a lot of homeworks tonight.","I have a lot of homework tonight.","“homework” không đếm được, không thêm -s."),
 O("Could I have a glass of water, please?","a glass of + danh từ không đếm được.",["Could I please have a glass of water?"]),
 O("The hotel gave us some useful information.","information không đếm được nên đi với some, không có a/an.")
],
"plural":[
 M("We have two ___ in our family.",["childs","children","childrens"],1,"child → children (bất quy tắc)."),
 M("There are many beautiful ___ in Vietnam.",["citys","cities","cityes"],1,"Phụ âm + y → đổi thành -ies: city → cities."),
 M("I need two ___ for the salad.",["tomatos","tomatoes","tomato"],1,"Một số danh từ tận cùng bằng -o thêm -es: tomatoes, potatoes."),
 M("Be careful, those ___ are very sharp.",["knifes","knives","knife"],1,"Tận cùng -f/-fe đổi thành -ves: knife → knives."),
 F("Three womans work in our sales team.","Three women work in our sales team.","woman → women (bất quy tắc)."),
 F("We put all the boxs in the storage room.","We put all the boxes in the storage room.","Danh từ tận cùng bằng -x thêm -es: boxes."),
 O("My feet hurt after the long walk.","foot → feet, nên động từ là “hurt” (số nhiều)."),
 O("The two companies signed the contract yesterday.","company → companies (phụ âm + y → ies).")
],
"articles":[
 M("She is ___ honest person.",["a","an","the"],1,"Chữ h trong “honest” là h câm, từ này bắt đầu bằng nguyên âm nên dùng an."),
 M("I saw a cat in the street. ___ cat was very thin.",["A","An","The"],2,"Nhắc lại thứ đã nói đến trước đó thì dùng the."),
 M("He works as ___ university lecturer.",["a","an","the"],0,"“university” đọc bắt đầu bằng âm /j/ (phụ âm) nên dùng a."),
 M("___ sun rises in the east.",["A","The","—"],1,"Vật duy nhất trên đời dùng the: the sun."),
 F("I want to buy a new phone. A phone I have now is too old.","I want to buy a new phone. The phone I have now is too old.","Chiếc điện thoại đã được xác định (cái tôi đang dùng) nên phải dùng the."),
 F("We stayed at an hotel near the airport.","We stayed at a hotel near the airport.","“hotel” đọc /həʊˈtel/, chữ h vẫn phát âm nên dùng a."),
 O("Can you open the window, please?","the window: cái cửa sổ cả hai người đều biết.",["Can you please open the window?"]),
 O("She needs an umbrella because it is raining.","an + từ bắt đầu bằng nguyên âm: an umbrella.")
],
"some-any":[
 M("Do you have ___ questions?",["some","any","a"],1,"Câu hỏi thông thường dùng any."),
 M("Would you like ___ coffee?",["some","any","a"],0,"Lời mời dùng some, dù là câu hỏi."),
 M("There aren't ___ seats left on the bus.",["some","any","no"],1,"Câu phủ định dùng any."),
 M("I bought ___ souvenirs for my colleagues.",["some","any","a"],0,"Câu khẳng định dùng some."),
 F("I don't have some time today.","I don't have any time today.","Câu phủ định dùng any.",["I have no time today."]),
 F("Can I have any sugar in my tea, please?","Can I have some sugar in my tea, please?","Khi xin hay đề nghị điều gì thì dùng some."),
 O("Are there any good restaurants near here?","Câu hỏi + danh từ số nhiều: Are there any…?"),
 O("I need some help with this report.","Câu khẳng định dùng some.")
],
"much-many":[
 M("How ___ people work in your company?",["much","many","lot"],1,"“people” đếm được, số nhiều nên dùng many."),
 M("We don't have ___ time before the flight.",["much","many","a few"],0,"“time” (thời gian) không đếm được nên dùng much."),
 M("She drinks ___ coffee every day.",["a lot of","many","much"],0,"Câu khẳng định thường dùng a lot of. “much” trong câu khẳng định nghe gượng, “many” không đi với danh từ không đếm được."),
 M("How ___ does this bag cost?",["much","many","lot"],0,"Hỏi giá tiền: How much…?"),
 F("There are too much cars on the road.","There are too many cars on the road.","“cars” đếm được, số nhiều nên dùng many."),
 F("I don't have many money this month.","I don't have much money this month.","“money” không đếm được nên dùng much."),
 O("How many languages can you speak?","How many + danh từ số nhiều + câu hỏi."),
 O("We spent a lot of money on the trip.","a lot of dùng được với cả danh từ đếm được và không đếm được.")
],
"quantifiers":[
 M("I have ___ friends in Singapore, so I'm never lonely there.",["a few","few","a little"],0,"a few + danh từ đếm được số nhiều, mang nghĩa tích cực: có vài người, đủ để không cô đơn."),
 M("There's very ___ milk left. We need to buy some.",["little","a little","few"],0,"very little = rất ít, gần như không còn. “milk” không đếm được nên không dùng few."),
 M("Can you wait ___ minutes? I'm almost ready.",["a few","a little","little"],0,"“minutes” đếm được nên dùng a few."),
 M("He speaks ___ English, enough to order food.",["a little","little","a few"],0,"a little = một ít, đủ dùng. “English” không đếm được."),
 F("I need a little days off.","I need a few days off.","“days” đếm được số nhiều nên dùng a few."),
 F("We have a few information about the new rules.","We have a little information about the new rules.","“information” không đếm được nên dùng a little."),
 O("Only a few customers complained about the price.","a few + danh từ đếm được số nhiều."),
 O("Add a little salt to the soup.","a little + danh từ không đếm được.")
],
"geo-articles":[
 M("We took a boat trip on ___ Mekong River.",["the","a","—"],0,"Tên sông dùng the: the Mekong River."),
 M("She has lived in ___ Japan for five years.",["the","a","—"],2,"Hầu hết tên nước không dùng mạo từ."),
 M("My cousin studies in ___ United States.",["the","a","—"],0,"Tên nước có States, Kingdom, Republic thì dùng the."),
 M("Have you ever climbed ___ Fansipan?",["the","a","—"],2,"Một ngọn núi đơn lẻ không dùng the."),
 F("Our cruise sailed across Pacific Ocean.","Our cruise sailed across the Pacific Ocean.","Tên đại dương dùng the."),
 F("The Hanoi is the capital of Vietnam.","Hanoi is the capital of Vietnam.","Tên thành phố không dùng the."),
 O("We want to visit the Philippines next summer.","Nhóm đảo (the Philippines) dùng the."),
 O("The Sahara is the largest hot desert in the world.","Sa mạc dùng the: the Sahara.")
],
/* ───────── PHÁT ÂM ĐUÔI ───────── */
"pron-s":[
 M("The -s in “books” is pronounced ___.",["/s/","/z/","/ɪz/"],0,"Âm cuối /k/ là âm vô thanh nên đuôi -s đọc /s/.",{say:"books"}),
 M("The -es in “watches” is pronounced ___.",["/s/","/z/","/ɪz/"],2,"Sau âm /tʃ/ thì đuôi -es đọc /ɪz/.",{say:"watches"}),
 M("The -s in “bags” is pronounced ___.",["/s/","/z/","/ɪz/"],1,"Âm cuối /g/ là âm hữu thanh nên đuôi -s đọc /z/.",{say:"bags"}),
 M("The -s in “laughs” is pronounced ___.",["/s/","/z/","/ɪz/"],0,"“laughs” kết thúc bằng âm /f/ (gh đọc là /f/), vô thanh nên đọc /s/. Nhớ nghe âm, đừng nhìn chữ.",{say:"laughs"}),
 F("She washs her car every Sunday.","She washes her car every Sunday.","Động từ tận cùng -sh thêm -es, và đuôi này đọc /ɪz/: washes."),
 F("My son watchs cartoons after school.","My son watches cartoons after school.","Động từ tận cùng -ch thêm -es, đọc /ɪz/: watches."),
 O("She misses her family in Hue.","misses đọc /ˈmɪsɪz/: sau âm /s/ thì đuôi -es đọc /ɪz/."),
 O("He fixes computers and phones.","fixes /ɪz/, computers /z/, phones /z/.")
],
"pron-ed":[
 M("The -ed in “wanted” is pronounced ___.",["/t/","/d/","/ɪd/"],2,"Sau âm /t/ hoặc /d/ thì đuôi -ed đọc /ɪd/.",{say:"wanted"}),
 M("The -ed in “stopped” is pronounced ___.",["/t/","/d/","/ɪd/"],0,"Âm cuối /p/ là âm vô thanh nên -ed đọc /t/.",{say:"stopped"}),
 M("The -ed in “played” is pronounced ___.",["/t/","/d/","/ɪd/"],1,"Âm cuối là nguyên âm (hữu thanh) nên -ed đọc /d/.",{say:"played"}),
 M("The -ed in “laughed” is pronounced ___.",["/t/","/d/","/ɪd/"],0,"“laugh” kết thúc bằng âm /f/, vô thanh nên -ed đọc /t/.",{say:"laughed"}),
 F("Yesterday we visitted our grandparents.","Yesterday we visited our grandparents.","“visit” nhấn âm đầu nên không gấp đôi t: visited, đọc /ɪd/."),
 F("I watch a good film last night.","I watched a good film last night.","Có “last night” nên cần quá khứ: watched, đọc /t/ vì kết thúc bằng âm /tʃ/."),
 O("We decided to book a cheaper hotel.","decided đọc /dɪˈsaɪdɪd/: sau âm /d/ đọc /ɪd/."),
 O("She finished the report and emailed it to her boss.","finished đọc /t/, emailed đọc /d/.")
],
/* ───────── THÌ ĐỘNG TỪ ───────── */
"to-be":[
 M("My parents ___ teachers.",["is","are","am"],1,"Chủ ngữ số nhiều (My parents) dùng are."),
 M("There ___ a pharmacy near my house.",["is","are","be"],0,"There is + danh từ số ít."),
 M("There ___ twenty people in the meeting room.",["is","are","am"],1,"There are + danh từ số nhiều."),
 M("___ you from Ho Chi Minh City?",["Is","Are","Do"],1,"Câu hỏi với “be”: đưa be lên trước chủ ngữ, không dùng do."),
 F("I am not agree with you.","I don't agree with you.","“agree” là động từ thường, phủ định dùng don't, không dùng am not.",["I disagree with you."]),
 F("There is many tourists in Hoi An.","There are many tourists in Hoi An.","“many tourists” là số nhiều nên dùng There are."),
 O("Is there a bank near the hotel?","Câu hỏi: Is there + danh từ số ít?"),
 O("My office is on the fifth floor.","on + tầng: on the fifth floor.")
],
"present-simple":[
 M("He ___ to work by bus every day.",["go","goes","going"],1,"Chủ ngữ “he”, thói quen hằng ngày: goes."),
 M("I ___ eat meat. I'm a vegetarian.",["don't","doesn't","am not"],0,"Phủ định hiện tại đơn với “I”: don't + V."),
 M("___ your sister live in Hanoi?",["Do","Does","Is"],1,"“your sister” là ngôi thứ ba số ít nên hỏi bằng Does."),
 M("The train ___ at 6:30 every morning.",["leave","leaves","is leave"],1,"Lịch trình cố định dùng hiện tại đơn. “The train” số ít nên thêm -s."),
 F("She don't like spicy food.","She doesn't like spicy food.","Với she/he/it, phủ định dùng doesn't."),
 F("Does he works on Saturdays?","Does he work on Saturdays?","Sau “does”, động từ trở về nguyên mẫu, không thêm -s nữa."),
 O("What time do you usually get up?","Từ hỏi + do + chủ ngữ + trạng từ tần suất + động từ."),
 O("My husband doesn't drink coffee.","doesn't + động từ nguyên mẫu.")
],
"present-continuous":[
 M("Be quiet! The baby ___.",["sleeps","is sleeping","sleep"],1,"Việc đang diễn ra ngay lúc nói: is sleeping."),
 M("I ___ a report right now. Can I call you back?",["write","am writing","writes"],1,"“right now” là dấu hiệu của hiện tại tiếp diễn: am writing."),
 M("Look! It ___ outside.",["rains","is raining","rain"],1,"“Look!” cho thấy việc đang xảy ra trước mắt: is raining."),
 M("What ___ you doing at the moment?",["are","do","is"],0,"Hỏi việc đang làm: What are you doing?"),
 F("She is work from home today.","She is working from home today.","Hiện tại tiếp diễn cần am/is/are + V-ing."),
 F("I am knowing the answer.","I know the answer.","“know” là động từ chỉ trạng thái, không dùng ở thì tiếp diễn."),
 O("We are waiting for a taxi outside.","are + waiting: đang chờ."),
 O("Are you listening to me?","Câu hỏi: đưa are lên trước chủ ngữ.")
],
"past-simple":[
 M("I ___ to Phu Quoc last summer.",["go","went","gone"],1,"“last summer” là quá khứ. go → went."),
 M("We ___ the film yesterday. It was boring.",["didn't like","didn't liked","not liked"],0,"Phủ định quá khứ: didn't + động từ nguyên mẫu."),
 M("___ you finish the report last night?",["Did","Do","Were"],0,"Câu hỏi quá khứ với động từ thường: Did + S + V?"),
 M("She ___ me a message an hour ago.",["send","sent","sended"],1,"send → sent (bất quy tắc)."),
 F("I didn't went to work yesterday.","I didn't go to work yesterday.","Sau “didn't” dùng động từ nguyên mẫu: go."),
 F("We buyed a new sofa last week.","We bought a new sofa last week.","buy → bought (bất quy tắc)."),
 O("Where did you go last weekend?","Từ hỏi + did + chủ ngữ + V nguyên mẫu."),
 O("The meeting ended at five o'clock.","Động từ có quy tắc thêm -ed: ended.")
],
"past-continuous":[
 M("I ___ dinner when you called.",["cooked","was cooking","am cooking"],1,"Việc đang diễn ra (nấu ăn) thì bị việc khác xen vào (gọi điện): was cooking."),
 M("What ___ you doing at 8 p.m. last night?",["were","did","are"],0,"Hỏi việc đang làm tại một thời điểm trong quá khứ: were you doing."),
 M("She was driving when her phone ___.",["rang","was ringing","rings"],0,"Hành động ngắn xen vào dùng quá khứ đơn: rang."),
 M("I ___ for the bus when it started to rain.",["waited","was waiting","wait"],1,"Việc đang diễn ra thì trời bắt đầu mưa: was waiting."),
 F("When I arrived, they were have lunch.","When I arrived, they were having lunch.","Quá khứ tiếp diễn: was/were + V-ing."),
 F("I was walking home when I was seeing an accident.","I was walking home when I saw an accident.","Hành động ngắn xen vào dùng quá khứ đơn. “see” cũng thường không dùng tiếp diễn."),
 O("What were you doing when the power went out?","Quá khứ tiếp diễn cho việc đang làm, quá khứ đơn cho việc xen vào."),
 O("She was talking on the phone when I came in.","was talking (đang nói) · came in (bước vào).",["When I came in she was talking on the phone."])
],
"present-perfect":[
 M("I ___ to Japan twice.",["have been","went","was"],0,"Kể trải nghiệm, không nói thời điểm cụ thể: have been."),
 M("She has worked here ___ 2019.",["for","since","from"],1,"since + mốc thời gian (2019), for + khoảng thời gian."),
 M("Have you finished the report ___?",["yet","already","since"],0,"“yet” dùng ở cuối câu hỏi và câu phủ định."),
 M("We ___ each other for ten years.",["know","have known","knew"],1,"Việc bắt đầu trong quá khứ và vẫn kéo dài đến nay: have known."),
 F("I have seen that film last week.","I saw that film last week.","Có mốc thời gian quá khứ cụ thể (last week) thì dùng quá khứ đơn."),
 F("She has lived in Saigon since three years.","She has lived in Saigon for three years.","“three years” là khoảng thời gian nên dùng for.",["She has lived in Saigon since three years ago."]),
 O("Have you ever eaten durian?","Hỏi trải nghiệm: Have you ever + V3?"),
 O("I have just sent you the email.","just đứng giữa have và V3.")
],
"present-perfect-cont":[
 M("I ___ for you for forty minutes! Where are you?",["have been waiting","am waiting","waited"],0,"Việc kéo dài từ trước đến giờ và vẫn đang tiếp diễn: have been waiting."),
 M("Your eyes are red. ___ you been crying?",["Have","Has","Did"],0,"Dấu hiệu ở hiện tại (mắt đỏ) do một việc vừa kéo dài: Have you been crying?"),
 M("How long ___ learning English?",["have you been","are you","did you"],0,"Hỏi khoảng thời gian đến hiện tại: How long have you been + V-ing?"),
 M("It ___ raining since this morning.",["has been","is","was"],0,"“since this morning” + vẫn còn mưa: has been raining."),
 F("I am studying English since 2022.","I have been studying English since 2022.","Có “since” thì không dùng hiện tại tiếp diễn, phải dùng have been + V-ing."),
 F("She has been knowing him for years.","She has known him for years.","“know” là động từ trạng thái, không dùng dạng tiếp diễn."),
 O("We have been looking for a new apartment.","have been + V-ing: đã và đang tìm."),
 O("How long have you been working here?","How long + have + S + been + V-ing?")
],
"past-perfect":[
 M("When we got to the station, the train ___.",["already left","had already left","has already left"],1,"Tàu rời đi TRƯỚC khi chúng tôi đến: had already left."),
 M("I ___ never seen snow before I went to Korea.",["have","had","was"],1,"Trải nghiệm tính đến một thời điểm trong quá khứ: had never seen."),
 M("By the time I arrived, the meeting ___.",["had finished","finished","has finished"],0,"“By the time” + quá khứ thì việc xảy ra trước dùng quá khứ hoàn thành."),
 M("She was nervous because she ___ on a plane before.",["hadn't been","didn't be","hasn't been"],0,"Trước thời điểm đó cô ấy chưa từng đi máy bay: hadn't been."),
 F("After he has finished his work, he went home.","After he had finished his work, he went home.","Việc xảy ra trước một việc khác trong quá khứ dùng had + V3."),
 F("I didn't recognise her because she had change a lot.","I didn't recognise her because she had changed a lot.","Quá khứ hoàn thành: had + V3 (changed)."),
 O("They had already eaten when I arrived.","Việc ăn xong xảy ra trước khi tôi đến.",["When I arrived they had already eaten."]),
 O("Had you met him before the interview?","Câu hỏi: Had + S + V3?")
],
"past-perfect-cont":[
 M("Her eyes were red because she ___.",["had been crying","has been crying","cried"],0,"Nguyên nhân kéo dài trước một thời điểm trong quá khứ: had been crying."),
 M("We ___ for two hours when the bus finally came.",["had been waiting","have been waiting","were waiting"],0,"Nhấn mạnh việc chờ kéo dài hai tiếng trước khi xe đến: had been waiting."),
 M("He was exhausted. He ___ all night on the project.",["had been working","has been working","is working"],0,"Câu chuyện ở quá khứ (was exhausted), việc kéo dài trước đó: had been working."),
 M("How long ___ been living there before you moved?",["had you","have you","did you"],0,"Khoảng thời gian trước một mốc quá khứ: How long had you been…?"),
 F("The ground was wet because it has been raining.","The ground was wet because it had been raining.","Mốc là quá khứ (was wet) nên dùng had been, không dùng has been."),
 F("She had been know him for years before they married.","She had known him for years before they married.","“know” không dùng dạng tiếp diễn, nên dùng quá khứ hoàn thành: had known."),
 O("I had been working there for five years before I quit.","had been + V-ing + for + khoảng thời gian."),
 O("They had been arguing before the guests arrived.","Việc cãi nhau kéo dài trước khi khách đến.")
],
"future-will":[
 M("It's cold. I ___ close the window.",["will","am","going"],0,"Quyết định ngay lúc nói dùng will."),
 M("Don't worry, I ___ tell anyone.",["won't","don't","am not"],0,"Lời hứa ở dạng phủ định: won't = will not."),
 M("___ you help me with these bags?",["Will","Do","Are"],0,"Nhờ vả: Will you + V?"),
 M("I think it ___ rain later.",["will","is","does"],0,"Dự đoán theo ý kiến cá nhân (I think) dùng will."),
 F("I will to call you tomorrow.","I will call you tomorrow.","Sau will là động từ nguyên mẫu, không có “to”."),
 F("She will comes back next week.","She will come back next week.","Sau will động từ không thêm -s."),
 O("I will send you the details tonight.","will + V nguyên mẫu."),
 O("Will you be at the office tomorrow?","Câu hỏi: Will + S + V?")
],
"future-forms":[
 M("Look at those dark clouds! It ___ rain.",["is going to","will","rains"],0,"Có dấu hiệu rõ ràng ngay trước mắt (mây đen) thì dùng be going to."),
 M("I ___ my dentist at 3 p.m. tomorrow. It's booked.",["am seeing","see","will see"],0,"Lịch hẹn đã sắp xếp xong dùng hiện tại tiếp diễn."),
 M("Our flight ___ at 7:15 tomorrow morning.",["leaves","leave","is leave"],0,"Lịch trình tàu xe, máy bay dùng hiện tại đơn: leaves."),
 M("We've decided. We ___ buy a new car next year.",["are going to","will be","going to"],0,"Dự định đã quyết từ trước: be going to."),
 F("I going to visit my parents this weekend.","I am going to visit my parents this weekend.","Thiếu “am”: be going to + V."),
 F("Next month I am go to start a new job.","Next month I am going to start a new job.","Cấu trúc đúng là am going to, không phải am go to."),
 O("What are you doing this weekend?","Hỏi kế hoạch đã sắp xếp: hiện tại tiếp diễn."),
 O("We are going to move to a bigger apartment.","be going to + V: dự định.")
],
"future-continuous":[
 M("This time tomorrow, I ___ on a beach in Nha Trang.",["will be lying","will lie","lie"],0,"Việc sẽ đang diễn ra tại một thời điểm trong tương lai: will be + V-ing."),
 M("Don't call at 8 p.m. We ___ dinner then.",["will be having","will have","have"],0,"Lúc 8 giờ chúng tôi sẽ đang ăn tối: will be having."),
 M("___ you be using the car tonight?",["Will","Are","Do"],0,"Hỏi lịch sự về kế hoạch: Will you be + V-ing?"),
 M("At 10 a.m. tomorrow, she ___ her presentation.",["will be giving","gives","will gives"],0,"Đang diễn ra tại 10 giờ sáng mai: will be giving."),
 F("At 9 tonight I will be watch the football match.","At 9 tonight I will be watching the football match.","Tương lai tiếp diễn: will be + V-ing."),
 F("This time next week we will travelling in Thailand.","This time next week we will be travelling in Thailand.","Thiếu “be”: will be + V-ing.",["This time next week we will be traveling in Thailand."]),
 O("I will be working from home all next week.","will be + V-ing: việc kéo dài trong tương lai."),
 O("What will you be doing at this time tomorrow?","Câu hỏi: What will you be doing…?")
],
"future-perfect":[
 M("By next year, I ___ my degree.",["will have finished","will finish","finish"],0,"“By + mốc tương lai”: việc sẽ xong trước mốc đó, dùng will have + V3."),
 M("By the time you arrive, we ___ dinner.",["will have eaten","have eaten","ate"],0,"Trước khi bạn đến, bữa tối đã xong: will have eaten."),
 M("She ___ the report by Friday.",["will have completed","completes","has completed"],0,"“by Friday” là mốc tương lai: will have completed."),
 M("By 2030, the city ___ a new metro line.",["will have built","builds","has built"],0,"Đến năm 2030 việc xây dựng sẽ hoàn tất: will have built."),
 F("By the end of this month, I will have save enough money.","By the end of this month, I will have saved enough money.","Sau will have là V3: saved."),
 F("By the time we get there, the show will has started.","By the time we get there, the show will have started.","Sau will luôn là have, không dùng has."),
 O("They will have finished the project by June.","will have + V3 + by + mốc thời gian.",["By June they will have finished the project."]),
 O("Will you have left by eight o'clock?","Câu hỏi: Will + S + have + V3?")
],
"future-perfect-cont":[
 M("By next month, I ___ here for ten years.",["will have been working","will be working","have worked"],0,"Đến mốc tương lai, việc đã kéo dài một khoảng thời gian: will have been + V-ing."),
 M("By 6 p.m., we ___ for eight hours.",["will have been driving","will drive","are driving"],0,"Tính đến 6 giờ chiều, việc lái xe đã kéo dài 8 tiếng."),
 M("In June, she ___ English for two years.",["will have been learning","will learn","learns"],0,"Đến tháng Sáu là tròn hai năm học: will have been learning."),
 M("How long ___ been living in Hanoi by the end of this year?",["will you have","will you","have you"],0,"Câu hỏi: How long will you have been + V-ing?"),
 F("By December, he will have been teach here for five years.","By December, he will have been teaching here for five years.","Sau been cần V-ing: teaching."),
 F("By noon, they will been waiting for three hours.","By noon, they will have been waiting for three hours.","Thiếu “have”: will have been + V-ing."),
 O("By next summer we will have been living here for a decade.","will have been + V-ing + for + khoảng thời gian.",["We will have been living here for a decade by next summer."]),
 O("She will have been travelling for twelve hours by then.","Nhấn mạnh độ dài của chuyến đi tính đến lúc đó.",["By then she will have been travelling for twelve hours."])
],
"used-to":[
 M("I ___ live in Hue when I was a child.",["used to","am used to","use to"],0,"Thói quen, trạng thái trong quá khứ nay không còn: used to + V."),
 M("She is used to ___ up early.",["get","getting","got"],1,"be used to + V-ing: đã quen với việc gì."),
 M("At first the traffic scared me, but I soon got used to ___ in it.",["drive","driving","drove"],1,"get used to + V-ing: dần quen với."),
 M("Did you ___ play football at school?",["use to","used to","using to"],0,"Sau “did” dùng use to (bỏ -d)."),
 F("I am used to work late at night.","I am used to working late at night.","be used to + V-ing, không phải động từ nguyên mẫu."),
 F("We didn't used to have a car.","We didn't use to have a car.","Sau didn't viết “use to”, không có -d."),
 O("He used to smoke, but he quit last year.","used to + V: trước đây có, giờ thì không."),
 O("I am not used to spicy food.","be used to + danh từ: quen với.")
],
/* ───────── ĐỘNG TỪ KHUYẾT THIẾU ───────── */
"can-could":[
 M("___ you speak Korean?",["Can","Do","Are"],0,"Hỏi về khả năng: Can you + V?"),
 M("When I was five, I ___ swim.",["could","can","can't to"],0,"Khả năng trong quá khứ dùng could."),
 M("___ you send me the file again, please?",["Could","Must","Should"],0,"Yêu cầu lịch sự: Could you…, please?"),
 M("Sorry, I ___ come to the party tonight.",["can't","couldn't to","don't can"],0,"Từ chối, không thể làm: can't + V."),
 F("She can speaks three languages.","She can speak three languages.","Sau can động từ giữ nguyên mẫu, không thêm -s."),
 F("I can to drive a car.","I can drive a car.","Sau can không có “to”."),
 O("Could you speak more slowly, please?","Yêu cầu lịch sự với Could you…?",["Could you please speak more slowly?"]),
 O("I couldn't find my passport this morning.","couldn't + V: không thể làm được trong quá khứ.")
],
"may-might":[
 M("Take an umbrella. It ___ rain this afternoon.",["might","must","can"],0,"Khả năng có thể xảy ra, không chắc chắn: might."),
 M("___ I use your phone, please?",["May","Might","Must"],0,"Xin phép một cách trang trọng: May I…?"),
 M("I'm not sure. He ___ be in a meeting.",["may","must","should"],0,"“I'm not sure” cho thấy chỉ là phỏng đoán: may."),
 M("We might ___ late because of the traffic.",["be","to be","being"],0,"Sau might là động từ nguyên mẫu: be."),
 F("She might comes to the party.","She might come to the party.","Sau might động từ không thêm -s."),
 F("I may to change my job next year.","I may change my job next year.","Sau may không có “to”."),
 O("We might go to Da Lat this weekend.","might + V: có lẽ sẽ."),
 O("May I sit here?","Xin phép lịch sự: May I + V?")
],
"must-have-to":[
 M("You ___ smoke inside the airport. It's forbidden.",["mustn't","don't have to","needn't"],0,"Bị cấm thì dùng mustn't. “don't have to” chỉ có nghĩa là không cần."),
 M("Tomorrow is Sunday, so I ___ get up early.",["don't have to","mustn't","haven't"],0,"Không cần phải làm: don't have to."),
 M("All passengers ___ show their passports at check-in.",["have to","has to","must to"],0,"Quy định bên ngoài, chủ ngữ số nhiều: have to."),
 M("She ___ wear a uniform at work. It's the company rule.",["has to","have to","must to"],0,"Quy định của công ty, chủ ngữ “she”: has to."),
 F("I must to finish this report today.","I must finish this report today.","Sau must không có “to”."),
 F("He have to work on Saturdays.","He has to work on Saturdays.","Với he/she/it dùng has to."),
 O("Do you have to wear a suit at work?","Câu hỏi với have to dùng do/does."),
 O("You mustn't use your phone while driving.","mustn't: cấm, không được làm.")
],
"should":[
 M("You look tired. You ___ go to bed earlier.",["should","shouldn't","mustn't"],0,"Đưa ra lời khuyên: should + V."),
 M("You ___ eat so much fast food. It's bad for you.",["shouldn't","should","ought"],0,"Khuyên không nên làm: shouldn't."),
 M("You ought ___ apologise to her.",["to","—","for"],0,"Cấu trúc là ought to + V."),
 M("___ I bring anything to the party?",["Should","Ought","Must to"],0,"Hỏi xin lời khuyên: Should I…?"),
 F("You should to see a doctor.","You should see a doctor.","Sau should không có “to”."),
 F("He shoulds take a break.","He should take a break.","should không bao giờ thêm -s."),
 O("What should I wear to the interview?","Hỏi lời khuyên: What should I + V?"),
 O("You ought to save some money every month.","ought to + V = should + V.")
],
"modal-perfect":[
 M("The street is wet. It ___ rained last night.",["must have","can't have","should"],0,"Suy luận gần như chắc chắn về quá khứ: must have + V3."),
 M("She ___ seen me. She walked right past me without saying hello.",["can't have","must have","should have"],0,"Gần như chắc chắn là KHÔNG: can't have + V3."),
 M("I failed the test. I ___ studied harder.",["should have","must have","can't have"],0,"Tiếc nuối việc lẽ ra nên làm: should have + V3."),
 M("He isn't answering. He ___ gone to bed early.",["might have","should have","can't have"],0,"Phỏng đoán không chắc chắn: might have + V3."),
 F("You should have tell me about the problem.","You should have told me about the problem.","Sau should have là V3: told."),
 F("They must had left already. The lights are off.","They must have left already. The lights are off.","Sau must luôn là have + V3, không dùng had."),
 O("We should have booked the tickets earlier.","should have + V3: lẽ ra nên làm nhưng đã không làm."),
 O("She might have missed the bus.","might have + V3: có lẽ đã.")
],
/* ───────── SO SÁNH ───────── */
"comparative":[
 M("Hanoi is ___ than Da Lat in summer.",["hotter","more hot","hoter"],0,"Tính từ ngắn kết thúc bằng phụ âm, nguyên âm, phụ âm thì gấp đôi phụ âm: hot → hotter."),
 M("This laptop is ___ than my old one.",["more expensive","expensiver","most expensive"],0,"Tính từ dài dùng more + tính từ + than."),
 M("My English is ___ than last year.",["better","gooder","more good"],0,"good → better (bất quy tắc)."),
 M("The second hotel was ___ from the beach than the first one.",["farther","farer","more far"],0,"far → farther/further (bất quy tắc)."),
 F("Bangkok is more bigger than Phnom Penh.","Bangkok is bigger than Phnom Penh.","Không dùng more cùng với đuôi -er."),
 F("Today is more cold than yesterday.","Today is colder than yesterday.","Tính từ ngắn thêm -er: colder."),
 O("Travelling by train is cheaper than flying.","Tính từ ngắn + -er + than.",["Flying is cheaper than travelling by train."]),
 O("Your idea is more interesting than mine.","more + tính từ dài + than.")
],
"superlative":[
 M("This is ___ restaurant in town.",["the best","the goodest","better"],0,"good → the best."),
 M("Ha Long Bay is one of the ___ places in Vietnam.",["most beautiful","beautifulest","more beautiful"],0,"Tính từ dài: the most + tính từ."),
 M("That was ___ day of my life.",["the worst","the baddest","worse"],0,"bad → the worst."),
 M("Who is the ___ person in your family?",["tallest","most tall","taller"],0,"Tính từ ngắn: the + tính từ + -est."),
 F("Mount Everest is the higher mountain in the world.","Mount Everest is the highest mountain in the world.","So sánh với tất cả (in the world) thì dùng so sánh nhất: the highest."),
 F("She is the most smartest student in the class.","She is the smartest student in the class.","Không dùng most cùng với đuôi -est."),
 O("What is the most popular dish in your city?","the most + tính từ dài + danh từ."),
 O("This is the cheapest flight to Singapore.","the + tính từ ngắn + -est.")
],
"as-as":[
 M("My phone is ___ yours.",["as good as","as better as","so good than"],0,"So sánh bằng: as + tính từ nguyên dạng + as."),
 M("The bus isn't as fast ___ the train.",["as","than","like"],0,"not as … as: không bằng."),
 M("The more you practise, the ___ you get.",["better","good","best"],0,"Càng… càng…: the + so sánh hơn, the + so sánh hơn."),
 M("Life in the city is getting ___.",["more and more expensive","expensiver and expensiver","most and most expensive"],0,"Ngày càng (tính từ dài): more and more + tính từ."),
 F("This hotel is as expensive than the other one.","This hotel is as expensive as the other one.","So sánh bằng dùng as … as, không dùng than."),
 F("The more I read, the most I learn.","The more I read, the more I learn.","Cả hai vế đều dùng so sánh hơn: the more."),
 O("My salary is not as high as yours.","not as + tính từ + as."),
 O("The sooner we leave, the better.","the + so sánh hơn, the + so sánh hơn.")
],
/* ───────── DANH ĐỘNG TỪ & NGUYÊN MẪU ───────── */
"gerund-inf":[
 M("I enjoy ___ to music on the way to work.",["listening","to listen","listen"],0,"enjoy + V-ing."),
 M("We decided ___ a new car.",["to buy","buying","buy"],0,"decide + to V."),
 M("Would you mind ___ the window?",["opening","to open","open"],0,"mind + V-ing."),
 M("She hopes ___ abroad next year.",["to study","studying","study"],0,"hope + to V."),
 F("I'm thinking about change my job.","I'm thinking about changing my job.","Sau giới từ “about” dùng V-ing."),
 F("He agreed helping us with the move.","He agreed to help us with the move.","agree + to V."),
 O("I want to improve my English this year.","want + to V.",["This year I want to improve my English."]),
 O("She finished writing the report at midnight.","finish + V-ing.")
],
"gerund-inf-meaning":[
 M("I stopped ___ two years ago. Now I'm healthier.",["smoking","to smoke"],0,"stop + V-ing: bỏ hẳn việc đó."),
 M("On the way home, we stopped ___ some fruit.",["to buy","buying"],0,"stop + to V: dừng lại để làm việc khác."),
 M("Remember ___ the door when you leave.",["to lock","locking"],0,"remember + to V: nhớ phải làm (việc chưa làm)."),
 M("I'll never forget ___ the sea for the first time.",["seeing","to see"],0,"forget + V-ing: quên một việc đã làm, đã trải qua."),
 F("I regret to tell him my secret. It was a big mistake.","I regret telling him my secret. It was a big mistake.","regret + V-ing: hối hận vì đã làm. “regret to V” dùng để thông báo tin xấu."),
 F("Did you remember buying milk? The fridge is empty.","Did you remember to buy milk? The fridge is empty.","Nhớ làm một việc cần làm thì dùng remember + to V."),
 O("Try restarting the computer if it freezes.","try + V-ing: thử làm xem sao."),
 O("I forgot to send the invoice yesterday.","forget + to V: quên không làm.")
],
/* ───────── CÂU ĐIỀU KIỆN ───────── */
"cond-0":[
 M("If you heat ice, it ___.",["melts","will melts","melted"],0,"Sự thật hiển nhiên: hai vế đều ở hiện tại đơn."),
 M("If I ___ coffee after 4 p.m., I can't sleep.",["drink","will drink","drank"],0,"Thói quen, quy luật của bản thân: If + hiện tại đơn."),
 M("Plants die if they ___ get water.",["don't","won't","didn't"],0,"Quy luật tự nhiên: hiện tại đơn ở cả hai vế."),
 M("If you press this button, the machine ___.",["stops","stopped","stopping"],0,"Cách máy móc hoạt động: hiện tại đơn."),
 F("If it rains, the streets in Saigon flooded.","If it rains, the streets in Saigon flood.","Câu điều kiện loại 0: cả hai vế dùng hiện tại đơn.",["If it rains, the streets in Saigon get flooded.","If it rains, the streets in Saigon are flooded."]),
 F("If you mixes red and blue, you get purple.","If you mix red and blue, you get purple.","Chủ ngữ “you” không thêm -s: mix."),
 O("If I am stressed, I eat a lot of chocolate.","If + hiện tại đơn, hiện tại đơn.",["I eat a lot of chocolate if I am stressed."]),
 O("Water boils if you heat it to 100 degrees.","Sự thật khoa học: hiện tại đơn.",["If you heat it to 100 degrees water boils."])
],
"cond-1":[
 M("If it rains tomorrow, we ___ at home.",["will stay","stay","would stay"],0,"Điều kiện có thể xảy ra trong tương lai: If + hiện tại đơn, will + V."),
 M("If you ___ now, you will catch the train.",["leave","will leave","left"],0,"Vế if dùng hiện tại đơn, không dùng will."),
 M("She won't pass the exam unless she ___ harder.",["studies","will study","studied"],0,"unless = if not, theo sau là hiện tại đơn."),
 M("What will you do if the flight ___ cancelled?",["is","will be","was"],0,"Vế if dùng hiện tại đơn: is cancelled."),
 F("If I will see him, I will tell him.","If I see him, I will tell him.","Không dùng will trong vế if."),
 F("If you don't hurry, you miss the bus.","If you don't hurry, you will miss the bus.","Vế chính của câu điều kiện loại 1 dùng will + V."),
 O("If you need help, call me.","If + hiện tại đơn, câu mệnh lệnh.",["Call me if you need help."]),
 O("We will be late if we don't leave now.","will + V … if + hiện tại đơn.",["If we don't leave now we will be late."])
],
"cond-2":[
 M("If I ___ more money, I would travel around the world.",["had","have","would have"],0,"Giả định không có thật ở hiện tại: If + quá khứ đơn."),
 M("If I were you, I ___ take that job.",["would","will","am"],0,"Lời khuyên: If I were you, I would + V."),
 M("What would you do if you ___ the lottery?",["won","win","would win"],0,"Vế if dùng quá khứ đơn: won."),
 M("If she lived closer, we ___ each other more often.",["would see","will see","saw"],0,"Vế chính dùng would + V."),
 F("If I was you, I would apologise.","If I were you, I would apologise.","Trong câu “If I … you”, dạng chuẩn là “were” cho mọi ngôi.",["If I were you, I would apologize."]),
 F("If I would have time, I would learn to play the piano.","If I had time, I would learn to play the piano.","Không dùng would trong vế if; dùng quá khứ đơn: had."),
 O("If I had a car, I would drive to work.","If + quá khứ đơn, would + V.",["I would drive to work if I had a car."]),
 O("What would you do if you lost your passport?","Hỏi về tình huống giả định.")
],
"cond-3":[
 M("If I had known about the traffic, I ___ earlier.",["would have left","would leave","will leave"],0,"Giả định ngược quá khứ: would have + V3."),
 M("If we ___ the bus, we wouldn't have been late.",["hadn't missed","didn't miss","haven't missed"],0,"Vế if loại 3: had (not) + V3."),
 M("She would have passed if she ___ harder.",["had studied","studied","has studied"],0,"Vế if loại 3: had + V3."),
 M("If you had told me, I ___ you.",["would have helped","would help","had helped"],0,"Vế chính loại 3: would have + V3."),
 F("If I would have seen you, I would have said hello.","If I had seen you, I would have said hello.","Không dùng would have trong vế if; dùng had + V3."),
 F("If they had left earlier, they would catch the flight.","If they had left earlier, they would have caught the flight.","Việc đã qua: would have + V3 (caught)."),
 O("If I had studied harder, I would have passed.","If + had + V3, would have + V3.",["I would have passed if I had studied harder."]),
 O("We would have won if we had played better.","would have + V3 … if + had + V3.",["If we had played better we would have won."])
],
"cond-mixed":[
 M("If I had taken that job, I ___ in Singapore now.",["would be living","would have lived","will live"],0,"Quá khứ khác đi thì hiện tại (now) cũng khác: would + V."),
 M("If she ___ so shy, she would have spoken at the meeting.",["weren't","hadn't been","isn't"],0,"Tính cách ở hiện tại ảnh hưởng đến việc trong quá khứ: If + quá khứ đơn, would have + V3."),
 M("If I hadn't missed the flight, I ___ in Paris now.",["would be","would have been","am"],0,"Có “now” nên vế chính dùng would + V."),
 M("If he ___ the map, we wouldn't be lost now.",["had checked","checked","checks"],0,"Việc trong quá khứ (không xem bản đồ) dẫn đến kết quả hiện tại: had + V3."),
 F("If I had saved more money, I would had a house now.","If I had saved more money, I would have a house now.","Kết quả ở hiện tại: would + V nguyên mẫu (have)."),
 F("If I hadn't stayed up so late, I wouldn't have been so tired now.","If I hadn't stayed up so late, I wouldn't be so tired now.","Có “now” thì vế chính nói về hiện tại: wouldn't be."),
 O("If I had studied medicine, I would be a doctor now.","Quá khứ (had studied) → hiện tại (would be).",["I would be a doctor now if I had studied medicine."]),
 O("If she were more careful, she wouldn't have made that mistake.","Hiện tại (were) → quá khứ (wouldn't have made).",["She wouldn't have made that mistake if she were more careful."])
],
/* ───────── BỊ ĐỘNG ───────── */
"passive-basic":[
 M("English ___ in many countries.",["is spoken","speaks","is speaking"],0,"Ngôn ngữ được nói: bị động hiện tại is + V3."),
 M("This bridge ___ in 2015.",["was built","built","is built"],0,"Cây cầu được xây năm 2015: was + V3."),
 M("The mail ___ every morning.",["is delivered","delivered","delivers"],0,"Thư được giao mỗi sáng: is + V3."),
 M("My wallet ___ on the bus yesterday.",["was stolen","stole","is stolen"],0,"Ví bị lấy cắp hôm qua: was + V3."),
 F("The report was write by our manager.","The report was written by our manager.","Bị động: be + V3 (written)."),
 F("Coffee is grow in the Central Highlands.","Coffee is grown in the Central Highlands.","Bị động: is + V3 (grown)."),
 O("The meeting was cancelled because of the storm.","was + V3: bị hủy.",["Because of the storm the meeting was cancelled."]),
 O("These phones are made in Vietnam.","are + V3: được sản xuất.")
],
"passive-all":[
 M("The road ___ at the moment, so take another route.",["is being repaired","is repaired","repairs"],0,"Đang được sửa ngay lúc này: is being + V3."),
 M("Your order ___ shipped. It will arrive tomorrow.",["has been","has","have been"],0,"Đơn hàng vừa được gửi đi: has been + V3."),
 M("The new airport ___ by 2027.",["will be finished","will finish","is finishing"],0,"Bị động tương lai: will be + V3."),
 M("The documents must ___ before Friday.",["be signed","signed","sign"],0,"Bị động với modal: must be + V3."),
 F("The project has been finish on time.","The project has been finished on time.","Bị động hiện tại hoàn thành: has been + V3."),
 F("The house was being paint when we arrived.","The house was being painted when we arrived.","Bị động quá khứ tiếp diễn: was being + V3."),
 O("The results will be announced next week.","will be + V3.",["Next week the results will be announced."]),
 O("This problem should be solved immediately.","should be + V3.")
],
/* ───────── CÂU TƯỜNG THUẬT ───────── */
"reported-statements":[
 M("She said that she ___ tired.",["was","were","be"],0,"Tường thuật lùi thì: is → was."),
 M("He said he ___ call me the next day.",["would","will","can"],0,"will → would khi tường thuật."),
 M("Tom told me he ___ the film before.",["had seen","has saw","sees"],0,"Hiện tại hoàn thành → quá khứ hoàn thành: had seen."),
 M("He ___ me that he was leaving the company.",["told","said","spoke"],0,"tell + người nghe + that…; say không đi trực tiếp với người nghe."),
 F("She said me that she was hungry.","She told me that she was hungry.","say không đi trực tiếp với tân ngữ chỉ người; dùng told me.",["She said that she was hungry.","She said to me that she was hungry."]),
 F("He said that he will come back later.","He said that he would come back later.","Lùi thì: will → would."),
 O("She said that she was working from home.","said that + mệnh đề đã lùi thì."),
 O("He told me he had lost his keys.","told + người + mệnh đề lùi thì.")
],
"reported-questions":[
 M("She asked me where I ___.",["lived","did I live","do I live"],0,"Câu hỏi tường thuật không đảo ngữ: where + S + V."),
 M("He asked ___ I had a reservation.",["if","that","what"],0,"Câu hỏi Yes/No tường thuật dùng if hoặc whether."),
 M("The doctor told me ___ smoke.",["not to","don't","to not"],0,"Mệnh lệnh phủ định: told + O + not to V."),
 M("My boss asked me ___ the report by Monday.",["to finish","finish","finishing"],0,"Yêu cầu: asked + O + to V."),
 F("She asked me what time was it.","She asked me what time it was.","Câu hỏi tường thuật giữ trật tự câu kể: it was."),
 F("He asked me did I like the food.","He asked me if I liked the food.","Tường thuật câu hỏi Yes/No dùng if/whether + S + V lùi thì.",["He asked me whether I liked the food."]),
 O("The receptionist asked us how long we would stay.","asked + từ hỏi + S + V (không đảo ngữ)."),
 O("She told me not to worry.","told + O + not to V.")
],
/* ───────── MỆNH ĐỀ QUAN HỆ ───────── */
"relative-defining":[
 M("The woman ___ lives next door is a nurse.",["who","which","whose"],0,"Thay cho người: who."),
 M("This is the hotel ___ we stayed last year.",["where","which","who"],0,"Nơi chốn, theo sau là mệnh đề đầy đủ: where."),
 M("I lost the book ___ you gave me.",["that","who","where"],0,"Thay cho vật: that/which."),
 M("That's the man ___ car was stolen.",["whose","who","which"],0,"Sở hữu (xe của ông ấy): whose."),
 F("The phone who I bought last week is broken.","The phone that I bought last week is broken.","Thay cho vật dùng that/which, không dùng who.",["The phone which I bought last week is broken.","The phone I bought last week is broken."]),
 F("The colleague which helped me is from Hue.","The colleague who helped me is from Hue.","Thay cho người dùng who/that.",["The colleague that helped me is from Hue."]),
 O("Do you know the restaurant where we had lunch?","where + mệnh đề chỉ nơi chốn."),
 O("The people who work here are very friendly.","who thay cho “the people”.")
],
"relative-nondefining":[
 M("My brother, ___ lives in Australia, is a chef.",["who","that","which"],0,"Mệnh đề có dấu phẩy không dùng that. Thay cho người: who."),
 M("Da Nang, ___ is in central Vietnam, has beautiful beaches.",["which","that","where"],0,"Thay cho Da Nang làm chủ ngữ của mệnh đề: which. Có dấu phẩy nên không dùng that."),
 M("Mr Tuan, ___ son is my classmate, is a doctor.",["whose","who","that"],0,"Sở hữu (con trai của ông ấy): whose."),
 M("We visited Hoi An, ___ we bought some lanterns.",["where","which","that"],0,"Nơi chốn và theo sau là mệnh đề đầy đủ: where."),
 F("My laptop, that I bought last year, is already slow.","My laptop, which I bought last year, is already slow.","Mệnh đề không xác định (có dấu phẩy) không dùng that."),
 F("My mother, who she is 60, still works every day.","My mother, who is 60, still works every day.","who đã làm chủ ngữ, không thêm “she”."),
 O("Hue, which was the old capital, is famous for its food.","which + thông tin thêm, đặt giữa hai dấu phẩy.",["Hue, which is famous for its food, was the old capital."]),
 O("My boss, who is from Australia, speaks Vietnamese well.","who + thông tin thêm về người.",["My boss, who speaks Vietnamese well, is from Australia."])
],
"question-tags":[
 M("You're from Hanoi, ___?",["aren't you","are you","don't you"],0,"Câu khẳng định với are → đuôi phủ định aren't you."),
 M("She doesn't eat meat, ___?",["does she","doesn't she","is she"],0,"Câu phủ định → đuôi khẳng định does she."),
 M("They went to the meeting, ___?",["didn't they","weren't they","don't they"],0,"Quá khứ đơn khẳng định → đuôi didn't they."),
 M("I'm late, ___?",["aren't I","am not I","isn't I"],0,"Trường hợp đặc biệt: I am → aren't I."),
 F("You have finished the report, didn't you?","You have finished the report, haven't you?","Trợ động từ là have → đuôi haven't you."),
 F("He can swim, can he?","He can swim, can't he?","Câu khẳng định → đuôi phủ định can't he."),
 O("It's a beautiful day, isn't it?","Câu khẳng định với is → đuôi isn't it."),
 O("You won't tell anyone, will you?","Câu phủ định won't → đuôi will you.")
],
/* ───────── CẤU TẠO TỪ ───────── */
"prefixes":[
 M("The instructions were ___. Nobody understood them.",["unclear","disclear","misclear"],0,"un- = không: unclear (không rõ ràng)."),
 M("I ___ the address and went to the wrong building.",["misread","unread","overread"],0,"mis- = làm sai: misread (đọc nhầm)."),
 M("This printer doesn't work. Please ___ it.",["restart","unstart","misstart"],0,"re- = làm lại: restart."),
 M("Don't ___ the rice or it will be too soft.",["overcook","miscook","uncook"],0,"over- = quá mức: overcook (nấu quá kỹ)."),
 F("It is unpossible to finish this today.","It is impossible to finish this today.","Trước p dùng im-: impossible."),
 F("I unagree with your opinion.","I disagree with your opinion.","Phủ định của agree là disagree."),
 O("Please rewrite the first paragraph.","re- + write = viết lại."),
 O("He was unhappy with the result.","un- + happy = không vui.")
],
"suffixes":[
 M("Thank you for your ___.",["kindness","kindly","kindful"],0,"Sau “your” cần danh từ: kind + -ness = kindness."),
 M("The hotel staff were very ___.",["friendly","friendship","friendness"],0,"Cần tính từ: friendly. Lưu ý friendly là tính từ dù có đuôi -ly."),
 M("We need to ___ the road for more traffic.",["widen","wideness","widely"],0,"Cần động từ sau “to”: wide + -en = widen (mở rộng)."),
 M("Her ___ to the problem was very creative.",["solution","solve","solvable"],0,"Cần danh từ làm chủ ngữ: solution."),
 F("The meeting was very success.","The meeting was very successful.","Sau “very” cần tính từ: successful."),
 F("We are waiting for the government's decide.","We are waiting for the government's decision.","Sau sở hữu cách cần danh từ: decision."),
 O("The new manager made a lot of improvements.","improve + -ment = improvement (danh từ)."),
 O("Please speak clearly and slowly.","clear + -ly, slow + -ly: trạng từ.")
],
/* ───────── CỤM ĐỘNG TỪ & LIÊN KẾT ───────── */
"phrasal-verbs":[
 M("Could you turn ___ the air conditioner? It's too cold.",["off","on","up"],0,"turn off: tắt."),
 M("I need to look ___ my little sister tonight.",["after","for","up"],0,"look after: chăm sóc, trông nom."),
 M("Please fill ___ this form.",["in","on","at"],0,"fill in: điền vào (mẫu đơn)."),
 M("We ran ___ of milk, so I went to the shop.",["out","off","away"],0,"run out of: hết sạch."),
 F("I'll pick up you at the airport at 8.","I'll pick you up at the airport at 8.","Với cụm tách được, đại từ phải đứng giữa: pick you up."),
 F("Can you look after for my dog this weekend?","Can you look after my dog this weekend?","look after + tân ngữ, không thêm “for”."),
 O("She gave up smoking last year.","give up + V-ing: từ bỏ."),
 O("Please turn it down a little.","Đại từ “it” đứng giữa turn và down.")
],
"linking-words":[
 M("___ the rain, we went for a walk.",["Despite","Although","However"],0,"Despite + danh từ."),
 M("___ it was late, they kept working.",["Although","Despite","In spite of"],0,"Although + mệnh đề."),
 M("The flight was cancelled ___ the storm.",["because of","because","so"],0,"because of + danh từ."),
 M("The price is high. ___, the quality is excellent.",["However","Although","Despite"],0,"However đứng đầu câu, có dấu phẩy, nối với câu trước."),
 F("Despite it was raining, we went out.","Although it was raining, we went out.","Despite không đi với mệnh đề; dùng Although hoặc Despite + danh từ.",["Despite the rain, we went out.","Even though it was raining, we went out.","Though it was raining, we went out."]),
 F("We stayed home because the bad weather.","We stayed home because of the bad weather.","Trước danh từ dùng because of."),
 O("He was tired, so he went to bed early.","so: chỉ kết quả."),
 O("In spite of the traffic, we arrived on time.","In spite of + danh từ.",["We arrived on time in spite of the traffic."])
],
/* ───────── GIỚI TỪ ───────── */
"prep-time":[
 M("The meeting starts ___ 9 o'clock.",["at","in","on"],0,"at + giờ."),
 M("My birthday is ___ June.",["in","on","at"],0,"in + tháng."),
 M("We don't work ___ Sundays.",["on","in","at"],0,"on + thứ."),
 M("I usually feel sleepy ___ the afternoon.",["in","on","at"],0,"in the morning / afternoon / evening."),
 F("I was born in 15 May 1995.","I was born on 15 May 1995.","Ngày cụ thể dùng on."),
 F("Let's meet in Friday evening.","Let's meet on Friday evening.","Buổi của một thứ cụ thể dùng on: on Friday evening."),
 O("The shop opens at eight in the morning.","at + giờ, in the morning."),
 O("We are going to Japan in October.","in + tháng.",["In October we are going to Japan."])
],
"prep-place":[
 M("The keys are ___ the table.",["on","in","at"],0,"Trên bề mặt: on."),
 M("I'll meet you ___ the bus stop.",["at","in","on"],0,"Một điểm cụ thể: at."),
 M("She lives ___ Da Nang.",["in","at","on"],0,"Thành phố: in."),
 M("There's a picture ___ the wall.",["on","in","at"],0,"Trên bề mặt tường: on."),
 F("My office is in 25 Le Loi Street.","My office is at 25 Le Loi Street.","Địa chỉ có số nhà dùng at."),
 F("He is waiting for you in the door.","He is waiting for you at the door.","Một điểm (ở cửa): at."),
 O("Your phone is in my bag.","Bên trong: in."),
 O("There is someone at the door.","at the door: ở cửa.")
],
/* ───────── TỪ DỄ NHẦM ───────── */
"make-do":[
 M("Don't worry, everyone ___ mistakes.",["makes","does","takes"],0,"make a mistake: mắc lỗi."),
 M("I ___ yoga three times a week.",["do","make","play"],0,"do + môn tập luyện không dùng bóng: do yoga."),
 M("We need to ___ a decision today.",["make","do","have"],0,"make a decision: đưa ra quyết định."),
 M("Can you ___ me a favour?",["do","make","give"],0,"do somebody a favour: giúp ai một việc."),
 F("I have to make my homework tonight.","I have to do my homework tonight.","do homework."),
 F("She does a lot of money from her online shop.","She makes a lot of money from her online shop.","make money: kiếm tiền."),
 O("Who is going to do the dishes?","do the dishes: rửa bát."),
 O("I made a lot of friends at university.","make friends: kết bạn.")
],
"say-tell":[
 M("Can you ___ me the way to the station?",["tell","say","speak"],0,"tell + người + điều gì."),
 M("He didn't ___ anything at the meeting.",["say","tell","talk"],0,"say + điều gì (không có người nghe đi kèm)."),
 M("Please ___ hello to your parents for me.",["say","tell","speak"],0,"say hello."),
 M("Don't ___ lies to your customers.",["tell","say","speak"],0,"tell a lie / tell lies."),
 F("She said me the truth.","She told me the truth.","tell the truth, và tell đi trực tiếp với người nghe."),
 F("He told that he was busy.","He said that he was busy.","tell cần người nghe theo sau; nếu không có thì dùng said.",["He told me that he was busy.","He told us that he was busy."]),
 O("What did the doctor tell you?","tell + người."),
 O("Could you say that again, please?","say + điều gì.",["Could you please say that again?"])
],
"collocations":[
 M("There was ___ rain last night.",["heavy","strong","big"],0,"heavy rain: mưa to."),
 M("I'd like a ___ coffee, please.",["strong","heavy","powerful"],0,"strong coffee: cà phê đậm."),
 M("Can you ___ a photo of us?",["take","make","do"],0,"take a photo: chụp ảnh."),
 M("Please pay ___ to the safety instructions.",["attention","notice","look"],0,"pay attention to: chú ý đến."),
 F("I made a shower before work.","I had a shower before work.","have a shower (hoặc take a shower), không dùng make.",["I took a shower before work."]),
 F("I think I've taken a cold.","I think I've caught a cold.","catch a cold: bị cảm."),
 O("The prices in this shop are very high.","high price, không nói expensive price."),
 O("We should take a break.","take a break: nghỉ giải lao.")
],
/* ───────── CÂU NÂNG CAO ───────── */
"wish":[
 M("I wish I ___ more free time.",["had","have","will have"],0,"Ước cho hiện tại: wish + quá khứ đơn."),
 M("I wish I ___ to the party last night.",["had gone","went","would go"],0,"Tiếc về quá khứ: wish + had + V3."),
 M("I wish you ___ stop interrupting me.",["would","will","had"],0,"Mong người khác thay đổi hành vi: wish + would + V."),
 M("If only I ___ taller!",["were","am","will be"],0,"If only + quá khứ đơn; với be thường dùng were."),
 F("I wish I can speak Japanese.","I wish I could speak Japanese.","Ước cho hiện tại: can → could."),
 F("I wish I didn't eat so much last night.","I wish I hadn't eaten so much last night.","Tiếc về quá khứ (last night): hadn't + V3."),
 O("I wish I lived closer to the office.","wish + quá khứ đơn: điều không có thật ở hiện tại."),
 O("She wishes she had studied harder.","wish + had + V3: tiếc về quá khứ.")
],
"subjunctive":[
 M("The doctor recommended that he ___ more exercise.",["take","takes","took"],0,"recommend that + S + V nguyên mẫu, kể cả với he/she."),
 M("It is essential that every employee ___ the training.",["attend","attends","attended"],0,"It is essential that + S + V nguyên mẫu."),
 M("It's high time we ___ a decision.",["made","make","will make"],0,"It's (high) time + S + quá khứ đơn."),
 M("She insisted that he ___ the money back immediately.",["pay","pays","will pay"],0,"insist that + S + V nguyên mẫu."),
 F("I suggest that she goes to the bank tomorrow.","I suggest that she go to the bank tomorrow.","suggest that + S + V nguyên mẫu (không thêm -s).",["I suggest that she should go to the bank tomorrow."]),
 F("It's time we leave for the airport.","It's time we left for the airport.","It's time + S + quá khứ đơn."),
 O("The manager demanded that the report be rewritten.","demand that + S + be + V3 (bị động)."),
 O("It is vital that he arrive on time.","It is vital that + S + V nguyên mẫu.")
],
"inversion":[
 M("Never ___ such a beautiful sunset.",["have I seen","I have seen","I saw"],0,"Never đứng đầu câu → đảo trợ động từ lên trước chủ ngữ."),
 M("Not only ___ late, but he also forgot the documents.",["was he","he was","he is"],0,"Not only đứng đầu → đảo ngữ: was he."),
 M("___ I known about the problem, I would have helped.",["Had","If","Have"],0,"Had I known = If I had known."),
 M("No sooner had we arrived ___ it started to rain.",["than","when","then"],0,"No sooner … than."),
 F("Rarely we eat out during the week.","Rarely do we eat out during the week.","Rarely đứng đầu câu → đảo ngữ: do we eat."),
 F("Under no circumstances you should share your password.","Under no circumstances should you share your password.","Under no circumstances + trợ động từ + S."),
 O("Should you need any help, please contact us.","Should you need = If you need.",["Please contact us should you need any help."]),
 O("Hardly had I sat down when the phone rang.","Hardly + had + S + V3 + when …")
],
"cleft":[
 M("It was my manager ___ approved the budget.",["who","which","what"],0,"Nhấn mạnh người: It was … who/that."),
 M("___ I need right now is a cup of coffee.",["What","That","Which"],0,"Câu chẻ với What: What + S + V + is…"),
 M("It was in 2020 ___ we started the company.",["that","which","what"],0,"Nhấn mạnh thời gian: It was … that."),
 M("All I want ___ a quiet weekend.",["is","are","be"],0,"All I want is…"),
 F("What I like most about Hue are the food.","What I like most about Hue is the food.","Phần nhấn mạnh “the food” là số ít nên dùng is."),
 F("It was the price what surprised me.","It was the price that surprised me.","Câu chẻ It was … dùng that/which, không dùng what.",["It was the price which surprised me."]),
 O("What we need is more time.","What + S + V + is + phần nhấn mạnh."),
 O("It was Lan who found the mistake.","It was + người + who.")
],
"participle-clauses":[
 M("___ in 1990, the company now has 500 employees.",["Founded","Founding","Having founded"],0,"Công ty ĐƯỢC thành lập → V3 (bị động)."),
 M("___ home late, I didn't want to cook.",["Arriving","Arrived","Arrive"],0,"Tôi về nhà (chủ động) → V-ing."),
 M("___ finished the report, he went home.",["Having","Had","Being"],0,"Việc xảy ra trước: Having + V3."),
 M("The woman ___ at reception will help you.",["working","worked","works"],0,"Rút gọn mệnh đề quan hệ chủ động: who works → working."),
 F("Finished the work, she went home.","Having finished the work, she went home.","Việc làm xong trước rồi mới về: Having + V3.",["After finishing the work, she went home."]),
 F("Making in Italy, these shoes are very expensive.","Made in Italy, these shoes are very expensive.","Giày ĐƯỢC sản xuất → bị động, dùng V3: Made."),
 O("Not knowing what to say, she stayed silent.","Not + V-ing: vì không biết…"),
 O("Having lost my keys, I had to call a locksmith.","Having + V3: việc xảy ra trước.")
],
"hedging":[
 M("It ___ that the new policy has not worked well.",["seems","seem","is seeming"],0,"It seems that…: có vẻ như (nói giảm)."),
 M("Young people ___ to spend more time online.",["tend","tends","are tend"],0,"tend to + V: có xu hướng. Chủ ngữ số nhiều nên không thêm -s."),
 M("This ___ be the reason for the delay, but we need more data.",["might","must","will"],0,"Chưa chắc chắn (cần thêm dữ liệu): might."),
 M("It might be worth ___ the supplier before we decide.",["calling","to call","call"],0,"be worth + V-ing."),
 F("Customers tends to prefer faster delivery.","Customers tend to prefer faster delivery.","Chủ ngữ số nhiều: tend, không thêm -s."),
 F("It appears that the results is better than expected.","It appears that the results are better than expected.","“the results” số nhiều nên dùng are."),
 O("The plan seems to be working to some extent.","seem to + V và to some extent giúp câu nói mềm hơn.",["To some extent the plan seems to be working."]),
 O("I would suggest postponing the meeting.","I would suggest + V-ing: đề xuất nhẹ nhàng.")
]
};

window.GRAMMAR_PRACTICE = P;
})();
