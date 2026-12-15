/* Cacao English — Grammar & word-knowledge hub data (A1 → C1), written for Vietnamese learners */
(function(){
const T = (id, level, group, name, formula, explain, examples, mistakes, quiz, extra) =>
  Object.assign({id, level, group, name, formula, explain, examples, mistakes, quiz: quiz.map(([q,o,a])=>({q,o,a}))}, extra||{});

const G = [
/* ───────────── TỪ LOẠI ───────────── */
T("noun","A1","Từ loại","Danh từ (Noun)","người / vật / nơi chốn / ý tưởng → book, teacher, Hanoi, love",
 "Danh từ là từ gọi tên người, đồ vật, nơi chốn hay một khái niệm. Trong câu, danh từ thường làm chủ ngữ, tân ngữ hoặc đứng sau giới từ. Muốn nhận ra danh từ, hãy xem nó có đứng sau a/an/the, this/my… hay không.",
 [["My teacher is very kind.","Cô giáo của tôi rất tốt bụng."],["I bought a new phone yesterday.","Hôm qua tôi mua một chiếc điện thoại mới."],["Love is more important than money.","Tình yêu quan trọng hơn tiền bạc."]],
 ["Quên mạo từ trước danh từ đếm được số ít: “I have car” → “I have a car”.","Dùng tính từ thay cho danh từ: “I like beautiful” → “I like beauty”."],
 [["Từ nào là danh từ?",["happily","decision","decide"],1],["Chọn câu đúng.",["She is doctor.","She is a doctor.","She is a doctors."],1],["“The ___ was delicious.”",["food","eat","tasty"],0]]),

T("verb","A1","Từ loại","Động từ (Verb)","hành động / trạng thái → run, eat, be, have, seem",
 "Động từ diễn tả hành động (run, write) hoặc trạng thái (be, know, like). Mỗi câu tiếng Anh đầy đủ đều cần ít nhất một động từ chia theo chủ ngữ và thì. Đây là điểm khác lớn với tiếng Việt, vì ta hay nói “Tôi mệt” mà không cần động từ.",
 [["I am tired today.","Hôm nay tôi mệt."],["She works in a bank.","Cô ấy làm việc ở ngân hàng."],["They know the answer.","Họ biết câu trả lời."],["We have two cats.","Chúng tôi có hai con mèo."]],
 ["Bỏ động từ “be”: “I tired” → “I am tired”, “He very tall” → “He is very tall”.","Quên chia động từ với he/she/it: “She work” → “She works”."],
 [["Câu nào đúng?",["My brother tall.","My brother is tall.","My brother be tall."],1],["Từ nào là động từ?",["decide","decision","decisive"],0],["“He ___ coffee every morning.”",["drink","drinks","drinking"],1]]),

T("adjective","A1","Từ loại","Tính từ (Adjective)","tính từ + danh từ → a big house · be/look/feel + tính từ",
 "Tính từ mô tả đặc điểm của danh từ. Trong tiếng Anh, tính từ đứng TRƯỚC danh từ (a red car), ngược với tiếng Việt (xe đỏ). Tính từ cũng đứng sau các động từ như be, look, feel, seem, become.",
 [["She has a beautiful voice.","Cô ấy có giọng hát hay."],["This soup tastes delicious.","Món súp này ngon."],["The test was easy.","Bài kiểm tra dễ."]],
 ["Đặt tính từ sau danh từ theo kiểu tiếng Việt: “a car red” → “a red car”.","Thêm -s cho tính từ: “two bigs houses” → “two big houses”."],
 [["Chọn cụm đúng.",["a house old","an old house","an olds house"],1],["“You look ___ today.”",["happily","happy","happiness"],1],["Từ nào là tính từ?",["careful","carefully","care"],0]]),

T("adverb","A1","Từ loại","Trạng từ (Adverb)","động từ + trạng từ → drive carefully · trạng từ + tính từ → very hot",
 "Trạng từ bổ nghĩa cho động từ, tính từ hoặc cả câu, trả lời câu hỏi “như thế nào, khi nào, ở đâu, bao lâu một lần”. Nhiều trạng từ được tạo bằng cách thêm -ly vào tính từ: quick → quickly. Một số trạng từ bất quy tắc: good → well, fast → fast, hard → hard.",
 [["He speaks English fluently.","Anh ấy nói tiếng Anh lưu loát."],["She always gets up early.","Cô ấy luôn dậy sớm."],["The film was really boring.","Bộ phim thật sự chán."],["You did the job well.","Bạn làm việc đó tốt lắm."]],
 ["Dùng tính từ thay trạng từ: “He drives careful” → “He drives carefully”.","“I play football very good” → “I play football very well”."],
 [["“She sings ___.”",["beautiful","beautifully","beauty"],1],["Trạng từ của “good” là:",["goodly","well","better"],1],["“He works very ___.” (chăm chỉ)",["hardly","hard","harder"],1]]),

T("pronoun","A1","Từ loại","Đại từ (Pronoun)","I/me/my/mine · you/you/your/yours · he/him/his/his · she/her/her/hers · we/us/our/ours · they/them/their/theirs",
 "Đại từ thay cho danh từ để khỏi lặp lại. Mỗi ngôi có bốn dạng: chủ ngữ (I), tân ngữ (me), tính từ sở hữu đi kèm danh từ (my book) và đại từ sở hữu đứng một mình (mine). Đại từ phản thân như myself, themselves dùng khi chủ ngữ và tân ngữ là một.",
 [["She called me last night.","Tối qua cô ấy gọi cho tôi."],["This bag is mine, not yours.","Cái túi này của tôi, không phải của bạn."],["They built the house themselves.","Họ tự xây ngôi nhà."]],
 ["Lẫn he/she khi nói nhanh vì tiếng Việt không phân biệt giống.","Dùng đại từ chủ ngữ làm tân ngữ: “Give it to I” → “Give it to me”."],
 [["“This is ___ phone.”",["me","my","mine"],1],["“The red car is ___.”",["her","hers","she"],1],["“Can you help ___?”",["we","our","us"],2]]),

T("preposition","A1","Từ loại","Giới từ (Preposition)","giới từ + danh từ/đại từ/V-ing → in the box, with me, before eating",
 "Giới từ nối danh từ với phần còn lại của câu, chỉ thời gian, nơi chốn, phương hướng, cách thức. Sau giới từ luôn là danh từ, đại từ tân ngữ hoặc động từ dạng V-ing, không bao giờ là động từ nguyên mẫu.",
 [["The keys are on the table.","Chìa khóa ở trên bàn."],["I'm interested in learning English.","Tôi thích học tiếng Anh."],["She went to work by bus.","Cô ấy đi làm bằng xe buýt."]],
 ["Dùng động từ nguyên mẫu sau giới từ: “before go to bed” → “before going to bed”.","Dịch từng chữ: “married with him” → “married to him”."],
 [["“Thank you for ___ me.”",["help","helping","to help"],1],["“He is good ___ maths.”",["in","on","at"],2],["Câu nào đúng?",["I'm afraid of dogs.","I'm afraid with dogs.","I'm afraid about dogs."],0]]),

T("conjunction","A1","Từ loại","Liên từ (Conjunction)","and · but · or · so · because · although · when · if",
 "Liên từ nối các từ, cụm từ hoặc mệnh đề. Liên từ đẳng lập (and, but, or, so) nối hai phần ngang hàng. Liên từ phụ thuộc (because, although, when, if) mở đầu một mệnh đề phụ.",
 [["I was tired, so I went to bed early.","Tôi mệt nên đi ngủ sớm."],["She is smart but lazy.","Cô ấy thông minh nhưng lười."],["Call me when you arrive.","Gọi cho tôi khi bạn đến nơi."]],
 ["Dùng cả cặp “because… so” hoặc “although… but” như tiếng Việt “vì… nên”, “tuy… nhưng”. Chỉ dùng MỘT liên từ thôi."],
 [["Câu nào đúng?",["Although it rained, but we went out.","Although it rained, we went out.","Although it rained, so we went out."],1],["“Tea ___ coffee?”",["or","so","but"],0],["“I stayed home ___ I was ill.”",["so","because","but"],1]]),

T("determiner","A1","Từ loại","Từ hạn định (Determiner)","a/an/the · this/that/these/those · my/your · some/any · each/every · no",
 "Từ hạn định đứng trước danh từ để cho biết danh từ đó là cái nào, của ai hay bao nhiêu. Một cụm danh từ thường chỉ dùng một từ hạn định chính, không nói “the my book”. This/these chỉ vật ở gần, that/those chỉ vật ở xa.",
 [["These shoes are too small.","Đôi giày này quá nhỏ."],["Every student has a book.","Mỗi học sinh có một quyển sách."],["There is no milk in the fridge.","Trong tủ lạnh không còn sữa."]],
 ["Dùng hai từ hạn định một lúc: “the my car” → “my car”.","“Every students” → “every student” (every + danh từ số ít)."],
 [["“___ apples are fresh.”",["This","These","That"],1],["Câu nào đúng?",["Every day is different.","Every days are different.","Every day are different."],0],["“Is ___ your bag over there?”",["these","this","that"],2]]),

T("suffix-class","A2","Từ loại","Đoán từ loại qua hậu tố","Danh từ: -tion -sion -ment -ness -ity -er/-or -ance/-ence · Động từ: -ize -ify -en -ate · Tính từ: -ful -less -ous -able -ive -al -ic · Trạng từ: -ly",
 "Phần đuôi của từ thường cho biết nó thuộc từ loại nào, kể cả khi bạn chưa biết nghĩa. Đây là mẹo rất hữu ích khi làm bài điền từ: nhìn chỗ trống cần loại từ gì, rồi chọn đuôi phù hợp. Cẩn thận vài ngoại lệ như friendly, lovely, lonely (đuôi -ly nhưng là tính từ).",
 [["The government made a new decision.","Chính phủ đưa ra một quyết định mới."],["She is a creative and careful designer.","Cô ấy là một nhà thiết kế sáng tạo và cẩn thận."],["Please organize the files quickly.","Làm ơn sắp xếp hồ sơ nhanh lên."]],
 ["Nghĩ đuôi -ly lúc nào cũng là trạng từ: friendly, lovely, costly là tính từ.","Điền sai loại từ trong bài thi: “His explain was clear” → “His explanation was clear”."],
 [["Từ nào là danh từ?",["develop","development","developed"],1],["“The hotel was very ___.”",["comfort","comfortable","comfortably"],1],["Từ nào là động từ?",["modernize","modern","modernity"],0]]),

/* ───────────── DANH TỪ & MẠO TỪ ───────────── */
T("countable","A1","Danh từ & mạo từ","Danh từ đếm được và không đếm được","Đếm được: a book, two books · Không đếm được: water, money, advice (không có a/an, không thêm -s)",
 "Danh từ đếm được có dạng số ít và số nhiều. Danh từ không đếm được (chất lỏng, khái niệm, nhiều vật gộp chung) luôn ở dạng số ít và đi với động từ số ít. Một số từ người Việt hay nghĩ là đếm được nhưng thật ra không: information, advice, furniture, homework, luggage, news.",
 [["Can I have some water, please?","Cho tôi xin ít nước nhé?"],["She gave me a piece of advice.","Cô ấy cho tôi một lời khuyên."],["We need three chairs and some furniture.","Chúng ta cần ba cái ghế và một ít đồ nội thất."]],
 ["“informations”, “advices”, “furnitures” là sai. Muốn đếm, dùng “a piece of”.","“The news are good” → “The news is good”."],
 [["Câu nào đúng?",["I need some informations.","I need some information.","I need an information."],1],["“Bao nhiêu hành lý?”",["How many luggages?","How much luggage?","How many luggage?"],1],["Từ nào đếm được?",["money","coin","rice"],1]]),

T("plural","A1","Danh từ & mạo từ","Quy tắc số nhiều","+s (cats) · +es sau s, x, z, ch, sh, o (boxes, potatoes) · phụ âm + y → ies (cities) · f/fe → ves (knives) · bất quy tắc: man→men, child→children, foot→feet",
 "Phần lớn danh từ thêm -s. Thêm -es khi từ tận cùng bằng s, x, z, ch, sh và nhiều từ tận cùng bằng o. Nếu trước y là phụ âm thì đổi y thành i rồi thêm -es; nếu trước y là nguyên âm thì chỉ thêm -s (days, boys). Có một nhóm danh từ bất quy tắc cần học thuộc.",
 [["There are two children in the park.","Có hai đứa trẻ trong công viên."],["I visited three cities last year.","Năm ngoái tôi đã đến ba thành phố."],["Be careful with those knives.","Cẩn thận với mấy con dao đó."]],
 ["“childrens”, “peoples”, “mens” là sai vì các từ đó đã là số nhiều.","Quên đuôi số nhiều vì tiếng Việt dùng “các, những”: “two book” → “two books”."],
 [["Số nhiều của “baby”:",["babys","babies","babyes"],1],["Số nhiều của “foot”:",["foots","feet","feets"],1],["Số nhiều của “day”:",["days","daies","dayes"],0]]),

T("articles","A1","Danh từ & mạo từ","Mạo từ a / an / the","a + phụ âm (a cat) · an + nguyên âm (an apple, an hour) · the + vật đã xác định / duy nhất",
 "A/an dùng khi nhắc tới một vật lần đầu hoặc bất kỳ một vật nào. Chọn a hay an theo ÂM đầu, không theo chữ cái: an hour, a university. The dùng khi người nghe đã biết bạn nói về cái nào, hoặc vật là duy nhất (the sun, the moon). Không dùng mạo từ khi nói chung chung với danh từ số nhiều hoặc không đếm được.",
 [["I saw a dog. The dog was very big.","Tôi thấy một con chó. Con chó đó rất to."],["She is an honest person.","Cô ấy là người trung thực."],["The sun rises in the east.","Mặt trời mọc ở hướng đông."],["Dogs are loyal animals.","Chó là loài vật trung thành."]],
 ["“a hour”, “an university” vì nhìn chữ cái chứ không nghe âm.","Thêm the khi nói chung: “The life is hard” → “Life is hard”."],
 [["“She is ___ engineer.”",["a","an","the"],1],["“It takes ___ hour.”",["a","an","the"],1],["“I love ___ music.” (nói chung)",["the","a","(không dùng)"],2]]),

T("some-any","A1","Danh từ & mạo từ","Some và Any","some + câu khẳng định / lời mời, đề nghị · any + câu phủ định / câu hỏi",
 "Some và any đều có nghĩa “một vài, một ít”, đi được với danh từ số nhiều và không đếm được. Some dùng trong câu khẳng định, và cả trong câu hỏi khi mời hoặc xin thứ gì đó. Any dùng trong câu phủ định và câu hỏi thông thường; trong câu khẳng định, any mang nghĩa “bất kỳ”.",
 [["There are some eggs in the fridge.","Có vài quả trứng trong tủ lạnh."],["I don't have any money.","Tôi không có đồng nào."],["Would you like some tea?","Bạn uống chút trà nhé?"]],
 ["Dùng some trong câu phủ định: “I don't have some friends” → “I don't have any friends”."],
 [["“Do you have ___ questions?”",["some","any","a"],1],["“Can I have ___ water?” (xin)",["some","any","a"],0],["“There isn't ___ sugar left.”",["some","any","many"],1]]),

T("much-many","A2","Danh từ & mạo từ","Much, many, a lot of","many + danh từ đếm được số nhiều · much + không đếm được · a lot of / lots of + cả hai",
 "Many đi với danh từ đếm được số nhiều, much đi với danh từ không đếm được. Trong câu khẳng định, người bản xứ thường dùng a lot of thay cho much/many cho tự nhiên. Much và many hay gặp nhất trong câu hỏi (How much / How many) và câu phủ định.",
 [["How many people came to the party?","Có bao nhiêu người đến bữa tiệc?"],["I don't have much time today.","Hôm nay tôi không có nhiều thời gian."],["She has a lot of friends in Saigon.","Cô ấy có rất nhiều bạn ở Sài Gòn."]],
 ["“How much people…” → “How many people…”.","Nói “I have much money” nghe cứng, nên dùng “I have a lot of money”."],
 [["“How ___ water do you drink?”",["many","much","a lot"],1],["“There aren't ___ cars today.”",["much","many","a lot"],1],["Câu nào tự nhiên nhất?",["I drink much coffee.","I drink a lot of coffee.","I drink many coffee."],1]]),

T("quantifiers","A2","Danh từ & mạo từ","Few, a few, little, a little","a few / few + đếm được số nhiều · a little / little + không đếm được · có “a” = một ít (đủ dùng), không “a” = rất ít (gần như không)",
 "A few và a little mang nghĩa tích cực: có một ít, đủ dùng. Few và little (không có a) mang nghĩa tiêu cực: rất ít, gần như không có. Chọn few hay little phụ thuộc danh từ đếm được hay không, còn có “a” hay không phụ thuộc ý bạn muốn nói.",
 [["I have a few friends in London.","Tôi có vài người bạn ở London."],["Few people understood his joke.","Rất ít người hiểu câu đùa của anh ấy."],["There's a little milk left.","Vẫn còn một ít sữa."]],
 ["Lẫn a little và a few: “a little apples” → “a few apples”.","Không để ý sắc thái: “He has little money” là than phiền, không phải khen."],
 [["“We have ___ time, let's have a coffee.”",["a little","a few","few"],0],["“___ students passed; it was very hard.”",["A few","Few","Little"],1],["“Add ___ eggs.”",["a little","a few","much"],1]]),

T("geo-articles","B1","Danh từ & mạo từ","Mạo từ với tên địa lý","Có THE: sông, biển, đại dương, dãy núi, sa mạc, nước có Republic/Kingdom/States, nhóm đảo · KHÔNG THE: lục địa, hầu hết tên nước, thành phố, hồ, ngọn núi đơn lẻ",
 "Tên địa danh có quy tắc mạo từ riêng. Dùng the với sông (the Mekong), biển và đại dương (the Pacific), dãy núi (the Alps), sa mạc (the Sahara), quốc gia có chữ Republic, Kingdom, States hoặc dạng số nhiều (the Philippines). Không dùng the với lục địa, đa số tên nước, thành phố, đường phố, hồ và đỉnh núi đơn lẻ.",
 [["The Mekong flows through six countries.","Sông Mê Kông chảy qua sáu quốc gia."],["She lives in the United States.","Cô ấy sống ở Mỹ."],["We climbed Mount Fansipan in Vietnam.","Chúng tôi đã leo đỉnh Fansipan ở Việt Nam."]],
 ["“the Vietnam”, “the Asia” là sai.","Quên the: “I live in UK” → “I live in the UK”."],
 [["Câu nào đúng?",["the Pacific Ocean","Pacific Ocean","a Pacific Ocean"],0],["“He moved to ___ Japan.”",["the","a","(không dùng)"],2],["Câu nào đúng?",["the Lake Hoan Kiem","Hoan Kiem Lake","the Hoan Kiem Lakes"],1]]),

/* ───────────── PHÁT ÂM ĐUÔI ───────────── */
T("pron-s","A1","Phát âm đuôi","Cách đọc đuôi -s / -es","/s/ sau âm vô thanh /p t k f θ/ · /ɪz/ sau /s z ʃ tʃ ʒ dʒ/ · /z/ sau các âm còn lại (nguyên âm và phụ âm hữu thanh)",
 "Cách đọc phụ thuộc vào ÂM cuối của từ gốc, không phải chữ cái cuối. Nếu từ gốc kết thúc bằng âm vô thanh /p, t, k, f, θ/ thì đọc /s/. Nếu kết thúc bằng âm gió /s, z, ʃ, tʃ, ʒ, dʒ/ thì thêm một âm tiết /ɪz/. Còn lại đọc /z/, rung nhẹ cổ họng.",
 [["She likes cats and dogs.","Cô ấy thích mèo và chó."],["He watches the news every day.","Anh ấy xem thời sự mỗi ngày."],["My friends play games on weekends.","Bạn tôi chơi game vào cuối tuần."]],
 ["Bỏ hẳn âm cuối, đọc “books” như “book”.","Đọc mọi đuôi thành “xờ”. “dogs” cuối phải là /z/, còn “watches” phải có thêm âm tiết /ɪz/."],
 [["“stops” đọc đuôi là:",["/s/","/z/","/ɪz/"],0],["“changes” đọc đuôi là:",["/s/","/z/","/ɪz/"],2],["“plays” đọc đuôi là:",["/s/","/z/","/ɪz/"],1]],
 {words:{
   "s":["books","cats","stops","laughs","months","maps","cups","works","likes","helps","eats","walks","roofs","students","shops"],
   "z":["dogs","plays","calls","bags","cars","trees","pens","rooms","songs","lives","studies","friends","apples","sees","loves"],
   "iz":["watches","buses","boxes","washes","kisses","changes","oranges","houses","pages","uses","wishes","bridges","classes","roses","dishes"]},
  why:{"s":"Từ gốc tận cùng bằng âm vô thanh /p t k f θ/ nên đọc /s/.","z":"Từ gốc tận cùng bằng nguyên âm hoặc phụ âm hữu thanh nên đọc /z/.","iz":"Từ gốc tận cùng bằng âm gió /s z ʃ tʃ ʒ dʒ/ nên thêm âm tiết /ɪz/."}}),

T("pron-ed","A2","Phát âm đuôi","Cách đọc đuôi -ed","/ɪd/ sau /t/ và /d/ · /t/ sau âm vô thanh /p k f s ʃ tʃ θ/ · /d/ sau các âm còn lại",
 "Đuôi -ed có ba cách đọc, cũng dựa vào ÂM cuối của động từ gốc. Sau /t/ hoặc /d/ thì đọc thành một âm tiết mới /ɪd/ (wanted, needed). Sau âm vô thanh như /p, k, f, s, ʃ, tʃ/ thì đọc /t/ (stopped, watched). Các trường hợp còn lại đọc /d/ (played, called).",
 [["I worked late and walked home.","Tôi làm muộn rồi đi bộ về nhà."],["She played the piano and smiled.","Cô ấy chơi đàn piano và mỉm cười."],["We waited for an hour and then started.","Chúng tôi đợi một tiếng rồi mới bắt đầu."]],
 ["Đọc mọi đuôi -ed thành “ét”: “worked” không phải “uốc-két”, chỉ là /wɜːkt/.","Thêm âm tiết thừa: “stopped” chỉ có một âm tiết, không phải “stóp-pét”."],
 [["“wanted” đọc đuôi là:",["/t/","/d/","/ɪd/"],2],["“laughed” đọc đuôi là:",["/t/","/d/","/ɪd/"],0],["“cleaned” đọc đuôi là:",["/t/","/d/","/ɪd/"],1]],
 {words:{
   "t":["worked","stopped","laughed","washed","watched","kissed","helped","cooked","liked","fixed","missed","walked","hoped","danced","finished"],
   "d":["played","called","opened","lived","cleaned","loved","studied","cried","moved","listened","enjoyed","closed","changed","arrived","answered"],
   "id":["wanted","needed","waited","started","visited","decided","ended","painted","added","hated","invited","landed","counted","rested","attended"]},
  why:{"t":"Động từ gốc tận cùng bằng âm vô thanh /p k f s ʃ tʃ θ/ nên đọc /t/.","d":"Động từ gốc tận cùng bằng nguyên âm hoặc phụ âm hữu thanh nên đọc /d/.","id":"Động từ gốc tận cùng bằng /t/ hoặc /d/ nên thêm âm tiết /ɪd/."}}),

/* ───────────── THÌ ĐỘNG TỪ ───────────── */
T("to-be","A1","Thì động từ","Động từ to be và There is / There are","I am · he/she/it is · you/we/they are · There is + số ít · There are + số nhiều",
 "To be (am, is, are) dùng để nói ai là ai, ở đâu, như thế nào. There is / there are dùng để nói “có” cái gì ở đâu, khác với have là “sở hữu”. Người Việt hay dịch “có” thành have trong mọi trường hợp, đó là lỗi rất phổ biến.",
 [["I am a nurse and my sister is a teacher.","Tôi là y tá còn chị tôi là giáo viên."],["There is a coffee shop near my house.","Có một quán cà phê gần nhà tôi."],["There are many motorbikes in Hanoi.","Ở Hà Nội có rất nhiều xe máy."]],
 ["“In my room have a bed” → “There is a bed in my room”.","Quên be trước tính từ: “She beautiful” → “She is beautiful”."],
 [["“___ two banks on this street.”",["There is","There are","It has"],1],["“They ___ from Da Nang.”",["is","am","are"],2],["Câu nào đúng?",["My city has a big park.","In my city have a big park.","My city there is a big park."],0]]),

T("present-simple","A1","Thì động từ","Hiện tại đơn","S + V(s/es) · S + don't/doesn't + V · Do/Does + S + V?",
 "Dùng cho thói quen, sự thật hiển nhiên, lịch trình cố định. Với he, she, it, động từ thêm -s hoặc -es. Câu phủ định và câu hỏi dùng trợ động từ do/does, khi đó động từ chính trở về nguyên mẫu. Các từ hay đi kèm: always, usually, often, sometimes, every day.",
 [["I usually drink coffee in the morning.","Tôi thường uống cà phê vào buổi sáng."],["Water boils at 100 degrees.","Nước sôi ở 100 độ."],["Does she live near here?","Cô ấy sống gần đây phải không?"]],
 ["Quên -s: “He go to work” → “He goes to work”.","Thêm -s hai lần: “Does she likes?” → “Does she like?”"],
 [["“My father ___ TV every evening.”",["watch","watches","watching"],1],["“She ___ like spicy food.”",["don't","doesn't","isn't"],1],["Câu hỏi đúng là:",["Do he work here?","Does he works here?","Does he work here?"],2]]),

T("present-continuous","A1","Thì động từ","Hiện tại tiếp diễn","S + am/is/are + V-ing",
 "Dùng cho hành động đang diễn ra lúc nói hoặc trong giai đoạn này, và cả kế hoạch tương lai đã sắp xếp. Các động từ chỉ trạng thái như know, like, want, need, believe thường không chia tiếp diễn. Từ hay đi kèm: now, right now, at the moment, these days.",
 [["I'm cooking dinner right now.","Tôi đang nấu bữa tối."],["She is studying for her exam this week.","Tuần này cô ấy đang ôn thi."],["We're meeting the client tomorrow.","Mai chúng tôi gặp khách hàng."]],
 ["Quên be: “I cooking” → “I am cooking”.","Chia tiếp diễn với động từ trạng thái: “I am knowing” → “I know”."],
 [["“Look! It ___.”",["rains","is raining","rain"],1],["Câu nào đúng?",["I am wanting a drink.","I want a drink.","I wanting a drink."],1],["“They ___ football at the moment.”",["are playing","play","is playing"],0]]),

T("past-simple","A1","Thì động từ","Quá khứ đơn","S + V2/V-ed · S + didn't + V · Did + S + V?",
 "Dùng cho hành động đã xảy ra và kết thúc tại một thời điểm xác định trong quá khứ. Động từ có quy tắc thêm -ed, động từ bất quy tắc phải học thuộc (go → went, buy → bought). Trong câu phủ định và câu hỏi, dùng did, và động từ chính trở về nguyên mẫu.",
 [["I visited Hue last summer.","Mùa hè năm ngoái tôi đã đi Huế."],["She didn't come to class yesterday.","Hôm qua cô ấy không đến lớp."],["Where did you buy that shirt?","Bạn mua cái áo đó ở đâu vậy?"]],
 ["Không chia quá khứ vì tiếng Việt chỉ thêm “đã”: “Yesterday I go” → “Yesterday I went”.","Dùng quá khứ sau did: “Did you went?” → “Did you go?”"],
 [["“We ___ a great film last night.”",["see","saw","seen"],1],["“He didn't ___ the email.”",["read","reads","readed"],0],["Quá khứ của “buy”:",["buyed","bought","brought"],1]]),

T("past-continuous","A2","Thì động từ","Quá khứ tiếp diễn","S + was/were + V-ing · thường đi với when / while",
 "Dùng cho hành động đang diễn ra tại một thời điểm trong quá khứ, hoặc làm bối cảnh cho một hành động khác chen ngang. Hành động dài chia quá khứ tiếp diễn, hành động ngắn chen vào chia quá khứ đơn. While thường đi với hành động dài, when thường đi với hành động ngắn.",
 [["I was having dinner when you called.","Lúc bạn gọi thì tôi đang ăn tối."],["At 8 p.m. yesterday, they were watching TV.","Lúc 8 giờ tối qua, họ đang xem TV."],["While she was walking home, it started to rain.","Trong lúc cô ấy đang đi bộ về thì trời bắt đầu mưa."]],
 ["Chia cả hai vế cùng một thì: “When he was arriving, I was cooking” → “When he arrived, I was cooking”."],
 [["“I ___ when the phone rang.”",["slept","was sleeping","am sleeping"],1],["“They ___ at 9 p.m. last night.”",["were working","was working","worked on"],0],["“While I was driving, I ___ an accident.”",["was seeing","saw","see"],1]]),

T("present-perfect","A2","Thì động từ","Hiện tại hoàn thành","S + have/has + V3 · just, already, yet, ever, never, since, for",
 "Dùng cho trải nghiệm trong đời, hành động vừa mới xảy ra, hoặc việc bắt đầu trong quá khứ và còn kéo dài tới hiện tại. Điểm mấu chốt là không nói thời gian cụ thể: nếu có yesterday, last year, in 2020 thì phải dùng quá khứ đơn. Since đi với mốc thời gian, for đi với khoảng thời gian.",
 [["I have lived here for five years.","Tôi đã sống ở đây được năm năm."],["Have you ever been to Japan?","Bạn đã bao giờ đến Nhật chưa?"],["She has just finished the report.","Cô ấy vừa làm xong bản báo cáo."]],
 ["Dùng với thời gian xác định: “I have seen him yesterday” → “I saw him yesterday”.","Lẫn since và for: “since three years” → “for three years”."],
 [["“I ___ this film twice.”",["have seen","saw yesterday","see"],0],["“She has worked here ___ 2019.”",["for","since","from"],1],["“___ you finished yet?”",["Did","Have","Has"],1]]),

T("present-perfect-cont","B1","Thì động từ","Hiện tại hoàn thành tiếp diễn","S + have/has been + V-ing",
 "Nhấn mạnh quá trình hoặc khoảng thời gian của một hành động bắt đầu trong quá khứ và vẫn đang tiếp tục, hoặc vừa dừng và để lại dấu vết. So với hiện tại hoàn thành, thì này tập trung vào việc “đã làm suốt bao lâu” hơn là kết quả “đã làm xong bao nhiêu”.",
 [["I have been learning English for two years.","Tôi học tiếng Anh được hai năm rồi."],["You look tired. Have you been running?","Trông bạn mệt quá. Bạn vừa chạy bộ à?"],["It has been raining all morning.","Trời mưa suốt cả buổi sáng."]],
 ["Dùng thì này để nói số lượng đã xong: “I have been writing three emails” → “I have written three emails”."],
 [["“How long ___ you been waiting?”",["have","has","did"],0],["“She ___ all day, so she's exhausted.”",["has been working","has worked twice","works"],0],["Câu nào nhấn mạnh kết quả?",["I have been painting the room.","I have painted the room.","I painting the room."],1]]),

T("past-perfect","B1","Thì động từ","Quá khứ hoàn thành","S + had + V3 · before, after, by the time, when",
 "Dùng cho hành động xảy ra TRƯỚC một hành động hoặc mốc khác trong quá khứ, tức là “quá khứ của quá khứ”. Hành động xảy ra trước chia quá khứ hoàn thành, hành động sau chia quá khứ đơn. Thì này hay gặp trong kể chuyện và câu điều kiện loại 3.",
 [["When I arrived, the train had already left.","Khi tôi đến thì tàu đã chạy mất rồi."],["She had never seen snow before she moved to Canada.","Trước khi chuyển sang Canada, cô ấy chưa từng thấy tuyết."],["By the time we got home, the kids had gone to bed.","Lúc chúng tôi về đến nhà thì bọn trẻ đã đi ngủ."]],
 ["Dùng quá khứ hoàn thành cho mọi việc trong quá khứ. Chỉ dùng khi cần làm rõ việc nào xảy ra trước."],
 [["“After he ___ dinner, he went out.”",["had eaten","has eaten","eats"],0],["“The film ___ when we got there.”",["already started","had already started","has already started"],1],["Hành động nào xảy ra trước? “She had left when I called.”",["I called","She left","Cùng lúc"],1]]),

T("past-perfect-cont","B2","Thì động từ","Quá khứ hoàn thành tiếp diễn","S + had been + V-ing",
 "Nhấn mạnh một hành động đã kéo dài liên tục trong một khoảng thời gian trước một thời điểm khác trong quá khứ. Thì này thường dùng để giải thích nguyên nhân của một tình trạng trong quá khứ, ví dụ vì sao ai đó mệt hay ướt.",
 [["She was tired because she had been working all night.","Cô ấy mệt vì đã làm việc suốt đêm."],["They had been waiting for two hours before the bus came.","Họ đã chờ hai tiếng trước khi xe buýt đến."],["The ground was wet. It had been raining.","Mặt đất ướt. Trời đã mưa trước đó."]],
 ["Dùng với động từ trạng thái: “I had been knowing him” → “I had known him”."],
 [["“His eyes were red. He ___.”",["had been crying","has been crying","cries"],0],["“We ___ for an hour when the meeting started.”",["have been talking","had been talking","were talk"],1],["Cấu trúc đúng là:",["had been + V-ing","has been + V3","had be + V-ing"],0]]),

T("future-will","A1","Thì động từ","Tương lai đơn với will","S + will + V · S + won't + V · Will + S + V?",
 "Will dùng cho quyết định ngay lúc nói, lời hứa, lời đề nghị giúp đỡ và dự đoán dựa trên ý kiến cá nhân. Sau will luôn là động từ nguyên mẫu, không chia theo chủ ngữ. Won't là dạng rút gọn của will not.",
 [["I'm thirsty. I'll get some water.","Tôi khát. Tôi đi lấy ít nước đây."],["I will call you tomorrow, I promise.","Mai tôi sẽ gọi cho bạn, hứa đấy."],["I think it will be sunny this weekend.","Tôi nghĩ cuối tuần này trời sẽ nắng."]],
 ["“He will goes” → “He will go”.","Dùng will cho kế hoạch đã định sẵn, trong khi lẽ ra nên dùng be going to."],
 [["“The phone is ringing. I ___ it.”",["answer","will answer","am going answer"],1],["“She ___ come; she's busy.”",["won't","willn't","doesn't will"],0],["“Will he ___ us?”",["helps","help","helped"],1]]),

T("future-forms","A2","Thì động từ","Be going to và các cách nói tương lai","be going to + V (dự định, dấu hiệu rõ) · hiện tại tiếp diễn (lịch hẹn đã sắp xếp) · hiện tại đơn (lịch trình, giờ tàu xe)",
 "Be going to dùng cho dự định đã có từ trước và cho dự đoán dựa trên dấu hiệu nhìn thấy được. Hiện tại tiếp diễn dùng cho cuộc hẹn đã sắp xếp với người khác. Hiện tại đơn dùng cho lịch trình cố định như giờ tàu, giờ phim. Chọn đúng dạng giúp câu nói tự nhiên hơn nhiều so với lúc nào cũng dùng will.",
 [["I'm going to study abroad next year.","Năm sau tôi định đi du học."],["Look at those clouds. It's going to rain.","Nhìn mây kìa. Sắp mưa rồi."],["The train leaves at 7:30 tomorrow.","Tàu chạy lúc 7 giờ 30 sáng mai."],["I'm having lunch with my boss on Friday.","Thứ Sáu tôi ăn trưa với sếp."]],
 ["Quên be: “I going to” → “I'm going to”.","Dùng will cho dự định đã lên kế hoạch: “Next month I will move house” nghe kém tự nhiên hơn “I'm going to move house”."],
 [["“Be careful! You ___ fall.”",["will to","are going to","going to"],1],["“The film ___ at 8 p.m. tonight.”",["starts","is going start","start"],0],["“We ___ our grandparents this Sunday.” (đã hẹn)",["visit will","are visiting","visiting"],1]]),

T("future-continuous","B1","Thì động từ","Tương lai tiếp diễn","S + will be + V-ing",
 "Dùng cho hành động sẽ đang diễn ra tại một thời điểm xác định trong tương lai. Thì này cũng dùng để hỏi kế hoạch của ai đó một cách lịch sự, nhẹ nhàng hơn.",
 [["This time tomorrow, I will be flying to Paris.","Giờ này ngày mai tôi đang bay sang Paris."],["Don't call at 9. I'll be having a meeting.","Đừng gọi lúc 9 giờ. Lúc đó tôi đang họp."],["Will you be using the car tonight?","Tối nay bạn có dùng xe không?"]],
 ["Quên be: “I will working” → “I will be working”."],
 [["“At 10 a.m. tomorrow, she ___ an exam.”",["will take","will be taking","takes"],1],["Cấu trúc đúng:",["will be + V-ing","will + V-ing","will been + V-ing"],0],["“___ you be coming to the party?”",["Are","Will","Do"],1]]),

T("future-perfect","B2","Thì động từ","Tương lai hoàn thành","S + will have + V3 · by + mốc thời gian",
 "Dùng cho hành động sẽ hoàn thành TRƯỚC một thời điểm trong tương lai. Dấu hiệu quen thuộc là cụm by + thời gian (by next Monday, by 2030, by the time…).",
 [["By next month, I will have finished the project.","Đến tháng sau, tôi sẽ làm xong dự án."],["She will have graduated by 2027.","Đến năm 2027 cô ấy sẽ tốt nghiệp."],["By the time you arrive, we will have eaten.","Lúc bạn đến thì chúng tôi đã ăn xong rồi."]],
 ["Chia will trong mệnh đề by the time: “By the time you will arrive” → “By the time you arrive”."],
 [["“By Friday, I ___ the book.”",["will finish","will have finished","finished"],1],["“By the time he ___, we'll have left.”",["comes","will come","came"],0],["Dấu hiệu của tương lai hoàn thành:",["by + mốc tương lai","yesterday","right now"],0]]),

T("future-perfect-cont","B2","Thì động từ","Tương lai hoàn thành tiếp diễn","S + will have been + V-ing + for + khoảng thời gian",
 "Nhấn mạnh độ dài của một hành động tính đến một thời điểm trong tương lai. Thì này hiếm gặp trong giao tiếp hằng ngày nhưng xuất hiện trong bài thi và văn viết trang trọng.",
 [["By June, I will have been working here for ten years.","Đến tháng Sáu là tôi đã làm ở đây được mười năm."],["Next year we will have been living in Hanoi for a decade.","Sang năm là chúng tôi đã sống ở Hà Nội được mười năm."],["She will have been studying for six hours by midnight.","Đến nửa đêm cô ấy sẽ học liên tục được sáu tiếng."]],
 ["Viết thiếu been: “will have working” → “will have been working”."],
 [["“By 2030, he ___ for 20 years.”",["will have been teaching","will be teach","has been teaching"],0],["Thì này nhấn mạnh:",["kết quả","độ dài quá trình đến một mốc tương lai","thói quen"],1],["Chọn câu đúng.",["I will have been wait.","I will have been waiting.","I will has been waiting."],1]]),

T("used-to","A2","Thì động từ","Used to, be used to, get used to","used to + V (thói quen cũ, nay không còn) · be used to + V-ing/N (đã quen với) · get used to + V-ing/N (dần quen với)",
 "Used to + V nói về thói quen hoặc trạng thái trong quá khứ mà nay không còn nữa. Be used to + V-ing nghĩa là đã quen với việc gì, còn get used to + V-ing là đang dần quen. Ba cấu trúc nhìn giống nhau nhưng dạng động từ phía sau khác nhau hoàn toàn.",
 [["I used to smoke, but I quit last year.","Tôi từng hút thuốc nhưng năm ngoái đã bỏ."],["She is used to getting up early.","Cô ấy đã quen dậy sớm."],["I'm getting used to driving on the left.","Tôi đang dần quen với việc lái xe bên trái."]],
 ["“I am used to get up early” → “I am used to getting up early”.","Viết câu hỏi sai: “Did you used to…?” → “Did you use to…?”"],
 [["“When I was a child, I ___ play in the rain.”",["used to","was used to","use to"],0],["“He's used to ___ under pressure.”",["work","working","worked"],1],["“Did you ___ live here?”",["used to","use to","using to"],1]]),

/* ───────────── ĐỘNG TỪ KHUYẾT THIẾU ───────────── */
T("can-could","A1","Động từ khuyết thiếu","Can và could","can/could + V nguyên mẫu · can (khả năng hiện tại, xin phép) · could (khả năng quá khứ, yêu cầu lịch sự, khả năng có thể)",
 "Can diễn tả khả năng hoặc dùng để xin phép, nhờ vả. Could là quá khứ của can, đồng thời là cách hỏi lịch sự hơn và cách nói về một khả năng chưa chắc chắn. Sau động từ khuyết thiếu luôn là động từ nguyên mẫu không “to”, và chúng không thêm -s.",
 [["I can swim, but I can't dive.","Tôi biết bơi nhưng không biết lặn."],["Could you open the window, please?","Bạn mở giúp tôi cửa sổ được không?"],["When I was five, I could read.","Lúc năm tuổi tôi đã biết đọc."]],
 ["“She cans” hoặc “I can to swim” đều sai.","Dùng “Can you…?” với sếp hoặc người lạ có thể hơi cộc, nên dùng “Could you…?”"],
 [["“He ___ speak three languages.”",["can","cans","can to"],0],["Cách nhờ lịch sự nhất:",["Open the door.","Can open the door?","Could you open the door, please?"],2],["“I ___ ride a bike when I was six.”",["can","could","could to"],1]]),

T("may-might","A2","Động từ khuyết thiếu","May và might","may/might + V · khả năng có thể xảy ra (khoảng 50% hoặc thấp hơn) · may (xin phép trang trọng)",
 "May và might đều diễn tả điều có thể xảy ra nhưng không chắc. Might thường mang mức độ chắc chắn thấp hơn một chút. May còn dùng để xin phép một cách trang trọng, ví dụ “May I come in?”.",
 [["It might rain later, so take an umbrella.","Lát nữa có thể mưa, mang ô theo nhé."],["She may be at home now.","Có thể giờ cô ấy đang ở nhà."],["May I use your phone?","Tôi dùng điện thoại của bạn được không ạ?"]],
 ["“It may rains” → “It may rain”.","Dùng “maybe” như động từ: “He maybe come” → “He may come” hoặc “Maybe he will come”."],
 [["“I ___ go to the party. I'm not sure.”",["might","must","should"],0],["Câu nào đúng?",["He may comes.","He may come.","He mays come."],1],["Xin phép trang trọng:",["May I sit here?","Might I sitting here?","Do I may sit here?"],0]]),

T("must-have-to","A2","Động từ khuyết thiếu","Must và have to","must + V (bắt buộc do người nói thấy cần) · have to + V (bắt buộc do quy định bên ngoài) · mustn't = cấm · don't have to = không cần",
 "Must và have to đều mang nghĩa “phải”, nhưng must thường là ý kiến của người nói, còn have to là quy định hoặc hoàn cảnh bắt buộc. Ở dạng phủ định, nghĩa khác hẳn nhau: mustn't là cấm, còn don't have to là không cần phải làm. Must không có quá khứ, nên dùng had to.",
 [["You mustn't smoke in the hospital.","Không được hút thuốc trong bệnh viện."],["I have to wear a uniform at work.","Ở chỗ làm tôi phải mặc đồng phục."],["You don't have to come if you're busy.","Nếu bận thì bạn không cần đến đâu."]],
 ["Hiểu “don't have to” là “không được”. Thực ra nó là “không cần”.","“I musted go” → “I had to go”."],
 [["“It's free. You ___ pay.”",["mustn't","don't have to","have to"],1],["“You ___ touch that wire. It's dangerous!”",["mustn't","don't have to","needn't to"],0],["Quá khứ của must là:",["musted","had to","must have"],1]]),

T("should","A2","Động từ khuyết thiếu","Should và ought to","should / ought to + V (lời khuyên) · shouldn't + V",
 "Should dùng để đưa ra lời khuyên hoặc nói điều đúng đắn nên làm. Ought to có nghĩa tương tự nhưng trang trọng hơn và ít dùng trong câu hỏi. Để khuyên nhẹ nhàng, người bản xứ hay nói “Maybe you should…” hoặc “I think you should…”.",
 [["You should see a doctor.","Bạn nên đi khám bác sĩ."],["We shouldn't waste water.","Chúng ta không nên lãng phí nước."],["You ought to apologize to her.","Bạn nên xin lỗi cô ấy."]],
 ["“You should to rest” → “You should rest”.","Dùng must khi chỉ muốn khuyên, nghe như ra lệnh."],
 [["“You look tired. You ___ go to bed.”",["should","shouldn't","ought"],0],["Câu nào đúng?",["He shoulds study.","He should study.","He should to study."],1],["“You ought ___ call your mother.”",["to","for","(không có gì)"],0]]),

T("modal-perfect","B2","Động từ khuyết thiếu","Modal + have + V3 (suy đoán và tiếc nuối về quá khứ)","must have + V3 (chắc hẳn đã) · can't have + V3 (không thể nào đã) · might have + V3 (có lẽ đã) · should have + V3 (lẽ ra nên)",
 "Cấu trúc này dùng để suy đoán về quá khứ hoặc nói về điều lẽ ra nên làm. Must have là suy đoán gần như chắc chắn, can't have là gần như chắc chắn không, might/may have là có thể. Should have + V3 diễn tả sự tiếc nuối hoặc trách móc vì đã không làm.",
 [["She must have forgotten the meeting.","Chắc hẳn cô ấy quên cuộc họp rồi."],["You should have told me earlier.","Lẽ ra bạn nên nói với tôi sớm hơn."],["He can't have finished already.","Anh ấy không thể nào xong sớm vậy được."]],
 ["“must have went” → “must have gone” (luôn dùng V3).","Dùng “mustn't have” cho suy đoán phủ định. Phải dùng “can't have”."],
 [["“The ground is wet. It ___ rained.”",["must have","should have","can't have"],0],["“I failed. I ___ studied harder.”",["must have","should have","can't have"],1],["“He was in Hanoi. He ___ been in Saigon then.”",["must have","can't have","should have"],1]]),

/* ───────────── SO SÁNH ───────────── */
T("comparative","A1","So sánh","So sánh hơn","tính từ ngắn + -er + than (taller than) · more + tính từ dài + than (more expensive than) · good → better, bad → worse, far → farther",
 "Tính từ một âm tiết (và hai âm tiết tận cùng -y) thêm -er; tính từ dài dùng more đứng trước. Nhớ đổi y thành i (happy → happier) và gấp đôi phụ âm cuối khi cần (big → bigger). Muốn nhấn mạnh, đặt much hoặc a lot trước dạng so sánh: much cheaper.",
 [["My brother is taller than me.","Anh tôi cao hơn tôi."],["This phone is more expensive than that one.","Điện thoại này đắt hơn cái kia."],["Today is much better than yesterday.","Hôm nay tốt hơn hôm qua nhiều."]],
 ["Dùng cả more và -er: “more cheaper” → “cheaper”.","Dùng “very” để nhấn mạnh: “very bigger” → “much bigger”."],
 [["“Hanoi is ___ than Hue.”",["big","bigger","more big"],1],["“This book is ___ than that one.”",["interestinger","more interesting","most interesting"],1],["So sánh hơn của “bad”:",["badder","worse","worst"],1]]),

T("superlative","A2","So sánh","So sánh nhất","the + tính từ ngắn + -est (the tallest) · the most + tính từ dài (the most beautiful) · good → the best, bad → the worst",
 "So sánh nhất dùng khi so một người hoặc vật với cả nhóm từ ba trở lên. Luôn có the đứng trước. Sau so sánh nhất thường dùng in + nơi chốn/nhóm (in the world, in my class) hoặc of + số lượng (of all).",
 [["Mount Everest is the highest mountain in the world.","Everest là ngọn núi cao nhất thế giới."],["She is the most hard-working person in our team.","Cô ấy là người chăm chỉ nhất nhóm."],["That was the best day of my life.","Đó là ngày tuyệt vời nhất đời tôi."]],
 ["Quên the: “He is tallest” → “He is the tallest”.","“the most best” → “the best”."],
 [["“It's ___ restaurant in town.”",["the cheapest","cheapest","the most cheap"],0],["“This is the ___ film I've ever seen.”",["worse","worst","baddest"],1],["“She is the most famous singer ___ Vietnam.”",["of","in","than"],1]]),

T("as-as","B1","So sánh","So sánh bằng và so sánh kép","as + tính từ/trạng từ + as · not as … as · the + so sánh hơn …, the + so sánh hơn (càng… càng…) · so sánh hơn and so sánh hơn (ngày càng)",
 "As… as dùng để nói hai thứ ngang nhau, not as… as để nói thứ này kém thứ kia. Cấu trúc “the more…, the more…” tương đương “càng… càng…” trong tiếng Việt. “Bigger and bigger”, “more and more expensive” diễn tả sự thay đổi tăng dần.",
 [["My English is not as good as yours.","Tiếng Anh của tôi không giỏi bằng bạn."],["The more you practise, the better you speak.","Bạn càng luyện tập thì nói càng giỏi."],["Life in the city is getting more and more expensive.","Cuộc sống ở thành phố ngày càng đắt đỏ."]],
 ["Dùng dạng so sánh hơn bên trong as… as: “as taller as” → “as tall as”.","Quên “the” trong càng… càng: “More you read, more you know” → “The more you read, the more you know”."],
 [["“She runs as ___ as her brother.”",["fast","faster","fastest"],0],["“The ___ you sleep, the more tired you feel.”",["little","less","least"],1],["“Prices are getting ___.”",["high and high","higher and higher","more high and high"],1]]),

/* ───────────── DANH ĐỘNG TỪ & NGUYÊN MẪU ───────────── */
T("gerund-inf","B1","Danh động từ & nguyên mẫu","V-ing hay to V?","V-ing sau: enjoy, finish, avoid, mind, suggest, keep, practise + sau giới từ · to V sau: want, decide, hope, plan, agree, need, would like",
 "Một số động từ luôn đi với V-ing, một số luôn đi với to V. Không có quy tắc tuyệt đối nên cách tốt nhất là học theo cụm. Mẹo: các động từ hướng về tương lai, kế hoạch (want, plan, hope, decide) thường đi với to V. V-ing cũng đứng đầu câu làm chủ ngữ: “Swimming is good for you”.",
 [["I enjoy reading before bed.","Tôi thích đọc sách trước khi ngủ."],["She decided to quit her job.","Cô ấy quyết định nghỉ việc."],["Would you mind closing the door?","Bạn có phiền đóng cửa giúp không?"],["Learning a language takes time.","Học một ngôn ngữ cần thời gian."]],
 ["“I enjoy to cook” → “I enjoy cooking”.","“I want going” → “I want to go”."],
 [["“He avoided ___ the question.”",["to answer","answering","answer"],1],["“We plan ___ Japan next year.”",["visiting","to visit","visit"],1],["“I'm looking forward to ___ you.”",["see","seeing","to see"],1]]),

T("gerund-inf-meaning","B2","Danh động từ & nguyên mẫu","Động từ đổi nghĩa với V-ing và to V","stop / remember / forget / try / regret + V-ing ≠ + to V",
 "Một số động từ đi được với cả hai dạng nhưng nghĩa khác nhau. Remember/forget + V-ing nói về việc đã làm trong quá khứ; + to V là việc cần làm. Stop + V-ing là bỏ hẳn việc đó, stop + to V là dừng lại để làm việc khác. Try + V-ing là thử một cách, try + to V là cố gắng.",
 [["I stopped smoking two years ago.","Tôi bỏ thuốc lá hai năm rồi."],["We stopped to buy some water.","Chúng tôi dừng lại để mua nước."],["Remember to lock the door.","Nhớ khóa cửa nhé."],["I remember meeting her at a party.","Tôi nhớ đã gặp cô ấy ở một bữa tiệc."]],
 ["Dùng nhầm khiến câu đổi nghĩa: “I stopped to smoke” nghĩa là dừng lại để hút thuốc, không phải bỏ thuốc."],
 [["“Don't forget ___ milk on your way home.”",["buying","to buy","buy"],1],["“I'll never forget ___ the sea for the first time.”",["seeing","to see","see"],0],["“The laptop is slow. Try ___ it.”",["restarting","to restarting","restart"],0]]),

/* ───────────── CÂU ĐIỀU KIỆN ───────────── */
T("cond-0","A2","Câu điều kiện","Câu điều kiện loại 0","If + hiện tại đơn, hiện tại đơn",
 "Dùng cho sự thật hiển nhiên, quy luật khoa học hoặc kết quả luôn xảy ra. Ở loại này, if có thể thay bằng when mà nghĩa gần như không đổi.",
 [["If you heat ice, it melts.","Nếu bạn đun nóng đá, nó sẽ tan."],["If I drink coffee at night, I can't sleep.","Hễ uống cà phê buổi tối là tôi mất ngủ."],["Plants die if they don't get water.","Cây sẽ chết nếu không có nước."]],
 ["Dùng will trong vế kết quả cho sự thật chung, trong khi loại 0 dùng hiện tại đơn ở cả hai vế."],
 [["“If you mix red and white, you ___ pink.”",["get","will got","got"],0],["Loại 0 dùng cho:",["sự thật chung","ước muốn","quá khứ không có thật"],0],["“Water ___ if you heat it to 100°C.”",["boil","boils","boiled"],1]]),

T("cond-1","A2","Câu điều kiện","Câu điều kiện loại 1","If + hiện tại đơn, S + will + V",
 "Dùng cho tình huống có thể xảy ra ở hiện tại hoặc tương lai và kết quả của nó. Vế if dùng hiện tại đơn dù nghĩa là tương lai, đây là lỗi người Việt rất hay mắc. Có thể thay will bằng can, may, might, should, hoặc dùng câu mệnh lệnh.",
 [["If it rains tomorrow, we will stay at home.","Nếu mai trời mưa, chúng ta sẽ ở nhà."],["If you study hard, you will pass the exam.","Nếu bạn học chăm, bạn sẽ đỗ."],["Call me if you need help.","Cần giúp thì gọi tôi nhé."]],
 ["Dùng will trong vế if: “If it will rain” → “If it rains”."],
 [["“If she ___ early, she'll catch the bus.”",["leaves","will leave","left"],0],["“If you don't hurry, you ___ late.”",["are","will be","would be"],1],["Câu nào đúng?",["If I will see him, I tell him.","If I see him, I'll tell him.","If I saw him, I'll tell him."],1]]),

T("cond-2","B1","Câu điều kiện","Câu điều kiện loại 2","If + quá khứ đơn, S + would + V · If I were you, …",
 "Dùng cho tình huống không có thật hoặc khó xảy ra ở hiện tại, tức là chuyện giả định. Dù dùng quá khứ đơn, câu vẫn nói về hiện tại. Với to be, dạng chuẩn là were cho mọi chủ ngữ, đặc biệt trong câu khuyên “If I were you”.",
 [["If I had more time, I would learn the guitar.","Nếu có nhiều thời gian hơn, tôi sẽ học đàn guitar."],["If I were you, I would accept the offer.","Nếu tôi là bạn, tôi sẽ nhận lời."],["What would you do if you won the lottery?","Bạn sẽ làm gì nếu trúng số?"]],
 ["Dùng would trong vế if: “If I would have money” → “If I had money”.","Dùng will thay would: “If I had money, I will buy” → “I would buy”."],
 [["“If I ___ rich, I'd travel the world.”",["am","were","will be"],1],["“She ___ happier if she lived near the sea.”",["will be","would be","is"],1],["Loại 2 nói về:",["điều không có thật ở hiện tại","sự thật hiển nhiên","điều đã xảy ra"],0]]),

T("cond-3","B1","Câu điều kiện","Câu điều kiện loại 3","If + had + V3, S + would have + V3",
 "Dùng cho tình huống không có thật trong QUÁ KHỨ, thường để nói về sự tiếc nuối hoặc trách móc. Mọi việc đã xảy ra rồi, câu chỉ tưởng tượng một kết quả khác.",
 [["If I had studied harder, I would have passed.","Nếu tôi đã học chăm hơn thì đã đỗ rồi."],["If you had told me, I would have helped you.","Nếu bạn nói với tôi thì tôi đã giúp rồi."],["She wouldn't have missed the flight if she had left earlier.","Nếu đi sớm hơn thì cô ấy đã không lỡ chuyến bay."]],
 ["“If I would have known” → “If I had known”.","Viết thiếu have: “I would passed” → “I would have passed”."],
 [["“If we ___ the map, we wouldn't have got lost.”",["had checked","checked","would check"],0],["“If he had asked, I ___ yes.”",["would say","would have said","will say"],1],["Loại 3 nói về:",["quá khứ không có thật","tương lai","thói quen"],0]]),

T("cond-mixed","B2","Câu điều kiện","Câu điều kiện hỗn hợp","If + had + V3, S + would + V (quá khứ → hiện tại) · If + quá khứ đơn, S + would have + V3 (hiện tại → quá khứ)",
 "Câu hỗn hợp kết hợp hai mốc thời gian khác nhau. Kiểu thường gặp nhất: điều kiện trái với quá khứ dẫn tới kết quả trái với hiện tại. Kiểu thứ hai: một đặc điểm không đúng ở hiện tại đã dẫn tới kết quả khác trong quá khứ.",
 [["If I had taken that job, I would be rich now.","Nếu hồi đó nhận công việc ấy thì giờ tôi giàu rồi."],["If she were more careful, she wouldn't have made that mistake.","Nếu cô ấy cẩn thận hơn thì đã không mắc lỗi đó."],["If we had left earlier, we would be there by now.","Nếu đi sớm hơn thì giờ chúng ta đã tới nơi rồi."]],
 ["Ép mọi câu vào loại 3 dù kết quả nằm ở hiện tại (có “now”)."],
 [["“If I had saved money, I ___ a car now.”",["would have","would have had","will have"],0],["“If he ___ lazy, he would have finished yesterday.”",["isn't","weren't","hadn't"],1],["Dấu hiệu kết quả ở hiện tại:",["now","yesterday","last year"],0]]),

/* ───────────── CÂU BỊ ĐỘNG ───────────── */
T("passive-basic","B1","Câu bị động","Câu bị động cơ bản","S + be + V3 (+ by + người làm) · Hiện tại: am/is/are + V3 · Quá khứ: was/were + V3",
 "Câu bị động dùng khi hành động hoặc đối tượng chịu tác động quan trọng hơn người làm, hoặc khi không biết ai làm. Chuyển “be” theo thì của câu chủ động, động từ chính luôn ở dạng V3. Chỉ thêm by + người làm khi thông tin đó thực sự cần.",
 [["English is spoken all over the world.","Tiếng Anh được nói khắp thế giới."],["My bike was stolen last night.","Xe đạp của tôi bị trộm tối qua."],["This house was built in 1990.","Ngôi nhà này được xây năm 1990."]],
 ["Quên be: “The letter written” → “The letter was written”.","Dùng bị động với động từ không có tân ngữ: “The accident was happened” → “The accident happened”."],
 [["“Rice ___ in many Asian countries.”",["grows","is grown","is grow"],1],["“The window ___ by the boy yesterday.”",["broke","was broken","is broken"],1],["Câu nào sai?",["It was made in Japan.","The problem was happened.","He was born in 1995."],1]]),

T("passive-all","B2","Câu bị động","Bị động ở mọi thì","is being + V3 · was being + V3 · has/have been + V3 · had been + V3 · will be + V3 · modal + be + V3 · is going to be + V3",
 "Công thức chung: chia “be” theo thì của câu chủ động, rồi thêm V3. Thì tiếp diễn dùng being, thì hoàn thành dùng been, động từ khuyết thiếu thì giữ nguyên “be”. Trong văn viết công việc, câu bị động giúp giọng văn khách quan và trang trọng hơn.",
 [["The road is being repaired.","Con đường đang được sửa."],["The report has been sent to the manager.","Bản báo cáo đã được gửi cho quản lý."],["The results will be announced next week.","Kết quả sẽ được công bố vào tuần sau."],["This form must be signed by a parent.","Đơn này phải có chữ ký của phụ huynh."]],
 ["Lẫn being và been: “has being sent” → “has been sent”.","Sau modal quên be: “must signed” → “must be signed”."],
 [["“The house ___ painted at the moment.”",["is being","has been","was"],0],["“All tickets ___ sold.” (đã bán hết)",["have been","are being","will"],0],["“The problem can ___ easily.”",["solve","be solved","been solved"],1]]),

/* ───────────── CÂU TƯỜNG THUẬT ───────────── */
T("reported-statements","B1","Câu tường thuật","Câu tường thuật: câu kể","say (that) + S + V lùi thì · hiện tại → quá khứ · quá khứ → quá khứ hoàn thành · will → would · now → then, today → that day, here → there",
 "Khi kể lại lời người khác bằng động từ ở quá khứ (said, told), ta thường lùi động từ về quá khứ một bậc và đổi đại từ, từ chỉ thời gian, nơi chốn cho hợp. Nếu điều được nói vẫn còn đúng ở hiện tại, có thể không lùi thì.",
 [["She said she was tired.","Cô ấy nói là cô ấy mệt."],["He told me he would call later.","Anh ấy bảo tôi là lát nữa sẽ gọi."],["They said they had finished the work.","Họ nói họ đã làm xong việc."]],
 ["Giữ nguyên đại từ: Lan said: “I am busy” → “Lan said she was busy” (không phải “I was busy”).","Quên đổi will: “He said he will come” → “He said he would come”."],
 [["“I like it,” she said. → She said she ___ it.",["likes","liked","like"],1],["“We will help,” they said. → They said they ___ help.",["will","would","are"],1],["“I'm here now.” → He said he was ___.",["here now","there then","there now"],1]]),

T("reported-questions","B2","Câu tường thuật","Tường thuật câu hỏi và mệnh lệnh","asked + if/whether + S + V · asked + từ để hỏi + S + V (không đảo ngữ) · told/asked + O + (not) to V",
 "Khi tường thuật câu hỏi, câu trở thành câu khẳng định bình thường: chủ ngữ đứng trước động từ, không dùng do/does/did và không có dấu chấm hỏi. Câu hỏi Yes/No dùng if hoặc whether. Mệnh lệnh và lời nhờ chuyển thành tell/ask + người + to V.",
 [["She asked me where I lived.","Cô ấy hỏi tôi sống ở đâu."],["He asked if I had a car.","Anh ấy hỏi tôi có xe hơi không."],["The doctor told me to rest.","Bác sĩ bảo tôi nghỉ ngơi."],["My mum told me not to be late.","Mẹ dặn tôi đừng về muộn."]],
 ["Giữ đảo ngữ: “She asked where did I live” → “She asked where I lived”.","“told me don't go” → “told me not to go”."],
 [["“Where is the station?” → He asked where the station ___.",["is it","was","did be"],1],["“Do you like tea?” → She asked ___ I liked tea.",["that","if","what"],1],["“Close the door.” → He told me ___ the door.",["close","to close","closing"],1]]),

/* ───────────── MỆNH ĐỀ QUAN HỆ ───────────── */
T("relative-defining","B1","Mệnh đề quan hệ","Mệnh đề quan hệ xác định","người: who / that · vật: which / that · sở hữu: whose · nơi chốn: where · thời gian: when",
 "Mệnh đề quan hệ xác định cho biết chính xác ta đang nói về người hay vật nào, nên không thể bỏ đi và không dùng dấu phẩy. That có thể thay cho who hoặc which. Khi đại từ quan hệ là tân ngữ, ta có thể lược bỏ nó: “the book (that) I bought”.",
 [["The woman who lives next door is a doctor.","Người phụ nữ sống cạnh nhà là bác sĩ."],["This is the phone that I bought last week.","Đây là chiếc điện thoại tôi mua tuần trước."],["I know a place where we can eat cheaply.","Tôi biết một chỗ ăn rẻ."],["He's the man whose car was stolen.","Đó là người đàn ông bị trộm xe."]],
 ["Lặp lại tân ngữ: “the book that I bought it” → “the book that I bought”.","Dùng which cho người: “the man which…” → “the man who…”."],
 [["“The girl ___ won the prize is my cousin.”",["which","who","whose"],1],["“That's the hotel ___ we stayed.”",["which","where","who"],1],["“I met a man ___ son is a pilot.”",["who","whose","whom"],1]]),

T("relative-nondefining","B2","Mệnh đề quan hệ","Mệnh đề quan hệ không xác định","…, who/which/whose/where …, (có dấu phẩy, KHÔNG dùng that, không lược đại từ)",
 "Mệnh đề không xác định chỉ thêm thông tin phụ về một người hay vật đã rõ, bỏ đi câu vẫn đủ nghĩa. Mệnh đề luôn nằm giữa hai dấu phẩy và không dùng that. Which còn có thể thay cho cả mệnh đề phía trước.",
 [["My mother, who is 60, still works full-time.","Mẹ tôi năm nay 60 tuổi mà vẫn làm việc toàn thời gian."],["Da Nang, which is in central Vietnam, has beautiful beaches.","Đà Nẵng, nằm ở miền Trung, có những bãi biển rất đẹp."],["He passed the exam, which surprised everyone.","Anh ấy đỗ, điều đó khiến ai cũng bất ngờ."]],
 ["Dùng that sau dấu phẩy: “Hanoi, that is…” → “Hanoi, which is…”.","Quên dấu phẩy khiến người đọc hiểu nhầm thành mệnh đề xác định."],
 [["“Paris, ___ I visited last year, is lovely.”",["that","which","where"],1],["Câu nào đúng?",["My boss, that is kind, helped me.","My boss, who is kind, helped me.","My boss who is kind, helped me."],1],["“She was late, ___ made him angry.”",["which","that","what"],0]]),

/* ───────────── CÂU HỎI ───────────── */
T("question-tags","B1","Câu hỏi","Câu hỏi đuôi (Question tags)","câu khẳng định, + đuôi phủ định? (You're tired, aren't you?) · câu phủ định, + đuôi khẳng định? (She doesn't smoke, does she?)",
 "Câu hỏi đuôi dùng để xác nhận thông tin hoặc mở lời trò chuyện. Đuôi dùng lại trợ động từ của câu chính, hoặc do/does/did nếu câu không có trợ động từ, và đổi khẳng định thành phủ định và ngược lại. Một số trường hợp đặc biệt: I am → aren't I, Let's → shall we.",
 [["It's a nice day, isn't it?","Hôm nay trời đẹp nhỉ?"],["You don't eat meat, do you?","Bạn không ăn thịt phải không?"],["She finished the report, didn't she?","Cô ấy làm xong báo cáo rồi, đúng không?"],["Let's go, shall we?","Mình đi nhé?"]],
 ["Dùng “right?” hoặc “isn't it?” cho mọi câu như kiểu “phải không” tiếng Việt.","Chọn sai trợ động từ: “He likes tea, isn't he?” → “doesn't he?”"],
 [["“You can swim, ___?”",["can you","can't you","don't you"],1],["“I'm late, ___?”",["amn't I","aren't I","am I"],1],["“They went home, ___?”",["didn't they","weren't they","don't they"],0]]),

/* ───────────── CẤU TẠO TỪ ───────────── */
T("prefixes","B1","Cấu tạo từ","Tiền tố: un-, re-, dis-, mis-, over-","un- / dis- / in- / im- = không, ngược lại · re- = làm lại · mis- = làm sai · over- = quá mức · under- = chưa đủ",
 "Tiền tố gắn vào đầu từ để đổi nghĩa nhưng thường giữ nguyên từ loại. Biết vài tiền tố phổ biến giúp bạn đoán nghĩa hàng trăm từ mới. Ví dụ: happy → unhappy, write → rewrite, understand → misunderstand, sleep → oversleep.",
 [["I'm sorry, I misunderstood your question.","Xin lỗi, tôi hiểu nhầm câu hỏi của bạn."],["Please rewrite this paragraph.","Làm ơn viết lại đoạn này."],["She disagrees with the plan.","Cô ấy không đồng ý với kế hoạch."],["I overslept and missed the bus.","Tôi ngủ quên nên lỡ xe buýt."]],
 ["Ghép sai tiền tố: “unpossible” → “impossible”, “dishonest” chứ không phải “unhonest”."],
 [["Từ trái nghĩa của “agree”:",["unagree","disagree","misagree"],1],["“Làm nóng lại” là:",["reheat","overheat","misheat"],0],["“Ăn quá nhiều” là:",["undereat","overeat","miseat"],1]]),

T("suffixes","B1","Cấu tạo từ","Hậu tố và họ từ (word family)","V → N: -tion, -ment, -ance, -er · Adj → N: -ness, -ity · N → Adj: -ful, -less, -ous, -al · Adj → Adv: -ly · Adj → V: -ize, -en",
 "Hậu tố thường làm đổi từ loại. Học theo họ từ, ví dụ decide → decision → decisive → decisively, giúp bạn dùng đúng dạng trong từng vị trí của câu. Trong bài thi điền từ, hãy xác định vị trí cần loại từ gì trước, rồi mới chọn hậu tố.",
 [["Her kindness made everyone happy.","Sự tốt bụng của cô ấy làm ai cũng vui."],["The instructions were useless.","Phần hướng dẫn chẳng có ích gì."],["We need to widen the road.","Chúng ta cần mở rộng con đường."]],
 ["Dùng sai dạng trong họ từ: “He is very success” → “He is very successful”.","“-less” mang nghĩa phủ định: careless là bất cẩn, không phải “ít cẩn thận hơn”."],
 [["“His ___ was a big surprise.” (arrive)",["arrive","arrival","arriving"],1],["“The movie was ___.” (thú vị, enjoy)",["enjoyable","enjoyment","enjoyably"],0],["“Please speak ___.” (clear)",["clear","clearly","clarity"],1]]),

/* ───────────── CỤM ĐỘNG TỪ & LIÊN TỪ ───────────── */
T("phrasal-verbs","B1","Cụm động từ & liên kết","Cụm động từ (Phrasal verbs) cơ bản","động từ + tiểu từ (up, off, on, out, down…) → nghĩa mới · loại tách được: turn the TV off / turn it off · loại không tách: look after the kids",
 "Cụm động từ gồm động từ và một tiểu từ, thường mang nghĩa khác hẳn động từ gốc (give up là từ bỏ, không phải “cho lên”). Với cụm tách được, nếu tân ngữ là đại từ thì bắt buộc đặt ở giữa: “turn it off”, không nói “turn off it”. Người bản xứ dùng cụm động từ rất nhiều trong giao tiếp.",
 [["I get up at six every day.","Tôi dậy lúc sáu giờ mỗi ngày."],["Please turn it off before you leave.","Tắt nó đi trước khi về nhé."],["She looks after her younger brother.","Cô ấy chăm sóc em trai."],["Don't give up! You can do it.","Đừng bỏ cuộc! Bạn làm được mà."]],
 ["“Pick up it” → “Pick it up”.","Dịch từng chữ rồi đoán sai nghĩa: “run out of” là hết (đồ dùng), không phải “chạy ra khỏi”."],
 [["“Can you ___ the light?” (bật)",["turn on","turn up","turn off"],0],["Câu nào đúng?",["Put on it.","Put it on.","Put it in on."],1],["“We've run out of milk” nghĩa là:",["Chúng tôi chạy đi mua sữa","Chúng tôi hết sữa rồi","Sữa bị đổ"],1]]),

T("linking-words","B1","Cụm động từ & liên kết","Từ nối (Linking words)","Tương phản: although/though + mệnh đề · despite/in spite of + N/V-ing · however, … · Nguyên nhân: because + mệnh đề · because of + N · Kết quả: so, therefore · Thêm ý: moreover, in addition",
 "Từ nối giúp bài nói và bài viết mạch lạc. Điều quan trọng là xem phía sau cần một mệnh đề (có chủ ngữ và động từ) hay chỉ một cụm danh từ. However và therefore thường đứng đầu câu, có dấu phẩy phía sau.",
 [["Although it was raining, we went out.","Dù trời mưa, chúng tôi vẫn ra ngoài."],["Despite the rain, we went out.","Bất chấp trời mưa, chúng tôi vẫn ra ngoài."],["The flight was delayed because of the storm.","Chuyến bay bị hoãn vì bão."],["The price is high. However, the quality is excellent.","Giá cao. Tuy nhiên, chất lượng rất tốt."]],
 ["“Despite it was late” → “Although it was late” hoặc “Despite being late”.","“Because the traffic” → “Because of the traffic”."],
 [["“___ his illness, he went to work.”",["Although","Despite","Because"],1],["“She stayed home ___ she was sick.”",["because of","because","despite"],1],["“It's expensive. ___, I'll buy it.”",["However","Although","Because"],0]]),

/* ───────────── GIỚI TỪ ───────────── */
T("prep-time","A1","Giới từ","Giới từ chỉ thời gian: in, on, at","at + giờ, thời điểm (at 7 o'clock, at night, at the weekend) · on + ngày, thứ (on Monday, on 2 May) · in + tháng, năm, mùa, buổi (in June, in 2025, in the morning)",
 "Hãy nhớ theo hình tam giác ngược: in cho khoảng thời gian lớn (tháng, năm, mùa, thế kỷ), on cho ngày cụ thể, at cho thời điểm chính xác. Không dùng giới từ trước this, next, last, every: “next Monday”, không nói “on next Monday”.",
 [["The meeting is at 9 a.m. on Monday.","Cuộc họp lúc 9 giờ sáng thứ Hai."],["I was born in 1995.","Tôi sinh năm 1995."],["We often go out at night.","Chúng tôi hay ra ngoài vào buổi tối."]],
 ["“in Monday” → “on Monday”.","“on next week” → “next week”."],
 [["“My birthday is ___ July.”",["on","in","at"],1],["“See you ___ Friday.”",["in","at","on"],2],["“The film starts ___ 8 p.m.”",["at","on","in"],0]]),

T("prep-place","A1","Giới từ","Giới từ chỉ nơi chốn: in, on, at","in + không gian bao quanh (in the room, in Hanoi) · on + bề mặt (on the table, on the wall) · at + một điểm, địa chỉ (at the door, at 12 Le Loi Street)",
 "In dùng khi vật nằm bên trong một không gian, on dùng khi vật nằm trên một bề mặt, at dùng cho một điểm hoặc địa điểm cụ thể. Một số cụm cần nhớ: on the bus, in a car, at home, at work, at school.",
 [["There's a picture on the wall.","Trên tường có một bức tranh."],["She is waiting at the bus stop.","Cô ấy đang đợi ở trạm xe buýt."],["My parents live in Da Lat.","Bố mẹ tôi sống ở Đà Lạt."]],
 ["“I'm in home” → “I'm at home”.","“on the car” → “in the car”, nhưng “on the bus/train/plane”."],
 [["“The cat is sleeping ___ the sofa.”",["on","at","in"],0],["“I live ___ Ho Chi Minh City.”",["at","in","on"],1],["“She got ___ the bus.”",["in","on","at"],1]]),

/* ───────────── TỪ DỄ NHẦM ───────────── */
T("make-do","A2","Từ dễ nhầm","Make hay Do?","make = tạo ra, làm nên (make a cake, make a mistake, make money, make a decision, make friends) · do = thực hiện việc, nhiệm vụ (do homework, do the dishes, do business, do exercise, do your best)",
 "Cả hai đều có nghĩa “làm” trong tiếng Việt nên rất dễ nhầm. Quy tắc chung: make khi tạo ra thứ gì đó mới, do khi thực hiện một công việc hay hoạt động. Tuy vậy, nhiều cụm là cố định, nên học theo cụm (collocation) là chắc chắn nhất.",
 [["I made a big mistake.","Tôi đã mắc một lỗi lớn."],["Have you done your homework?","Con làm bài tập về nhà chưa?"],["She makes a lot of money.","Cô ấy kiếm được nhiều tiền."],["I do yoga twice a week.","Tôi tập yoga hai lần một tuần."]],
 ["“do a mistake” → “make a mistake”.","“make homework” → “do homework”."],
 [["“Can you ___ me a favour?”",["make","do","take"],1],["“We need to ___ a decision.”",["make","do","have"],0],["“I'll ___ the cooking tonight.”",["make","do","take"],1]]),

T("say-tell","A2","Từ dễ nhầm","Say hay Tell?","say + something (to somebody): say hello, say sorry · tell + somebody + something: tell me the truth · tell a story / a lie / a joke",
 "Cả hai đều có nghĩa “nói”, nhưng tell thường cần người nghe ngay phía sau (tell me, tell her), còn say thì không. Nếu muốn nhắc tới người nghe với say, phải thêm to: “say to me”. Tell còn đi với một số cụm cố định như tell a story, tell a lie, tell the time.",
 [["She said she was busy.","Cô ấy nói là cô ấy bận."],["Please tell me the truth.","Làm ơn nói thật với tôi."],["He told us a funny story.","Anh ấy kể cho chúng tôi một câu chuyện vui."]],
 ["“He said me…” → “He told me…”.","“Tell sorry” → “Say sorry”."],
 [["“Can you ___ me the way to the station?”",["say","tell","speak"],1],["“Don't forget to ___ thank you.”",["say","tell","talk"],0],["“She ___ that she was hungry.”",["told","said","said me"],1]]),

T("collocations","B1","Từ dễ nhầm","Collocations thường gặp","heavy rain (không phải strong rain) · strong coffee · take a photo · catch a cold · pay attention · have a shower · fast food · high price",
 "Collocation là những cặp từ người bản xứ hay dùng chung với nhau. Dịch từng chữ từ tiếng Việt thường cho ra cụm nghe lạ tai, ví dụ “mưa to” không phải “big rain” mà là “heavy rain”. Khi học từ mới, hãy ghi cả cụm thay vì từ đơn lẻ.",
 [["There was heavy rain last night.","Tối qua mưa to."],["Can you take a photo of us?","Bạn chụp giúp chúng tôi một tấm ảnh nhé?"],["Please pay attention to the teacher.","Hãy chú ý nghe thầy cô giảng."]],
 ["“open the light” → “turn on the light”.","“learn knowledge” nghe không tự nhiên, nên nói “gain knowledge”."],
 [["“Uống thuốc” là:",["drink medicine","take medicine","eat medicine"],1],["“Mắc lỗi” là:",["do a mistake","make a mistake","have a mistake"],1],["“Kẹt xe” tự nhiên nhất là:",["heavy traffic","strong traffic","big traffic"],0]]),

/* ───────────── NÂNG CAO ───────────── */
T("wish","B2","Câu nâng cao","Wish và If only","wish/if only + quá khứ đơn (ước cho hiện tại) · wish + had + V3 (tiếc về quá khứ) · wish + would + V (mong người khác thay đổi)",
 "Wish dùng để nói điều ta mong khác với thực tế. Ước cho hiện tại thì lùi về quá khứ đơn, tiếc nuối về quá khứ thì dùng quá khứ hoàn thành. If only có nghĩa giống wish nhưng cảm xúc mạnh hơn. Wish + would dùng để phàn nàn về hành động của người khác.",
 [["I wish I had more free time.","Ước gì tôi có nhiều thời gian rảnh hơn."],["If only I had listened to you.","Giá mà tôi đã nghe lời bạn."],["I wish you would stop talking.","Ước gì bạn thôi nói đi."]],
 ["Dùng hiện tại sau wish: “I wish I am taller” → “I wish I were taller”.","Dùng wish cho điều có thể xảy ra trong tương lai. Trường hợp này phải dùng hope: “I hope you pass”."],
 [["“I wish I ___ speak French.”",["can","could","will"],1],["“If only I ___ that car. It broke down.”",["didn't buy","hadn't bought","don't buy"],1],["“Good luck! I ___ you get the job.”",["wish","hope","if only"],1]]),

T("subjunctive","C1","Câu nâng cao","Thức giả định (Subjunctive)","suggest / recommend / insist / demand + that + S + V nguyên mẫu · It is essential / vital / important that + S + V nguyên mẫu · It's (high) time + S + quá khứ đơn",
 "Thức giả định dùng trong văn phong trang trọng để nói về đề xuất, yêu cầu hay sự cần thiết. Động từ trong mệnh đề that giữ dạng nguyên mẫu với MỌI chủ ngữ, kể cả he/she, và phủ định là not + V. Cấu trúc “It's time + quá khứ đơn” mang nghĩa đã đến lúc phải làm gì đó rồi.",
 [["The doctor recommended that he stop smoking.","Bác sĩ khuyên anh ấy bỏ thuốc lá."],["It is essential that every student be on time.","Điều cốt yếu là mọi học sinh phải đúng giờ."],["It's high time we went home.","Đã đến lúc chúng ta phải về nhà rồi."]],
 ["“I suggest that he goes” → “I suggest that he go” (văn trang trọng).","“It's time we go” → “It's time we went”."],
 [["“She insisted that he ___ the truth.”",["tells","tell","told"],1],["“It's important that she ___ late.”",["not be","isn't","won't be"],0],["“It's time you ___ a job.”",["find","found","will find"],1]]),

T("inversion","C1","Câu nâng cao","Đảo ngữ (Inversion)","Never / Rarely / Seldom / Not only / Hardly … when / No sooner … than / Only then / Under no circumstances + trợ động từ + S + V · Had I known… = If I had known… · Should you need… = If you need…",
 "Đảo ngữ đưa trạng từ mang nghĩa phủ định hoặc hạn chế lên đầu câu để nhấn mạnh, khi đó trợ động từ đứng trước chủ ngữ như trong câu hỏi. Cấu trúc này rất trang trọng, hay gặp trong văn viết học thuật, bài phát biểu và bài thi IELTS. Câu điều kiện cũng có thể đảo ngữ bằng cách bỏ if.",
 [["Never have I seen such a beautiful sunset.","Tôi chưa bao giờ thấy hoàng hôn nào đẹp như vậy."],["Not only is she smart, but she is also kind.","Cô ấy không chỉ thông minh mà còn tốt bụng."],["Had I known the truth, I would have acted differently.","Nếu biết sự thật, tôi đã hành động khác."],["Should you need any help, please contact us.","Nếu cần hỗ trợ, xin vui lòng liên hệ với chúng tôi."]],
 ["Quên trợ động từ: “Never I have seen” → “Never have I seen”.","“Not only she is…” → “Not only is she…”."],
 [["“Rarely ___ such talent.”",["we see","do we see","we do see"],1],["“No sooner had I arrived ___ it started to rain.”",["when","than","then"],1],["“___ you see him, tell him to call me.”",["Should","Had","Were to"],0]]),

T("cleft","C1","Câu nâng cao","Câu chẻ (Cleft sentences)","It is/was + phần nhấn mạnh + that/who + phần còn lại · What + S + V + is/was + phần nhấn mạnh · All I want is…",
 "Câu chẻ tách câu làm hai để làm nổi bật một thông tin. Kiểu “It was… that…” nhấn mạnh người, vật, thời gian hay nơi chốn. Kiểu “What I need is…” đưa điều quan trọng xuống cuối câu, rất tự nhiên trong văn nói và khi thuyết trình.",
 [["It was my sister who broke the vase.","Chính chị tôi là người làm vỡ bình hoa."],["It was in 2015 that we first met.","Chính năm 2015 là lúc chúng tôi gặp nhau lần đầu."],["What I need is a long holiday.","Điều tôi cần là một kỳ nghỉ dài."],["All I want is some peace and quiet.","Tất cả những gì tôi muốn là chút yên tĩnh."]],
 ["“What I need it is…” → “What I need is…” (không thêm it).","Lặp chủ ngữ: “It was John that he called” khi muốn nói John là người gọi → “It was John who called”."],
 [["“___ was the price that surprised me.”",["What","It","This"],1],["“What I love about Hanoi ___ the food.”",["is","it is","are being"],0],["Câu nào nhấn mạnh “yesterday”?",["It was yesterday that I saw her.","Yesterday it was I saw her.","What yesterday I saw her."],0]]),

T("participle-clauses","C1","Câu nâng cao","Mệnh đề phân từ (rút gọn mệnh đề)","V-ing … (chủ động) · V3 … (bị động) · Having + V3 … (hành động xảy ra trước) · điều kiện: hai mệnh đề phải cùng chủ ngữ",
 "Mệnh đề phân từ giúp câu gọn và trang trọng hơn bằng cách bỏ liên từ và chủ ngữ. Dùng V-ing khi chủ ngữ tự làm hành động, V3 khi chủ ngữ chịu tác động, và Having + V3 khi muốn nhấn mạnh hành động đó xảy ra trước. Điều quan trọng nhất: chủ ngữ ngầm hiểu phải trùng với chủ ngữ của mệnh đề chính.",
 [["Feeling tired, she went to bed early.","Thấy mệt, cô ấy đi ngủ sớm."],["Built in 1902, the bridge is still in use.","Được xây năm 1902, cây cầu vẫn đang được sử dụng."],["Having finished the report, he went home.","Làm xong báo cáo, anh ấy về nhà."],["The man sitting by the window is my boss.","Người đàn ông ngồi cạnh cửa sổ là sếp tôi."]],
 ["Sai chủ ngữ: “Walking to work, the rain started” (mưa không đi bộ!) → “Walking to work, I got caught in the rain”.","Lẫn V-ing và V3: “Writing in 1990, the book…” → “Written in 1990, the book…”."],
 [["“___ in 2010, the company now has 500 staff.”",["Founding","Founded","Having founding"],1],["“___ the email, she closed her laptop.”",["Having sent","Sent","Having send"],0],["Câu nào đúng?",["Opening the door, the cat ran out.","Opening the door, I saw the cat run out.","Opened the door, I saw the cat."],1]]),

T("hedging","C1","Câu nâng cao","Nói giảm, nói tránh (Hedging)","It seems/appears that … · tend to + V · may/might/could · arguably, to some extent, relatively · I'd suggest / It might be worth + V-ing",
 "Trong email công việc và văn học thuật, người bản xứ thường không khẳng định quá chắc mà làm mềm câu nói để lịch sự và khách quan hơn. Thay vì “This is wrong”, họ nói “This might not be quite right”. Biết dùng hedging giúp bạn góp ý khéo léo, rất hữu ích khi làm việc với đối tác nước ngoài.",
 [["It seems that the data is incomplete.","Có vẻ như dữ liệu chưa đầy đủ."],["Customers tend to prefer faster delivery.","Khách hàng thường thích giao hàng nhanh hơn."],["It might be worth checking the numbers again.","Có lẽ nên kiểm tra lại số liệu."],["This is arguably the best option we have.","Có thể nói đây là phương án tốt nhất của chúng ta."]],
 ["Dịch thẳng kiểu ra lệnh: “You must fix this” → “Could you take another look at this?”","Lạm dụng “maybe” cho mọi câu. Hãy đa dạng: seem, tend to, might, to some extent."],
 [["Cách góp ý mềm mỏng nhất:",["Your plan is bad.","It might be worth reviewing the plan.","You must change the plan."],1],["“Young people ___ spend more time online.”",["tend to","tend","are tend to"],0],["“___ that the client is unhappy.”",["It seems","It is seem","Seems it"],0]])
];
window.GRAMMAR = G;

/* Word-class trainer list: [word, class, suffix hint] — class: n | v | adj | adv */
window.GRAMMAR_WORDCLASS = [
 ["happiness","n","-ness thường tạo danh từ từ tính từ (happy → happiness)."],
 ["government","n","-ment là đuôi danh từ (govern → government)."],
 ["information","n","-tion là đuôi danh từ rất phổ biến."],
 ["decision","n","-sion là đuôi danh từ (decide → decision)."],
 ["teacher","n","-er chỉ người làm việc gì đó, là danh từ."],
 ["actor","n","-or chỉ người, là danh từ."],
 ["freedom","n","-dom là đuôi danh từ (free → freedom)."],
 ["childhood","n","-hood là đuôi danh từ chỉ giai đoạn, trạng thái."],
 ["friendship","n","-ship là đuôi danh từ chỉ mối quan hệ."],
 ["ability","n","-ity là đuôi danh từ (able → ability)."],
 ["importance","n","-ance là đuôi danh từ (important → importance)."],
 ["difference","n","-ence là đuôi danh từ (different → difference)."],
 ["journalist","n","-ist chỉ người làm nghề, là danh từ."],
 ["tourism","n","-ism là đuôi danh từ chỉ ngành, học thuyết."],
 ["kindness","n","-ness là đuôi danh từ."],
 ["development","n","-ment là đuôi danh từ."],
 ["realize","v","-ize là đuôi động từ."],
 ["organize","v","-ize là đuôi động từ."],
 ["simplify","v","-ify là đuôi động từ (simple → simplify)."],
 ["shorten","v","-en biến tính từ thành động từ (short → shorten)."],
 ["widen","v","-en biến tính từ thành động từ (wide → widen)."],
 ["activate","v","-ate thường là đuôi động từ."],
 ["create","v","-ate thường là đuôi động từ."],
 ["apologize","v","-ize là đuôi động từ."],
 ["identify","v","-ify là đuôi động từ."],
 ["strengthen","v","-en là đuôi động từ (strength → strengthen)."],
 ["educate","v","-ate là đuôi động từ."],
 ["modernize","v","-ize là đuôi động từ (modern → modernize)."],
 ["beautiful","adj","-ful nghĩa là “đầy”, tạo tính từ."],
 ["careless","adj","-less nghĩa là “không có”, tạo tính từ."],
 ["dangerous","adj","-ous là đuôi tính từ."],
 ["comfortable","adj","-able là đuôi tính từ (có thể…)."],
 ["possible","adj","-ible là đuôi tính từ."],
 ["national","adj","-al là đuôi tính từ (nation → national)."],
 ["active","adj","-ive là đuôi tính từ."],
 ["economic","adj","-ic là đuôi tính từ."],
 ["childish","adj","-ish là đuôi tính từ (trẻ con, hơi…)."],
 ["friendly","adj","Bẫy! -ly gắn vào DANH TỪ (friend) tạo tính từ: friendly, lovely, lonely."],
 ["useful","adj","-ful là đuôi tính từ."],
 ["famous","adj","-ous là đuôi tính từ."],
 ["creative","adj","-ive là đuôi tính từ."],
 ["visible","adj","-ible là đuôi tính từ."],
 ["cultural","adj","-al là đuôi tính từ (culture → cultural)."],
 ["lovely","adj","Bẫy! love là danh từ, thêm -ly thành tính từ."],
 ["quickly","adv","-ly gắn vào TÍNH TỪ (quick) tạo trạng từ."],
 ["carefully","adv","careful (tính từ) + -ly → trạng từ."],
 ["happily","adv","happy → happily: đổi y thành i rồi thêm -ly."],
 ["easily","adv","easy → easily: tính từ + -ly → trạng từ."],
 ["slowly","adv","slow (tính từ) + -ly → trạng từ."],
 ["seriously","adv","serious (tính từ) + -ly → trạng từ."],
 ["finally","adv","final (tính từ) + -ly → trạng từ."],
 ["recently","adv","recent (tính từ) + -ly → trạng từ."],
 ["extremely","adv","extreme (tính từ) + -ly → trạng từ."],
 ["suddenly","adv","sudden (tính từ) + -ly → trạng từ."],
 ["honestly","adv","honest (tính từ) + -ly → trạng từ."],
 ["badly","adv","bad (tính từ) + -ly → trạng từ."]
];
})();
