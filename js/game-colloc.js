/* Cacao English: "Cặp từ đi đôi", route #/game/colloc
   Nhìn cụm khuyết một từ, chọn từ đi kèm tự nhiên trong 4 đáp án. Mỗi lượt 15 câu, 3 tim, có combo.
   Kỷ lục: state.flags.collocBest = {A2:điểm, B1:điểm, B2:điểm} */
(function(){
const A=window.App; if(!A||!A.route) return;
const {route,view,$,$$,esc}=A;
const SIZE=15, LIVES=3;

/* mỗi dòng: loại|cụm khuyết|từ đúng|3 từ sai|nghĩa tiếng Việt|câu ví dụ
   Từ sai phải sai hẳn: sửa hay thêm câu nào thì thử từng từ sai, từ nào người bản xứ Mỹ vẫn nói được thì đổi. */
const RAW={
A2:`an|heavy ___|rain|sun,sky,moon|mưa to|We got caught in heavy rain on the way home.
an|___ coffee|strong|muscular,tough,loud|cà phê đậm|I need a cup of strong coffee this morning.
an|___ food|fast|quick,rapid,hurried|đồ ăn nhanh|He eats too much fast food.
an|___ hair|blond|sunny,wheat,butter|tóc vàng hoe|Her daughter has blond hair and blue eyes.
an|heavy ___|traffic|traffics,movings,goings|giao thông đông đúc|There is heavy traffic downtown after five.
an|___ cold|bad|strong,large,thick|cảm nặng|I can't come because I have a bad cold.
an|___ fever|high|tall,large,thick|sốt cao|The baby had a high fever last night.
an|___ sister|older|bigger-aged,more,taller-aged|chị gái|My older sister lives in Boston.
an|___ friend|best|most,top-good,first-good|bạn thân nhất|Mia has been my best friend since first grade.
an|___ weekend|long|large,tall,wide|kỳ nghỉ cuối tuần dài ngày|We're going camping over the long weekend.
an|___ meal|light|thin,weak,slim|bữa ăn nhẹ|I only want a light meal tonight.
an|___ price|low|short,weak,young|giá thấp|The store sells good shoes at a low price.
an|___ sleeper|heavy|thick,strong,fat|người ngủ say|My brother is a heavy sleeper.
an|___ number|phone|calling,speak,talking|số điện thoại|Can I have your phone number?
an|___ time|free|empty,loose,open-handed|thời gian rảnh|What do you do in your free time?
an|___ mistake|big|tall,high,heavy|lỗi lớn|Selling the house was a big mistake.
vn|___ a decision|make|do,create,build|đưa ra quyết định|You need to make a decision by Friday.
vn|___ homework|do|make,work,play|làm bài tập về nhà|I always do my homework before dinner.
vn|___ a shower|take|make,do,play|tắm vòi sen|I take a shower every morning.
vn|___ a mistake|make|do,take,play|mắc lỗi|Everyone can make a mistake.
vn|___ friends|make|do,build-up,create|kết bạn|It's easy to make friends at this club.
vn|___ a photo|take|make,do,catch|chụp ảnh|Could you take a photo of us?
vn|___ breakfast|have|play,drink,work|ăn sáng|We have breakfast at seven.
vn|___ the bed|make|do,cook,work|dọn giường|Please make the bed before you leave.
vn|___ the dishes|do|play,work,act|rửa bát|I'll cook if you do the dishes.
vn|___ the bus|catch|seize,capture,hunt|bắt kịp xe buýt|Hurry up or we won't catch the bus.
vn|___ money|save|rescue,safety,economize|tiết kiệm tiền|She's trying to save money for a trip.
vn|___ TV|watch|look,see,stare|xem tivi|The kids watch TV after school.
vn|___ a question|ask|say,speak,talk|đặt câu hỏi|May I ask a question?
vn|___ the truth|tell|talk,do,make|nói thật|You should tell the truth.
vn|___ exercise|get|make,play,work|tập thể dục, vận động|I don't get enough exercise during the week.
vn|___ a break|take|play,do,rest|nghỉ giải lao|Let's take a break for ten minutes.
vn|___ a diet|go on|go to,walk on,come in|bắt đầu ăn kiêng|I plan to go on a diet after the holidays.
vn|___ an umbrella|open|turn on,switch on,start|mở ô (dù)|It's starting to pour, so open your umbrella.
av|___ tired|very|much,many,a lot|rất mệt|I'm very tired after work.
av|___ different|completely|tall,fatly,heavily|hoàn toàn khác|The city looks completely different now.
av|___ asleep|fast|quick,rapid,speedy|ngủ say|The dog is fast asleep on the sofa.
av|___ awake|wide|big,large,tall|tỉnh như sáo|I was wide awake at three a.m.
av|___ sorry|really|much,many,a lot|thật sự xin lỗi|I'm really sorry about your bike.
av|___ late|too|much,many,over|quá muộn|It's too late to call him now.
av|___ new|brand|mark,label,logo|mới tinh|He drove up in a brand new car.
av|___ full|completely|entire,highly,strongly|đầy kín|The parking lot is completely full.
av|___ ready|almost|nearby,close,next|gần sẵn sàng|Dinner is almost ready.
av|___ sure|pretty|beautiful,lovely,nicely|khá chắc|I'm pretty sure I locked the door.
av|___ famous|world|earth,globe,planet|nổi tiếng thế giới|The bridge is world famous.
av|___ open|wide|big,large,broad-side|mở toang|Someone left the window wide open.
nn|___ stop|bus|drive,ride,wheel|trạm xe buýt|The bus stop is across the street.
nn|___ card|credit|believe,trust,borrow|thẻ tín dụng|Can I pay by credit card?
nn|traffic ___|light|lamp,candle,bulb|đèn giao thông|Turn left at the traffic light.
nn|___ station|gas|oil,petroleum,liquid|trạm xăng|We need to stop at a gas station.
nn|shopping ___|mall|yard,field,hall|trung tâm mua sắm|We met at the shopping mall.
nn|alarm ___|clock|hour,time,face|đồng hồ báo thức|My alarm clock didn't go off.
nn|living ___|room|chamber,place,house|phòng khách|The sofa is in the living room.
nn|___ room|waiting|delay,pause,stay|phòng chờ|Please have a seat in the waiting room.
nn|parking ___|lot|land,yard,piece|bãi đỗ xe|The parking lot is behind the store.
nn|___ office|post|mail-send,letter,stamp|bưu điện|I mailed the box at the post office.
nn|birthday ___|party|meeting,congress,ceremony|tiệc sinh nhật|Are you coming to my birthday party?
nn|___ machine|washing|washed,cleaned,soaped|máy giặt|The washing machine is making a strange noise.
nn|swimming ___|pool|puddle,bucket,sink|hồ bơi|The hotel has a swimming pool.
nn|___ ticket|plane|flying,sky,wing|vé máy bay|I bought my plane ticket online.
nn|grocery ___|store|house,office,station|cửa hàng tạp hóa|I stopped by the grocery store for milk.
nn|___ forecast|weather|whether,sky,air|dự báo thời tiết|The weather forecast says it will snow.`,

B1:`an|___ smoker|heavy|strong,big-time-much,thick|người hút thuốc nhiều|My grandfather used to be a heavy smoker.
an|___ wind|strong|thick,fat,deep|gió mạnh|A strong wind knocked over the fence.
an|___ accent|strong|powerful-sounding,hard-made,big-sized|giọng địa phương nặng|He speaks with a strong accent.
an|___ reason|main|head,mother,front|lý do chính|The main reason I left was the long commute.
an|___ opportunity|golden|silver-made,goldish,yellow|cơ hội vàng|This job is a golden opportunity for you.
an|___ knowledge|general|generally,whole,usual|kiến thức phổ thông|The quiz tests your general knowledge.
an|___ experience|valuable|worth,value,worthful|kinh nghiệm quý giá|Working abroad was a valuable experience.
an|___ damage|serious|strict,solemn,stern|thiệt hại nghiêm trọng|The fire caused serious damage to the roof.
an|___ importance|great|large,fat,tall|tầm quan trọng lớn|Sleep is of great importance to your health.
an|___ memory|vivid|alive,vivacious,loud|ký ức sống động|I have a vivid memory of my first day at school.
an|___ interest|keen|edged,pointed,spiky|sự quan tâm sâu sắc|She has a keen interest in photography.
an|___ habit|bad|low,weak,sick|thói quen xấu|Biting your nails is a bad habit.
an|___ schedule|busy|noisy,occupied,occupying|lịch trình bận rộn|She has a busy schedule this week.
an|___ trip|business|commerce,trade,office|chuyến công tác|Dad is away on a business trip.
an|___ silence|complete|whole-wide,entire-made,fat|sự im lặng hoàn toàn|The room fell into complete silence.
an|___ majority|vast|widely,tall,fat|đại đa số|The vast majority of students passed the test.
an|___ impression|lasting|staying,remaining-on,continual|ấn tượng khó phai|The speech made a lasting impression on me.
vn|___ attention|pay|spend,cost,price|chú ý|Please pay attention to the instructions.
vn|___ a promise|keep|guard,store,save|giữ lời hứa|He always tries to keep a promise.
vn|___ a risk|take|make,do,play|chấp nhận rủi ro|Sometimes you have to take a risk.
vn|___ an effort|make|do,work,play|nỗ lực|She didn't even make an effort to help.
vn|___ damage|cause|compose,invent,born|gây thiệt hại|Floods can cause damage to farms.
vn|___ a goal|achieve|win over,arrive,reach to|đạt được mục tiêu|Hard work helped him achieve a goal he set years ago.
vn|___ an appointment|schedule|build,draw,plant|đặt lịch hẹn|I'd like to schedule an appointment for Monday.
vn|___ a reservation|make|do,build,take out on|đặt chỗ trước|Did you make a reservation at the restaurant?
vn|___ advice|give|make,do,say|đưa ra lời khuyên|My aunt likes to give advice.
vn|___ weight|lose|miss,fail,leave|giảm cân|He started running to lose weight.
vn|___ a cold|catch|hold,grab,seize|bị cảm lạnh|Wear a jacket or you'll catch a cold.
vn|___ an exam|take|make,play,work|dự thi|I have to take an exam on Friday.
vn|___ a speech|give|say,tell,speak|phát biểu|The manager will give a speech at lunch.
vn|___ interest|show|point,perform,appear|tỏ ra quan tâm|The kids didn't show interest in the museum.
vn|___ a profit|make|do,win,work|có lãi|The shop didn't make a profit last year.
vn|___ responsibility|take|catch,carry off,do|nhận trách nhiệm|I'll take responsibility for the delay.
vn|___ the gap|bridge|road,tie up,sew|thu hẹp khoảng cách|The program aims to bridge the gap between school and work.
av|___ aware|fully|fatly,heavily,thickly|nhận thức rõ|I'm fully aware of the risks.
av|___ recommended|highly|tall,hardy,upward|rất được khuyên dùng|This course is highly recommended.
av|___ disappointed|deeply|lowly,thickly,widely|vô cùng thất vọng|Fans were deeply disappointed by the result.
av|___ injured|seriously|strictly,solemnly,sternly|bị thương nặng|Luckily, nobody was seriously injured.
av|___ available|readily|eagerly,hastily,willingly|có sẵn, dễ tìm|Fresh fruit is readily available here.
av|___ expensive|incredibly|unbelievingly,greatly,largely|đắt không tưởng|Rent downtown is incredibly expensive.
av|___ married|happily|joyful,merry,cheerful|hôn nhân hạnh phúc|My parents have been happily married for thirty years.
av|___ interested|genuinely|truthly,correctly,rightly|thật lòng quan tâm|She seemed genuinely interested in my idea.
av|___ impossible|virtually|visually,virtuously,vitally|gần như không thể|It's virtually impossible to park here on weekends.
av|___ different|significantly|heavily,thickly,tall|khác biệt đáng kể|This year's sales are significantly different from last year's.
av|___ tired|extremely|extreme,utmost,terrible|cực kỳ mệt|The players looked extremely tired.
av|___ related|closely|neighborly,nearby,shortly|liên quan chặt chẽ|The two problems are closely related.
av|___ divided|equally|alike,same-wise,fairly-much|chia đều|The prize money was equally divided among us.
av|___ unaware|completely|fatly,highly,strongly|hoàn toàn không hay biết|I was completely unaware of the change.
av|___ organized|well|good,nice,fine|được tổ chức tốt|The conference was well organized.
av|___ paid|poorly|weakly,thinly,shortly|lương thấp|Many of these jobs are poorly paid.
nn|job ___|interview|exam,asking,answer|buổi phỏng vấn xin việc|I have a job interview tomorrow.
nn|___ service|customer|buyer,buying,money|dịch vụ khách hàng|Call customer service if the item is broken.
nn|___ date|due|owe,debt,pay-must|hạn chót|The due date for the report is Monday.
nn|___ card|business|commerce,trade-man,office-name|danh thiếp|Here's my business card.
nn|___ jam|traffic|car,road-crowd,vehicle|tắc đường|We were stuck in a traffic jam for an hour.
nn|___ rate|exchange|changing-money,swapping,trade-off|tỷ giá hối đoái|What's the exchange rate today?
nn|boarding ___|pass|paper,sheet,page|thẻ lên máy bay|Please show your boarding pass.
nn|___ attendant|flight|fly,plane-going,sky-way|tiếp viên hàng không|The flight attendant brought me some water.
nn|health ___|insurance|insuring,ensurance,safeness|bảo hiểm y tế|My job includes health insurance.
nn|___ pollution|air|wind,sky,breath|ô nhiễm không khí|Air pollution is worse in winter.
nn|___ hour|rush|run,hurry-up,fast|giờ cao điểm|I try not to drive during rush hour.
nn|news ___|article|essay,composition,thesis|bài báo|I read an interesting news article about bees.
nn|___ agency|travel|going,walking,leaving|đại lý du lịch|We booked the tour through a travel agency.
nn|role ___|model|sample,pattern,shape|hình mẫu noi theo|Her teacher was her role model.
nn|bank ___|account|counting,bill-book,tally|tài khoản ngân hàng|I opened a bank account last week.
nn|___ center|fitness|fit,strong-body,healthy|trung tâm thể hình|There's a new fitness center near my office.`,

B2:`an|___ criticism|harsh|rough-made,coarse,hard-set|lời chỉ trích gay gắt|The plan drew harsh criticism from parents.
an|___ concern|growing|raising,enlarging,climbing|mối lo ngại ngày càng tăng|There is growing concern about water quality.
an|___ evidence|compelling|pushing,driving,dragging|bằng chứng thuyết phục|The study offers compelling evidence that sleep affects memory.
an|___ curiosity|insatiable|unfilled,unfed,overeaten|sự tò mò vô độ|Children have an insatiable curiosity about animals.
an|___ consequences|dire|dense,deep-set,thick|hậu quả thảm khốc|Ignoring the warning could have dire consequences.
an|___ reminder|stark|stiff,rigid,sturdy|lời nhắc nhở rõ ràng, phũ phàng|The flood was a stark reminder of the danger.
an|___ effort|concerted|concert,gathered-up,collected|nỗ lực phối hợp|We need a concerted effort to cut waste.
an|___ interest|vested|dressed,invested-on,clothed|lợi ích riêng gắn liền với kết quả|He has a vested interest in the outcome.
an|___ opposition|fierce|wild,thick,cruel|sự phản đối dữ dội|The new tax met fierce opposition.
an|___ demand|soaring|flying,jumping-up,winged|nhu cầu tăng vọt|Soaring demand pushed prices up.
an|___ decline|sharp|pointed,edged,spiky|sự sụt giảm mạnh|The company reported a sharp decline in sales.
an|___ knowledge|thorough|through,fat,careful|kiến thức thấu đáo|She has a thorough knowledge of tax law.
an|___ point|valid|legal-pass,usable,effective-date|ý kiến xác đáng|You raise a valid point about the budget.
an|___ deadline|tight|narrow,thin,small|hạn gấp|We're working on a tight deadline.
an|___ effect|adverse|reverse-bad,backward,against|tác động bất lợi|The drug may have an adverse effect on sleep.
an|___ role|pivotal|turning-around,axle,spinning|vai trò then chốt|Teachers play a pivotal role in this project.
an|___ rumor|unfounded|unbuilt,unplanted,bottomless|tin đồn vô căn cứ|The company denied the unfounded rumor.
vn|___ a concern|raise|rise,lift up,grow|nêu mối lo ngại|I'd like to raise a concern about the schedule.
vn|___ a deadline|meet|see,greet,encounter|kịp hạn|We worked late to meet a deadline.
vn|___ a conclusion|draw|paint,drag out,write down on|rút ra kết luận|It's too early to draw a conclusion.
vn|___ a compromise|reach|arrive,get up to,come|đạt được thỏa hiệp|After hours of talks, they managed to reach a compromise.
vn|___ research|conduct|make,behave,act|tiến hành nghiên cứu|The team will conduct research on sleep habits.
vn|___ a threat|pose|pause,place up,position|gây ra mối đe dọa|Rising seas pose a threat to coastal towns.
vn|___ a contract|terminate|exterminate,determinate,quit|chấm dứt hợp đồng|Either side may terminate a contract with 30 days' notice.
vn|___ restrictions|impose|implant,compose,lean|áp đặt hạn chế|The city may impose restrictions on water use.
vn|___ awareness|raise|rise,ascend,climb|nâng cao nhận thức|The campaign aims to raise awareness of hearing loss.
vn|___ an objective|accomplish|succeed,win,arrive|hoàn thành mục tiêu|The team worked hard to accomplish an objective set in May.
vn|___ pressure|exert|execute,insert,expel|gây sức ép|Investors began to exert pressure on the board.
vn|___ a balance|strike|punch,beat,knock|đạt sự cân bằng|It's hard to strike a balance between work and family.
vn|___ a grudge|hold|grab,catch,wear|để bụng, ôm hận|She doesn't hold a grudge against anyone.
vn|___ doubt on|cast|toss,drop,pitch|làm dấy lên nghi ngờ|The new data cast doubt on the old theory.
vn|___ a lawsuit|file|fill,fold,store|đệ đơn kiện|The tenants decided to file a lawsuit.
vn|___ an impact|have|do,give off,work|có tác động|Social media can have an impact on self-esteem.
vn|___ a priority|set|lay down on,sit,stand|đặt ưu tiên|At the start of each week, I set a priority for the team.
av|___ aware|acutely|sharpened,pointedly,edgily|nhận thức sâu sắc|We are acutely aware of the problem.
av|___ opposed|strongly|fatly,powerfully-built,hard|phản đối mạnh mẽ|Residents are strongly opposed to the plan.
av|___ unlikely|highly|tall,heavily,thickly|rất khó xảy ra|It's highly unlikely that the flight will leave on time.
av|___ qualified|eminently|imminently,famously,emptily|hoàn toàn đủ năng lực|He is eminently qualified for the position.
av|___ different|radically|rootedly,basely,originally|khác biệt tận gốc|The new design is radically different.
av|___ criticized|widely|widthwise,fatly,thickly|bị chỉ trích rộng rãi|The decision was widely criticized.
av|___ intertwined|inextricably|inexpressibly,inexpensively,inexcusably|gắn bó không thể tách rời|The two histories are inextricably intertwined.
av|___ ashamed|bitterly|sourly,saltily,spicily|hổ thẹn cay đắng|He felt bitterly ashamed of what he had said.
av|___ obvious|blindingly|blindly,blinkingly,darkly|rõ như ban ngày|The answer was blindingly obvious.
av|___ exhausted|utterly|utmost,outer,uttermost|hoàn toàn kiệt sức|By midnight we were utterly exhausted.
av|___ populated|densely|fatly,tightly,strongly|đông dân|This is a densely populated area.
av|___ anticipated|eagerly|hungry,sharply,wetly|được háo hức mong chờ|Her eagerly anticipated novel comes out in May.
av|___ mistaken|sorely|sorrowly,painly,achingly-much|lầm to|If you think it will be easy, you are sorely mistaken.
av|___ prohibited|strictly|stiffly,tightly,narrowly|bị cấm nghiêm ngặt|Smoking is strictly prohibited.
av|___ grateful|eternally|foreverly,agelessly,lastingly-on|biết ơn mãi mãi|I will be eternally grateful for your help.
av|___ affected|adversely|adversarially,reversely,contrarily|bị ảnh hưởng xấu|Crops were adversely affected by the drought.
nn|___ chain|supply|give,provide,offering|chuỗi cung ứng|The strike disrupted the supply chain.
nn|___ flow|cash|coin,wallet,purse|dòng tiền|Late payments hurt our cash flow.
nn|___ force|labor|toil,effort,job-doing|lực lượng lao động|Women make up nearly half of the U.S. labor force.
nn|peer ___|pressure|press,push-down,stress weight|áp lực từ bạn bè|Some teens start vaping because of peer pressure.
nn|___ gap|generation|birth,years,young|khoảng cách thế hệ|The argument showed a clear generation gap.
nn|___ footprint|carbon|coal,smoke,soot|dấu chân carbon|Taking the train reduces your carbon footprint.
nn|___ drain|brain|mind,head,skull|chảy máu chất xám|Low salaries have caused a brain drain.
nn|profit ___|margin|edge,border,rim|biên lợi nhuận|Higher costs have squeezed our profit margin.
nn|___ span|attention|notice,focusing-on,caring|khoảng thời gian tập trung|Young children have a short attention span.
nn|___ rate|turnover|overturn,turnabout,turnback|tỷ lệ nghỉ việc|The store has a high turnover rate.
nn|market ___|share|slice-up,portion-out,piece|thị phần|The brand is losing market share.
nn|___ curve|learning|studying,knowing,teaching-up|đường cong học tập (độ khó lúc mới học)|The new software has a steep learning curve.
nn|trade ___|deficit|lack,shortness,absence|thâm hụt thương mại|The country's trade deficit grew last year.
nn|___ mouth|word of|talk of,speech of,voice of|truyền miệng|The café became popular by word of mouth.
nn|food ___|chain|rope,string,cord|chuỗi thức ăn|Sharks are near the top of the food chain.
nn|___ estate|real|true,actual,right|bất động sản|She works in real estate.`
};

const TYPE={an:"Tính từ + danh từ",vn:"Động từ + danh từ",av:"Trạng từ + tính từ",nn:"Danh từ + danh từ"};
const DATA={};
for(const l in RAW) DATA[l]=RAW[l].split("\n").map(r=>{ const [t,p,a,d,vi,ex]=r.split("|"); return {t,p,a,d:d.split(","),vi,ex,en:p.replace("___",a)}; });
const LV={A2:"Cụm hằng ngày: heavy rain, make a decision",B1:"Công việc, học tập: pay attention, fully aware",B2:"Cụm nâng cao: strike a balance, dire consequences"};

const mascot=(n,s,c)=>window.Fun&&Fun.mascot?Fun.mascot(n,s,c):"";
const sfx=n=>{ try{ window.Fun&&Fun.sfx&&Fun.sfx(n); }catch(e){} };
const buzz=p=>{ try{ window.Fun&&Fun.buzz&&Fun.buzz(p); }catch(e){} };
const speak=t=>{ try{ if(window.Speech) Speech.speak(t,{}); }catch(e){} };
const hush=()=>{ try{ window.Speech&&Speech.stop&&Speech.stop(); }catch(e){} };
const bests=()=>(A.state.flags&&A.state.flags.collocBest)||{};
const best=l=>+bests()[l]||0;
const myLevel=()=>{ const l=String((A.state.profile&&A.state.profile.level)||""); return /^(B2|C)/.test(l)?"B2":/^B1/.test(l)?"B1":"A2"; };

function css(){
  if(document.getElementById("coCss")) return;
  const s=document.createElement("style"); s.id="coCss"; s.textContent=`
.co-wrap{max-width:560px;margin:0 auto}
.co-wrap .btn{min-height:44px}
.co-hearts{font-size:17px;letter-spacing:2px;color:#A6493A}
.co-stage{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:148px;padding:14px 10px;border-radius:var(--r-xl);border:1px solid var(--stroke);box-shadow:var(--shadow);text-align:center;background:linear-gradient(180deg,#FBEFDD,#F1D6B8);color:#4A2E22}
[data-theme="dark"] .co-stage{background:linear-gradient(180deg,#46342A,#33251E);color:#F6E4D1}
.co-type{font-size:12px;font-weight:700;opacity:.8}
.co-q{margin:8px 0 0;font-size:28px;font-weight:800;line-height:1.3;overflow-wrap:anywhere}
.co-blank{display:inline-block;min-width:3.5em;border-bottom:4px solid currentColor}
.co-opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:12px}
.co-opt{min-width:0;min-height:62px;padding:10px 6px;border-radius:var(--r-md);border:2px solid var(--stroke);border-bottom-width:5px;background:var(--surface-hi);color:var(--ink);font:inherit;font-size:17px;font-weight:800;overflow-wrap:anywhere;cursor:pointer;touch-action:manipulation}
.co-opt:disabled{cursor:default;color:var(--ink)}
.co-opt.good{border-color:var(--good);background:color-mix(in oklab,var(--good) 35%,var(--surface-hi))}
.co-opt.bad{border-color:var(--bad);background:color-mix(in oklab,var(--bad) 30%,var(--surface-hi))}
.co-fb{margin-top:10px;text-align:center;font-weight:700;font-size:15px;color:var(--ink2);overflow-wrap:anywhere}
#coNext{width:100%;min-height:50px;margin-top:8px;scroll-margin-bottom:110px}
.co-levels{display:grid;gap:8px;margin:14px auto 0;max-width:400px}
.co-levels .btn{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;min-height:56px;text-align:left}
.co-levels small{display:block;font-weight:600;opacity:.8}
.co-list{display:grid;gap:6px;margin-top:10px}
.co-res{display:block;width:100%;text-align:left;padding:9px 12px;border-radius:12px;border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font:inherit;font-size:14px;line-height:1.45;cursor:pointer;overflow-wrap:anywhere}
.co-res span{display:block;color:var(--ink2)}`;
  document.head.appendChild(s);
}

let stopGame=null;
route(/^\/game\/colloc$/, ()=>{ if(stopGame) stopGame(); css(); menu(view()); });

function menu(v){
  const mine=myLevel();
  v.innerHTML=`<div class="co-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot("happy",110,"float")}
  <h1 class="display">Cặp từ đi đôi</h1><p>Chọn từ đi cùng tự nhiên nhất, rồi nghe cả cụm và xem ví dụ. Một lượt ${SIZE} câu, có ${LIVES} tim. Đúng liên tiếp được thêm điểm.</p>
  <div class="co-levels">${Object.keys(LV).map(l=>`<button class="btn ${l===mine?"primary":"ghost"}" data-lv="${l}"><span><b>${l}</b><small>${LV[l]}</small></span><span>Kỷ lục ${best(l)}</span></button>`).join("")}</div></section></div>`;
  $$("[data-lv]",v).forEach(b=>b.onclick=()=>{ sfx("tap"); play(v,b.dataset.lv); });
}

const seen={};   /* tránh lặp câu giữa các lượt trong cùng phiên */
/* chia đều 4 loại cụm trong mỗi lượt */
function deal(lv){
  const used=seen[lv]||(seen[lv]=new Set());
  const piles=Object.keys(TYPE).map(t=>{
    const all=DATA[lv].filter(x=>x.t===t);
    let free=all.filter(x=>!used.has(x));
    if(free.length<4){ all.forEach(x=>used.delete(x)); free=all; }
    return A.shuffle(free.slice());
  });
  A.shuffle(piles);
  return A.shuffle(Array.from({length:SIZE},(_,i)=>piles[i%piles.length][Math.floor(i/piles.length)]));
}

function play(v,level){
  if(stopGame) stopGame();
  const gen=A._gen, hash=location.hash, deck=deal(level);
  let n=0, q=null, opts=[], lives=LIVES, score=0, combo=0, top=0, right=0, asked=0, over=true, shown=0, stopped=false;
  const missed=[];

  v.innerHTML=`<div class="co-wrap">${A.backLink("/train","Thoát")}<div class="gm-top"><div class="gm-stat"><small>Điểm</small><span id="coS">0</span></div>
  <div class="gm-stat" style="text-align:center"><small>Câu · ${level}</small><span id="coN"></span></div>
  <div class="gm-stat" style="text-align:right"><small>Tim</small><span id="coH" class="co-hearts"></span></div></div>
  <div class="gm-bar" aria-hidden="true"><i id="coBar"></i></div>
  <div class="co-stage" id="coQ"></div><div class="co-opts" id="coO"></div>
  <div class="co-fb" id="coF" aria-live="polite"></div><div id="coA"></div></div>`;
  const bar=$("#coBar",v);

  const gone=()=>A._gen!==gen||location.hash!==hash||!bar.isConnected;
  function cleanup(){
    if(stopped) return; stopped=true;
    removeEventListener("hashchange",onHash); removeEventListener("keydown",onKey);
    if(stopGame===cleanup) stopGame=null;
  }
  const onHash=()=>{ if(location.hash!==hash){ cleanup(); hush(); } };
  function onKey(e){
    if(gone()){ cleanup(); return; }
    if(e.ctrlKey||e.metaKey||e.altKey||e.repeat) return;
    if(/^[1-4]$/.test(e.key)) answer(+e.key-1);
  }
  const hearts=()=>{ const h=$("#coH",v); h.textContent="♥".repeat(lives)+"♡".repeat(LIVES-lives); h.setAttribute("aria-label",`Còn ${lives} tim`); };
  const stem=fill=>q.p.split("___").map(esc).join(fill);

  function ask(){
    q=deck[n]; seen[level].add(q); over=false; shown=Date.now();
    opts=A.shuffle([q.a,...q.d]);
    $("#coN",v).textContent=(n+1)+"/"+deck.length; bar.style.transform=`scaleX(${n/deck.length})`;
    $("#coQ",v).innerHTML=`<div class="co-type">${TYPE[q.t]}</div><p class="co-q" lang="en">${stem('<span class="co-blank" role="img" aria-label="chỗ trống"></span>')}</p>`;
    $("#coO",v).innerHTML=opts.map((o,k)=>`<button type="button" class="co-opt" lang="en" data-k="${k}">${esc(o)}</button>`).join("");
    $$(".co-opt",v).forEach(b=>b.onclick=()=>answer(+b.dataset.k));
    $("#coF",v).textContent=""; $("#coA",v).innerHTML="";
    window.scrollTo(0,0);
  }

  function answer(k){
    if(over||stopped||gone()) return;
    if(Date.now()-shown<250) return;   /* chặn chạm đúp lọt sang câu mới */
    over=true; asked++;
    const ok=opts[k]===q.a, btn=$$(".co-opt",v);
    btn.forEach(b=>b.disabled=true);
    btn[opts.indexOf(q.a)].classList.add("good");
    let head;
    if(ok){
      right++; combo++; top=Math.max(top,combo);
      const gain=10+Math.min(10,(combo-1)*2); score+=gain;
      head=`Đúng! +${gain}${combo>1?` · Combo x${combo}`:""}`; sfx(combo%5===0?"combo":"right"); buzz(12);
    } else {
      combo=0; lives--; missed.push(q); btn[k].classList.add("bad");
      head="Chưa đúng, xem cụm đúng nhé."; sfx("wrong"); buzz([40,30,40]);
    }
    $("#coS",v).textContent=score; hearts(); bar.style.transform=`scaleX(${(n+1)/deck.length})`;
    $("#coQ .co-q",v).innerHTML=stem(`<u>${esc(q.a)}</u>`);
    $("#coF",v).textContent=head;
    const lastOne=!lives||n===deck.length-1, at=Date.now(), my=n;
    $("#coA",v).innerHTML=`<div class="co-list">${row(q,true)}</div><button type="button" class="btn primary" id="coNext">${lastOne?"Xem kết quả":"Câu tiếp ▶"}</button>`;
    $("#coNext",v).onclick=()=>{
      if(stopped||gone()||my!==n||Date.now()-at<400) return;
      hush(); if(lastOne) end(lives>0); else { n++; ask(); }
    };
    speak(q.en);
  }

  /* nút data-say được app đọc sẵn */
  const row=(m,ex)=>`<button type="button" class="co-res" data-say="${esc(ex?m.ex:m.en)}"><b lang="en">🔊 ${esc(m.en)}</b><span>${esc(m.vi)}</span><span lang="en">${esc(m.ex)}</span></button>`;

  function end(finished){
    cleanup();
    const stars=finished?lives:(right>=10?1:0);
    const prev=best(level), nb=score>prev;
    if(nb){ A.state.flags=A.state.flags||{}; A.state.flags.collocBest={...bests(),[level]:score}; }
    const xp=right?Math.max(2,Math.min(40,3+right+stars*3)):0;
    if(xp&&A.addXP) A.addXP(xp); A.save&&A.save(); sfx("level"); if((nb||stars===3)&&A.confetti) A.confetti();
    v.innerHTML=`<div class="co-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot(stars>=3?"cheer":stars?"happy":"think",110,"float")}
    <div role="img" aria-label="${stars} trên 3 sao" style="font-size:38px;letter-spacing:6px;color:#C48A2C">${"★".repeat(stars)}${"☆".repeat(3-stars)}</div>
    <div class="big">${score}</div><p>${finished?"Hoàn thành cả "+deck.length+" câu!":"Hết tim rồi."} ${nb?"Kỷ lục mới!":"Kỷ lục "+level+": "+prev}</p>
    <p>Đúng ${right}/${asked} câu · Combo cao nhất x${top} · +${xp} XP</p>
    ${missed.length?`<p><b>Cụm cần ôn (${missed.length})</b></p><div class="co-list">${missed.map(m=>row(m)).join("")}</div>`:"<p>Bạn không sai cụm nào.</p>"}
    <div class="gm-row"><button class="btn primary" id="gmAgain">Chơi lại</button><button class="btn ghost" id="coLv">Đổi cấp độ</button><a class="btn ghost" href="#/train">Xong</a></div></section></div>`;
    $("#gmAgain",v).onclick=()=>play(v,level);
    $("#coLv",v).onclick=()=>menu(v);
    window.scrollTo(0,0);
  }

  stopGame=cleanup; addEventListener("hashchange",onHash); addEventListener("keydown",onKey);
  hearts(); ask();
}
window.__collocData=DATA;
})();
