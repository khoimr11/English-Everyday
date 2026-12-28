/* Cacao English: "Đoán từ qua định nghĩa", route #/game/define (đọc định nghĩa tiếng Anh, chọn đúng từ)
   Kỷ lục: state.flags.defineBest = {A1:điểm, A2:điểm, B1:điểm, B2:điểm} */
(function(){
const A=window.App; if(!A||!A.route) return;
const {route,view,$,$$,esc}=A;
const ROUNDS=15, BASE=10, COST=[3,4];  /* gợi ý 1: chữ cái đầu, gợi ý 2: nghĩa tiếng Việt */
/* mỗi dòng: từ|định nghĩa|nghĩa tiếng Việt. Dòng "#nhóm" mở một nhóm; đáp án nhiễu chỉ lấy trong cùng cấp độ và cùng nhóm,
   nên trong một nhóm mỗi định nghĩa phải chỉ đúng MỘT từ (không để hai từ gần nghĩa). */
const RAW={
A1:`#người
teacher|a person who helps students learn at a school|giáo viên
doctor|a person whose job is to treat sick people|bác sĩ
farmer|a person who grows food or keeps animals on the land|nông dân
pilot|a person who flies a plane|phi công
driver|a person who operates a car, bus, or truck|tài xế
singer|a person who makes music with their voice|ca sĩ
baby|a very young child who cannot walk or talk yet|em bé
dentist|a person who takes care of your teeth|nha sĩ
waiter|a person who brings food to your table in a restaurant|người phục vụ bàn
grandmother|the mother of your mother or father|bà
uncle|the brother of your mother or father|chú, bác, cậu
student|a person who goes to school or college to learn|học sinh, sinh viên
#nơi chốn
kitchen|the room where you cook food|nhà bếp
bedroom|the room where you sleep|phòng ngủ
bathroom|the room where you take a shower|phòng tắm
library|a place where you can borrow books|thư viện
hospital|a place where sick or hurt people stay and get treatment|bệnh viện
school|a place where children go to have lessons|trường học
park|a public area with grass and trees where people walk and play|công viên
bank|a business that keeps your money safe for you|ngân hàng
supermarket|a large store that sells food and things for the home|siêu thị
airport|a place where planes take off and land|sân bay
beach|an area of sand next to the sea|bãi biển
museum|a building where people look at old and interesting objects|bảo tàng
#đồ vật
chair|a piece of furniture with a back, made for one person to sit on|cái ghế
bed|a piece of furniture that you sleep on|cái giường
spoon|a tool with a small round end that you use to eat soup|cái thìa
knife|a tool with a sharp blade that you use to cut things|con dao
umbrella|a thing you hold over your head to stay dry in the rain|cái ô
clock|a thing on the wall that shows you the time|đồng hồ treo tường
key|a small metal object that opens a lock|chìa khóa
pencil|a thin wooden stick that you write with, and you can erase the marks|bút chì
mirror|a piece of glass in which you can see yourself|cái gương
pillow|a soft thing you put your head on when you sleep|cái gối
camera|a machine that you use to take photos|máy ảnh
refrigerator|a large machine that keeps food cold|tủ lạnh
#thức ăn, đồ uống
banana|a long curved fruit with a yellow skin|quả chuối
bread|a food made from flour and water and baked in an oven|bánh mì
egg|an oval food with a shell that comes from a hen|quả trứng
milk|a white drink that comes from cows|sữa
rice|small white grains that many people in Asia eat every day|cơm, gạo
cheese|a solid yellow or white food made from milk|phô mai
carrot|a long orange vegetable that grows under the ground|cà rốt
lemon|a sour yellow fruit|quả chanh vàng
honey|a sweet, thick food made by bees|mật ong
#con vật
elephant|a very big gray animal with a long trunk|con voi
rabbit|a small animal with long ears that hops|con thỏ
cow|a large farm animal that gives us milk|con bò
monkey|an animal with a long tail that climbs trees and looks a bit like a person|con khỉ
fish|an animal that lives in water and swims with fins|con cá
bee|a small flying insect that makes honey|con ong
snake|a long, thin animal with no legs|con rắn
giraffe|a tall African animal with a very long neck|hươu cao cổ`,
A2:`#người
chef|a professional who is in charge of cooking in a restaurant|đầu bếp
nurse|a person who cares for patients and helps doctors|y tá
tourist|a person who visits a place for fun on vacation|khách du lịch
neighbor|a person who lives next to you or near you|hàng xóm
customer|a person who buys things from a store or business|khách hàng
firefighter|a person whose job is to put out fires|lính cứu hỏa
mechanic|a person who repairs car engines|thợ sửa xe
author|a person who writes books|tác giả
dancer|a person who moves their body to music, often on a stage|vũ công
thief|a person who steals things|kẻ trộm
guest|a person you invite to your home or party|khách mời
coach|a person who trains a sports team|huấn luyện viên
#nơi chốn
bakery|a store where bread and cakes are made and sold|tiệm bánh
pharmacy|a store where you can get medicine|hiệu thuốc
factory|a building where machines are used to make products|nhà máy
stadium|a very large sports ground with seats all around it|sân vận động
zoo|a place where wild animals are kept so people can see them|sở thú
desert|a very dry area of land, often covered with sand|sa mạc
island|a piece of land with water all around it|hòn đảo
forest|a large area covered with many trees|khu rừng
village|a very small town in the countryside|ngôi làng
bridge|a structure that lets you cross over a river or road|cây cầu
garage|a building where you park your car at home|nhà để xe
#đồ vật
ladder|a set of steps that you climb to reach high places|cái thang
wallet|a small, flat case for money and cards that fits in a pocket|cái ví
suitcase|a large case for carrying your clothes when you travel|va li
blanket|a thick, warm cover that you put on a bed|cái chăn
towel|a piece of soft cloth that you use to dry your body|khăn tắm
scissors|a tool with two blades that you use to cut paper|cái kéo
helmet|a hard hat that protects your head|mũ bảo hiểm
ticket|a piece of paper that you must show to get on a train or to see a show|vé
passport|an official document that you need to travel to another country|hộ chiếu
receipt|a piece of paper from a store that lists what you bought and how much you paid|hóa đơn, biên lai
map|a drawing that shows where roads, towns, and rivers are|bản đồ
calendar|a chart that shows the days, weeks, and months of a year|tờ lịch
#thiên nhiên
rainbow|a curved band of many colors that appears in the sky when the sun shines through drops of water|cầu vồng
thunder|the loud noise in the sky during a storm|tiếng sấm
fog|thick cloud close to the ground that makes it hard to see|sương mù
flood|a lot of water covering land that is usually dry|lũ lụt
volcano|a mountain that can throw out hot melted rock|núi lửa
waterfall|a place where a river drops straight down from a high rock|thác nước
earthquake|a sudden, strong shaking of the ground|động đất
moon|the round object that goes around the Earth and shines at night|mặt trăng
#hành động
borrow|to take something and use it, planning to give it back|mượn
lend|to give something to someone for a short time|cho mượn
whisper|to speak very quietly, using only your breath|thì thầm
climb|to go up something using your hands and feet|leo, trèo
invite|to ask someone to come to a party or event|mời
forget|to be unable to remember something|quên
arrive|to reach the place you were traveling to|đến nơi
repair|to make a broken thing work again|sửa chữa
choose|to decide which one you want|chọn
laugh|to make sounds with your voice because something is funny|cười
#tính từ
hungry|feeling that you need to eat|đói
thirsty|feeling that you need to drink|khát
tired|feeling that you need to rest or sleep|mệt
expensive|costing a lot of money|đắt
empty|having nothing inside|trống rỗng
dangerous|likely to hurt or harm you|nguy hiểm
famous|known by a very large number of people|nổi tiếng
lazy|not wanting to work or make any effort|lười
crowded|full of too many people|đông đúc`,
B1:`#người
accountant|a person whose job is to keep and check financial records|kế toán
architect|a person who designs buildings|kiến trúc sư
journalist|a person who collects and reports news|nhà báo
lawyer|a person who gives legal advice and speaks for people in court|luật sư
volunteer|a person who does work without being paid because they want to help|tình nguyện viên
passenger|a person traveling in a vehicle who is not driving it or working on it|hành khách
witness|a person who sees an event, such as a crime, and can describe it|nhân chứng
landlord|a person who rents out a house or room to others|chủ nhà cho thuê
pedestrian|a person who is walking on or near a street, not riding or driving|người đi bộ
employer|a person or company that pays people to work for them|người sử dụng lao động
vegetarian|a person who does not eat meat or fish|người ăn chay
colleague|a person you work with|đồng nghiệp
#đồ vật, khái niệm
appointment|an arrangement to see someone at a particular time|cuộc hẹn
salary|a fixed amount of money you get from your job, usually every month|lương
discount|an amount taken off the usual price|khoản giảm giá
recipe|a set of instructions for cooking a dish|công thức nấu ăn
luggage|all the bags and cases you take on a trip|hành lý
prescription|a note from a doctor that says which medicine you need|đơn thuốc
deadline|the latest time by which something must be finished|hạn chót
souvenir|an object you keep to remind you of a place you visited|quà lưu niệm
furniture|things such as tables, chairs, and beds|đồ nội thất
appliance|an electric machine used in the home, such as a washer or an oven|thiết bị gia dụng
ingredient|one of the foods that you use to make a dish|nguyên liệu
schedule|a plan that lists what will happen and when|lịch trình
warranty|a written promise to repair or replace a product if it breaks within a certain time|phiếu bảo hành
refund|money that is given back to you when you return a product|tiền hoàn lại
habit|something you do regularly, often without thinking about it|thói quen
advice|an opinion about what someone should do|lời khuyên
#nơi chốn
warehouse|a large building where goods are stored before they are sold|nhà kho
headquarters|the main office of a company or organization|trụ sở chính
suburb|an area where people live on the edge of a city|vùng ngoại ô
harbor|a sheltered area of water where ships can stay safely|bến cảng
cemetery|a piece of land where dead people are buried|nghĩa trang
orchard|a piece of land where fruit trees are grown|vườn cây ăn quả
aquarium|a building where people can see fish and other sea animals|thủy cung
laboratory|a room used for scientific tests and experiments|phòng thí nghiệm
#hành động
postpone|to move an event to a later time|hoãn lại
cancel|to decide that a planned event will not happen at all|hủy
apologize|to say that you are sorry for something you did|xin lỗi
complain|to say that you are not happy about something|phàn nàn
recommend|to tell someone that something is good and they should try it|giới thiệu, đề xuất
persuade|to make someone agree to do something by giving them good reasons|thuyết phục
deliver|to take goods or letters to a person's address|giao hàng
exaggerate|to describe something as bigger or worse than it really is|phóng đại
predict|to say what you think will happen in the future|dự đoán
improve|to become better, or to make something better|cải thiện
commute|to travel regularly between your home and your workplace|đi lại hằng ngày giữa nhà và chỗ làm
retire|to stop working for good, usually because of age|nghỉ hưu
hesitate|to pause before doing something because you are not sure|do dự
rescue|to save someone from a dangerous situation|giải cứu
#tính từ
generous|happy to give more money or help than is expected|hào phóng
stubborn|refusing to change your opinion, even when others give good reasons|bướng bỉnh
reliable|able to be trusted to do what is expected|đáng tin cậy
jealous|unhappy because someone has something that you want|ghen tị
exhausted|extremely tired|kiệt sức
ancient|very old, from thousands of years ago|cổ xưa
fragile|easily broken, so it must be handled with care|dễ vỡ
curious|wanting to know or learn about something|tò mò
polite|having good manners and showing respect to others|lịch sự
temporary|lasting for only a limited time|tạm thời
confident|sure that you can do something well|tự tin
ashamed|feeling bad because you did something wrong|xấu hổ`,
B2:`#người
entrepreneur|a person who starts a business and takes financial risks to do it|doanh nhân khởi nghiệp
negotiator|a person who holds formal talks to reach an agreement for others|người đàm phán
shareholder|a person who owns part of a company by holding its stock|cổ đông
spokesperson|a person chosen to speak officially for a group or organization|người phát ngôn
bystander|a person who is near an event but does not take part in it|người ngoài cuộc đứng xem
predecessor|the person who had a job before the one who has it now|người tiền nhiệm
successor|the person who takes over a job or position after someone else|người kế nhiệm
apprentice|a person who is learning a skilled trade by working for an expert|người học việc
whistleblower|an employee who reveals that their organization is doing something illegal|người tố giác sai phạm
mediator|a neutral person who helps two sides settle a dispute|người hòa giải
beneficiary|a person who receives money or property from a will or insurance policy|người thụ hưởng
freelancer|a person who sells their services to different clients instead of having one employer|người làm tự do
#khái niệm
revenue|the total money a business receives from sales, before costs are taken out|doanh thu
inventory|all the goods that a business has in stock|hàng tồn kho
mortgage|a long-term loan used to buy a house or land|khoản vay thế chấp mua nhà
incentive|something that encourages you to work harder or take action|động lực khuyến khích
drought|a long period with little or no rain|hạn hán
consensus|a general agreement among all the members of a group|sự đồng thuận
loophole|a mistake or gap in a law that lets people avoid following it|kẽ hở luật pháp
outbreak|a sudden start of something bad, such as a disease|sự bùng phát
backlog|a pile of work that should have been done already|việc tồn đọng
milestone|an important stage or event in the progress of something|cột mốc
tariff|a tax on goods brought into or sent out of a country|thuế quan
prototype|the first model of a product, built to test a design|nguyên mẫu
bias|an unfair preference for or against a person or thing|định kiến, thiên lệch
dilemma|a situation in which you must make a hard choice between two options|thế tiến thoái lưỡng nan
nostalgia|a warm but slightly sad feeling about happy times in the past|nỗi hoài niệm
monopoly|complete control of a market by a single company|thế độc quyền
#hành động
procrastinate|to keep delaying things that you should do|trì hoãn, chần chừ
negotiate|to discuss something in order to reach an agreement|đàm phán
undermine|to gradually make someone or something weaker or less effective|làm suy yếu
emphasize|to give special importance to a point|nhấn mạnh
anticipate|to expect something and prepare for it in advance|lường trước
allocate|to set aside money, time, or resources for a particular purpose|phân bổ
compensate|to pay someone because they have suffered a loss or injury|bồi thường
deteriorate|to become gradually worse|xấu đi
eliminate|to remove something completely|loại bỏ
contemplate|to think carefully about something for a long time|suy ngẫm, cân nhắc
endorse|to publicly say that you support a person or product|công khai ủng hộ
implement|to put a plan or decision into action|triển khai
impersonate|to pretend to be another person in order to deceive or entertain|giả danh, nhại lại
resign|to officially announce that you are leaving your job|từ chức
#tính từ
reluctant|not willing to do something, and therefore slow to do it|miễn cưỡng
meticulous|paying very careful attention to every detail|tỉ mỉ
versatile|able to do many different things or be used in many ways|đa năng
inevitable|certain to happen and impossible to avoid|không thể tránh khỏi
obsolete|no longer used because something newer has replaced it|lỗi thời
ambiguous|able to be understood in more than one way|mơ hồ, đa nghĩa
lucrative|producing a large amount of money|sinh lợi lớn
resilient|able to recover quickly from difficulties|kiên cường
frugal|careful to spend as little money as possible|tằn tiện
gullible|too ready to believe what other people tell you|cả tin
mandatory|required by law or by a rule|bắt buộc
transparent|allowing light through so that you can see what is behind|trong suốt
arrogant|behaving as if you are more important than other people|kiêu ngạo
feasible|possible to do successfully|khả thi`
};
const DATA={};
Object.keys(RAW).forEach(lv=>{ let g=""; DATA[lv]=[]; RAW[lv].split("\n").forEach(l=>{ if(l[0]==="#"){ g=l.slice(1); return; } const [w,d,vi]=l.split("|"); if(vi) DATA[lv].push({w,d,vi,g}); }); });
const LV={A1:"Mới bắt đầu",A2:"Cơ bản",B1:"Trung cấp",B2:"Nâng cao"};

const mascot=(n,s,c)=>window.Fun&&Fun.mascot?Fun.mascot(n,s,c):"";
const sfx=n=>{ try{ window.Fun&&Fun.sfx&&Fun.sfx(n); }catch(e){} };
const buzz=p=>{ try{ window.Fun&&Fun.buzz&&Fun.buzz(p); }catch(e){} };
const speak=t=>{ try{ window.Speech&&Speech.speak&&Speech.speak(t); }catch(e){} };
const hush=()=>{ try{ window.Speech&&Speech.stop&&Speech.stop(); }catch(e){} };
const bests=()=>(A.state&&A.state.flags&&A.state.flags.defineBest)||{};
const best=l=>+bests()[l]||0;
const myLevel=()=>{ const l=String((A.state&&A.state.profile&&A.state.profile.level)||""); return /^(B2|C)/.test(l)?"B2":/^B1/.test(l)?"B1":/^A2/.test(l)?"A2":"A1"; };

function css(){
  if(document.getElementById("dfCss")) return;
  const s=document.createElement("style"); s.id="dfCss"; s.textContent=`
.df-wrap{max-width:560px;margin:0 auto}
.df-wrap .btn{min-height:44px}
.df-stage{margin:10px 0;padding:18px 14px;border-radius:var(--r-xl);border:1px solid var(--stroke);box-shadow:var(--shadow);text-align:center;background:linear-gradient(180deg,#FBEFDD,#F1D6B8);color:#4A2E22}
[data-theme="dark"] .df-stage{background:linear-gradient(180deg,#46342A,#33251E);color:#F6E4D1}
.df-def{font-size:clamp(18px,5vw,22px);font-weight:800;line-height:1.45;margin:0 0 10px;overflow-wrap:anywhere}
.df-hint{min-height:22px;margin:8px 0 0;font-size:14px;font-weight:700}
.df-acts{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0}
.df-wrap .gm-opt{min-height:52px;overflow-wrap:anywhere}
.df-en{font-size:20px;font-weight:800;margin:8px 0 4px;color:var(--ink);overflow-wrap:anywhere}
.df-vi{margin:0;color:var(--ink2)}
#dfNext{scroll-margin-bottom:110px}
.df-levels{display:grid;gap:8px;margin:14px auto 0;max-width:360px}
.df-levels .btn{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;min-height:52px}
.df-res{display:flex;align-items:center;gap:10px;text-align:left;padding:8px 8px 8px 12px;border-radius:12px;border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font-size:14px;line-height:1.45}
.df-res>div{flex:1;min-width:0;overflow-wrap:anywhere}
.df-res small{display:block;color:var(--ink2)}`;
  document.head.appendChild(s);
}

let stop=null;  // gỡ phím của ván đang chơi
route(/^\/game\/define$/, ()=>{ css(); menu(view()); });

function menu(v){
  if(stop) stop();
  const mine=myLevel();
  v.innerHTML=`<div class="df-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot("happy",110,"float")}
  <h1 class="display">Đoán từ qua định nghĩa</h1><p>Đọc và nghe định nghĩa tiếng Anh, chọn đúng từ. ${ROUNDS} câu một lượt, đúng liên tiếp được thưởng thêm. Dùng gợi ý sẽ bị trừ điểm.</p>
  <div class="df-levels">${Object.keys(LV).map(l=>`<button class="btn ${l===mine?"primary":"ghost"}" data-lv="${l}"><b>${l} · ${LV[l]}</b><span>Kỷ lục ${best(l)}</span></button>`).join("")}</div></section></div>`;
  $$("[data-lv]",v).forEach(b=>b.onclick=()=>{ sfx("tap"); play(v,b.dataset.lv); });
}

const recent={};  // tránh lặp từ giữa các lượt trong cùng phiên
function deal(lv){
  const seen=recent[lv]||(recent[lv]=new Set());
  let free=DATA[lv].filter(x=>!seen.has(x));
  if(free.length<ROUNDS){ seen.clear(); free=DATA[lv].slice(); }
  const out=A.shuffle(free.slice()).slice(0,ROUNDS); out.forEach(x=>seen.add(x)); return out;
}
const options=q=>A.shuffle([q.w,...A.shuffle(DATA[q.lv].filter(x=>x.g===q.g&&x.w!==q.w)).slice(0,3).map(x=>x.w)]);
Object.keys(DATA).forEach(lv=>DATA[lv].forEach(x=>x.lv=lv));

function play(v,level){
  if(stop) stop();
  const gen=A._gen, deck=deal(level), missed=[];
  let n=0, score=0, right=0, streak=0, top=0, q=null, opts=[], hints=0, over=true;
  v.innerHTML=`<div class="df-wrap">${A.backLink("/train","Thoát")}<div class="gm-top"><div class="gm-stat"><small>Câu</small><span id="dfN"></span></div>
  <div class="gm-stat" style="text-align:center"><small>Chuỗi · ${level}</small><span id="dfK">0</span></div>
  <div class="gm-stat" style="text-align:right"><small>Điểm</small><span id="dfS">0</span></div></div>
  <div class="gm-bar" aria-hidden="true"><i id="dfBar"></i></div><div id="dfQ"></div><div id="dfA" aria-live="polite"></div></div>`;
  const box=$("#dfQ",v);
  const gone=()=>A._gen!==gen||!box.isConnected;
  const worth=()=>BASE-COST.slice(0,hints).reduce((a,b)=>a+b,0);
  function round(){
    q=deck[n]; opts=options(q); over=false; hints=0; hush();
    $("#dfN",v).textContent=(n+1)+"/"+deck.length; $("#dfBar",v).style.transform=`scaleX(${(n+1)/deck.length})`; $("#dfA",v).innerHTML="";
    box.innerHTML=`<div class="df-stage"><p class="df-def" lang="en">${esc(q.d)}</p>
    <div class="df-acts"><button type="button" class="btn ghost sm" data-say="${esc(q.d)}">🔊 Nghe</button><button type="button" class="btn ghost sm" id="dfH">💡 Chữ cái đầu (−${COST[0]})</button></div>
    <p class="df-hint" id="dfT" aria-live="polite"></p></div>
    <div class="gm-opts">${opts.map((o,i)=>`<button type="button" class="gm-opt" data-i="${i}" lang="en">${esc(o)}</button>`).join("")}</div>`;
    $$(".gm-opt",v).forEach(b=>b.onclick=()=>pick(+b.dataset.i));
    $("#dfH",v).onclick=hint;
    window.scrollTo(0,0);
    const at=n;
    A.later(()=>{ if(!gone()&&n===at&&!over) speak(deck[at].d); },300);
  }
  function hint(){
    if(over||gone()||hints>=COST.length) return;
    hints++; sfx("tap");
    const b=$("#dfH",v), first=`Chữ cái đầu: ${q.w[0].toUpperCase()}`;
    $("#dfT",v).textContent=hints===1?first:`${first} · Nghĩa: ${q.vi}`;
    if(hints===1) b.textContent=`💡 Nghĩa tiếng Việt (−${COST[1]})`; else { b.disabled=true; b.textContent="💡 Hết gợi ý"; }
  }
  function pick(i){
    if(over||gone()||!opts[i]) return;
    over=true; hush();
    const ok=opts[i]===q.w;
    let gain=0, bonus=0;
    if(ok){ right++; streak++; top=Math.max(top,streak); bonus=Math.min(10,(streak-1)*2); gain=worth()+bonus; score+=gain; sfx(streak%3===0?"combo":"right"); buzz(12); }
    else { streak=0; missed.push(q); sfx("wrong"); buzz([40,30,40]); }
    $("#dfS",v).textContent=score; $("#dfK",v).textContent=streak;
    const h=$("#dfH",v); if(h) h.disabled=true;
    $$(".gm-opt",v).forEach((b,j)=>{ b.disabled=true; if(opts[j]===q.w) b.classList.add("good"); else if(j===i) b.classList.add("bad"); });
    const last=n===deck.length-1;
    $("#dfA",v).innerHTML=`<div class="st-fb"><b>${ok?`+${gain}`+(bonus?` (chuỗi +${bonus})`:""):"Chưa đúng rồi."}</b><p class="df-en" lang="en">${esc(q.w)}</p><p class="df-vi">${esc(q.vi)}</p></div>
    <div class="df-acts"><button type="button" class="btn ghost" data-say="${esc(q.w)}">🔊 Nghe từ</button><button type="button" class="btn primary" id="dfNext">${last?"Xem kết quả":"Câu tiếp ▶"}</button></div>`;
    $("#dfNext",v).onclick=next;
    const at=n, word=q.w;
    A.later(()=>{ if(!gone()&&n===at&&over) speak(word); },300);
    $("#dfNext",v).scrollIntoView({block:"nearest"});
  }
  function next(){
    if(!over||gone()) return;
    if(n+1>=deck.length) end(); else { n++; round(); }
  }
  function cleanup(){ removeEventListener("keydown",onKey); removeEventListener("hashchange",onHash); if(stop===cleanup) stop=null; }
  function onHash(){ cleanup(); hush(); }
  function onKey(e){
    if(gone()){ cleanup(); return; }
    if(e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA)$/.test(e.target.tagName)) return;
    if(/^[1-4]$/.test(e.key)) pick(+e.key-1);
    else if(e.key==="h"||e.key==="H") hint();
    else if(e.key==="Enter"&&over&&!e.target.closest("button,a")){ e.preventDefault(); next(); }
  }
  function end(){
    cleanup(); hush();
    const prev=best(level), nb=score>prev;
    if(nb&&A.state){ A.state.flags=A.state.flags||{}; A.state.flags.defineBest={...bests(),[level]:score}; }
    const xp=right?5+right:0; if(xp&&A.addXP) A.addXP(xp); A.save&&A.save(); sfx("level"); if(right===deck.length&&A.confetti) A.confetti();
    v.innerHTML=`<div class="df-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot(right>=12?"cheer":right>=8?"happy":"think",110,"float")}
    <div class="big">${score}</div><p>${nb?"Kỷ lục mới!":"Kỷ lục "+level+": "+prev}</p><p>Đúng ${right}/${deck.length} câu · Chuỗi dài nhất ${top} · +${xp} XP</p>
    <p><b>${missed.length?"Các từ cần ôn lại":"Bạn không sai từ nào!"}</b></p>
    <div style="display:grid;gap:6px">${missed.map(m=>`<div class="df-res"><div><b lang="en">${esc(m.w)}</b> – ${esc(m.vi)}<small lang="en">${esc(m.d)}</small></div><button type="button" class="btn icon sm" data-say="${esc(m.w)}" aria-label="Nghe ${esc(m.w)}">🔊</button></div>`).join("")}</div>
    <div class="gm-row"><button class="btn primary" id="gmAgain">Chơi lại</button><button class="btn ghost" id="dfLv">Đổi cấp độ</button><a class="btn ghost" href="#/train">Xong</a></div></section></div>`;
    $("#gmAgain",v).onclick=()=>play(v,level);
    $("#dfLv",v).onclick=()=>menu(v);
    window.scrollTo(0,0);
  }

  stop=cleanup; addEventListener("keydown",onKey); addEventListener("hashchange",onHash);
  round();
}
window.__defineData=DATA;
})();
