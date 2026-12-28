/* Cacao English: "Từ trái nghĩa nhanh tay", route #/game/opposites
   Một từ hiện ra và được đọc to, chạm từ trái nghĩa trong 4 đáp án trước khi hết giờ. 3 tim, có combo,
   cứ đúng 5 câu thì đồng hồ chạy nhanh hơn một chút.
   Kỷ lục: state.flags.oppositesBest = {A1:điểm, A2:điểm, B1:điểm, B2:điểm} */
(function(){
const A=window.App; if(!A||!A.route) return;
const {route,view,$,$$,esc}=A;
const LIVES=3;
/* giây mỗi câu: lúc đầu và thấp nhất; mỗi 5 câu đúng nhân FASTER */
const SPEED={A1:[9,5],A2:[8.5,4.5],B1:[8,4.5],B2:[8,4.5]}, FASTER=.92;

/* mỗi dòng: loại|từ|từ trái nghĩa|3 từ sai|nghĩa của từ|nghĩa của từ trái nghĩa   (a tính từ, v động từ, n danh từ, p tiền tố)
   Từ sai không được mang nghĩa nào trái với từ đề bài: thêm câu nào thì thử từng từ sai. */
const RAW={
A1:`a|big|small|fast,new,happy|to, lớn|nhỏ
a|hot|cold|long,busy,green|nóng|lạnh
a|happy|sad|tall,clean,fast|vui|buồn
a|old|young|loud,round,hungry|già|trẻ
a|long|short|sweet,warm,rich|dài|ngắn
a|good|bad|red,quiet,heavy|tốt|xấu, dở
a|fast|slow|pink,kind,full|nhanh|chậm
a|new|old|loud,tall,sad|mới|cũ
a|clean|dirty|tall,late,sweet|sạch|bẩn
a|full|empty|angry,blue,strong|đầy|trống rỗng
a|cheap|expensive|thirsty,round,early|rẻ|đắt
a|easy|difficult|cold,pretty,brown|dễ|khó
a|early|late|fat,nice,dry|sớm|muộn
a|wet|dry|kind,loud,new|ướt|khô
a|rich|poor|sleepy,green,fast|giàu|nghèo
a|strong|weak|white,late,funny|khỏe|yếu
a|right|wrong|hungry,long,warm|đúng|sai
a|thick|thin|happy,noisy,clean|dày|mỏng
a|tall|short|clean,sour,busy|cao|thấp, lùn
a|near|far|soft,sunny,angry|gần|xa
a|loud|quiet|square,rich,green|ồn, to tiếng|yên lặng
a|hard|soft|blue,young,hungry|cứng|mềm
a|sick|healthy|cheap,black,fast|ốm|khỏe mạnh
a|high|low|sad,sweet,clean|cao|thấp
a|first|last|kind,little,tired|đầu tiên|cuối cùng
a|same|different|warm,strong,pretty|giống nhau|khác nhau
a|beautiful|ugly|quick,empty,thirsty|đẹp|xấu xí
v|come|go|eat,read,sing|đến|đi
v|buy|sell|sleep,swim,draw|mua|bán
v|open|shut|cook,jump,write|mở|đóng
v|start|finish|drink,listen,paint|bắt đầu|kết thúc
v|push|pull|smile,count,wash|đẩy|kéo
v|give|take|dance,sleep,rain|cho, đưa|lấy
v|sit|stand|read,cook,call|ngồi|đứng
v|love|hate|clean,drive,draw|yêu|ghét
v|laugh|cry|build,count,open|cười|khóc
v|remember|forget|jump,wash,buy|nhớ|quên
v|win|lose|sing,paint,carry|thắng|thua
v|ask|answer|swim,climb,cut|hỏi|trả lời
n|day|night|week,food,school|ban ngày|ban đêm
n|boy|girl|dog,chair,teacher|con trai|con gái
n|man|woman|house,baby,doctor|đàn ông|phụ nữ
n|summer|winter|month,holiday,birthday|mùa hè|mùa đông
n|morning|evening|minute,breakfast,calendar|buổi sáng|buổi tối
n|question|answer|lesson,pencil,word|câu hỏi|câu trả lời
n|friend|enemy|neighbor,cousin,student|bạn bè|kẻ thù
n|top|bottom|side,color,shape|phần trên cùng|phần dưới cùng
n|front|back|door,corner,picture|phía trước|phía sau
a|light|heavy|clean,happy,short|nhẹ|nặng
a|dark|bright|thin,cheap,hungry|tối|sáng
a|wide|narrow|sweet,angry,young|rộng|hẹp
v|turn on|turn off|look at,wake up,sit down|bật|tắt
v|get up|go to bed|take a bath,have lunch,go shopping|thức dậy|đi ngủ
n|husband|wife|uncle,child,nurse|chồng|vợ`,

A2:`a|safe|dangerous|popular,modern,tired|an toàn|nguy hiểm
a|noisy|peaceful|crowded,famous,useful|ồn ào|yên bình
a|boring|interesting|long,difficult,quiet|chán|thú vị
a|brave|cowardly|polite,lazy,tidy|dũng cảm|nhát gan
a|polite|rude|shy,clever,calm|lịch sự|thô lỗ
a|lazy|hardworking|friendly,honest,nervous|lười biếng|chăm chỉ
a|generous|stingy|cheerful,clever,shy|hào phóng|keo kiệt
a|deep|shallow|wide,cold,blue|sâu|nông
a|sharp|dull|shiny,long,metal|sắc, bén|cùn
a|rough|smooth|large,round,heavy|thô ráp|nhẵn mịn
a|sweet|sour|fresh,hot,soft|ngọt|chua
a|public|private|local,national,modern|công cộng|riêng tư
a|modern|old-fashioned|famous,popular,expensive|hiện đại|lỗi thời
a|true|false|strange,important,simple|đúng sự thật|sai sự thật
a|alive|dead|awake,asleep,hungry|còn sống|đã chết
a|awake|asleep|alone,afraid,alive|đang thức|đang ngủ
a|calm|nervous|serious,friendly,quiet|bình tĩnh|lo lắng, hồi hộp
a|proud|ashamed|surprised,busy,curious|tự hào|xấu hổ
a|tidy|messy|empty,spacious,cozy|gọn gàng|bừa bộn
a|raw|cooked|fresh,salty,frozen|sống (chưa nấu)|đã nấu chín
a|crowded|deserted|noisy,colorful,huge|đông đúc|vắng tanh
a|married|single|serious,smart,careful|đã kết hôn|độc thân
v|arrive|leave|travel,wait,drive|đến nơi|rời đi
v|borrow|lend|spend,choose,carry|mượn|cho mượn
v|accept|reject|receive,consider,suggest|chấp nhận|từ chối
v|increase|decrease|improve,continue,repeat|tăng|giảm
v|hide|show|count,hold,watch|giấu, trốn|cho xem
v|build|destroy|design,paint,repair|xây dựng|phá hủy
v|save|waste|count,earn,share|tiết kiệm|lãng phí
v|catch|miss|hold,touch,kick|bắt kịp, bắt được|lỡ, bắt trượt
v|pass|fail|study,prepare,revise|thi đỗ|thi trượt
v|raise|lower|measure,check,hold|nâng lên|hạ xuống
v|attack|defend|shout,chase,escape|tấn công|phòng thủ
v|praise|criticize|describe,invite,follow|khen ngợi|phê bình
v|allow|forbid|invite,advise,remind|cho phép|cấm
v|whisper|shout|speak,hum,explain|nói thầm|hét to
v|appear|vanish|happen,arrive,move|xuất hiện|biến mất
v|float|sink|swim,flow,splash|nổi|chìm
v|freeze|melt|stir,pour,shake|đóng băng|tan chảy
n|success|failure|effort,chance,plan|thành công|thất bại
n|beginning|end|middle,chapter,story|phần đầu|phần cuối
n|entrance|exit|corridor,window,stairs|lối vào|lối ra
n|peace|war|nature,culture,history|hòa bình|chiến tranh
n|arrival|departure|journey,luggage,ticket|sự đến nơi|sự khởi hành
n|victory|defeat|match,medal,team|chiến thắng|thất bại
n|strength|weakness|skill,habit,hobby|điểm mạnh, sức mạnh|điểm yếu
n|truth|lie|news,story,secret|sự thật|lời nói dối
n|hero|villain|actor,character,author|anh hùng|kẻ phản diện
n|sunrise|sunset|sunshine,rainbow,shadow|bình minh|hoàng hôn
n|profit|loss|price,business,market|lợi nhuận|thua lỗ
n|past|future|history,memory,moment|quá khứ|tương lai
p|lucky|unlucky|unusual,unfriendly,unclear|may mắn|xui xẻo
p|comfortable|uncomfortable|unpopular,unknown,unfair|thoải mái|khó chịu
p|like|dislike|disappear,discover,discuss|thích|không thích
p|tie|untie|unpack,undress,unlock|buộc|cởi nút, tháo
p|pack|unpack|unfold,undo,unplug|đóng gói hành lý|dỡ hành lý`,

B1:`p|agree|disagree|disappear,disconnect,discover|đồng ý|không đồng ý
p|possible|impossible|impatient,incorrect,unhappy|có thể|không thể
p|patient|impatient|impossible,imperfect,unkind|kiên nhẫn|thiếu kiên nhẫn
p|honest|dishonest|disabled,disappointed,unwilling|trung thực|không trung thực
p|correct|incorrect|incomplete,invisible,informal|chính xác|không chính xác
p|visible|invisible|invaluable,inactive,incapable|nhìn thấy được|vô hình
p|legal|illegal|illogical,illiterate,irregular|hợp pháp|bất hợp pháp
p|responsible|irresponsible|irregular,irrelevant,irresistible|có trách nhiệm|vô trách nhiệm
p|cover|uncover|unload,unlock,untie|che, đậy lại|mở nắp, bỏ che
p|lock|unlock|unload,unfold,unwrap|khóa|mở khóa
p|connect|disconnect|discover,discuss,dismiss|kết nối|ngắt kết nối
p|obey|disobey|dislike,distrust,disapprove|vâng lời|không vâng lời
p|fair|unfair|unsure,unusual,unaware|công bằng|bất công
p|necessary|unnecessary|unexpected,unpleasant,unemployed|cần thiết|không cần thiết
p|mature|immature|immediate,impossible,immense|chín chắn|non nớt
p|regular|irregular|irrelevant,irrational,irresponsible|đều đặn|thất thường
p|advantage|disadvantage|disagreement,discomfort,disbelief|lợi thế|bất lợi
p|employed|unemployed|uneducated,unmarried,untrained|có việc làm|thất nghiệp
a|temporary|permanent|recent,frequent,sudden|tạm thời|lâu dài, vĩnh viễn
a|ancient|modern|historic,valuable,mysterious|cổ xưa|hiện đại
a|guilty|innocent|anxious,jealous,lonely|có tội|vô tội
a|brief|lengthy|sudden,recent,formal|ngắn gọn, ngắn ngủi|dài dòng, kéo dài
a|optimistic|pessimistic|realistic,enthusiastic,energetic|lạc quan|bi quan
a|confident|insecure|ambitious,talented,determined|tự tin|thiếu tự tin
a|flexible|rigid|durable,portable,practical|linh hoạt, dẻo|cứng nhắc
a|formal|casual|modern,private,busy|trang trọng|thân mật, xuề xòa
a|rare|common|precious,strange,delicate|hiếm|phổ biến
a|artificial|natural|plastic,synthetic,digital|nhân tạo|tự nhiên
a|compulsory|optional|official,formal,urgent|bắt buộc|tùy chọn
a|exciting|dull|amazing,surprising,challenging|hào hứng|tẻ nhạt
a|fresh|stale|crispy,juicy,tasty|tươi, mới|ôi, cũ
a|loose|tight|soft,smooth,fancy|lỏng, rộng|chặt, chật
a|major|minor|serious,obvious,general|lớn, quan trọng|nhỏ, thứ yếu
v|admit|deny|confess,mention,report|thừa nhận|phủ nhận
v|expand|shrink|extend,develop,stretch|mở rộng|co lại
v|attract|repel|impress,amaze,involve|thu hút|đẩy lùi, làm tránh xa
v|include|exclude|contain,involve,collect|bao gồm|loại ra
v|encourage|discourage|persuade,motivate,inspire|khuyến khích|làm nản lòng
v|hire|fire|train,promote,interview|tuyển dụng|sa thải
v|reward|punish|award,support,thank|thưởng|phạt
v|reveal|conceal|display,announce,explore|tiết lộ|che giấu
v|strengthen|weaken|improve,maintain,protect|củng cố|làm suy yếu
v|import|export|deliver,purchase,transport|nhập khẩu|xuất khẩu
v|arrest|release|chase,accuse,search|bắt giữ|thả ra
n|majority|minority|quantity,average,total|đa số|thiểu số
n|income|expense|salary,budget,account|thu nhập|chi phí
n|supply|demand|product,delivery,storage|nguồn cung|nhu cầu
n|birth|death|growth,childhood,marriage|sự ra đời|cái chết
n|freedom|captivity|courage,justice,safety|tự do|sự giam cầm
n|wealth|poverty|fame,power,property|sự giàu có|sự nghèo khó
n|courage|cowardice|patience,wisdom,honesty|lòng dũng cảm|sự hèn nhát
n|presence|absence|meeting,lecture,schedule|sự có mặt|sự vắng mặt
n|maximum|minimum|average,total,limit|tối đa|tối thiểu
n|shortage|surplus|storage,demand,delay|sự thiếu hụt|sự dư thừa
n|admiration|contempt|curiosity,attention,surprise|sự ngưỡng mộ|sự khinh thường`,

B2:`a|abundant|scarce|diverse,valuable,fertile|dồi dào|khan hiếm
a|reluctant|eager|cautious,doubtful,modest|miễn cưỡng|háo hức, sẵn lòng
a|vague|precise|brief,complex,formal|mơ hồ|chính xác, rõ ràng
a|humble|arrogant|sincere,cautious,gentle|khiêm tốn|kiêu ngạo
a|harmful|beneficial|toxic,risky,severe|có hại|có lợi
a|mandatory|voluntary|official,annual,strict|bắt buộc|tự nguyện
a|transparent|opaque|fragile,shiny,hollow|trong suốt|đục, mờ
a|hostile|friendly|stubborn,serious,distant|thù địch|thân thiện
a|frequent|occasional|constant,regular,sudden|thường xuyên|thỉnh thoảng
a|tense|relaxed|strict,anxious,serious|căng thẳng|thoải mái
a|superficial|profound|casual,trivial,apparent|hời hợt|sâu sắc
a|lavish|frugal|elegant,costly,generous|xa hoa|tằn tiện
a|concise|wordy|accurate,fluent,logical|ngắn gọn|dài dòng
a|obsolete|current|ancient,useless,rare|lỗi thời, không còn dùng|hiện hành
a|genuine|fake|rare,precious,valuable|thật, chính hãng|giả
a|diligent|idle|talented,careful,punctual|siêng năng|lười, nhàn rỗi
a|feasible|impractical|profitable,reasonable,efficient|khả thi|không thực tế
a|stationary|moving|silent,upright,massive|đứng yên|đang chuyển động
a|inferior|superior|average,ordinary,similar|kém hơn|vượt trội
a|coarse|fine|hard,dense,dry|thô (hạt to)|mịn (hạt nhỏ)
a|vivid|faint|bold,lively,colorful|rõ nét, sống động|mờ nhạt
a|compact|bulky|sturdy,portable,handy|nhỏ gọn|cồng kềnh
a|spacious|cramped|airy,cozy,furnished|rộng rãi|chật chội
v|accelerate|decelerate|activate,navigate,generate|tăng tốc|giảm tốc
v|inflate|deflate|decorate,inspect,float|bơm phồng|xì hơi
v|advocate|oppose|promote,propose,recommend|ủng hộ|phản đối
v|condemn|endorse|accuse,denounce,question|lên án|tán thành
v|deteriorate|improve|decline,worsen,collapse|xấu đi|cải thiện
v|enhance|diminish|boost,enrich,refine|nâng cao|làm suy giảm
v|hinder|facilitate|obstruct,delay,restrict|cản trở|tạo thuận lợi
v|acquit|convict|arrest,accuse,interrogate|tuyên trắng án|kết tội
v|ascend|descend|soar,climb,advance|đi lên|đi xuống
v|conserve|squander|preserve,protect,recycle|bảo tồn, giữ gìn|phung phí
v|tighten|loosen|fasten,inspect,adjust|siết chặt|nới lỏng
v|gain|lose|obtain,earn,achieve|đạt thêm được|mất đi
v|simplify|complicate|clarify,summarize,shorten|đơn giản hóa|làm phức tạp
v|unite|divide|combine,merge,gather|đoàn kết, hợp nhất|chia rẽ
v|withdraw|deposit|transfer,borrow,calculate|rút tiền|gửi tiền vào
v|assemble|dismantle|install,construct,manufacture|lắp ráp|tháo dỡ
n|asset|liability|property,investment,fund|tài sản|khoản nợ
n|ally|opponent|partner,colleague,witness|đồng minh|đối thủ
n|consent|refusal|approval,request,signature|sự đồng ý|sự từ chối
n|harmony|discord|melody,balance,unity|sự hòa thuận|sự bất hòa
n|ancestor|descendant|relative,elder,guardian|tổ tiên|hậu duệ
n|optimist|pessimist|realist,activist,volunteer|người lạc quan|người bi quan
n|deficit|surplus|budget,debt,shortfall|thâm hụt|thặng dư
n|boom|recession|expansion,inflation,growth|thời kỳ bùng nổ kinh tế|suy thoái
p|approve|disapprove|disregard,disclose,discharge|tán thành|không tán thành
p|relevant|irrelevant|irregular,irreversible,irritable|có liên quan|không liên quan
p|reversible|irreversible|irresistible,irreplaceable,irrational|đảo ngược được|không đảo ngược được
p|logical|illogical|illegible,illegal,illiterate|hợp lý|phi lý
p|literate|illiterate|illegal,illegible,illogical|biết chữ|mù chữ
p|adequate|inadequate|inaccurate,inactive,invalid|đầy đủ|không đủ
p|trust|distrust|disregard,dismiss,dismay|tin tưởng|nghi ngờ, không tin
p|mortal|immortal|immoral,immobile,immature|phải chết|bất tử
p|moral|immoral|immortal,immense,immediate|có đạo đức|vô đạo đức
p|competent|incompetent|incomplete,inconvenient,incredible|có năng lực|thiếu năng lực`
};

const TYPE={a:"Tính từ",v:"Động từ",n:"Danh từ",p:"Thêm tiền tố"};
const DATA={};
for(const l in RAW) DATA[l]=RAW[l].split("\n").map(r=>{ const [t,w,a,d,vi,avi]=r.split("|"); return {t,w,a,d:d.split(","),vi,avi}; });
const LV={A1:"Từ quen thuộc: big, hot, come, day",A2:"Đời sống: safe, borrow, success",B1:"Tiền tố un-, dis-, im- và từ công việc",B2:"Từ nâng cao: scarce, hinder, liability"};

const mascot=(n,s,c)=>window.Fun&&Fun.mascot?Fun.mascot(n,s,c):"";
const sfx=n=>{ try{ window.Fun&&Fun.sfx&&Fun.sfx(n); }catch(e){} };
const buzz=p=>{ try{ window.Fun&&Fun.buzz&&Fun.buzz(p); }catch(e){} };
const speak=t=>{ try{ if(window.Speech) Speech.speak(t,{}); }catch(e){} };
const hush=()=>{ try{ window.Speech&&Speech.stop&&Speech.stop(); }catch(e){} };
const bests=()=>(A.state.flags&&A.state.flags.oppositesBest)||{};
const best=l=>+bests()[l]||0;
const myLevel=()=>{ const l=String((A.state.profile&&A.state.profile.level)||""); return /^(B2|C)/.test(l)?"B2":/^B1/.test(l)?"B1":/^A2/.test(l)?"A2":"A1"; };

function css(){
  if(document.getElementById("opCss")) return;
  const s=document.createElement("style"); s.id="opCss"; s.textContent=`
.op-wrap{max-width:560px;margin:0 auto}
.op-wrap .btn{min-height:44px}
.op-hearts{font-size:17px;letter-spacing:2px;color:#A6493A}
.op-stage{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:168px;padding:14px 10px;border-radius:var(--r-xl);border:1px solid var(--stroke);box-shadow:var(--shadow);overflow:hidden;text-align:center;background:linear-gradient(180deg,#FBEFDD,#F1D6B8);color:#4A2E22}
[data-theme="dark"] .op-stage{background:linear-gradient(180deg,#46342A,#33251E);color:#F6E4D1}
.op-type{font-size:12px;font-weight:700;opacity:.8;margin-bottom:8px}
.op-word{max-width:100%;padding:10px 20px;border-radius:999px;background:var(--surface-hi);border:2px solid var(--stroke);border-bottom-width:5px;color:var(--ink);font:inherit;font-size:28px;font-weight:800;overflow-wrap:anywhere;cursor:pointer}
.op-info{min-height:66px;margin-top:8px;font-size:15px;font-weight:700;line-height:1.45;overflow-wrap:anywhere}
.op-opts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:12px}
.op-opt{min-width:0;min-height:62px;padding:10px 6px;border-radius:var(--r-md);border:2px solid var(--stroke);border-bottom-width:5px;background:var(--surface-hi);color:var(--ink);font:inherit;font-size:17px;font-weight:800;overflow-wrap:anywhere;cursor:pointer;touch-action:manipulation}
.op-opt:disabled{cursor:default;color:var(--ink)}
.op-opt.good{border-color:var(--good);background:color-mix(in oklab,var(--good) 35%,var(--surface-hi))}
.op-opt.bad{border-color:var(--bad);background:color-mix(in oklab,var(--bad) 30%,var(--surface-hi))}
.op-levels{display:grid;gap:8px;margin:14px auto 0;max-width:400px}
.op-levels .btn{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;min-height:56px;text-align:left}
.op-levels small{display:block;font-weight:600;opacity:.8}
.op-list{display:grid;gap:6px;margin-top:10px}
.op-res{display:block;width:100%;text-align:left;padding:9px 12px;border-radius:12px;border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font:inherit;font-size:14px;line-height:1.45;cursor:pointer;overflow-wrap:anywhere}
.op-res span{display:block;color:var(--ink2)}`;
  document.head.appendChild(s);
}

let stopGame=null;
route(/^\/game\/opposites$/, ()=>{ if(stopGame) stopGame(); css(); menu(view()); });

function menu(v){
  const mine=myLevel();
  v.innerHTML=`<div class="op-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot("happy",110,"float")}
  <h1 class="display">Từ trái nghĩa nhanh tay</h1><p>Nghe và nhìn một từ, chạm từ trái nghĩa trước khi hết giờ. Cứ đúng 5 câu thì đồng hồ chạy nhanh hơn một chút. Bạn có ${LIVES} tim, chọn sai hoặc hết giờ là mất một tim.</p>
  <div class="op-levels">${Object.keys(LV).map(l=>`<button class="btn ${l===mine?"primary":"ghost"}" data-lv="${l}"><span><b>${l}</b><small>${LV[l]}</small></span><span>Kỷ lục ${best(l)}</span></button>`).join("")}</div></section></div>`;
  $$("[data-lv]",v).forEach(b=>b.onclick=()=>{ sfx("tap"); play(v,b.dataset.lv); });
}

const seen={};   /* từ đã ra trong phiên, để lượt sau ưu tiên từ mới */
function deal(lv){
  const used=seen[lv]||(seen[lv]=new Set());
  if(used.size>=DATA[lv].length) used.clear();
  return [...A.shuffle(DATA[lv].filter(x=>!used.has(x))),...A.shuffle(DATA[lv].filter(x=>used.has(x)))];
}

function play(v,level){
  if(stopGame) stopGame();
  const gen=A._gen, hash=location.hash, deck=deal(level), [base,min]=SPEED[level];
  let n=0, q=null, opts=[], lives=LIVES, score=0, combo=0, top=0, right=0, asked=0;
  let total=base, left=base, raf=0, last=0, turn=0, over=true, shown=0, stopped=false;
  const missed=[];

  v.innerHTML=`<div class="op-wrap">${A.backLink("/train","Thoát")}<div class="gm-top"><div class="gm-stat"><small>Điểm</small><span id="opS">0</span></div>
  <div class="gm-stat" style="text-align:center"><small>Câu · ${level}</small><span id="opN"></span></div>
  <div class="gm-stat" style="text-align:right"><small>Tim</small><span id="opH" class="op-hearts"></span></div></div>
  <div class="gm-bar" aria-hidden="true"><i id="opBar" style="transition:none"></i></div>
  <div class="op-stage"><div class="op-type" id="opT"></div><div id="opW"></div><div class="op-info" id="opF" aria-live="polite"></div></div>
  <div class="op-opts" id="opO"></div></div>`;
  const bar=$("#opBar",v), info=$("#opF",v);

  const gone=()=>A._gen!==gen||location.hash!==hash||!bar.isConnected;
  function cleanup(){
    if(stopped) return; stopped=true; if(raf) cancelAnimationFrame(raf); raf=0;
    removeEventListener("hashchange",onHash); removeEventListener("keydown",onKey);
    if(stopGame===cleanup) stopGame=null;
  }
  const onHash=()=>{ if(location.hash!==hash){ cleanup(); hush(); } };
  function onKey(e){
    if(gone()){ cleanup(); return; }
    if(e.ctrlKey||e.metaKey||e.altKey||e.repeat) return;
    if(/^[1-4]$/.test(e.key)) answer(+e.key-1);
  }
  const clock=()=>{ bar.style.transform=`scaleX(${Math.max(0,left/total)})`; };
  const hearts=()=>{ const h=$("#opH",v); h.textContent="♥".repeat(lives)+"♡".repeat(LIVES-lives); h.setAttribute("aria-label",`Còn ${lives} tim`); };
  /* dt bị chặn trên nên chuyển sang tab khác không mất giờ */
  function frame(now){
    raf=0; if(stopped) return; if(gone()){ cleanup(); return; }
    const dt=document.hidden?0:Math.min(.1,Math.max(0,(now-(last||now))/1000)); last=now;
    if(!over){ left-=dt; clock(); if(left<=0) answer(-1); }
    if(!stopped) raf=requestAnimationFrame(frame);
  }

  function ask(){
    q=deck[n]; seen[level].add(q); turn++; over=false; shown=Date.now();
    total=left=Math.max(min,base*Math.pow(FASTER,Math.floor(right/5))); clock();
    opts=A.shuffle([q.a,...q.d]);
    $("#opN",v).textContent=n+1;
    $("#opT",v).textContent=TYPE[q.t]+" · trái nghĩa với";
    $("#opW",v).innerHTML=`<button type="button" class="op-word" lang="en" data-say="${esc(q.w)}">${esc(q.w)}</button>`;
    info.textContent="";
    $("#opO",v).innerHTML=opts.map((o,k)=>`<button type="button" class="op-opt" lang="en" data-k="${k}">${esc(o)}</button>`).join("");
    $$(".op-opt",v).forEach(b=>b.onclick=()=>answer(+b.dataset.k));
    speak(q.w);
  }

  /* k = -1 là hết giờ */
  function answer(k){
    if(over||stopped||gone()) return;
    if(k>=0&&Date.now()-shown<250) return;   /* chặn chạm đúp lọt sang câu mới */
    over=true; asked++;
    const ok=opts[k]===q.a, btn=$$(".op-opt",v);
    btn.forEach(b=>b.disabled=true);
    btn[opts.indexOf(q.a)].classList.add("good");
    let head;
    if(ok){
      right++; combo++; top=Math.max(top,combo);
      const gain=10+Math.min(10,(combo-1)*2)+Math.ceil(Math.max(0,left)/total*5); score+=gain;
      head=`Đúng! +${gain}${combo>1?` · Combo x${combo}`:""}${right%5===0&&base*Math.pow(FASTER,right/5-1)>min?" · Nhanh hơn nào!":""}`;
      sfx(combo%5===0?"combo":"right"); buzz(12);
    } else {
      combo=0; lives--; missed.push(q);
      if(k>=0) btn[k].classList.add("bad");
      head=k<0?"Hết giờ!":"Chưa đúng."; sfx("wrong"); buzz([40,30,40]);
    }
    info.innerHTML=`<div>${esc(head)}</div><div><span lang="en">${esc(q.w)}</span>: ${esc(q.vi)}</div><div><span lang="en">${esc(q.a)}</span>: ${esc(q.avi)}</div>`;
    $("#opS",v).textContent=score; hearts();
    const my=turn;
    A.later(()=>{
      if(my!==turn||stopped||gone()) return;
      if(!lives) end(false);
      else if(++n<deck.length) ask();
      else end(true);
    }, ok?1400:2800);
  }

  function end(finished){
    cleanup(); turn++; hush();
    const stars=right>=30||finished?3:right>=20?2:right>=10?1:0;
    const prev=best(level), nb=score>prev;
    if(nb){ A.state.flags=A.state.flags||{}; A.state.flags.oppositesBest={...bests(),[level]:score}; }
    const xp=right?Math.max(2,Math.min(40,3+Math.floor(right/2)+stars*3)):0;
    if(xp&&A.addXP) A.addXP(xp); A.save&&A.save(); sfx("level"); if((nb||stars===3)&&A.confetti) A.confetti();
    /* nút data-say được app đọc sẵn */
    const row=m=>`<button type="button" class="op-res" data-say="${esc(m.w+", "+m.a)}"><b lang="en">🔊 ${esc(m.w)} ↔ ${esc(m.a)}</b><span>${esc(m.vi)} ↔ ${esc(m.avi)}</span></button>`;
    v.innerHTML=`<div class="op-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot(stars>=3?"cheer":stars?"happy":"think",110,"float")}
    <div role="img" aria-label="${stars} trên 3 sao" style="font-size:38px;letter-spacing:6px;color:#C48A2C">${"★".repeat(stars)}${"☆".repeat(3-stars)}</div>
    <div class="big">${score}</div><p>${finished?"Bạn đã đi hết "+deck.length+" cặp từ!":"Hết tim rồi."} ${nb?"Kỷ lục mới!":"Kỷ lục "+level+": "+prev}</p>
    <p>Đúng ${right}/${asked} câu · Combo cao nhất x${top} · +${xp} XP</p>
    ${missed.length?`<p><b>Cặp từ cần ôn (${missed.length})</b></p><div class="op-list">${missed.map(row).join("")}</div>`:"<p>Bạn không sai cặp nào.</p>"}
    <div class="gm-row"><button class="btn primary" id="gmAgain">Chơi lại</button><button class="btn ghost" id="opLv">Đổi cấp độ</button><a class="btn ghost" href="#/train">Xong</a></div></section></div>`;
    $("#gmAgain",v).onclick=()=>play(v,level);
    $("#opLv",v).onclick=()=>menu(v);
    window.scrollTo(0,0);
  }

  stopGame=cleanup; addEventListener("hashchange",onHash); addEventListener("keydown",onKey);
  hearts(); window.scrollTo(0,0); ask(); raf=requestAnimationFrame(frame);
}
window.__oppositesData=DATA;
})();
