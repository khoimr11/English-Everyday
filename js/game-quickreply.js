/* Cacao English: "Phản xạ giao tiếp", route #/game/quickreply
   Cacao nhắn một câu (có đọc), chọn câu đáp tự nhiên nhất trong 3 câu trước khi hết 6 giây. Một lượt 60 giây.
   Kỷ lục: state.flags.quickreplyBest = {A2:điểm, B1:điểm, B2:điểm} */
(function(){
const A=window.App; if(!A||!A.route) return;
const {route,view,$,$$,esc}=A;
const SECS=60, QSECS=6;

/* mỗi dòng: câu Cacao nói|câu đáp đúng|câu sai 1|câu sai 2|giải thích */
const RAW={
A2:`Thanks so much for your help!|You're welcome!|Yes, I am.|Me too thanks.|Được cảm ơn thì đáp “You're welcome”. Hai câu kia không dùng để đáp lời cảm ơn.
Thank you for the coffee.|My pleasure.|Yes, please.|I'm thank you.|“My pleasure” = rất vui được mời. “Yes, please” là nhận lời mời, còn “I'm thank you” sai ngữ pháp.
Thanks for waiting for me.|No problem.|Yes, I wait.|Congratulations!|“No problem” = không sao đâu. “Yes, I wait” không đáp lại lời cảm ơn và sai thì.
Here's your pen. Thanks for lending it.|Any time.|I'm lending.|Good night.|“Any time” = lúc nào cần cứ bảo nhé.
I'm sorry I'm late.|That's okay.|You're welcome.|Yes, you are late me.|Nhận lời xin lỗi thì nói “That's okay”. “You're welcome” chỉ dùng đáp lời cảm ơn.
Oh, sorry! I stepped on your foot.|Don't worry about it.|Thank you very much.|Yes, it's my foot.|“Don't worry about it” = không sao đâu.
Sorry, I broke your cup.|Never mind. Are you okay?|Good idea!|You're welcome to break.|“Never mind” để trấn an người xin lỗi, hỏi thêm “Are you okay?” rất tự nhiên.
I'm sorry, I forgot your name.|No worries. I'm Linh.|My name forgets too.|Yes, please do.|Người ta quên tên thì trấn an rồi nhắc lại tên mình.
Would you like some tea?|Yes, please.|Yes, I like.|I'm liking it yesterday.|Được mời đồ ăn thức uống thì nói “Yes, please” hoặc “No, thanks”.
Do you want to come to my party on Saturday?|Sure, I'd love to!|Yes, I do want come.|Happy birthday to me.|“I'd love to” là cách nhận lời mời. “Want come” thiếu “to”.
Let's have lunch together.|Good idea!|Yes, we are.|I had it tomorrow.|“Let's...” là rủ rê, đáp “Good idea!”. “Yes, we are” không khớp câu rủ.
Can you come to dinner tonight?|Sorry, I can't. I'm busy.|No, I don't can.|Dinner is a meal.|Từ chối lịch sự: xin lỗi + lý do. “Don't can” sai, phải là “can't”.
How about going to the park?|That sounds great.|About two kilometers.|Yes, I go to yesterday.|“How about...?” là lời đề nghị, không phải câu hỏi khoảng cách.
I like your shirt!|Thank you! It's new.|No, I don't like you.|Yes, you like.|Được khen thì cảm ơn, có thể kể thêm một chút.
Your English is very good.|Thanks, that's kind of you.|Yes, I'm very English.|No, you are good English.|Nhận lời khen: “Thanks, that's kind of you”.
What a cute dog!|Thanks! His name is Milo.|Yes, I am cute.|I'm sorry to hear that.|Người ta khen chó của bạn: cảm ơn và giới thiệu nó.
This cake is delicious!|I'm glad you like it.|Yes, you are delicious.|I'm sorry for your cake.|“I'm glad you like it” = mừng là bạn thích.
How are you?|I'm fine, thanks. And you?|I'm twenty years old.|Yes, I am how.|“How are you?” hỏi thăm sức khỏe, không hỏi tuổi.
Nice to meet you.|Nice to meet you too.|Me too nice.|Yes, you meet me.|Câu đáp chuẩn khi mới gặp: “Nice to meet you too”.
Where are you from?|I'm from Vietnam.|I'm from two years.|Yes, I from.|“Where... from?” hỏi quê quán. “I from” thiếu động từ to be.
What do you do?|I'm a teacher.|I'm doing fine, thanks.|Yes, I do.|“What do you do?” là hỏi nghề nghiệp.
It's really hot today, isn't it?|Yes, it's boiling!|Yes, today is Monday.|No, I'm not hot it.|Nói chuyện thời tiết thì đồng tình và thêm cảm nhận.
Have a nice weekend!|You too!|Yes, I have.|Me also have.|Được chúc thì chúc lại: “You too!”.
See you tomorrow.|Bye, see you!|Yes, I see you now.|Nice to meet you.|Chào tạm biệt. “Nice to meet you” chỉ dùng khi mới gặp.
How was your weekend?|It was great, thanks.|It is Sunday weekend.|I'm going to was good.|Hỏi về việc đã qua thì trả lời bằng quá khứ “was”.
Do you have any brothers or sisters?|Yes, I have one sister.|Yes, I am a sister one.|No, I'm not have.|“Do you have...?” đáp bằng “I have...”.
What time is it?|It's half past three.|It's three hours.|Yes, I have time it.|Nói giờ dùng “It's...”. “Three hours” là khoảng thời gian 3 tiếng.
Can you help me with this box?|Of course!|Yes, I helped box.|You're welcome.|Được nhờ thì đáp “Of course!”.
Could you open the window, please?|Sure, no problem.|Yes, I could yesterday.|The window is a window.|“Could you...?” là lời nhờ, không hỏi khả năng trong quá khứ.
Please send me the photo.|OK, I'll send it now.|OK, I sending you it yesterday.|Yes, please me.|Nhận việc: “I'll + động từ”.
Can I use your phone, please?|Sure, here you are.|Yes, you use can.|I'm a phone.|Đưa đồ cho ai thì nói “Here you are”.
Are you free this afternoon?|Yes, after three o'clock.|No, it costs money.|Yes, I free am.|“Free” ở đây là rảnh, không phải miễn phí.
I failed my test.|Oh, I'm sorry to hear that.|Congratulations!|That's very nice.|Tin buồn thì bày tỏ sự cảm thông.
My cat is sick.|Oh no, I hope it gets better.|Good for you!|Yes, I am sick cat.|“I hope it gets better” = mong nó mau khỏe.
I've got a bad headache.|You should take a rest.|Me too thank you.|That sounds fun!|Người ta đau đầu thì khuyên nghỉ ngơi.
I lost my wallet.|Oh no! Where did you last see it?|Well done!|Yes, please lose it.|Mất đồ thì chia buồn và hỏi giúp.
I can't find my keys.|Shall I help you look?|I can't find too keys me.|Enjoy your meal!|Đề nghị giúp: “Shall I help you...?”.
It's my birthday today!|Happy birthday!|Happy new year!|You're welcome.|Sinh nhật thì chúc “Happy birthday!”.
I passed my driving test!|Well done!|What a pity.|I'm sorry to hear that.|Tin vui thì khen “Well done!”.
We're getting married!|Congratulations!|Get well soon.|Never mind.|Cưới hỏi thì chúc “Congratulations!”. “Get well soon” dành cho người ốm.
I got a new job.|That's great news!|That's terrible.|Yes, you are job.|Chúc mừng tin vui bằng “That's great news!”.
Good luck with your exam!|Thanks, I'll need it.|Good luck too exam me.|You're welcome.|Được chúc may mắn thì cảm ơn.
I'm going on holiday tomorrow.|Have a great time!|Welcome back!|Sorry to hear that.|Người sắp đi chơi thì chúc vui. “Welcome back” dùng khi họ đã về.
Enjoy your meal.|Thank you.|Yes, I am enjoy.|Me too.|Được chúc ngon miệng thì nói “Thank you”. “Me too” lạ vì người phục vụ không ăn cùng.
Excuse me, is this seat free?|Yes, go ahead.|No, it's two dollars.|Yes, I'm free today.|“Go ahead” = cứ tự nhiên ngồi.
What's your favorite food?|I love noodles.|I am favorite noodles.|Yes, I'm food.|Hỏi món yêu thích thì nêu món, dùng “I love...”.
Do you mind if I sit here?|Not at all.|Yes, I mind to sit.|I mind sit you.|“Do you mind...?” = bạn có phiền không. Đồng ý phải nói “Not at all”; “Yes” ở đây nghĩa là có phiền.
Sorry, can you say that again?|Sure. I said the shop is closed.|Yes, that again.|No, I say can't again.|Được nhờ nhắc lại thì đồng ý rồi nhắc lại.
How do you go to work?|By motorbike.|Very well, thank you.|I go to work yes.|“How do you go...?” hỏi phương tiện.
Get well soon!|Thank you, I hope so.|Congratulations to you!|Yes, I get soon.|Được chúc mau khỏe thì cảm ơn.`,

B1:`I really appreciate you covering my shift.|Happy to help. You'd do the same for me.|Yes, you should appreciate it a lot, because it was very hard.|I'm appreciate too.|“Happy to help” đáp lời cảm ơn rất tự nhiên. “I'm appreciate” sai vì appreciate là động từ.
Thanks for the lift this morning.|Don't mention it. It was on my way.|Yes, I have lifted it for you in this morning.|Thanks you too for lift.|“Don't mention it” = có gì đâu. “Lift” là đi nhờ xe.
I can't thank you enough for your advice.|I'm just glad it helped.|No, you can't.|Please try to thank more.|Người ta cảm ơn rất nhiều thì khiêm tốn nói mừng vì đã giúp được.
Thanks for having me over last night.|It was lovely to have you.|Yes, you had me.|You're welcome to having.|“Thanks for having me” = cảm ơn đã mời đến nhà.
I'm so sorry for keeping you waiting.|No worries, I've only just got here.|You're welcome to wait.|I'm agree with your sorry.|“I've only just got here” giúp người kia đỡ áy náy.
Sorry, I completely forgot to call you back.|That's all right. These things happen.|Yes, you are forgetting me ever.|Don't mention it, my pleasure.|“These things happen” = chuyện thường thôi.
I apologise for the mistake in your order.|Thanks. Can you send the right one today?|You're welcome, we are always happy to make the mistake.|I'm also apologise.|Khách nhận lời xin lỗi rồi đề nghị cách giải quyết.
Sorry, I've spilled coffee on your notes.|Don't worry, I've got a copy.|Cheers, that's very kind of you to give me the coffee!|Yes, I spill also.|Trấn an bằng “Don't worry” và nói rằng không mất gì.
Would you like to join us for dinner on Friday?|I'd love to. What time?|Yes, I would like join.|No, I wouldn't. Bye.|“I'd love to” + hỏi giờ. “Would like join” thiếu “to”; từ chối cộc lốc là bất lịch sự.
Do you fancy going to the cinema tonight?|I'd love to, but I've got to work late.|Yes, I am fancy to going to the cinema tonight with you.|No, my clothes aren't fancy.|“Do you fancy...?” = bạn có muốn... không. Từ chối khéo: “I'd love to, but...”.
We're having a barbecue. Why don't you come?|Sounds fun! Shall I bring anything?|Because I am not coming to the barbecue of you.|Why not you come also?|“Why don't you...?” là lời mời, không phải hỏi lý do.
How about meeting up next week?|Sure, is Tuesday good for you?|It was about a meeting.|Yes, how about it was.|Đồng ý rồi đề xuất ngày cụ thể.
That presentation was really impressive.|Thanks, I'm glad it went well.|Yes, I'm a very impressive person in the presentation.|No, it was impressed.|Nhận lời khen nhẹ nhàng; tự khen “I'm very impressive” nghe kiêu.
I love what you've done with your hair.|Oh, thank you! I fancied a change.|Yes, I have done with my hair finished.|I love it you too hair.|“I fancied a change” = mình muốn đổi gió.
You're such a good cook!|That's sweet of you. It's an easy recipe.|Yes, I'm cooking very goodly since I was small.|Never mind, don't worry.|Cảm ơn lời khen và khiêm tốn một chút. “Goodly” là lỗi, phải là “well”.
Your flat is so cosy.|Thanks! Make yourself at home.|Yes, it costs a lot of cosy.|I'm sorry to hear that.|“Make yourself at home” = cứ tự nhiên như ở nhà.
How's it going?|Not bad, thanks. How about you?|It's going to the office by the bus number eight.|By bus, usually.|“How's it going?” = dạo này thế nào.
What have you been up to lately?|Not much, just work really.|I'm up to the second floor.|I have been up at six.|“Been up to” = dạo này làm gì.
Did you catch the match last night?|Yes, what a game!|No, I don't catch fish.|Yes, I catched it.|“Catch a match” = xem trận đấu. Quá khứ của catch là “caught”.
Any plans for the holidays?|I'm thinking of visiting my parents.|Yes, I plan to visited.|The holidays are plans.|“I'm thinking of + V-ing” để nói dự định.
How long have you worked here?|For about three years.|Since three years.|I work here at eight.|Khoảng thời gian dùng “for”; “since” đi với mốc thời gian.
Could you send me the report by five?|Sure, you'll have it by then.|Yes, I could sent it.|No, I'm not a report.|Nhận việc kèm cam kết thời hạn.
Can you take a look at this email before I send it?|Of course. Give me two minutes.|Yes, I look like this email.|I'm looking forward to it was.|“Take a look at” = xem qua. “Look like” là trông giống.
Would you mind printing these for me?|No, not at all.|Yes, sure, I'd mind.|I mind to print.|Với “Would you mind...?”, đồng ý làm thì đáp “No, not at all”.
Can we move our meeting to Thursday?|Thursday works for me.|Yes, we can moved.|I'm work on Thursday moving.|“... works for me” = mình thấy được.
Are you able to help me with the new client?|Sure, what do you need?|Yes, I able.|No, the client is new.|Đồng ý và hỏi cụ thể cần gì. “I able” thiếu “am”.
I'm afraid I didn't get the job.|I'm really sorry. Something better will come up.|Don't be afraid, the job is not going to hurt you.|Well done, you deserve it!|“I'm afraid” ở đây là “tiếc là”, không phải sợ.
My grandfather passed away last week.|I'm so sorry for your loss.|Did he pass the exam?|Oh, good for him.|“Pass away” = qua đời. Câu chia buồn chuẩn: “I'm so sorry for your loss”.
The flight's been cancelled.|Oh no! What are we going to do now?|Great, have a nice flight!|Yes, I cancel it is.|Tin xấu thì phản ứng và bàn cách xử lý.
I've been feeling really stressed lately.|Sorry to hear that. Want to talk about it?|That's really exciting news, I'm so happy for you!|You should more stressed.|Lắng nghe và gợi mở: “Want to talk about it?”.
Someone stole my bike.|That's awful! Have you told the police?|You're very welcome, it was my pleasure to do it.|Lucky you!|Mất cắp là tin xấu: cảm thông và hỏi đã báo công an chưa.
I've just been promoted!|Congratulations, you've earned it!|Congratulation for your boss was promote you last day.|Oh dear, never mind.|“Congratulations” luôn có “s”. “You've earned it” = xứng đáng lắm.
We're expecting a baby!|That's wonderful news!|What are you waiting for?|I expect so.|“Expecting a baby” = sắp có em bé.
I finally finished my marathon!|Wow, you must be so proud!|You must to proud.|What a shame.|“Must be” để đoán cảm xúc; sau must không có “to”.
I've got an interview tomorrow.|Good luck! I'm sure you'll do well.|Good lucky to you interview.|Congratulations on failing.|Trước phỏng vấn thì chúc “Good luck” và động viên.
I think this café is the best in town.|I couldn't agree more.|I'm agree with you.|Yes, I think the town.|“I couldn't agree more” = hoàn toàn đồng ý. “Agree” là động từ, không dùng “I'm agree”.
I hate waking up early.|Me too.|Me neither.|So I am.|Câu khẳng định thì đồng tình bằng “Me too”; “Me neither” dành cho câu phủ định.
I don't like horror films.|Me neither.|Me too.|So do I don't.|Câu phủ định thì đồng tình bằng “Me neither”.
Is it okay if I leave a bit early today?|Sure, as long as your work's done.|Yes, you are early a bit.|It's okay if I leave too you.|“As long as” = miễn là.
Could you tell me where the station is?|Go straight and turn left at the bank.|Yes, I could.|The station is where you are tell.|Đây là lời hỏi đường, chỉ trả lời “Yes, I could” là chưa giúp gì.
Are you ready to order?|Could we have a few more minutes?|Yes, I am ready for order it a few minutes ago.|No, I'm not an order.|Chưa chọn xong thì xin thêm ít phút.
Do you need a hand with those bags?|That'd be great, thanks.|No, I have two hands.|Yes, I need hand you.|“Need a hand” = cần giúp một tay.
Sorry, I can't make it on Saturday.|That's a pity. Maybe another time.|Great, I'm really looking forward to seeing you Saturday!|What did you make?|“Can't make it” = không đến được.
It was great catching up with you.|You too. Let's not leave it so long next time.|Yes, you caught me up when I was running very fast.|Nice to meet you, I'm new.|“Catch up” = gặp lại hàn huyên.
Say hello to your family for me.|I will, thanks.|Hello, my family.|Yes, I say you.|“I will” = mình sẽ chuyển lời.
I haven't seen you for ages!|I know! How have you been?|I'm eighteen ages.|Yes, you don't see.|“For ages” = lâu lắm rồi.
What do you think of the new design?|I like it, especially the colours.|Yes, I am thinking about what do I think of it.|Yes, I do think of.|Câu hỏi ý kiến cần nêu nhận xét, không trả lời Yes/No.
Would you like a refill?|I'm good, thanks.|I'm well like refill.|Yes, I would have been.|“I'm good, thanks” = từ chối lịch sự, đủ rồi.
You must be exhausted after that shift.|I am. I can't wait to get home.|Yes, I must to be exhaust.|No, you mustn't be tired after me.|“You must be...” là đoán cảm nhận, đáp đồng tình rồi nói thêm.
Do you want me to pick you up from the airport?|That would be lovely, thank you.|Yes, I want you pick me up.|No, the airport is too heavy to pick.|“That would be lovely” = được vậy thì tốt quá. Sau “want” cần “to”.`,

B2:`Thanks a million for sorting that out.|Not a problem. Glad I could help.|No, a million is too much money, I can't take it.|You're thankful.|“Thanks a million” chỉ là cảm ơn rất nhiều, không phải tiền.
I owe you one for fixing my laptop.|Don't be silly, it took five minutes.|Yes, you owe me one dollar, so please pay it now.|No, you don't own me.|“I owe you one” = mình nợ bạn một lần. “Own” là sở hữu, khác “owe”.
You really didn't have to get me a present.|I wanted to. You've been so helpful.|Yes, I had to do it because you forced me to.|OK, give it back then.|“You didn't have to” là cách cảm ơn khi nhận quà; đáp rằng mình muốn tặng.
I'm terribly sorry, I've double-booked us.|No harm done. Shall we reschedule?|That's terribly of you.|I'm booking sorry too.|“No harm done” = không sao cả.
I shouldn't have snapped at you earlier.|It's fine. I know you're under pressure.|No, you shouldn't snap any photo of me at earlier time.|Yes, I shouldn't have too.|“Snap at someone” = gắt gỏng với ai.
Sorry to bother you, but have you got a minute?|Sure, what's up?|Yes, you're bothering.|No, I have sixty seconds only one.|“What's up?” = có chuyện gì thế. Đồng ý nghe một cách thân thiện.
My apologies for the late reply.|No worries, I know it's been a busy week.|I accept you to apologise me.|Your reply is very lately of you.|Thông cảm cho việc trả lời muộn bằng “No worries”.
We'd love you to join us at our wedding.|We wouldn't miss it for the world!|We'd love you join too.|I'm afraid we'd love to not.|“Wouldn't miss it for the world” = nhất định sẽ đến.
Fancy grabbing a bite after work?|I'd better not, I've got an early start.|Sorry, I never bite anybody after I finish my work.|I'd better not to, I early.|“Grab a bite” = đi ăn nhanh. Sau “I'd better not” không thêm “to”.
Are you up for a hike this Sunday?|Count me in!|I'm up at seven.|Yes, I'm up to hiking was.|“Count me in” = cho mình tham gia với.
We're short of one player. Any chance you could step in?|Go on then, but I'm a bit rusty.|Yes, I'll step on the chance.|There is a small chance of rain.|“Step in” = vào thế chỗ; “rusty” = lâu không chơi nên cứng tay.
You handled that complaint brilliantly.|Thanks, I just tried to stay calm.|Yes, I have a handle.|The complaint was brilliantly by me too.|Nhận lời khen và chia sẻ ngắn về cách làm.
That jacket really suits you.|Thanks! I wasn't sure about it at first.|No, it isn't a suit, it is only one jacket of me.|I suit it very much too you.|“Suits you” = hợp với bạn.
I don't know how you manage to do it all.|Honestly, I don't always! But thanks.|I manage by a manager who is doing all of the things.|Neither you know.|Đây là lời khen; đáp khiêm tốn, hài hước là tự nhiên nhất.
Lovely weather we're having, isn't it?|Makes a nice change, doesn't it?|Yes, we are having it lovely weather.|No, I haven't got any weather.|Small talk: đồng tình nhẹ nhàng, “makes a nice change” = đổi gió dễ chịu.
So, how are you finding the new job?|I'm really enjoying it so far.|I found it on a website yesterday morning.|I'm finding, yes.|“How are you finding...?” = bạn thấy thế nào, không hỏi tìm ở đâu.
How was your trip? Did you have a good flight?|Not bad, though we were delayed an hour.|I have been flighted very good since yesterday morning.|Yes, I will have one.|Kể ngắn gọn chuyến đi ở thì quá khứ.
Rumour has it you're moving to Da Nang.|Word travels fast! Yes, in June.|Yes, the rumour has me.|No, I'm not moved yet to was.|“Rumour has it” = nghe đồn; “Word travels fast” = tin lan nhanh ghê.
Would you mind if I borrowed your charger?|Not at all, help yourself.|I don't mind to borrow you my one.|Yes, I would mind to borrowed it.|“Would you mind” = có phiền không. Đồng ý thì nói “Not at all”; sau “don't mind” dùng V-ing.
Could you possibly cover the Monday meeting for me?|Sure. Just send me the agenda.|Yes, I possibly could have covering.|I'll cover it with a blanket.|“Cover a meeting” = dự thay. Nhờ gửi chương trình họp là tự nhiên.
I need those figures on my desk first thing.|Consider it done.|The first thing is a desk.|I will have do it yet.|“Consider it done” = cứ yên tâm, sẽ xong.
Can you keep me in the loop on this project?|Absolutely, I'll update you every Friday.|Yes, I'll put you in a circle.|I'm loop keeping already it.|“Keep me in the loop” = cập nhật cho mình.
Any chance we could push the deadline back?|Let me check with the client first.|Yes, push it hardly.|The chance is at the back.|“Push back a deadline” = lùi hạn.
Shall we call it a day?|Good idea, I'm shattered.|Yes, let's call it Tuesday.|I called it yesterday a day.|“Call it a day” = nghỉ tay; “shattered” = mệt rã rời.
Are we on the same page about the budget?|Yes, we're keeping it under 50 million.|No, I am still reading on the page number twelve.|We are same paging.|“On the same page” = cùng hiểu như nhau.
I'm afraid we've had to let Tom go.|Oh, that's a real shame. How's he taking it?|Where did you let him go on holiday?|Good, I hope he enjoys the trip.|“Let someone go” = cho ai nghỉ việc.
We lost the contract to a competitor.|That's a blow. We'll bounce back.|Congratulations to us all!|Did you look under the desk?|“That's a blow” = cú sốc đấy; “bounce back” = gượng dậy.
I've been turned down for the loan.|How frustrating. Is there another option?|Great, please turn the loan up a little bit louder!|You're turned on by it.|“Turn down” = từ chối.
My car broke down on the motorway.|What a nightmare! Are you okay?|I hope it feels sad soon.|Well done for breaking it.|“What a nightmare!” = khổ thế. Hỏi thăm người trước.
I'm really gutted about the result.|I can imagine. You worked so hard for it.|I'm so glad that you are really pleased about it!|Yes, fish should be gutted.|“Gutted” = cực kỳ thất vọng.
We've decided to call off the wedding.|I'm so sorry. I'm here if you need me.|Who did you call?|How exciting, congratulations!|“Call off” = hủy. Nói mình luôn ở bên.
I got the scholarship!|No way! That's amazing!|No way, you can't go this road.|Hard luck, try again.|“No way!” ở đây là ngạc nhiên vui mừng.
Our startup has just secured funding.|That's fantastic. You must be over the moon.|So you must be standing on the moon at the moment.|That's a pity, I'm sorry.|“Over the moon” = sung sướng tột độ, khác “on the moon”.
It's our tenth anniversary today.|Congratulations! Here's to many more.|Happy tenth birthday to you both.|Many happy returns of the job.|“Here's to many more” = chúc thêm nhiều năm nữa.
Guess what? I'm finally debt-free!|Good for you! That must be a huge relief.|I guess you are what.|Oh dear, how did you lose it?|“Debt-free” = hết nợ. “Good for you” = mừng cho bạn.
I'm thinking of quitting to travel for a year.|Wow, that's a big step. What brought this on?|Yes, you are think of quit the job for travel a year.|I'm sorry for your travel.|“What brought this on?” = điều gì khiến bạn quyết vậy.
I think remote work is overrated.|I see your point, but I'd miss the flexibility.|I am not agree with what are you thinking about it.|Yes, it rates over remote.|Bất đồng lịch sự: “I see your point, but...”.
This queue is taking forever, isn't it?|Tell me about it!|OK, it's a long line of people who wait.|No, it takes never.|“Tell me about it!” = chuẩn luôn, không phải yêu cầu kể.
I'm really nervous about giving this speech.|You'll be fine. Break a leg!|Please don't break anything else.|You should be more nervous.|“Break a leg” = chúc may mắn trước khi biểu diễn.
Do you happen to know when the bank closes?|I think it's half four.|Yes, it happens to me.|No, I didn't happen.|“Do you happen to know” là cách hỏi lịch sự; trả lời thẳng thông tin.
I'll get the bill. It's my treat.|Are you sure? Next one's on me, then.|No, the bill is not a medical treatment for anyone.|Yes, I treat you get.|“My treat” = mình đãi; “on me” = mình trả.
I'd better be off now.|OK, take care. Drive safely.|Yes, you'd better be on.|Off is better than now.|“Be off” = đi về đây.
Sorry, I didn't quite catch your name.|It's Minh. M-I-N-H.|You can't catch it, it's not a ball.|Yes, you didn't quite.|Không nghe rõ tên thì nhắc lại, có thể đánh vần.
How do you fancy taking the lead on this one?|I'd be delighted. When do we start?|I fancy the lead is metal.|By taking it with my hands.|“Take the lead” = đứng ra phụ trách.
No offence, but your report needs some work.|Fair enough. Which part should I fix first?|None taken offence of you report.|Thank you, I'm proud it's perfect.|“Fair enough” = cũng đúng; tiếp thu và hỏi cụ thể.
Thanks for bearing with us during the delay.|No problem, these things can't be helped.|I'm not a bear, thank you.|You're welcome to delaying.|“Bear with” = kiên nhẫn chờ.
Make sure you get some rest this weekend.|Will do. You too.|Yes, I'm made sure.|I will make resting do it.|“Will do” = ừ, mình sẽ làm vậy.
We couldn't have done this without you.|It was a real team effort.|No, you couldn't, obviously.|Without me you have done too.|Được ghi công thì khiêm tốn chia công cho cả nhóm.
I hear congratulations are in order!|Thank you! News travels fast.|Yes, I'm in an order of it.|No, I haven't ordered anything yet.|“Congratulations are in order” = nghe nói có tin đáng chúc mừng.
Sorry to drop this on you at the last minute.|Don't worry, I'll see what I can do.|Be careful, don't drop it on me.|You're welcome to the last minute.|“Drop something on someone” = giao việc gấp bất ngờ.`
};

const DATA={};
for(const l in RAW) DATA[l]=RAW[l].split("\n").map(r=>{ const [en,good,w1,w2,why]=r.split("|"); return {en,good,opts:[good,w1,w2],why}; });
const LV={A2:"Chào hỏi, cảm ơn, mời, chúc mừng",B1:"Trò chuyện, nhờ việc, báo tin",B2:"Thành ngữ và cách nói công sở"};

const mascot=(n,s,c)=>window.Fun&&Fun.mascot?Fun.mascot(n,s,c):"";
const sfx=n=>{ try{ window.Fun&&Fun.sfx&&Fun.sfx(n); }catch(e){} };
const buzz=p=>{ try{ window.Fun&&Fun.buzz&&Fun.buzz(p); }catch(e){} };
const speak=(t,slow)=>{ try{ if(window.Speech) Speech.speak(t,slow?{slow:true}:{}); }catch(e){} };
const hush=()=>{ try{ window.Speech&&Speech.stop&&Speech.stop(); }catch(e){} };
const bests=()=>(A.state.flags&&A.state.flags.quickreplyBest)||{};
const best=l=>+bests()[l]||0;
const mult=c=>Math.min(3,1+Math.floor(c/4));

function css(){
  if(document.getElementById("qrCss")) return;
  const s=document.createElement("style"); s.id="qrCss"; s.textContent=`
.qr-wrap{max-width:560px;margin:0 auto}
.qr-wrap .btn{min-height:44px}
.qr-time{height:10px;border-radius:8px;background:var(--stroke);overflow:hidden}
.qr-time i{display:block;height:100%;background:#A8743C;transform-origin:left}
.qr-time.low i{background:#A6493A}
.qr-combo{min-height:26px;text-align:center;font-weight:800;font-size:15px;color:#8A4B2D}
[data-theme="dark"] .qr-combo{color:#F0C49C}
.qr-chat{display:flex;align-items:flex-end;gap:8px;margin:4px 0 8px}
.qr-ava{flex:none;width:48px}
.qr-bubble{min-width:0;padding:13px 15px;border-radius:20px 20px 20px 4px;border:1px solid var(--stroke);background:linear-gradient(180deg,#FFF6EA,#EBCFA6);color:#4A2E22;font:inherit;font-size:18px;font-weight:700;line-height:1.45;text-align:left;cursor:pointer;overflow-wrap:anywhere}
[data-theme="dark"] .qr-bubble{background:linear-gradient(180deg,#46342A,#33251E);color:#F6E4D1}
.qr-opts{display:grid;gap:8px}
.qr-opt{min-height:54px;padding:10px 14px;border-radius:18px 18px 4px 18px;border:2px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font:inherit;font-size:16px;font-weight:700;line-height:1.4;text-align:right;cursor:pointer;touch-action:manipulation;overflow-wrap:anywhere}
.qr-opt:disabled{cursor:default;opacity:.5}
.qr-opt.good:disabled{opacity:1;background:#DCEBD2;color:#20401F;border-color:#4F7A4A}
.qr-opt.bad:disabled{opacity:1;background:#F4D5CD;color:#6A2318;border-color:#A6493A}
.qr-opt:focus-visible,.qr-bubble:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.qr-fb{margin-top:10px;text-align:center;font-weight:700;font-size:15px;color:var(--ink2);min-height:24px}
.qr-why{text-align:left;margin-top:6px;padding:11px 13px;border-radius:var(--r-md);background:color-mix(in oklab,#EBCFA6 35%,var(--surface-hi));color:var(--ink);font-size:14px;line-height:1.5;font-weight:600}
#qrNext{width:100%;min-height:50px;margin-top:8px;scroll-margin-bottom:110px}
.qr-levels{display:grid;gap:8px;margin:14px auto 0;max-width:380px}
.qr-levels .btn{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;min-height:56px;text-align:left}
.qr-levels small{display:block;font-weight:600;opacity:.8}
.qr-res{display:block;width:100%;text-align:left;padding:9px 12px;border-radius:12px;border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font:inherit;font-size:14px;line-height:1.45;cursor:pointer;overflow-wrap:anywhere}
.qr-res span{display:block;color:var(--ink2)}`;
  document.head.appendChild(s);
}

let stopGame=null;
route(/^\/game\/quickreply$/, ()=>{ if(stopGame) stopGame(); css(); menu(view()); });

function menu(v){
  v.innerHTML=`<div class="qr-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot("happy",110,"float")}
  <h1 class="display">Phản xạ giao tiếp</h1><p>Cacao nhắn một câu, bạn chọn câu đáp tự nhiên nhất trong ${QSECS} giây. Mỗi lượt ${SECS} giây, đúng liên tiếp được nhân điểm. Đồng hồ dừng khi xem giải thích.</p>
  <div class="qr-levels">${Object.keys(LV).map((l,i)=>`<button class="btn ${i?"ghost":"primary"}" data-lv="${l}"><span><b>${l}</b><small>${LV[l]}</small></span><span>Kỷ lục ${best(l)}</span></button>`).join("")}</div></section></div>`;
  $$("[data-lv]",v).forEach(b=>b.onclick=()=>{ sfx("tap"); play(v,b.dataset.lv); });
}

const seen=new Set();   /* tránh lặp câu giữa các lượt trong cùng phiên */
function play(v,level){
  if(stopGame) stopGame();
  const gen=A._gen, hash=location.hash;
  let queue=[], q=null, opts=[], score=0, right=0, total=0, combo=0, top=0, left=SECS, qleft=QSECS, raf=0, last=0, turn=0, shown=0;
  let locked=true, stopped=false;
  const missed=[];

  v.innerHTML=`<div class="qr-wrap">${A.backLink("/train","Thoát")}<div class="gm-top"><div class="gm-stat"><small>Điểm</small><span id="qrS">0</span></div>
  <div class="gm-stat" style="text-align:center"><small>Cấp độ</small><span>${level}</span></div>
  <div class="gm-stat" style="text-align:right"><small>Còn</small><span id="qrT">${SECS}s</span></div></div>
  <div class="gm-bar" aria-hidden="true"><i id="qrBar"></i></div><div class="qr-combo" id="qrC" aria-live="polite"></div>
  <div class="qr-chat"><div class="qr-ava" aria-hidden="true">${mascot("happy",48,"")||"🐱"}</div><button type="button" class="qr-bubble" id="qrQ" lang="en" aria-live="polite" title="Nghe lại"></button></div>
  <div class="qr-time" id="qrQT" aria-hidden="true"><i id="qrQB"></i></div>
  <div class="qr-opts" id="qrO" lang="en" style="margin-top:10px"></div>
  <div class="qr-fb" id="qrF" aria-live="polite"></div></div>`;
  const bar=$("#qrBar",v), qbar=$("#qrQB",v), qt=$("#qrQT",v), box=$("#qrO",v), fb=$("#qrF",v);

  const gone=()=>A._gen!==gen||location.hash!==hash||!bar.isConnected;
  function cleanup(){
    if(stopped) return; stopped=true; if(raf) cancelAnimationFrame(raf); raf=0;
    removeEventListener("hashchange",onHash); removeEventListener("keydown",onKey);
    if(stopGame===cleanup) stopGame=null;
  }
  const onHash=()=>{ if(location.hash!==hash){ cleanup(); hush(); } };
  function paint(){
    bar.style.transform=`scaleX(${Math.max(0,left/SECS)})`; $("#qrT",v).textContent=Math.max(0,Math.ceil(left))+"s";
    qbar.style.transform=`scaleX(${Math.max(0,qleft/QSECS)})`; qt.classList.toggle("low",qleft<2);
  }
  /* cả hai đồng hồ dừng khi đang xem giải thích; chuyển tab không mất giờ */
  function frame(now){
    raf=0; if(stopped) return; if(gone()){ cleanup(); return; }
    const dt=document.hidden?0:Math.min(.1,Math.max(0,(now-(last||now))/1000)); last=now;
    if(!locked){
      left-=dt; qleft-=dt; paint();
      if(left<=0){ end(); return; }
      if(qleft<=0) answer(-1);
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
    q=queue.pop(); seen.add(q); opts=A.shuffle(q.opts); qleft=QSECS; locked=false; shown=Date.now(); const my=++turn;
    $("#qrQ",v).textContent=q.en;
    box.innerHTML=opts.map((o,i)=>`<button type="button" class="qr-opt" data-i="${i}">${esc(o)}</button>`).join("");
    $$(".qr-opt",box).forEach(b=>b.onclick=()=>answer(+b.dataset.i));
    fb.innerHTML=""; paint();
    A.later(()=>{ if(my===turn&&!stopped&&!gone()) speak(q.en); },150);
  }

  /* i = -1 là hết giờ */
  function answer(i){
    /* bỏ qua cú chạm đúp lọt sang câu mới */
    if(locked||stopped||gone()||(i>=0&&Date.now()-shown<300)) return;
    locked=true; total++; const ok=i>=0&&opts[i]===q.good, my=turn;
    $$(".qr-opt",box).forEach((b,j)=>{ b.disabled=true; if(opts[j]===q.good) b.classList.add("good"); else if(j===i) b.classList.add("bad"); });
    hush();
    let head;
    if(ok){
      right++; combo++; top=Math.max(top,combo);
      const gain=10*mult(combo); score+=gain; sfx(combo%4===0?"combo":"right"); buzz(12);
      head=`Chính xác! +${gain}`;
    } else {
      combo=0; sfx("wrong"); buzz([40,30,40]); missed.push({q,pick:i<0?"":opts[i]});
      head=i<0?"Hết giờ!":"Chưa tự nhiên.";
    }
    fb.innerHTML=`${head}<div class="qr-why">${esc(q.why)}</div><button type="button" class="btn primary" id="qrNext">Câu tiếp ▶</button>`;
    const at=Date.now();
    $("#qrNext",v).onclick=()=>{ if(stopped||gone()||my!==turn||Date.now()-at<400) return; hush(); round(); window.scrollTo(0,0); };
    $("#qrNext",v).scrollIntoView({block:"nearest"});
    $("#qrS",v).textContent=score;
    $("#qrC",v).textContent=combo>1?`🔥 Combo ${combo} · điểm x${mult(combo)}`:"";
  }

  function onKey(e){
    if(gone()){ cleanup(); return; }
    if(e.repeat||e.ctrlKey||e.metaKey||e.altKey) return;
    const k=e.key.toLowerCase();
    if(k==="1"||k==="2"||k==="3") answer(+k-1);
    else if(k==="r") speak(q.en);
    else if(k==="enter"&&locked&&!e.target.closest("button,a")){ const n=$("#qrNext",v); if(n){ e.preventDefault(); n.click(); } }
  }

  function end(){
    cleanup(); turn++; hush();
    const prev=best(level), nb=score>prev;
    if(nb){ A.state.flags=A.state.flags||{}; A.state.flags.quickreplyBest={...bests(),[level]:score}; }
    /* trả lời sai bị trừ để bấm bừa không lời XP; không đúng câu nào thì không có XP */
    const xp=right?Math.max(2,Math.min(40,3+right*2-(total-right))):0;
    if(xp&&A.addXP) A.addXP(xp); A.save&&A.save(); sfx("level"); if(nb&&A.confetti) A.confetti();
    v.innerHTML=`<div class="qr-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot(right>=10?"cheer":right>=5?"happy":"think",110,"float")}
    <div class="big">${score}</div><p>${nb?"Kỷ lục mới!":"Kỷ lục "+level+": "+prev}</p><p>Đúng ${right}/${total} câu · Combo dài nhất ${top} · +${xp} XP</p>
    ${missed.length?`<h2 style="font-size:16px;margin:18px 0 8px;color:var(--ink)">Câu nên xem lại (${missed.length})</h2><div style="display:grid;gap:6px">${missed.map((m,i)=>`<button type="button" class="qr-res" data-m="${i}"><b lang="en">🔊 ${esc(m.q.en)}</b><span lang="en">✓ ${esc(m.q.good)}</span><span>${m.pick?"✗ Bạn chọn: "+esc(m.pick):"✗ Hết giờ"}</span><span>${esc(m.q.why)}</span></button>`).join("")}</div>`:""}
    <div class="gm-row"><button class="btn primary" id="gmAgain">Chơi lại</button><button class="btn ghost" id="qrLv">Đổi cấp độ</button><a class="btn ghost" href="#/train">Xong</a></div></section></div>`;
    $$("[data-m]",v).forEach(b=>b.onclick=()=>{ const m=missed[+b.dataset.m].q; speak(m.en+" "+m.good); });
    $("#gmAgain",v).onclick=()=>play(v,level);
    $("#qrLv",v).onclick=()=>menu(v);
    window.scrollTo(0,0);
  }

  $("#qrQ",v).onclick=()=>{ if(!stopped&&q) speak(q.en); };
  stopGame=cleanup; addEventListener("hashchange",onHash); addEventListener("keydown",onKey);
  window.scrollTo(0,0);
  round(); raf=requestAnimationFrame(frame);
}
window.__quickreplyData=DATA;
})();
