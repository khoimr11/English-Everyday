/* Cacao English: "Giỏ phân loại", route #/game/sort
   Từng từ rơi xuống, chạm đúng giỏ. Mỗi lượt 3 màn, mỗi màn 12 từ, chung 3 tim.
   Kỷ lục: state.flags.sortBest = {A1:điểm, A2:điểm, B1:điểm} */
(function(){
const A=window.App; if(!A||!A.route) return;
const {route,view,$,$$,esc}=A;
const ROUNDS=3, LIVES=3;
/* giây cho mỗi từ: bắt đầu, giảm sau mỗi từ, thấp nhất */
const SPEED={A1:[9,.11,5],A2:[9,.11,5],B1:[10,.12,5.5]};

/* mỗi bộ: tên bộ, rồi các giỏ [tên tiếng Anh, tên tiếng Việt, "từ:nghĩa;..."], tổng 12 từ.
   Mỗi từ chỉ được thuộc đúng MỘT giỏ trong bộ: thêm từ nào phải thử với mọi giỏ còn lại. */
const RAW={
A1:[
["Ăn uống",["Fruit","Trái cây","apple:quả táo;banana:quả chuối;grape:quả nho;pineapple:quả dứa"],["Vegetables","Rau củ","carrot:củ cà rốt;onion:củ hành tây;cabbage:bắp cải;potato:củ khoai tây"],["Drinks","Đồ uống","lemonade:nước chanh;milk:sữa;tea:trà;orange juice:nước cam"]],
["Phòng trong nhà",["Kitchen","Nhà bếp","fridge:tủ lạnh;stove:bếp nấu;frying pan:chảo rán;saucepan:nồi có cán"],["Bathroom","Phòng tắm","bathtub:bồn tắm;toothbrush:bàn chải đánh răng;shower:vòi hoa sen;toilet:bồn cầu"],["Bedroom","Phòng ngủ","pillow:cái gối;blanket:cái chăn;wardrobe:tủ quần áo;bed:cái giường"]],
["Con vật",["Birds","Chim","eagle:đại bàng;parrot:con vẹt;owl:con cú;duck:con vịt"],["Insects","Côn trùng","ant:con kiến;bee:con ong;butterfly:con bướm;mosquito:con muỗi"],["Sea animals","Động vật biển","shark:cá mập;octopus:bạch tuộc;crab:con cua;jellyfish:con sứa"]],
["Màu, hình, số",["Colours","Màu sắc","red:màu đỏ;purple:màu tím;green:màu xanh lá;yellow:màu vàng"],["Shapes","Hình khối","circle:hình tròn;square:hình vuông;triangle:hình tam giác;rectangle:hình chữ nhật"],["Numbers","Con số","seven:số bảy;twelve:số mười hai;twenty:số hai mươi;fifty:số năm mươi"]],
["Người và nơi chốn",["Family","Gia đình","aunt:cô, dì;uncle:chú, bác, cậu;cousin:anh chị em họ;grandmother:bà"],["Jobs","Nghề nghiệp","nurse:y tá;farmer:nông dân;driver:tài xế;dentist:nha sĩ"],["Places","Địa điểm","school:trường học;park:công viên;bank:ngân hàng;hospital:bệnh viện"]],
["Đồ quanh mình",["Body","Cơ thể","knee:đầu gối;elbow:khuỷu tay;shoulder:vai;neck:cổ"],["Clothes","Quần áo","shirt:áo sơ mi;dress:váy liền;jacket:áo khoác;skirt:chân váy"],["School things","Đồ dùng học tập","ruler:thước kẻ;eraser:cục tẩy;pencil:bút chì;notebook:quyển vở"]],
["Phương tiện",["Land","Đường bộ","bus:xe buýt;bicycle:xe đạp;motorbike:xe máy;train:tàu hỏa"],["Water","Đường thủy","boat:thuyền;ship:tàu thủy;ferry:phà;canoe:xuồng"],["Air","Đường hàng không","plane:máy bay;helicopter:trực thăng;hot-air balloon:khinh khí cầu;glider:tàu lượn"]],
["Thời gian",["Days","Thứ trong tuần","Monday:thứ Hai;Tuesday:thứ Ba;Friday:thứ Sáu;Sunday:Chủ nhật"],["Months","Tháng","January:tháng Một;April:tháng Tư;July:tháng Bảy;December:tháng Mười Hai"],["Seasons","Mùa","spring:mùa xuân;summer:mùa hè;autumn:mùa thu;winter:mùa đông"]]
],
A2:[
["Ở đâu?",["Hospital","Bệnh viện","surgeon:bác sĩ phẫu thuật;patient:bệnh nhân;ambulance:xe cứu thương;operating theatre:phòng mổ"],["School","Trường học","pupil:học sinh;blackboard:bảng đen;classroom:lớp học;timetable:thời khóa biểu"],["Restaurant","Nhà hàng","waiter:bồi bàn;chef:bếp trưởng;menu:thực đơn;tip:tiền boa"]],
["Trong thành phố",["Shops","Cửa hàng","bakery:tiệm bánh;butcher's:hàng thịt;pharmacy:hiệu thuốc;supermarket:siêu thị"],["Transport","Giao thông","airport:sân bay;bus stop:trạm xe buýt;railway station:ga tàu;harbour:bến cảng"],["Fun","Vui chơi","cinema:rạp chiếu phim;museum:bảo tàng;theme park:công viên giải trí;zoo:sở thú"]],
["Tả người, tả trời",["Weather","Thời tiết","cloudy:nhiều mây;foggy:có sương mù;windy:có gió;rainy:có mưa"],["Feelings","Cảm xúc","angry:tức giận;nervous:hồi hộp;excited:háo hức;bored:chán"],["Appearance","Ngoại hình","tall:cao;slim:mảnh mai;bald:hói;curly-haired:tóc xoăn"]],
["Trang phục",["Tops","Áo","T-shirt:áo phông;sweater:áo len;blouse:áo sơ mi nữ"],["Bottoms","Quần, váy","jeans:quần bò;shorts:quần đùi;trousers:quần dài"],["Footwear","Giày dép","boots:ủng;sandals:dép quai hậu;sneakers:giày thể thao"],["Accessories","Phụ kiện","belt:thắt lưng;necklace:dây chuyền;bracelet:vòng tay"]],
["Văn phòng",["Stationery","Văn phòng phẩm","stapler:cái dập ghim;paper clip:kẹp giấy;folder:bìa hồ sơ"],["Machines","Máy móc","printer:máy in;scanner:máy quét;photocopier:máy phô-tô"],["Furniture","Nội thất","desk:bàn làm việc;bookshelf:giá sách;cupboard:tủ đựng đồ"],["People","Con người","manager:quản lý;intern:thực tập sinh;receptionist:lễ tân"]],
["Đếm được không?",["Countable","Đếm được","chair:cái ghế;egg:quả trứng;coin:đồng xu;suitcase:cái va li"],["Uncountable","Không đếm được","rice:gạo, cơm;money:tiền;furniture:đồ nội thất;advice:lời khuyên"],["Always plural","Luôn ở số nhiều","scissors:cái kéo;trousers:quần dài;pyjamas:bộ đồ ngủ;jeans:quần bò"]],
["Thực phẩm",["Dairy","Đồ từ sữa","cheese:phô mai;yogurt:sữa chua;butter:bơ"],["Meat","Thịt","beef:thịt bò;pork:thịt lợn;bacon:thịt xông khói"],["Seafood","Hải sản","shrimp:tôm;squid:mực;oyster:hàu"],["Vegetables","Rau","broccoli:bông cải xanh;lettuce:xà lách;spinach:rau chân vịt"]],
["Play, go hay do?",["play","chơi (bóng, cờ)","football:bóng đá;tennis:quần vợt;chess:cờ vua;badminton:cầu lông"],["go","đi (đuôi -ing)","swimming:bơi lội;fishing:câu cá;skiing:trượt tuyết;jogging:chạy bộ"],["do","tập (võ, yoga)","yoga:yoga;karate:võ karate;judo:võ judo;aerobics:thể dục nhịp điệu"]],
["Từ loại cơ bản",["Verbs","Động từ","arrive:đến nơi;forget:quên;choose:chọn;borrow:mượn"],["Nouns","Danh từ","kitchen:nhà bếp;teacher:giáo viên;library:thư viện;mountain:ngọn núi"],["Adjectives","Tính từ","beautiful:đẹp;hungry:đói;expensive:đắt;difficult:khó"]]
],
B1:[
["Từ loại",["Verbs","Động từ","explain:giải thích;receive:nhận được;complain:phàn nàn;destroy:phá hủy"],["Nouns","Danh từ","knowledge:kiến thức;kindness:lòng tốt;government:chính phủ;difference:sự khác biệt"],["Adjectives","Tính từ","dangerous:nguy hiểm;famous:nổi tiếng;careless:bất cẩn;possible:có thể xảy ra"]],
["Họ từ",["Verbs","Động từ","decide:quyết định;improve:cải thiện;succeed:thành công;enjoy:tận hưởng"],["Nouns","Danh từ","decision:quyết định;improvement:sự cải thiện;success:sự thành công;enjoyment:sự thích thú"],["Adjectives","Tính từ","decisive:quyết đoán;successful:thành đạt;enjoyable:thú vị;creative:sáng tạo"]],
["Đếm được hay không",["Countable","Đếm được","suggestion:lời đề xuất;job:công việc;journey:chuyến đi;tool:dụng cụ"],["Uncountable","Không đếm được","information:thông tin;luggage:hành lý;homework:bài tập về nhà;equipment:thiết bị"],["Always plural","Luôn ở số nhiều","clothes:quần áo;binoculars:ống nhòm;goods:hàng hóa;surroundings:môi trường xung quanh"]],
["Con người",["Feelings","Cảm xúc","anxious:lo lắng;relieved:nhẹ nhõm;disappointed:thất vọng;embarrassed:ngượng"],["Personality","Tính cách","generous:hào phóng;stubborn:bướng bỉnh;reliable:đáng tin cậy;ambitious:tham vọng"],["Appearance","Ngoại hình","bearded:để râu;freckled:có tàn nhang;muscular:cơ bắp;wrinkled:có nếp nhăn"]],
["Make, do hay take?",["make","đi với make","a mistake:mắc lỗi;a noise:làm ồn;friends:kết bạn;progress:tiến bộ"],["do","đi với do","homework:làm bài tập;the washing-up:rửa bát;research:nghiên cứu;someone a favour:giúp ai một việc"],["take","đi với take","a photo:chụp ảnh;a seat:ngồi xuống;a nap:chợp mắt;part in a race:tham gia cuộc đua"]],
["Thiên nhiên",["Weather","Thời tiết","drizzle:mưa phùn;breeze:gió nhẹ;frost:sương giá;humidity:độ ẩm"],["Disasters","Thiên tai","earthquake:động đất;tsunami:sóng thần;drought:hạn hán;volcanic eruption:núi lửa phun"],["Landforms","Địa hình","valley:thung lũng;cliff:vách đá;peninsula:bán đảo;plateau:cao nguyên"]],
["Đi lại",["Airport","Sân bay","boarding pass:thẻ lên máy bay;runway:đường băng;departure gate:cửa ra máy bay;control tower:đài kiểm soát không lưu"],["Hotel","Khách sạn","room service:phục vụ tại phòng;single room:phòng đơn;housekeeping:bộ phận buồng phòng;minibar:tủ đồ uống trong phòng"],["Road","Đường sá","traffic jam:tắc đường;roundabout:bùng binh;pavement:vỉa hè;petrol station:trạm xăng"]],
["Chuyện đi làm",["Pay","Lương thưởng","salary:lương tháng;bonus:tiền thưởng;pay rise:đợt tăng lương;commission:tiền hoa hồng"],["Hiring","Tuyển dụng","CV:sơ yếu lý lịch;job interview:buổi phỏng vấn;applicant:người ứng tuyển;vacancy:vị trí đang tuyển"],["Time off","Nghỉ phép","annual leave:phép năm;sick leave:nghỉ ốm;public holiday:ngày lễ;maternity leave:nghỉ thai sản"]]
]};

const DATA={};
for(const l in RAW) DATA[l]=RAW[l].map(([title,...cats])=>({title,
  cats:cats.map(c=>({en:c[0],vi:c[1]})),
  words:cats.flatMap((c,k)=>c[2].split(";").map(p=>{ const [en,vi]=p.split(":"); return {en,vi,k}; }))}));
const LV={A1:"Đồ ăn, đồ vật, con vật quen thuộc",A2:"Địa điểm, văn phòng, play / go / do",B1:"Từ loại, make / do / take, công việc"};

const mascot=(n,s,c)=>window.Fun&&Fun.mascot?Fun.mascot(n,s,c):"";
const sfx=n=>{ try{ window.Fun&&Fun.sfx&&Fun.sfx(n); }catch(e){} };
const buzz=p=>{ try{ window.Fun&&Fun.buzz&&Fun.buzz(p); }catch(e){} };
const speak=t=>{ try{ if(window.Speech) Speech.speak(t,{}); }catch(e){} };
const hush=()=>{ try{ window.Speech&&Speech.stop&&Speech.stop(); }catch(e){} };
const bests=()=>(A.state.flags&&A.state.flags.sortBest)||{};
const best=l=>+bests()[l]||0;
const myLevel=()=>{ const l=String((A.state.profile&&A.state.profile.level)||""); return /^(B|C)/.test(l)?"B1":/^A2/.test(l)?"A2":"A1"; };

function css(){
  if(document.getElementById("soCss")) return;
  const s=document.createElement("style"); s.id="soCss"; s.textContent=`
.so-wrap{max-width:560px;margin:0 auto}
.so-wrap .btn{min-height:44px}
.so-hearts{font-size:17px;letter-spacing:2px;color:#A6493A}
.so-stage{display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:168px;padding:14px 10px;border-radius:var(--r-xl);border:1px solid var(--stroke);box-shadow:var(--shadow);overflow:hidden;text-align:center;background:linear-gradient(180deg,#FBEFDD,#F1D6B8)}
[data-theme="dark"] .so-stage{background:linear-gradient(180deg,#46342A,#33251E)}
.so-word{max-width:100%;padding:10px 20px;border-radius:999px;background:var(--surface-hi);border:2px solid var(--stroke);border-bottom-width:5px;color:var(--ink);font:inherit;font-size:24px;font-weight:800;overflow-wrap:anywhere;cursor:pointer;animation:soDrop .35s ease-out}
@keyframes soDrop{from{transform:translateY(-70px);opacity:0}}
.so-info{min-height:50px;margin-top:8px;font-size:15px;font-weight:700;color:#6E412E;overflow-wrap:anywhere}
[data-theme="dark"] .so-info{color:#F0D9C4}
.so-bins{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-top:12px}
.so-bins.n4{grid-template-columns:repeat(2,minmax(0,1fr))}
.so-bin{min-width:0;min-height:92px;padding:10px 4px;border-radius:8px 8px 24px 24px;border:2px solid var(--stroke);border-top-width:7px;background:var(--surface-hi);color:var(--ink);font:inherit;font-size:14px;font-weight:800;line-height:1.3;overflow-wrap:anywhere;cursor:pointer;touch-action:manipulation}
.so-bin small{display:block;margin-top:3px;font-size:12px;font-weight:600;color:var(--ink2)}
.so-bin:active{transform:scale(.97)}
.so-bin.good{border-color:var(--good);background:color-mix(in oklab,var(--good) 35%,var(--surface-hi))}
.so-bin.bad{border-color:var(--bad);background:color-mix(in oklab,var(--bad) 30%,var(--surface-hi))}
@media (prefers-reduced-motion:reduce){.so-word{animation:none}}
.so-levels{display:grid;gap:8px;margin:14px auto 0;max-width:400px}
.so-levels .btn{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;min-height:56px;text-align:left}
.so-levels small{display:block;font-weight:600;opacity:.8}
.so-list{display:grid;gap:6px;margin-top:10px}
.so-res{display:block;width:100%;text-align:left;padding:9px 12px;border-radius:12px;border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font:inherit;font-size:14px;line-height:1.45;cursor:pointer;overflow-wrap:anywhere}
.so-res span{display:block;color:var(--ink2)}`;
  document.head.appendChild(s);
}

let stopGame=null;
route(/^\/game\/sort$/, ()=>{ if(stopGame) stopGame(); css(); menu(view()); });

function menu(v){
  const mine=myLevel();
  v.innerHTML=`<div class="so-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot("happy",110,"float")}
  <h1 class="display">Giỏ phân loại</h1><p>Từng từ sẽ rơi xuống, bạn chạm vào giỏ đúng nhóm. Một lượt ${ROUNDS} màn, mỗi màn 12 từ, có ${LIVES} tim. Chọn sai hoặc hết giờ là mất một tim.</p>
  <div class="so-levels">${Object.keys(LV).map(l=>`<button class="btn ${l===mine?"primary":"ghost"}" data-lv="${l}"><span><b>${l}</b><small>${LV[l]}</small></span><span>Kỷ lục ${best(l)}</span></button>`).join("")}</div></section></div>`;
  $$("[data-lv]",v).forEach(b=>b.onclick=()=>{ sfx("tap"); play(v,b.dataset.lv); });
}

const seen={};   /* tránh lặp bộ giữa các lượt trong cùng phiên */
function deal(lv){
  const used=seen[lv]||(seen[lv]=new Set());
  let free=DATA[lv].filter(x=>!used.has(x));
  if(free.length<ROUNDS){ used.clear(); free=DATA[lv].slice(); }
  return A.shuffle(free.slice()).slice(0,ROUNDS);
}

function play(v,level){
  if(stopGame) stopGame();
  const gen=A._gen, hash=location.hash, deck=deal(level), [base,step,min]=SPEED[level];
  let r=0, n=0, set=null, words=[], w=null, lives=LIVES, score=0, combo=0, top=0, right=0, asked=0;
  let total=base, left=base, raf=0, last=0, turn=0, over=true, shown=0, stopped=false;
  const missed=[];

  v.innerHTML=`<div class="so-wrap">${A.backLink("/train","Thoát")}<div class="gm-top"><div class="gm-stat"><small>Điểm</small><span id="soS">0</span></div>
  <div class="gm-stat" style="text-align:center"><small id="soR"></small><span id="soN"></span></div>
  <div class="gm-stat" style="text-align:right"><small>Tim</small><span id="soH" class="so-hearts"></span></div></div>
  <div class="gm-bar" aria-hidden="true"><i id="soBar" style="transition:none"></i></div>
  <div class="so-stage"><div id="soW"></div><div class="so-info" id="soF" aria-live="polite"></div></div>
  <div class="so-bins" id="soBins"></div></div>`;
  const bar=$("#soBar",v), bins=$("#soBins",v), stage=$("#soW",v), info=$("#soF",v);

  const gone=()=>A._gen!==gen||location.hash!==hash||!bar.isConnected;
  function cleanup(){
    if(stopped) return; stopped=true; if(raf) cancelAnimationFrame(raf); raf=0;
    removeEventListener("hashchange",onHash); removeEventListener("keydown",onKey);
    if(stopGame===cleanup) stopGame=null;
  }
  const onHash=()=>{ if(location.hash!==hash) cleanup(); };
  function onKey(e){
    if(gone()){ cleanup(); return; }
    if(e.ctrlKey||e.metaKey||e.altKey||e.repeat) return;
    if(/^[1-4]$/.test(e.key)&&set&&+e.key<=set.cats.length) answer(+e.key-1);
  }
  const clock=()=>{ bar.style.transform=`scaleX(${Math.max(0,left/total)})`; };
  const hearts=()=>{ const h=$("#soH",v); h.textContent="♥".repeat(lives)+"♡".repeat(LIVES-lives); h.setAttribute("aria-label",`Còn ${lives} tim`); };
  /* dt bị chặn trên nên chuyển sang tab khác không mất giờ */
  function frame(now){
    raf=0; if(stopped) return; if(gone()){ cleanup(); return; }
    const dt=document.hidden?0:Math.min(.1,Math.max(0,(now-(last||now))/1000)); last=now;
    if(!over){ left-=dt; clock(); if(left<=0) answer(-1); }
    if(!stopped) raf=requestAnimationFrame(frame);
  }

  function round(){
    set=deck[r]; seen[level].add(set); n=0; words=A.shuffle(set.words.slice());
    bins.className="so-bins"+(set.cats.length===4?" n4":"");
    bins.innerHTML=set.cats.map((c,k)=>`<button type="button" class="so-bin" data-k="${k}"><span lang="en">${esc(c.en)}</span><small>${esc(c.vi)}</small></button>`).join("");
    $$(".so-bin",v).forEach(b=>b.onclick=()=>answer(+b.dataset.k));
    $("#soR",v).textContent=`Màn ${r+1}/${deck.length} · ${level}`;
    word(); window.scrollTo(0,0);
  }

  function word(){
    w=words[n]; turn++; over=false; shown=Date.now();
    total=left=Math.max(min,base-asked*step); clock();
    $$(".so-bin",v).forEach(b=>b.classList.remove("good","bad"));
    stage.innerHTML=`<button type="button" class="so-word" lang="en" data-say="${esc(w.en)}">${esc(w.en)}</button>`;
    info.textContent=n?"":set.title;
    $("#soN",v).textContent=(n+1)+"/"+words.length;
    speak(w.en);
  }

  /* k = -1 là hết giờ */
  function answer(k){
    if(over||stopped||gone()) return;
    if(k>=0&&Date.now()-shown<250) return;   /* chặn chạm đúp lọt sang từ mới */
    over=true; asked++;
    const ok=k===w.k, btn=$$(".so-bin",v);
    btn[w.k].classList.add("good");
    let head;
    if(ok){
      right++; combo++; top=Math.max(top,combo);
      const gain=10+Math.min(10,(combo-1)*2)+Math.ceil(Math.max(0,left)/total*5); score+=gain;
      head=`Đúng! +${gain}${combo>1?` · Combo x${combo}`:""}`; sfx(combo%5===0?"combo":"right"); buzz(12);
    } else {
      combo=0; lives--; missed.push({...w,cat:set.cats[w.k].en});
      if(k>=0) btn[k].classList.add("bad");
      head=`${k<0?"Hết giờ":"Chưa đúng"}: thuộc giỏ ${set.cats[w.k].en}`; sfx("wrong"); buzz([40,30,40]);
    }
    info.innerHTML=`<div>${esc(head)}</div><div><span lang="en">${esc(w.en)}</span>: ${esc(w.vi)}</div>`;
    $("#soS",v).textContent=score; hearts();
    const my=turn;
    A.later(()=>{
      if(my!==turn||stopped||gone()) return;
      if(!lives) end(false);
      else if(++n<words.length) word();
      else if(++r<deck.length) round();
      else end(true);
    }, ok?1300:2600);
  }

  function end(finished){
    cleanup(); turn++; hush();
    const stars=finished?lives:(right>=18?1:0);
    const prev=best(level), nb=score>prev;
    if(nb){ A.state.flags=A.state.flags||{}; A.state.flags.sortBest={...bests(),[level]:score}; }
    const xp=right?Math.max(2,Math.min(40,3+Math.floor(right/2)+stars*3)):0;
    if(xp&&A.addXP) A.addXP(xp); A.save&&A.save(); sfx("level"); if((nb||stars===3)&&A.confetti) A.confetti();
    const row=m=>`<button type="button" class="so-res" data-say="${esc(m.en)}"><b lang="en">🔊 ${esc(m.en)}</b><span>${esc(m.vi)} · giỏ ${esc(m.cat)}</span></button>`;
    v.innerHTML=`<div class="so-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot(stars>=3?"cheer":stars?"happy":"think",110,"float")}
    <div class="so-stars" role="img" aria-label="${stars} trên 3 sao" style="font-size:38px;letter-spacing:6px;color:#C48A2C">${"★".repeat(stars)}${"☆".repeat(3-stars)}</div>
    <div class="big">${score}</div><p>${finished?"Hoàn thành cả "+deck.length+" màn!":"Hết tim rồi."} ${nb?"Kỷ lục mới!":"Kỷ lục "+level+": "+prev}</p>
    <p>Đúng ${right}/${asked} từ · Combo cao nhất x${top} · +${xp} XP</p>
    ${missed.length?`<p><b>Từ cần ôn (${missed.length})</b></p><div class="so-list">${missed.map(row).join("")}</div>`:"<p>Bạn không sai từ nào.</p>"}
    <div class="gm-row"><button class="btn primary" id="gmAgain">Chơi lại</button><button class="btn ghost" id="soLv">Đổi cấp độ</button><a class="btn ghost" href="#/train">Xong</a></div></section></div>`;
    /* nút data-say được app đọc sẵn */
    $("#gmAgain",v).onclick=()=>play(v,level);
    $("#soLv",v).onclick=()=>menu(v);
    window.scrollTo(0,0);
  }

  stopGame=cleanup; addEventListener("hashchange",onHash); addEventListener("keydown",onKey);
  hearts(); round(); raf=requestAnimationFrame(frame);
}
window.__sortData=DATA;
})();
