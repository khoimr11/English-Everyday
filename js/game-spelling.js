/* Cacao English: "Ong chăm chỉ — đúng chính tả", route #/game/spelling
   Chọn cách viết đúng trong 4 cách. Trả lời xong: nghe đọc từ, xem nghĩa và mẹo chính tả.
   15 từ một lượt, đúng liên tiếp được thưởng thêm. Kỷ lục: state.flags.spellingBest = {A2:điểm, B1:điểm, B2:điểm} */
(function(){
const A=window.App; if(!A||!A.route) return;
const {route,view,$,$$,esc}=A;
const ROUNDS=15, BASE=100, STEP=10, CAP=50;

/* mỗi dòng: từ đúng|3 cách viết sai|nghĩa tiếng Việt|mẹo chính tả */
const RAW={
A2:`necessary|neccessary,necesary,neccesary|cần thiết|1 chữ c, 2 chữ s: một cổ áo (collar), hai tay áo (sleeves).
separate|seperate,separete,saparate|riêng biệt, tách ra|Ở giữa là PAR: se-PAR-ate.
business|buisness,bussiness,busines|công việc kinh doanh|Bắt đầu bằng BUS, kết thúc 2 chữ s.
Wednesday|Wensday,Wedensday,Wendsday|thứ Tư|Đọc thầm Wed-nes-day, chữ d đầu là âm câm.
February|Febuary,Februery,Feburary|tháng Hai|Đừng quên chữ r sau Feb: Feb-RU-ary.
beautiful|beatiful,beutiful,beautifull|xinh đẹp|Beau-ti-ful: e-a-u đi liền, đuôi -ful một chữ l.
friend|freind,frend,frind|bạn bè|fri-END: bạn bè đến tận cùng (end).
because|becouse,becuase,becase|bởi vì|be + cause.
tomorrow|tommorow,tommorrow,tomorow|ngày mai|1 chữ m, 2 chữ r.
breakfast|brekfast,breakfest,breckfast|bữa sáng|break + fast: phá cơn nhịn ăn.
people|peopel,poeple,peple|mọi người|Thứ tự là p-e-o-p-l-e.
which|whitch,whihc,whicch|cái nào|wh + ich, không có t.
chocolate|choclate,chocolat,chocholate|sô-cô-la|Choc-O-late: nhớ chữ o ở giữa.
vegetable|vegtable,vegetible,vegeteble|rau củ|Vege-table: rau đặt trên bàn (table).
comfortable|comfortible,confortable,comftable|thoải mái|comfort + able, trước f là chữ m.
interesting|intresting,interisting,interessting|thú vị|In-TER-esting: đừng nuốt chữ e.
library|libary,liberry,librery|thư viện|Có 2 chữ r: lib-RA-ry.
bicycle|bycicle,bicycel,bicicle|xe đạp|bi (hai) + cycle (vòng, bánh).
restaurant|restarant,restaurent,resturant|nhà hàng|rest + au + rant.
address|adress,addres,adres|địa chỉ|2 chữ d, 2 chữ s.
weird|wierd,weerd,weyrd|kỳ lạ|Ngoại lệ: we are weird, e đứng trước i.
believe|beleive,belive,beleave|tin tưởng|Đừng tin chữ LIE: be-LIE-ve.
receive|recieve,receeve,riceive|nhận|i trước e, trừ sau c: sau c là ei.
piece|peice,peece,piese|mảnh, miếng|A PIEce of PIE.
writing|writting,writeing,writinng|việc viết|write bỏ e rồi thêm -ing, chỉ 1 chữ t.
coming|comming,comeing,comimg|đang đến|come bỏ e thêm -ing, 1 chữ m.
swimming|swiming,swimmimg,swimeing|bơi lội|Nguyên âm ngắn: gấp đôi m trước -ing.
running|runing,runeing,runnig|chạy|Gấp đôi n trước -ing.
forty|fourty,forthy,fortey|bốn mươi|four có u nhưng forty thì không.
ninety|ninty,ninedy,ninetty|chín mươi|Giữ nguyên nine rồi thêm -ty.
ninth|nineth,nith,ninht|thứ chín|nine mất chữ e khi thêm -th.
twelfth|twelth,twelveth,twelft|thứ mười hai|twel-F-th: có f trước th.
daughter|daugter,doughter,dauther|con gái|au + gh câm.
umbrella|umbrela,umberella,umbrellar|cái ô, cái dù|um-brel-la: 1 chữ r, 2 chữ l.
chicken|chiken,chickin,chiccen|con gà|Âm k sau nguyên âm ngắn viết là ck.
kitchen|kitchin,kichen,kitshen|nhà bếp|Có t câm: ki-TCH-en.
scissors|sissors,scisors,scissers|cái kéo|sc ở đầu, 2 chữ s ở giữa.
island|izland,islend,ilsand|hòn đảo|Chữ s câm: is + land.
answer|answear,answar,ansewr|câu trả lời|Chữ w câm.
autumn|autum,autom,atumn|mùa thu|Chữ n câm ở cuối.
science|sience,scince,sceince|khoa học|sc + i + ence.
minute|minite,minuit,minnute|phút|Viết min-ute, đọc là "mi-nit".
clothes|clothse,cloes,clotes|quần áo|cloth + es.
sandwich|sandwhich,sanwich,sandwitch|bánh mì kẹp|sand + wich, không có h sau w.
birthday|brithday,birtday,birthdey|sinh nhật|birth (sự ra đời) + day.
holiday|holliday,holiady,holidey|ngày nghỉ|1 chữ l, giữa là i.
grammar|grammer,gramar,gramer|ngữ pháp|Đuôi -ar, không phải -er.
language|langauge,languege,langage|ngôn ngữ|g-u-a: lan-GUA-ge.
foreign|foriegn,forein,foregn|nước ngoài|ei đi trước gn, g câm.
until|untill,untl,untel|cho đến khi|until chỉ có 1 chữ l.`,

B1:`accommodate|accomodate,acommodate,acomodate|cung cấp chỗ ở|2 chữ c và 2 chữ m.
definitely|definately,definitly,defenitely|chắc chắn|Gốc là FINITE: de-finite-ly.
colleague|collegue,colleage,coleague|đồng nghiệp|2 chữ l, đuôi -ague.
schedule|shedule,schedual,scedule|lịch trình|Bắt đầu bằng sch, đuôi -ule.
environment|enviroment,envirnment,enviornment|môi trường|Có chữ n trước -ment: environ + ment.
government|goverment,governement,govenment|chính phủ|govern + ment.
calendar|calandar,calendir,calendor|lịch|Thứ tự nguyên âm: a - e - a.
receipt|reciept,receit,recipt|biên lai|Sau c là ei, chữ p câm.
beginning|begining,beginnig,beggining|sự bắt đầu|Gấp đôi n: begin + n + ing.
embarrass|embarass,embaras,emberrass|làm ngượng ngùng|2 chữ r, 2 chữ s.
occasion|ocassion,occassion,ocasion|dịp|2 chữ c, 1 chữ s.
recommend|reccomend,recomend,reccommend|giới thiệu, đề xuất|re + commend.
immediately|immediatly,imediately,immedietly|ngay lập tức|2 chữ m, giữ e trước -ly.
apparently|apparantly,aparently,apparentely|có vẻ như|2 chữ p, đuôi -ent + ly.
tongue|tounge,tonge,tongu|cái lưỡi|Kết thúc bằng -gue.
muscle|muscel,musscle,mucsle|cơ bắp|sc với c câm.
medicine|medecine,medicin,medisine|thuốc|med-I-cine.
success|sucess,succes,suces|thành công|2 chữ c, 2 chữ s.
surprise|suprise,surprice,supprise|bất ngờ|Có 2 chữ r cách nhau: sur-prise.
disappear|dissapear,disapear,dissappear|biến mất|dis + appear: 1 s, 2 p.
disappoint|dissapoint,disapoint,dissappoint|làm thất vọng|dis + appoint: 1 s, 2 p.
opportunity|oportunity,opportunaty,oppurtunity|cơ hội|2 chữ p, nhớ por.
professional|proffesional,profesional,proffessional|chuyên nghiệp|1 chữ f, 2 chữ s.
experience|experiance,expirience,experence|kinh nghiệm|Đuôi -ence.
independent|independant,indipendent,independint|độc lập|Cả ba nguyên âm sau đều là e: -pend-ent.
different|diferent,diffrent,differant|khác nhau|2 chữ f, đuôi -ent.
difficult|dificult,difficalt,diffucult|khó|2 chữ f.
excellent|excelent,exellent,excellant|xuất sắc|x + c, 2 chữ l, đuôi -ent.
exercise|excercise,exercice,exersise|bài tập, tập thể dục|Không có c sau x.
height|hieght,heigth,heigt|chiều cao|Kết thúc bằng -ght, không có th.
strength|strenght,strengh,strenth|sức mạnh|Thứ tự cuối là n-g-th.
length|lenght,lengh,lentgh|chiều dài|long đổi thành leng + th.
probably|probaly,probablly,probabley|có lẽ|probab-le đổi e thành y.
usually|usualy,usally,ussually|thường thường|usual + ly nên có 2 chữ l.
really|realy,reallly,raelly|thật sự|real + ly.
finally|finaly,finelly,finnally|cuối cùng|final + ly.
truly|truely,truley,trully|thật lòng|true bỏ e rồi thêm -ly.
argument|arguement,argumant,arguemant|cuộc tranh cãi|argue bỏ e khi thêm -ment.
sincerely|sincerly,sinserely,sincerelly|chân thành|sincere + ly, giữ chữ e.
grateful|greatful,gratefull,gratful|biết ơn|Không phải great: grate + ful.
knowledge|knowlege,knowledg,knoledge|kiến thức|know + ledge.
jealous|jelous,jealos,jeolous|ghen tị|jea + lous.
famous|famouse,fameous,famos|nổi tiếng|fame bỏ e thêm -ous.
dangerous|dangeros,dangerouse,dangorous|nguy hiểm|danger + ous.
apartment|appartment,apartmant,apartement|căn hộ|1 chữ p, đuôi -ment.
mountain|mountian,montain,mountein|ngọn núi|Đuôi -tain.
enough|enogh,enouhg,enuogh|đủ|ough ở đây đọc là /ʌf/.
vacuum|vaccum,vaccuum,vacume|máy hút bụi, chân không|1 chữ c, 2 chữ u.
sentence|sentance,sentense,sentece|câu|Đuôi -ence.
appearance|apearance,appearence,appeerance|ngoại hình|appear + ance.`,

B2:`conscientious|consciencious,conscientous,consientious|tận tâm, chu đáo|conscien + tious.
conscience|concience,consience,conscence|lương tâm|con + science.
conscious|concious,consious,conscios|có ý thức|sc ở giữa, đuôi -ious.
questionnaire|questionaire,questionnair,questionare|bảng câu hỏi|2 chữ n, đuôi -aire.
millennium|millenium,milennium,milenium|thiên niên kỷ|2 chữ l, 2 chữ n.
occurrence|occurence,ocurrence,occurrance|sự việc xảy ra|2 c, 2 r, đuôi -ence.
occurred|occured,ocurred,occurrd|đã xảy ra|occur gấp đôi r trước -ed.
privilege|priviledge,privelege,privilage|đặc quyền|Không có d: pri-vi-lege.
pronunciation|pronounciation,pronuncation,pronunsiation|cách phát âm|pronounce có ou nhưng pronunciation thì không.
maintenance|maintainance,maintenence,maintanance|bảo trì|maintain đổi thành mainten + ance.
harass|harrass,harras,haras|quấy rối|1 chữ r, 2 chữ s.
committee|comittee,commitee,committe|ủy ban|Gấp đôi cả m, t và e.
guarantee|garantee,guarentee,garuantee|bảo đảm|gua + ran + tee.
exaggerate|exagerate,exxagerate,exaggarate|phóng đại|2 chữ g.
possession|posession,possesion,posesion|sự sở hữu|Hai cặp ss.
persistent|persistant,presistent,persistint|kiên trì|Đuôi -ent.
relevant|relevent,revelant,relavant|liên quan|Đuôi -ant: rel-e-vant.
existence|existance,existense,exsistence|sự tồn tại|exist + ence.
perseverance|perseverence,perserverance,persaverance|sự bền chí|per + sever + ance.
acquaintance|aquaintance,acquaintence,acqaintance|người quen|Nhớ c trước q.
acquire|aquire,acquier,acqiure|đạt được|ac + quire.
achievement|acheivement,achievment,acheevement|thành tựu|i trước e, và giữ e trước -ment.
rhythm|rythm,rhythem,rhytm|nhịp điệu|Rhythm Helps Your Two Hips Move.
queue|queu,qeue,quque|hàng người xếp hàng|q + ue + ue.
yacht|yatch,yaht,yatcht|du thuyền|ch câm nằm giữa: ya-CH-t.
colonel|colonal,colonol,collonel|đại tá|Đọc như "kernel" nhưng viết colo-nel.
lieutenant|leiutenant,lieutenent,lieutanant|trung úy|lieu + tenant.
bureaucracy|beaurocracy,bureacracy,bureaucrasy|bộ máy quan liêu|bureau + cracy.
entrepreneur|entrepeneur,entreprenuer,enterpreneur|doanh nhân khởi nghiệp|entre + pre + neur.
liaison|liason,liaision,laison|người liên lạc|Có hai chữ i ôm chữ a.
surveillance|surveilance,surveillence,survaillance|sự giám sát|sur + veil + lance.
mischievous|mischievious,mischevous,mischeivous|tinh nghịch|Chỉ có 3 âm tiết, không có i sau v.
indispensable|indispensible,indespensable,indispensabel|không thể thiếu|Đuôi -able.
irresistible|irresistibel,iresistible,irrisistible|không cưỡng lại được|2 chữ r, đuôi -ible.
accessible|accessable,accesible,acessible|dễ tiếp cận|2 c, 2 s, đuôi -ible.
noticeable|noticable,noticiable,notisable|dễ nhận thấy|Giữ e để c vẫn đọc là /s/.
changeable|changable,changeble,changiable|hay thay đổi|Giữ e để g vẫn đọc mềm.
fiery|firey,fierry,fierey|rực lửa, nóng nảy|fire đảo re thành er: fi-ery.
pastime|passtime,pasttime,pastimme|thú tiêu khiển|pas + time: chỉ 1 s và 1 t.
embarrassment|embarassment,embarrasment,embarrassement|sự xấu hổ|2 r, 2 s, không có e trước -ment.
supersede|superseed,superceed,supersead|thay thế|Gốc là sede, viết với s.
reminiscent|reminiscant,remeniscent,reminicent|gợi nhớ đến|remini + scent.
cemetery|cemetary,cematery,semetery|nghĩa trang|Toàn chữ e: cem-e-ter-y.
hierarchy|heirarchy,hierachy,hierarcy|hệ thống cấp bậc|hier + archy.
sergeant|sargeant,sergant,sergent|trung sĩ|Đọc "sar" nhưng viết ser.
parallel|paralel,parrallel,parallell|song song|2 chữ l ở giữa, 1 chữ l ở cuối.
millionaire|millionairre,milionaire,millionair|triệu phú|2 l, 1 n.
broccoli|brocoli,brocolli,broccolli|bông cải xanh|2 c, 1 l.
cappuccino|capuccino,cappucino,capuchino|cà phê cappuccino|2 p, 2 c.
psychology|psycology,pyschology,phychology|tâm lý học|p câm, rồi s-y-ch.`
};

const DATA={};
for(const l in RAW) DATA[l]=RAW[l].split("\n").map(r=>{ const [w,bad,vi,tip]=r.split("|"); return {w,bad:bad.split(","),vi,tip}; });
const LV={A2:["A2","Từ dùng hằng ngày"],B1:["B1","Chữ đôi, chữ câm"],B2:["B2","Từ khó, dễ nhầm"]};

const mascot=(n,s,c)=>window.Fun&&Fun.mascot?Fun.mascot(n,s,c):"";
const sfx=n=>{ try{ window.Fun&&Fun.sfx&&Fun.sfx(n); }catch(e){} };
const buzz=p=>{ try{ window.Fun&&Fun.buzz&&Fun.buzz(p); }catch(e){} };
const speak=(t,slow)=>{ try{ if(window.Speech) Speech.speak(t,slow?{slow:true}:{}); }catch(e){} };
const hush=()=>{ try{ window.Speech&&Speech.stop&&Speech.stop(); }catch(e){} };
const bests=()=>(A.state.flags&&A.state.flags.spellingBest)||{};
const best=l=>+bests()[l]||0;

function css(){
  if(document.getElementById("spCss")) return;
  const s=document.createElement("style"); s.id="spCss"; s.textContent=`
.sp-wrap{max-width:560px;margin:0 auto}
.sp-wrap .btn{min-height:44px}
.sp-card{margin:10px 0;padding:16px 12px;border-radius:var(--r-xl);border:1px solid var(--stroke);border-bottom:8px solid #6E412E;background:linear-gradient(180deg,#FFF6EA,#EBCFA6);color:#4A2E22;text-align:center}
[data-theme="dark"] .sp-card{background:linear-gradient(180deg,#46342A,#33251E);color:#F6E4D1}
.sp-card i{display:block;font-style:normal;font-size:44px;line-height:1.2}
.sp-card b{font-size:17px}
.sp-opts{display:grid;gap:8px}
.sp-opt{min-height:54px;padding:10px 12px;border-radius:14px;border:0;border-bottom:4px solid rgba(0,0,0,.3);background:#8C5A43;color:#FFF9F0;font:inherit;font-size:clamp(18px,5.5vw,23px);font-weight:800;overflow-wrap:anywhere;cursor:pointer;touch-action:manipulation}
.sp-opt:active{transform:translateY(2px)}
.sp-opt:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
.sp-opt:disabled{opacity:.35;cursor:default}
.sp-opt.good{opacity:1;background:#DCEBD2;color:#20401F;border-color:#4F7A4A}
.sp-opt.bad{opacity:1;background:#F4D5CD;color:#6A2318;border-color:#A6493A}
.sp-fb{margin-top:10px;text-align:center;font-weight:700;font-size:15px;color:var(--ink2);min-height:24px}
.sp-why{margin-top:6px;padding:11px 13px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font-size:16px;line-height:1.5}
.sp-why b{display:block;font-size:22px;overflow-wrap:anywhere}
.sp-why span{display:block;color:var(--ink2);font-weight:600}
.sp-audio{display:flex;gap:8px;justify-content:center;margin-top:8px}
#spNext{width:100%;min-height:50px;margin-top:8px;scroll-margin-bottom:110px}
.sp-levels{display:grid;gap:8px;margin:14px auto 0;max-width:380px}
.sp-levels .btn{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;min-height:56px;text-align:left}
.sp-levels small{display:block;font-weight:600;opacity:.8}
.sp-res{display:block;width:100%;text-align:left;padding:9px 12px;border-radius:12px;border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font:inherit;font-size:14px;line-height:1.45;cursor:pointer;overflow-wrap:anywhere}
.sp-res span{display:block;color:var(--ink2)}`;
  document.head.appendChild(s);
}

let stopGame=null;
route(/^\/game\/spelling$/, ()=>{ if(stopGame) stopGame(); css(); menu(view()); });

function menu(v){
  v.innerHTML=`<div class="sp-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot("happy",110,"float")}
  <h1 class="display">Ong chăm chỉ — đúng chính tả</h1><p>Bốn cách viết, chỉ một cách đúng. Mỗi lượt ${ROUNDS} từ, đúng được ${BASE} điểm, đúng liên tiếp được thưởng thêm tối đa ${CAP} điểm mỗi từ.</p>
  <div class="sp-levels">${Object.keys(LV).map((l,i)=>`<button class="btn ${i?"ghost":"primary"}" data-lv="${l}"><span><b>${LV[l][0]}</b><small>${LV[l][1]}</small></span><span>Kỷ lục ${best(l)}</span></button>`).join("")}</div></section></div>`;
  $$("[data-lv]",v).forEach(b=>b.onclick=()=>{ sfx("tap"); play(v,b.dataset.lv); });
}

const seen=new Set();   /* tránh lặp từ giữa các lượt trong cùng phiên */
function deal(level){
  let free=DATA[level].filter(x=>!seen.has(x));
  if(free.length<ROUNDS){ DATA[level].forEach(x=>seen.delete(x)); free=DATA[level]; }
  return A.shuffle(free).slice(0,ROUNDS);
}

function play(v,level){
  if(stopGame) stopGame();
  const gen=A._gen, hash=location.hash, queue=deal(level), done=[];
  let q=null, opts=[], n=0, score=0, solved=0, streak=0, top=0, turn=0, over=true, stopped=false;

  v.innerHTML=`<div class="sp-wrap">${A.backLink("/train","Thoát")}<div class="gm-top"><div class="gm-stat"><small>Điểm</small><span id="spS">0</span></div>
  <div class="gm-stat" style="text-align:center"><small>Chuỗi đúng</small><span id="spK">0</span></div>
  <div class="gm-stat" style="text-align:right"><small>Từ</small><span id="spN"></span></div></div>
  <div class="gm-bar" aria-hidden="true"><i id="spBar"></i></div>
  <div class="sp-card"><i aria-hidden="true">🐝</i><b>Cách viết nào đúng?</b></div>
  <div class="sp-opts" id="spOpts" lang="en"></div>
  <div class="sp-fb" id="spF" aria-live="polite"></div></div>`;
  const box=$("#spOpts",v), fb=$("#spF",v);

  const gone=()=>A._gen!==gen||location.hash!==hash||!box.isConnected;
  function cleanup(){
    if(stopped) return; stopped=true;
    removeEventListener("hashchange",onHash); removeEventListener("keydown",onKey);
    if(stopGame===cleanup) stopGame=null;
  }
  const onHash=()=>{ if(location.hash!==hash){ cleanup(); hush(); } };

  function next(){
    q=queue[n]; n++; turn++; seen.add(q); over=false;
    opts=A.shuffle([q.w].concat(q.bad));
    $("#spN",v).textContent=n+"/"+ROUNDS; $("#spBar",v).style.transform=`scaleX(${n/ROUNDS})`;
    box.innerHTML=opts.map((o,i)=>`<button type="button" class="sp-opt" data-o="${i}">${esc(o)}</button>`).join("");
    $$(".sp-opt",box).forEach(b=>b.onclick=()=>pick(+b.dataset.o));
    fb.innerHTML="";
  }

  function pick(i){
    if(over||stopped||gone()) return;
    over=true; const my=turn, ok=opts[i]===q.w;
    let gain=0;
    if(ok){ streak++; solved++; top=Math.max(top,streak); gain=BASE+Math.min(CAP,(streak-1)*STEP); score+=gain; sfx("right"); buzz(12); }
    else { streak=0; sfx("wrong"); buzz([40,30,40]); }
    done.push({q,ok,gain,chose:opts[i]});
    $$(".sp-opt",box).forEach((b,j)=>{ b.disabled=true; if(opts[j]===q.w) b.classList.add("good"); else if(j===i) b.classList.add("bad"); });
    $("#spS",v).textContent=score; $("#spK",v).textContent=streak;
    const last=n>=ROUNDS;
    fb.innerHTML=`${ok?`Chính xác! +${gain}`:"Chưa đúng."}<div class="sp-why"><b lang="en">${esc(q.w)}</b>${esc(q.vi)}<span>💡 ${esc(q.tip)}</span><div class="sp-audio"><button type="button" class="btn ghost" id="spRe">🔊 Nghe lại</button><button type="button" class="btn ghost" id="spSlow">🐢 Chậm</button></div></div><button type="button" class="btn primary" id="spNext">${last?"Xem kết quả":"Từ tiếp ▶"}</button>`;
    $("#spRe",v).onclick=()=>speak(q.w);
    $("#spSlow",v).onclick=()=>speak(q.w,true);
    const at=Date.now(), nx=$("#spNext",v);
    nx.onclick=()=>{ if(stopped||gone()||my!==turn||Date.now()-at<400) return; hush(); if(last) end(); else { next(); window.scrollTo(0,0); } };
    nx.scrollIntoView({block:"nearest"});
    speak(q.w);
  }

  function onKey(e){
    if(gone()){ cleanup(); return; }
    if(e.repeat||e.ctrlKey||e.metaKey||e.altKey) return;
    if(!over&&/^[1-4]$/.test(e.key)) pick(+e.key-1);
    else if(over&&e.key==="Enter"&&!e.target.closest("button,a")){ e.preventDefault(); const nx=$("#spNext",v); if(nx) nx.click(); }
  }

  function end(){
    cleanup(); turn++; hush();
    const prev=best(level), nb=score>prev;
    if(nb){ A.state.flags=A.state.flags||{}; A.state.flags.spellingBest={...bests(),[level]:score}; }
    /* không đúng từ nào thì không có XP */
    const xp=solved?Math.max(2,Math.min(40,3+solved*2+Math.floor(top/3))):0;
    if(xp&&A.addXP) A.addXP(xp); A.save&&A.save(); sfx("level"); if(nb&&A.confetti) A.confetti();
    const miss=done.filter(d=>!d.ok);
    v.innerHTML=`<div class="sp-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot(solved>=12?"cheer":solved>=8?"happy":"think",110,"float")}
    <div class="big">${score}</div><p>${nb?"Kỷ lục mới!":"Kỷ lục "+LV[level][0]+": "+prev}</p><p>Đúng ${solved}/${ROUNDS} từ · Chuỗi dài nhất ${top} · +${xp} XP</p>
    <h2 style="font-size:16px;margin:18px 0 8px;color:var(--ink)">${miss.length?"Ôn lại từ viết sai":"Không sai từ nào, giỏi quá!"}</h2><div style="display:grid;gap:6px">${miss.map((d,i)=>`<button type="button" class="sp-res" data-m="${i}"><b lang="en">${esc(d.q.w)} 🔊</b><span>Bạn chọn: <s lang="en">${esc(d.chose)}</s> · ${esc(d.q.vi)}</span><span>💡 ${esc(d.q.tip)}</span></button>`).join("")}</div>
    <div class="gm-row"><button class="btn primary" id="gmAgain">Chơi lại</button><button class="btn ghost" id="spLv">Đổi cấp độ</button><a class="btn ghost" href="#/train">Xong</a></div></section></div>`;
    $$("[data-m]",v).forEach(b=>b.onclick=()=>speak(miss[+b.dataset.m].q.w));
    $("#gmAgain",v).onclick=()=>play(v,level);
    $("#spLv",v).onclick=()=>menu(v);
    window.scrollTo(0,0);
  }

  stopGame=cleanup; addEventListener("hashchange",onHash); addEventListener("keydown",onKey);
  window.scrollTo(0,0);
  next();
}
window.__spellingData=DATA;
})();
