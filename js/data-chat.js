/* Conversation room scenarios (offline coach).
   Each turn: b = coach says, vi = Vietnamese, s = sample answers (suggested replies), r = coach reaction after the learner answers */
window.CHATS = [
{id:"meet",title:"Làm quen",level:"A1",cat:"Đời sống",intro:"Coach muốn làm quen với bạn. Trả lời tự nhiên, ngắn gọn.",turns:[
{b:"Hi there! I'm Cacao, your English coach. What's your name?",vi:"Chào bạn! Mình là Cacao, huấn luyện viên tiếng Anh. Bạn tên gì?",s:["My name is Khoi.","Hi Cacao, I'm Khoi. Nice to meet you."],r:"Nice to meet you!"},
{b:"Where are you from, and where do you live now?",vi:"Bạn đến từ đâu, giờ đang sống ở đâu?",s:["I'm from Vietnam. I live in Hanoi.","I'm Vietnamese, and I live in Ho Chi Minh City."],r:"Oh, I'd love to visit one day."},
{b:"What do you do for work?",vi:"Bạn làm nghề gì?",s:["I'm a team leader in e-commerce.","I work in online sales for a furniture brand."],r:"That sounds interesting and busy!"},
{b:"Why are you learning English?",vi:"Vì sao bạn học tiếng Anh?",s:["I want to talk with foreign partners.","I need English for work and travel."],r:"That's a great reason. You'll get there."},
{b:"What do you like to do in your free time?",vi:"Lúc rảnh bạn thích làm gì?",s:["I like traveling and taking photos.","I usually watch movies and play football."],r:"Fun! I like that too."},
{b:"It was great talking to you. See you tomorrow?",vi:"Nói chuyện với bạn vui lắm. Mai gặp lại nhé?",s:["Sure, see you tomorrow!","Thank you, Cacao. See you!"],r:"Bye for now!"}]},
{id:"coffee",title:"Gọi cà phê",level:"A1",cat:"Du lịch",intro:"Bạn đang ở một quán cà phê ở Singapore. Cacao là nhân viên quầy.",turns:[
{b:"Good morning! What can I get for you?",vi:"Chào buổi sáng! Bạn dùng gì ạ?",s:["Can I have an iced latte, please?","I'd like a black coffee, please."],r:"Sure thing."},
{b:"What size would you like? Small, medium or large?",vi:"Bạn muốn cỡ nào? Nhỏ, vừa hay lớn?",s:["Medium, please.","A large one, please."],r:"Got it."},
{b:"For here or to go?",vi:"Dùng ở đây hay mang đi?",s:["For here, please.","To go, please."],r:"No problem."},
{b:"Would you like anything to eat? Our croissants are fresh.",vi:"Bạn có muốn ăn gì không? Bánh sừng bò mới ra lò.",s:["Yes, one croissant, please.","No, thank you. Just the coffee."],r:"Okay!"},
{b:"That's six dollars fifty. How would you like to pay?",vi:"Hết 6 đô 50. Bạn thanh toán bằng gì?",s:["Can I pay by card?","I'll pay in cash."],r:"Perfect. Your order will be ready in two minutes."},
{b:"Here you go. Have a nice day!",vi:"Của bạn đây. Chúc ngày tốt lành!",s:["Thank you, you too!","Thanks a lot!"],r:"Enjoy your coffee!"}]},
{id:"hotel",title:"Phòng khách sạn có sự cố",level:"A2",cat:"Du lịch",intro:"Máy lạnh trong phòng bị hỏng. Bạn gọi xuống lễ tân.",turns:[
{b:"Front desk, this is Cacao speaking. How can I help you?",vi:"Lễ tân, Cacao nghe. Tôi giúp gì được ạ?",s:["Hi, this is room 512. The air conditioner isn't working.","Hello, I have a problem with the air conditioner in my room."],r:"I'm so sorry about that."},
{b:"I'm sorry to hear that. When did you notice the problem?",vi:"Rất tiếc. Bạn thấy sự cố khi nào?",s:["About an hour ago.","When I came back this evening."],r:"Thank you for letting us know."},
{b:"I can send a technician in thirty minutes. Is that okay?",vi:"Tôi có thể cử kỹ thuật viên lên trong 30 phút. Được không ạ?",s:["Thirty minutes is fine. Thank you.","Is there anything faster? It's very hot."],r:"Understood."},
{b:"If it can't be fixed, would you like to change rooms?",vi:"Nếu không sửa được, bạn có muốn đổi phòng không?",s:["Yes, I'd like to change rooms, please.","Yes, if possible, a quiet room."],r:"Of course, I'll prepare one."},
{b:"Is there anything else I can help you with?",vi:"Còn gì tôi giúp được không ạ?",s:["Could I get two more bottles of water?","No, that's all. Thank you very much."],r:"My pleasure. Have a good night."}]},
{id:"supplier",title:"Gọi nhà cung cấp",level:"A2",cat:"Công việc",intro:"Bạn gọi nhà cung cấp để hỏi về lô hàng bị trễ. Cacao đóng vai nhà cung cấp.",turns:[
{b:"Hello, this is Cacao from Golden Wood. How can I help you today?",vi:"Xin chào, Cacao từ Golden Wood. Tôi giúp gì được?",s:["Hi Cacao, this is Khoi from VHG. I'm calling about our order.","Hello, I'm calling to follow up on purchase order 2314."],r:"Sure, let me open your order."},
{b:"I see it here. What would you like to know?",vi:"Tôi thấy đơn rồi. Anh muốn biết gì?",s:["Could you confirm the delivery date?","When will the goods be ready?"],r:"Let me check the schedule."},
{b:"I'm sorry, there was a delay at the factory. The new date is January twentieth.",vi:"Xin lỗi, nhà máy bị chậm. Ngày mới là 20/1.",s:["That's too late for us. Can you speed it up?","Our stock is running low. Is there any way to ship earlier?"],r:"I understand it's urgent."},
{b:"We could ship half of the order on January tenth. Would that work?",vi:"Chúng tôi có thể giao một nửa vào 10/1. Như vậy được không?",s:["Yes, that works. Please ship half first.","That's helpful. Please send the rest as soon as possible."],r:"Great, I'll arrange it."},
{b:"Is there anything else you need from me?",vi:"Anh cần gì thêm không?",s:["Please send me the updated schedule by email.","Could you also send the new invoice?"],r:"Of course, I'll email it today."},
{b:"Thanks for your patience, Khoi. Talk soon.",vi:"Cảm ơn anh đã kiên nhẫn. Hẹn sớm nói chuyện.",s:["Thank you, Cacao. Have a good day.","Thanks for your help. Bye!"],r:"Bye!"}]},
{id:"meeting",title:"Họp với đối tác",level:"B1",cat:"Công việc",intro:"Cuộc họp online với account manager. Hãy chủ động trình bày.",turns:[
{b:"Hi! Can you hear me clearly?",vi:"Chào anh! Anh nghe rõ không?",s:["Yes, I can hear you clearly. How are you?","Yes, loud and clear. Thanks for joining."],r:"Good, thanks!"},
{b:"Great. Shall we start with your plan for next quarter?",vi:"Tốt. Mình bắt đầu với kế hoạch quý tới nhé?",s:["Sure. Today I'd like to share three main points.","Of course. Let me start with our sales results."],r:"Perfect, go ahead."},
{b:"How did your sales perform last quarter?",vi:"Doanh số quý trước thế nào?",s:["Sales increased by fifteen percent compared to last quarter.","Revenue grew, but ad costs were higher than expected."],r:"That's a solid result."},
{b:"What is your biggest challenge right now?",vi:"Thách thức lớn nhất của anh lúc này là gì?",s:["Our biggest challenge is inventory planning.","Shipping delays are our main problem."],r:"That's a common challenge this season."},
{b:"What support do you need from us?",vi:"Anh cần chúng tôi hỗ trợ gì?",s:["We'd like more visibility during the next sale event.","Could you help us with promotion slots in March?"],r:"Let me check what we can do."},
{b:"Thanks for the update. Let's follow up next week.",vi:"Cảm ơn anh đã cập nhật. Tuần sau mình trao đổi tiếp nhé.",s:["Sounds good. I'll send a summary today.","Thank you. I'll email the action items."],r:"Great meeting!"}]},
{id:"interview",title:"Phỏng vấn xin việc",level:"B1",cat:"Công việc",intro:"Cacao là người phỏng vấn ở một công ty nước ngoài.",turns:[
{b:"Thanks for coming in. Could you tell me a little about yourself?",vi:"Cảm ơn bạn đã đến. Bạn giới thiệu đôi chút về mình nhé?",s:["I have six years of experience in e-commerce, mostly on Amazon and Shopee.","I'm a team leader who manages online sales for two brands."],r:"Thank you."},
{b:"What are you most proud of in your current job?",vi:"Bạn tự hào nhất điều gì ở công việc hiện tại?",s:["I'm proud that we grew revenue by thirty percent last year.","I built a small team that works very well together."],r:"Impressive."},
{b:"Tell me about a difficult problem you solved.",vi:"Kể về một vấn đề khó bạn đã giải quyết.",s:["Our listing was suspended, so I wrote an appeal and fixed it in three days.","A shipment was delayed, so we split the order and avoided a stockout."],r:"That shows good problem solving."},
{b:"Why do you want to work with us?",vi:"Vì sao bạn muốn làm việc với chúng tôi?",s:["I want to grow in an international environment.","Your company is growing fast, and I can bring marketplace experience."],r:"Good answer."},
{b:"Do you have any questions for me?",vi:"Bạn có câu hỏi nào cho tôi không?",s:["What does success look like in this role?","Could you tell me more about the team?"],r:"Great question. We'll be in touch soon."}]},
{id:"weekend",title:"Kể chuyện cuối tuần",level:"A2",cat:"Đời sống",intro:"Đầu tuần, Cacao hỏi thăm bạn. Dùng thì quá khứ đơn nhé.",turns:[
{b:"Hey! How was your weekend?",vi:"Này! Cuối tuần của bạn thế nào?",s:["It was great, thanks. How about yours?","It was relaxing. I stayed at home."],r:"Glad to hear that."},
{b:"What did you do on Saturday?",vi:"Thứ Bảy bạn làm gì?",s:["I went to a café with my friends.","I visited my parents and had dinner together."],r:"Sounds lovely."},
{b:"Did you do anything special on Sunday?",vi:"Chủ nhật có gì đặc biệt không?",s:["I watched a movie and cleaned my apartment.","Not really, I just rested and read a book."],r:"Everyone needs a rest day."},
{b:"Was the weather nice?",vi:"Thời tiết có đẹp không?",s:["Yes, it was sunny and warm.","No, it rained all day."],r:"Weather makes a big difference!"},
{b:"Any plans for next weekend?",vi:"Cuối tuần sau có kế hoạch gì không?",s:["I'm going to visit Da Lat.","I'm not sure yet. Maybe I'll go hiking."],r:"Have fun! Tell me about it next week."}]},
{id:"support",title:"Gọi Seller Support",level:"B1",cat:"Công việc",intro:"Listing bị ẩn. Cacao là nhân viên hỗ trợ của sàn.",turns:[
{b:"Thank you for calling Seller Support. What's the issue today?",vi:"Cảm ơn đã gọi. Vấn đề hôm nay là gì ạ?",s:["One of our listings was suppressed yesterday.","Our best-selling product disappeared from search."],r:"I'm sorry to hear that."},
{b:"Could you give me the ASIN, please?",vi:"Anh cho tôi mã ASIN được không?",s:["Sure, I'll send it in the chat now.","Yes, it's in the case I opened this morning."],r:"Thank you, I have it."},
{b:"It looks like the main image doesn't meet our requirements.",vi:"Có vẻ ảnh chính không đạt yêu cầu.",s:["I see. What exactly do we need to change?","Could you tell me which rule we broke?"],r:"Let me explain."},
{b:"The background must be pure white, with no text or logos.",vi:"Nền phải trắng hoàn toàn, không chữ hay logo.",s:["Got it. We'll update the image today.","Understood. How long will it take to reactivate?"],r:"It usually takes up to 24 hours after you update."},
{b:"Is there anything else I can help with?",vi:"Còn gì tôi hỗ trợ được không ạ?",s:["No, that's all. Thank you for your help.","Could you send me a summary of this case?"],r:"You're welcome. Have a great day!"}]}
];
