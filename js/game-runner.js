/* Cacao English: "Cacao chạy đua" endless-runner canvas game, route /game/runner */
(function(){
const A=window.App; if(!A||!A.route) return;
const {route,view,$,$$,esc}=A;

/* ---------- words: "word:nghĩa;…" (POS lists hold only words with one clear part of speech) ---------- */
const POS_RAW={
n:`apple:quả táo;banana:quả chuối;computer:máy tính;teacher:giáo viên;hospital:bệnh viện;library:thư viện;mountain:ngọn núi;kitchen:nhà bếp;bicycle:xe đạp;umbrella:cái ô;elephant:con voi;giraffe:hươu cao cổ;dictionary:từ điển;refrigerator:tủ lạnh;vegetable:rau củ;museum:bảo tàng;airport:sân bay;restaurant:nhà hàng;furniture:đồ nội thất;keyboard:bàn phím;pillow:cái gối;blanket:cái chăn;carrot:củ cà rốt;potato:khoai tây;tomato:quả cà chua;onion:củ hành;breakfast:bữa sáng;newspaper:tờ báo;magazine:tạp chí;language:ngôn ngữ;science:khoa học;history:lịch sử;information:thông tin;knowledge:kiến thức;advice:lời khuyên;happiness:niềm hạnh phúc;freedom:sự tự do;childhood:tuổi thơ;friendship:tình bạn;village:ngôi làng;island:hòn đảo;university:trường đại học;classroom:lớp học;homework:bài tập về nhà;student:học sinh, sinh viên;lawyer:luật sư;accountant:kế toán;scientist:nhà khoa học;musician:nhạc công;singer:ca sĩ;daughter:con gái;husband:chồng;butterfly:con bướm;dolphin:cá heo;penguin:chim cánh cụt;kangaroo:chuột túi;sweater:áo len;trousers:quần dài;laptop:máy tính xách tay;television:ti vi;electricity:điện;medicine:thuốc;temperature:nhiệt độ;opinion:ý kiến;decision:quyết định;salary:tiền lương;customer:khách hàng;employee:nhân viên;company:công ty;factory:nhà máy;headache:cơn đau đầu;chocolate:sô-cô-la;pineapple:quả dứa;watermelon:dưa hấu;pharmacy:hiệu thuốc;bakery:tiệm bánh;stadium:sân vận động;ceiling:trần nhà;wardrobe:tủ quần áo;balcony:ban công`,
v:`arrive:đến nơi;bring:mang đến;choose:chọn;decide:quyết định;explain:giải thích;forget:quên;grow:lớn lên, trồng;improve:cải thiện;listen:lắng nghe;borrow:mượn;lend:cho mượn;receive:nhận;believe:tin tưởng;belong:thuộc về;become:trở thành;begin:bắt đầu;buy:mua;carry:mang, vác;compare:so sánh;complain:phàn nàn;contain:chứa;continue:tiếp tục;describe:miêu tả;destroy:phá hủy;develop:phát triển;discover:khám phá;disappear:biến mất;discuss:thảo luận;enjoy:thích thú;expect:mong đợi;happen:xảy ra;imagine:tưởng tượng;include:bao gồm;invent:phát minh;learn:học;obey:vâng lời;occur:diễn ra;prefer:thích hơn;prepare:chuẩn bị;prevent:ngăn chặn;pretend:giả vờ;provide:cung cấp;realize:nhận ra;recognize:nhận diện;remember:nhớ;require:yêu cầu;reduce:giảm bớt;suggest:đề xuất;translate:dịch;understand:hiểu;write:viết;speak:nói;sing:hát;eat:ăn;allow:cho phép;agree:đồng ý;apologize:xin lỗi;attend:tham dự;avoid:tránh;behave:cư xử;breathe:thở;celebrate:ăn mừng;communicate:giao tiếp;consider:cân nhắc;deliver:giao hàng;deserve:xứng đáng;encourage:khuyến khích;exist:tồn tại;forgive:tha thứ;hesitate:do dự;introduce:giới thiệu;investigate:điều tra;maintain:duy trì;obtain:đạt được;participate:tham gia;persuade:thuyết phục;postpone:hoãn lại;recommend:giới thiệu, khuyên dùng;rely:dựa vào;resemble:giống với;solve:giải quyết;succeed:thành công;tolerate:chịu đựng;vanish:tan biến`,
a:`beautiful:đẹp;happy:vui vẻ;expensive:đắt;difficult:khó;dangerous:nguy hiểm;famous:nổi tiếng;friendly:thân thiện;hungry:đói;thirsty:khát;angry:tức giận;noisy:ồn ào;careful:cẩn thận;comfortable:thoải mái;delicious:ngon;enormous:khổng lồ;tiny:tí hon;important:quan trọng;polite:lịch sự;rude:thô lỗ;honest:trung thực;generous:hào phóng;selfish:ích kỷ;lazy:lười biếng;clever:thông minh;brave:dũng cảm;shy:nhút nhát;proud:tự hào;nervous:hồi hộp;healthy:khỏe mạnh;strong:mạnh mẽ;weak:yếu;heavy:nặng;tall:cao;wide:rộng;narrow:hẹp;shallow:nông;ancient:cổ xưa;modern:hiện đại;young:trẻ;cheap:rẻ;easy:dễ;simple:đơn giản;possible:có thể xảy ra;necessary:cần thiết;useful:hữu ích;wonderful:tuyệt vời;terrible:tồi tệ;lovely:đáng yêu;ugly:xấu xí;sunny:nắng;rainy:mưa nhiều;cloudy:nhiều mây;windy:nhiều gió;foggy:có sương mù;salty:mặn;spicy:cay;curious:tò mò;anxious:lo âu;jealous:ghen tị;lonely:cô đơn;cheerful:vui tươi;grateful:biết ơn;grumpy:cáu kỉnh;sleepy:buồn ngủ;funny:hài hước;serious:nghiêm túc;popular:phổ biến;successful:thành đạt;reliable:đáng tin cậy;flexible:linh hoạt;creative:sáng tạo;ambitious:tham vọng;confident:tự tin;reasonable:hợp lý;available:có sẵn;suitable:phù hợp;fragile:dễ vỡ;sturdy:chắc chắn;slippery:trơn trượt;steep:dốc`,
p:`went:đã đi (go);ate:đã ăn (eat);took:đã lấy (take);came:đã đến (come);made:đã làm ra (make);bought:đã mua (buy);brought:đã mang đến (bring);taught:đã dạy (teach);caught:đã bắt được (catch);ran:đã chạy (run);swam:đã bơi (swim);sang:đã hát (sing);drank:đã uống (drink);wrote:đã viết (write);chose:đã chọn (choose);drove:đã lái xe (drive);rode:đã cưỡi, đạp xe (ride);flew:đã bay (fly);grew:đã lớn lên (grow);knew:đã biết (know);threw:đã ném (throw);gave:đã cho (give);forgot:đã quên (forget);began:đã bắt đầu (begin);became:đã trở thành (become);wore:đã mặc (wear);froze:đã đóng băng (freeze);woke:đã thức dậy (wake);shook:đã lắc (shake);held:đã cầm (hold);told:đã kể (tell);sold:đã bán (sell);kept:đã giữ (keep);slept:đã ngủ (sleep);swept:đã quét (sweep);met:đã gặp (meet);paid:đã trả tiền (pay);said:đã nói (say);sent:đã gửi (send);spent:đã tiêu (spend);lent:đã cho mượn (lend);built:đã xây (build);lost:đã làm mất (lose);heard:đã nghe (hear);understood:đã hiểu (understand);stood:đã đứng (stand);won:đã thắng (win);drew:đã vẽ (draw);blew:đã thổi (blow);hid:đã trốn (hide);sat:đã ngồi (sit);got:đã nhận (get);did:đã làm (do);arrived:đã đến (arrive);decided:đã quyết định (decide);explained:đã giải thích (explain);improved:đã cải thiện (improve);listened:đã lắng nghe (listen);borrowed:đã mượn (borrow);received:đã nhận được (receive);believed:đã tin (believe);carried:đã mang (carry);described:đã miêu tả (describe);discovered:đã khám phá (discover);enjoyed:đã thích (enjoy);invented:đã phát minh (invent);prepared:đã chuẩn bị (prepare);remembered:đã nhớ (remember);studied:đã học (study);tried:đã thử (try);stopped:đã dừng (stop);cried:đã khóc (cry)`
};
const CAT_RAW=[
["Nơi chốn",`bank:ngân hàng;school:trường học;market:chợ;post office:bưu điện;park:công viên;cinema:rạp chiếu phim;church:nhà thờ;pagoda:ngôi chùa;hotel:khách sạn;bookshop:hiệu sách;police station:đồn công an;gym:phòng tập;harbour:bến cảng;square:quảng trường;zoo:vườn thú`],
["Đồ ăn",`rice:cơm, gạo;noodles:mì, bún;bread:bánh mì;egg:trứng;beef:thịt bò;pork:thịt lợn;chicken:thịt gà;shrimp:con tôm;mushroom:nấm;garlic:tỏi;cucumber:dưa chuột;honey:mật ong;salt:muối;sugar:đường;soup:canh, súp`],
["Động vật",`tiger:con hổ;monkey:con khỉ;rabbit:con thỏ;turtle:con rùa;whale:cá voi;shark:cá mập;frog:con ếch;snake:con rắn;horse:con ngựa;sheep:con cừu;goat:con dê;owl:chim cú;squirrel:con sóc;bee:con ong;ant:con kiến`],
["Du lịch",`luggage:hành lý;passport:hộ chiếu;ticket:vé;flight:chuyến bay;map:bản đồ;beach:bãi biển;journey:hành trình;tourist:khách du lịch;guide:hướng dẫn viên;souvenir:quà lưu niệm;suitcase:va li;departure:giờ khởi hành;customs:hải quan;currency:tiền tệ;itinerary:lịch trình`],
["Công việc",`meeting:cuộc họp;deadline:hạn chót;invoice:hóa đơn;contract:hợp đồng;colleague:đồng nghiệp;manager:quản lý;interview:phỏng vấn;promotion:thăng chức;budget:ngân sách;schedule:lịch làm việc;report:báo cáo;warehouse:nhà kho;discount:giảm giá;profit:lợi nhuận;supplier:nhà cung cấp`],
["Nhà cửa",`window:cửa sổ;mirror:cái gương;curtain:rèm cửa;stairs:cầu thang;roof:mái nhà;shelf:cái kệ;drawer:ngăn kéo;sofa:ghế sô-pha;carpet:tấm thảm;bathtub:bồn tắm;sink:bồn rửa;cupboard:tủ bếp;fence:hàng rào;yard:cái sân;lamp:cái đèn`]
];
const parse=s=>s.split(";").map(x=>{ const i=x.indexOf(":"); return {w:x.slice(0,i),vi:x.slice(i+1)}; }).filter(x=>x.w&&x.vi);
const POS={}; Object.keys(POS_RAW).forEach(k=>POS[k]=parse(POS_RAW[k]));
const CATS=CAT_RAW.map(([name,raw])=>({name,words:parse(raw)}));
const RULES=[
  {t:"Chạm vào DANH TỪ",ok:["n"],no:["a","v"]},
  {t:"Chạm vào ĐỘNG TỪ",ok:["v"],no:["n","a"]},
  {t:"Chạm vào TÍNH TỪ",ok:["a"],no:["n","v"]},
  {t:"Động từ QUÁ KHỨ",ok:["p"],no:["v","v","n","a"]}
];
const segs=s=>String(s).toLowerCase().split(/[,;(/)]/).map(x=>x.trim()).filter(Boolean);
const overlap=(a,b)=>{ const x=segs(a); return segs(b).some(y=>x.some(z=>z===y||z.includes(y)||y.includes(z))); };
function dictPool(){
  const out=[], seen=new Set(), srs=(A.state&&A.state.srs)||{};
  Object.entries(A.DICT||{}).forEach(([k,d])=>{
    if(!d||!d.vi||!/^[a-z]{3,11}$/.test(k)) return;
    const vi=String(d.vi).split(/[,;(/]/)[0].trim();
    if(!vi||vi.length>18||seen.has(vi)) return; seen.add(vi);
    out.push({w:k,vi,full:String(d.vi),mine:!!srs[k]});
  });
  const mine=out.filter(x=>x.mine);
  return mine.length>=30?{name:"Từ vựng của bạn",words:mine}:{name:"Từ trong app",words:out};
}

/* ---------- helpers ---------- */
const rnd=(a,b)=>a+Math.random()*(b-a);
const pick=a=>a[Math.floor(Math.random()*a.length)];
const sfx=n=>{ try{ window.Fun&&Fun.sfx&&Fun.sfx(n); }catch(e){} };
const buzz=p=>{ try{ window.Fun&&Fun.buzz&&Fun.buzz(p); }catch(e){} };
const mascot=(m,s,c)=>window.Fun&&Fun.mascot?Fun.mascot(m,s,c):"";
const reduceMQ=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
const isDark=()=>document.documentElement.dataset.theme==="dark";
const best=()=>(A.state.flags&&+A.state.flags.runner)||0;
const heart=on=>`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 21l-8.3-8.1a5.3 5.3 0 0 1 8.3-6.6 5.3 5.3 0 0 1 8.3 6.6z" fill="${on?"#E4505A":"none"}" stroke="${on?"#E4505A":"currentColor"}" stroke-width="2" opacity="${on?1:.4}"/></svg>`;

function css(){
  if(document.getElementById("rnCss")) return;
  const s=document.createElement("style"); s.id="rnCss"; s.textContent=`
.rn-wrap{max-width:620px;margin:0 auto}
.rn-hud{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}
.rn-hearts{display:flex;gap:2px;min-width:72px;color:var(--ink)}
.rn-stage{position:relative;border-radius:var(--r-xl);overflow:hidden;border:1px solid var(--stroke);box-shadow:var(--shadow);background:var(--surface-lo);width:100%;box-sizing:border-box}
.rn-stage canvas{display:block;width:100%;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;cursor:pointer}
.rn-prompt{position:absolute;left:10px;right:10px;top:10px;padding:9px 12px;border-radius:16px;background:color-mix(in oklab,var(--surface-hi) 92%,transparent);border:1px solid var(--stroke);text-align:center;font-weight:800;font-size:18px;line-height:1.35;color:var(--ink);pointer-events:none;overflow-wrap:anywhere;box-shadow:0 8px 20px -12px rgba(0,0,0,.5)}
.rn-prompt small{display:block;font-size:10.5px;font-weight:800;letter-spacing:.09em;color:var(--accent);text-transform:uppercase}
.rn-prompt.new{animation:rnPop .5s cubic-bezier(.2,1.6,.4,1)}
.rn-pause{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:rgba(20,12,8,.55);color:#FFF6EA;z-index:3;text-align:center;padding:16px}
.rn-pause.on{display:flex}
.rn-how{text-align:left;margin:12px auto;max-width:400px;padding-left:20px;color:var(--ink2);line-height:1.6;font-size:14.5px}
.rn-check{display:inline-flex;align-items:center;gap:8px;font-size:14px;color:var(--ink2);cursor:pointer}
.rn-miss{display:flex;justify-content:space-between;gap:10px;padding:9px 12px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font-size:14px;text-align:left}
.rn-miss span{color:var(--ink2);text-align:right}
@keyframes rnPop{from{transform:scale(.85);opacity:.3}to{transform:none;opacity:1}}
@media (prefers-reduced-motion:reduce){.rn-prompt.new{animation:none}}`;
  document.head.appendChild(s);
}

/* ---------- Cacao sprite (the app's own SVG, paws removed so we can animate them) ---------- */
function catImage(mood){
  if(!(window.Fun&&Fun.cat)) return null;
  const box=document.createElement("div"); box.innerHTML=Fun.cat(mood,240,{});
  const svg=box.querySelector("svg"); if(!svg) return null;
  svg.querySelectorAll(".paws,.m-shadow").forEach(n=>n.remove());
  svg.setAttribute("xmlns","http://www.w3.org/2000/svg");
  const img=new Image(); img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(new XMLSerializer().serializeToString(svg));
  return img;
}

/* ---------- scenery: each layer is painted once to an offscreen tile ---------- */
const TILE=720;
/* each tile is cropped to the band it actually paints, so there is less to composite per frame */
function tile(h,dpr,top,paint){
  top=Math.max(0,Math.floor(top)); const d=Math.min(1.5,dpr), th=h-top;
  const c=document.createElement("canvas"); c.width=Math.ceil(TILE*d); c.height=Math.ceil(th*d);
  const g=c.getContext("2d"); g.scale(d,d); g.translate(0,-top); paint(g); return {c,top,h:th};
}
const rr=(g,x,y,w,h,r)=>{ r=Math.min(r,w/2,h/2); g.beginPath(); g.moveTo(x+r,y); g.arcTo(x+w,y,x+w,y+h,r); g.arcTo(x+w,y+h,x,y+h,r); g.arcTo(x,y+h,x,y,r); g.arcTo(x,y,x+w,y,r); g.closePath(); };
const box=(g,c,x,y,w,h,r)=>{ g.fillStyle=c; rr(g,x,y,w,h,r||0); g.fill(); };
const dot=(g,c,x,y,r)=>{ g.fillStyle=c; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); };
const poly=(g,c,pts)=>{ g.fillStyle=c; g.beginPath(); pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])); g.closePath(); g.fill(); };
/* deterministic pseudo-random so repaint keeps the same skyline */
const seeded=s=>()=>(s=(s*16807)%2147483647)/2147483647;

function hanoi(H,G,dpr,dark){
  const far=tile(H,dpr,G-228,g=>{
    const col=dark?"#4A3550":"#E7B58F";
    g.fillStyle=col; g.beginPath(); g.moveTo(0,G);
    for(let x=0;x<=TILE;x+=20) g.lineTo(x,G-115-18*Math.sin(x/TILE*Math.PI*6));
    g.lineTo(TILE,G); g.fill();
    const tc=dark?"#5E465F":"#C98F72", x=330;       // Tháp Rùa
    box(g,tc,x-10,G-112,92,20,3); box(g,tc,x,G-158,72,48,3); box(g,tc,x+12,G-188,48,32,3); box(g,tc,x+24,G-208,24,22,3);
    poly(g,tc,[[x+18,G-208],[x+36,G-224],[x+54,G-208]]);
    [0,1,2].forEach(i=>box(g,dark?"#F6C36A":"#F3D9B8",x+10+i*21,G-146,11,26,6));
  });
  const mid=tile(H,dpr,G-192,g=>{
    const r=seeded(7), walls=dark?["#8A6638","#7C5A44","#5F6254","#8C5448"]:["#EFC15F","#E9A968","#C8D3B0","#E58E74","#F3D58A"];
    let x=0;
    while(x<TILE){ const w=Math.min(TILE-x,58+Math.floor(r()*34)), h=96+Math.floor(r()*76), y=G-h;
      box(g,walls[Math.floor(r()*walls.length)],x+1,y,w-2,h);
      poly(g,dark?"#4D2E2A":"#A9563F",[[x-2,y+4],[x+8,y-14],[x+w-8,y-14],[x+w+2,y+4]]);
      for(let fy=y+14;fy<G-52;fy+=36){ for(let fx=x+10;fx+16<x+w-6;fx+=23){
          box(g,dark&&r()<.6?"#FFD98A":"#5C7A68",fx,fy,15,21,2); box(g,"rgba(0,0,0,.22)",fx+7,fy,1.5,21); }
        box(g,"rgba(70,40,30,.55)",x+6,fy+24,w-12,3); }
      box(g,dark?"#3A2630":"#7E4A38",x+9,G-38,w-18,38,3);
      const aw=["#C2473D","#3F6B62","#D99A2B"][Math.floor(r()*3)];
      poly(g,aw,[[x+4,G-48],[x+w-4,G-48],[x+w,G-36],[x,G-36]]);
      if(r()<.6){ const lx=x+w/2, ly=G-25; box(g,"#6B4A20",lx-1,G-36,2,6); if(dark) dot(g,"rgba(255,170,80,.28)",lx,ly,17);
        g.fillStyle="#E24B3B"; g.beginPath(); g.ellipse(lx,ly,8,10,0,0,7); g.fill(); box(g,"#F2C14E",lx-4,ly-11,8,3); box(g,"#F2C14E",lx-4,ly+8,8,3); }
      x+=w; }
    g.strokeStyle=dark?"rgba(0,0,0,.6)":"rgba(70,45,30,.45)"; g.lineWidth=1.2;
    [G-138,G-126].forEach((y,i)=>{ g.beginPath(); g.moveTo(0,y); for(let k=0;k<4;k++) g.quadraticCurveTo(k*180+90,y+16+i*5,k*180+180,y); g.stroke(); });
  });
  const near=tile(H,dpr,G-1,g=>{
    box(g,dark?"#4A3A34":"#B9937A",0,G,TILE,14); box(g,dark?"#2B2428":"#6F5D57",0,G+14,TILE,H-G);
    for(let x=0;x<TILE;x+=30) box(g,x%60?(dark?"#8C6A52":"#F0E2C8"):(dark?"#6E3B35":"#B5503F"),x,G+9,30,5);
    for(let x=20;x<TILE;x+=120) box(g,"rgba(255,235,200,.55)",x,G+44,56,5,3);
  });
  return {name:"Phố cổ Hà Nội",sky:dark?["#1E1A3A","#7A4560","#D88A5E"]:["#8FC9DA","#FBE3B8","#F9C58D"],orb:dark?["#FFDCA0",.8,.2,20]:["#FFF3C4",.78,.22,30],far,mid,near};
}
function london(H,G,dpr,dark){
  const far=tile(H,dpr,G-298,g=>{
    const c=dark?"#1B2448":"#33477A", r=seeded(11);
    for(let x=0;x<TILE;x+=36){ const h=60+r()*55; box(g,c,x,G-h,37,h); if(r()<.5) poly(g,c,[[x,G-h],[x+18,G-h-20],[x+36,G-h]]); }
    box(g,c,120,G-238,38,238); box(g,c,115,G-206,48,44); poly(g,c,[[118,G-238],[139,G-292],[160,G-238]]);   // Big Ben
    dot(g,"#FFEFB0",139,G-184,15); g.strokeStyle="#33270F"; g.lineWidth=2; g.beginPath(); g.moveTo(139,G-194); g.lineTo(139,G-184); g.lineTo(146,G-180); g.stroke();
    const cx=470, cy=G-138, R=92; g.strokeStyle=dark?"#6FA8D8":"#9CC8EE"; g.lineWidth=3;   // London Eye
    g.beginPath(); g.arc(cx,cy,R,0,7); g.stroke(); g.lineWidth=1;
    for(let i=0;i<16;i++){ const a=i*Math.PI/8, px=cx+Math.cos(a)*R, py=cy+Math.sin(a)*R; g.beginPath(); g.moveTo(cx,cy); g.lineTo(px,py); g.stroke(); dot(g,"#CFF0FF",px,py,4.5); }
    g.lineWidth=5; g.beginPath(); g.moveTo(cx-34,G); g.lineTo(cx,cy); g.lineTo(cx+34,G); g.stroke();
  });
  const mid=tile(H,dpr,G-148,g=>{
    const r=seeded(23), walls=["#4B3448","#3C3F5C","#5A3A3A","#34475A"];
    let x=0;
    while(x<TILE){ const w=Math.min(TILE-x,64+Math.floor(r()*40)), h=72+Math.floor(r()*48), y=G-h;
      box(g,walls[Math.floor(r()*4)],x+1,y,w-2,h); box(g,"#22202F",x+10,y-12,9,12); box(g,"rgba(255,255,255,.12)",x,y,w,4);
      for(let fy=y+14;fy<G-28;fy+=30) for(let fx=x+10;fx+13<x+w-6;fx+=22) box(g,r()<.55?"#FFD77E":"#1D2036",fx,fy,12,18,2);
      x+=w; }
    const bx=250; box(g,"#C9352F",bx,G-78,128,68,10); box(g,"#A92823",bx,G-46,128,5);   // double-decker
    for(let i=0;i<5;i++){ box(g,"#FFE7A8",bx+9+i*23,G-71,18,18,3); if(i<4) box(g,"#FFE7A8",bx+9+i*23,G-36,18,16,3); }
    dot(g,"#14121C",bx+28,G-9,10); dot(g,"#14121C",bx+102,G-9,10); dot(g,"#8D8A99",bx+28,G-9,4); dot(g,"#8D8A99",bx+102,G-9,4);
    [60,460,640].forEach(lx=>{ box(g,"#0F0E18",lx,G-128,5,128); dot(g,"rgba(255,208,120,.16)",lx+2.5,G-132,30); dot(g,"rgba(255,208,120,.3)",lx+2.5,G-132,16); box(g,"#FFE29A",lx-4,G-141,13,17,4); box(g,"#0F0E18",lx-6,G-145,17,5,2); });
  });
  const near=tile(H,dpr,G-1,g=>{
    box(g,"#4C4A63",0,G,TILE,14); box(g,"#1E1D2C",0,G+14,TILE,H-G);
    for(let x=0;x<TILE;x+=40) box(g,"rgba(0,0,0,.3)",x,G,2,14);
    for(let x=10;x<TILE;x+=90) box(g,"#E6B94A",x,G+44,44,4,2);
    for(let x=40;x<TILE;x+=144){ g.fillStyle="rgba(255,205,130,.14)"; g.beginPath(); g.ellipse(x,G+28,38,7,0,0,7); g.fill(); }
  });
  return {name:"Đêm London",sky:["#0B1030","#26346A","#6A5A8E"],orb:["#F4F1DC",.8,.24,22],stars:true,far,mid,near};
}
function beach(H,G,dpr,dark){
  const far=tile(H,dpr,G-140,g=>{
    const sea=g.createLinearGradient(0,G-92,0,G); sea.addColorStop(0,dark?"#2D3E6B":"#2F8FB4"); sea.addColorStop(1,dark?"#3C5E78":"#7FD0CE");
    box(g,sea,0,G-92,TILE,92);
    const r=seeded(5); for(let i=0;i<80;i++) box(g,"rgba(255,255,255,"+(.18+r()*.3)+")",r()*(TILE-30),G-86+r()*76,8+r()*20,1.6,1);
    g.fillStyle=dark?"#2A2C4E":"#6C9A86"; g.beginPath(); g.ellipse(190,G-90,110,34,0,Math.PI,0); g.ellipse(275,G-90,70,20,0,Math.PI,0); g.fill();
    poly(g,dark?"#E9C9A8":"#FFF8EE",[[522,G-70],[522,G-134],[562,G-78]]); poly(g,"#E4705A",[[516,G-76],[516,G-118],[492,G-78]]); poly(g,"#7A4A34",[[484,G-68],[570,G-68],[554,G-55],[500,G-55]]);
  });
  const mid=tile(H,dpr,G-226,g=>{
    const palm=(x,h,lean)=>{ g.strokeStyle=dark?"#4E3428":"#9A6A43"; g.lineWidth=10; g.lineCap="round"; g.beginPath(); g.moveTo(x,G+4); g.quadraticCurveTo(x+lean*.2,G-h*.6,x+lean,G-h); g.stroke();
      const tx=x+lean, ty=G-h; g.strokeStyle=dark?"#2F5A45":"#3F8F5A"; g.lineWidth=9;
      [[-56,6],[-42,-26],[-6,-40],[34,-30],[58,0],[30,20],[-28,24]].forEach(([dx,dy])=>{ g.beginPath(); g.moveTo(tx,ty); g.quadraticCurveTo(tx+dx*.6,ty+dy-18,tx+dx,ty+dy+10); g.stroke(); });
      dot(g,"#7B5230",tx-5,ty+6,6); dot(g,"#7B5230",tx+6,ty+8,6); };
    palm(90,158,30); palm(400,126,-24); palm(640,170,-14);
    const um=(x,c)=>{ box(g,"#8A6A52",x-2,G-58,4,58); g.fillStyle=c; g.beginPath(); g.arc(x,G-52,36,Math.PI,0); g.fill(); g.fillStyle="#FFF3E0"; g.beginPath(); g.moveTo(x,G-88); g.arc(x,G-52,36,Math.PI*1.38,Math.PI*1.62); g.lineTo(x,G-52); g.fill(); };
    um(232,"#E4705A"); um(530,"#E0A53C");
  });
  const near=tile(H,dpr,G-1,g=>{
    box(g,dark?"#8A6E5C":"#F1D7A2",0,G,TILE,H-G); box(g,dark?"#A38770":"#FBE9C2",0,G,TILE,7);
    const r=seeded(9); for(let i=0;i<150;i++) dot(g,"rgba(120,80,40,"+(.12+r()*.22)+")",4+r()*(TILE-8),G+12+r()*(H-G-16),1+r()*2.2);
    [70,330,590].forEach(x=>{ g.fillStyle="#E8907A"; g.beginPath(); g.arc(x,G+34,8,Math.PI,0); g.fill(); box(g,"#C86D5A",x-3,G+33,6,3,1); });
  });
  return {name:"Bãi biển",sky:dark?["#1C2348","#6C4C7C","#F09A6C"]:["#63BDE6","#BDE7F0","#FFEBC4"],orb:dark?["#FFC98A",.74,.3,26]:["#FFE27A",.76,.2,30],far,mid,near};
}
const SCENES=[hanoi,london,beach];

/* ---------- screens ---------- */
let stopGame=null;
route(/^\/game\/runner$/, ()=>{
  if(stopGame) stopGame();
  css();
  const v=view();
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end rn-wrap">${mascot("happy",110,"float")}
  <h1 class="display">Cacao chạy đua</h1><p>Cùng Cacao chạy từ phố cổ Hà Nội, qua đêm London, ra tới bãi biển.</p>
  <ul class="rn-how"><li>Đọc yêu cầu ở đầu màn hình, ví dụ <b>Chạm vào DANH TỪ</b> hoặc <b>Tìm nghĩa: "ngân hàng"</b>.</li>
  <li>Chạm <b>nửa trên</b> để nhảy lên làn trên, <b>nửa dưới</b> để xuống làn dưới (máy tính: phím ↑ ↓).</li>
  <li>Đón bong bóng <b>đúng</b>, né bong bóng <b>sai</b> và chướng ngại vật.</li>
  <li>Bạn có 3 tim. Đúng liên tiếp được nhân điểm (tối đa x5). Càng chạy càng nhanh.</li></ul>
  <p>Kỷ lục: <b>${best()}</b></p>
  <label class="rn-check"><input type="checkbox" id="rnSlow" ${reduceMQ()?"checked":""}> Chế độ chậm, ít chuyển động</label>
  <div class="gm-row"><button class="btn primary" id="rnGo">Bắt đầu</button></div></section>`;
  $("#rnGo",v).onclick=()=>play(v,$("#rnSlow",v).checked);
});

function play(v,slow){
  if(stopGame) stopGame();
  const gen=A._gen, hash=location.hash;
  v.innerHTML=`<div class="rn-wrap">${A.backLink("/train","Thoát")}<div class="rn-hud"><div class="rn-hearts" id="rnH" role="img"></div>
  <div class="gm-stat" style="text-align:center"><small>Combo</small><span id="rnC">x1</span></div>
  <div class="gm-stat" style="text-align:right;min-width:72px"><small>Điểm</small><span id="rnS">0</span></div></div>
  <div class="rn-stage" id="rnStage"><canvas id="rnCv" aria-label="Đường chạy của Cacao"></canvas>
  <div class="rn-prompt" id="rnP" aria-live="polite"></div>
  <div class="rn-pause" id="rnPz"><b style="font-size:22px">Tạm dừng</b><button class="btn primary" id="rnRes">Chạy tiếp</button></div></div></div>`;
  const stage=$("#rnStage",v), cv=$("#rnCv",v), ctx=cv.getContext("2d");
  const cats={happy:catImage("happy"),cheer:catImage("cheer"),wow:catImage("wow"),sad:catImage("sad")};
  const dp=dictPool();
  let W=0,H=0,G=0,dpr=1,laneY=[0,0],catX=70,scenes={},dark=isDark();
  let items=[],parts=[],floats=[],score=0,combo=0,bestCombo=0,hits=0,hearts=3;
  let t=0,dist=0,lane=1,cy=0,mood="happy",moodT=0,inv=0,shake=0,flash=0,dying=0;
  let rule=null,ruleN=0,ruleLeft=0,gap=1.1,wave=0,banner=0,sceneName="";
  let raf=0,last=0,paused=false,stopped=false;
  const missed=new Map(), used=[];

  function size(){
    const w=Math.floor(stage.clientWidth); if(!w) return;
    /* leave room for the app's bottom tab bar so the lower lane is never hidden */
    const tb=document.querySelector(".tabbar"), tr=tb&&tb.getBoundingClientRect();
    const floor=tr&&tr.height&&tr.top>innerHeight/2?tr.top:innerHeight;
    const h=Math.round(Math.max(340,Math.min(560,floor-(stage.getBoundingClientRect().top+scrollY)-8)));
    const d=Math.min(2,window.devicePixelRatio||1);
    if(w===W&&h===H&&d===dpr) return;
    const k=W?w/W:1; items.forEach(i=>i.x*=k);
    W=w; H=h; dpr=d; G=H-78; laneY=[G-168,G-44]; catX=Math.max(58,W*.17); cy=laneY[lane];
    cv.style.height=H+"px"; cv.width=Math.round(W*dpr); cv.height=Math.round(H*dpr); scenes={};
  }
  const scene=i=>scenes[i]||(scenes[i]=SCENES[i](H,G,dpr,dark));

  /* ----- prompts and words ----- */
  function fresh(list){ const free=list.filter(x=>!used.includes(x.w)); const x=pick(free.length?free:list); used.push(x.w); if(used.length>40) used.shift(); return x; }
  function nextRule(){
    const k=ruleN++%2;
    if(k===0){ const r=pick(RULES.filter(r=>!rule||r.t!==rule.title)); rule={title:r.t,kind:"Từ loại",good:()=>fresh(r.ok.flatMap(p=>POS[p])),bad:()=>fresh(POS[pick(r.no)])}; ruleLeft=6; }
    else {
      const useDict=dp.words.length>=40&&Math.random()<.3;
      const c=useDict?dp:pick(CATS);
      const target=pick(c.words), others=c.words.filter(x=>x.w!==target.w&&!overlap(x.full||x.vi,target.full||target.vi));
      rule={title:`Tìm nghĩa: "${target.vi}"`,kind:c.name,good:()=>target,bad:()=>fresh(others),target}; ruleLeft=3;
    }
    const p=$("#rnP",v); if(p){ p.innerHTML=`<small>${esc(rule.kind)}</small>${esc(rule.title)}`; p.classList.remove("new"); void p.offsetWidth; p.classList.add("new"); }
  }
  const FONT=()=>`800 ${W<360?15:17}px ${getComputedStyle(document.body).fontFamily}`;
  let font="";
  function bubble(d,good,ln,x){
    ctx.font=font; const w=Math.ceil(ctx.measureText(d.w).width)+30;
    return {type:"word",d,good,lane:ln,x:x+w/2,w,done:false,fade:1,seed:rnd(0,7),pair:null};
  }
  function spawn(){
    wave++;
    const x=W+8, ln=Math.random()<.5?0:1;
    if(wave>2&&Math.random()<.18){ items.push({type:"rock",lane:ln,x:x+24,w:40,done:false,fade:1,seed:rnd(0,7)}); return; }
    const r=Math.random();
    if(r<.62){ const a=bubble(rule.good(),true,ln,x), b=bubble(rule.bad(),false,1-ln,x); a.x=b.x=Math.max(a.x,b.x); a.pair=b; b.pair=a; items.push(a,b); }
    else { const good=r<.82; items.push(bubble(good?rule.good():rule.bad(),good,ln,x)); }
    ruleLeft--;
  }

  /* ----- events in play ----- */
  function burst(x,y,colors,n){ n=slow?Math.ceil(n/3):n; for(let i=0;i<n;i++){ const a=rnd(0,6.28), s=rnd(60,260); parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-60,r:rnd(2,5),c:pick(colors),life:rnd(.5,.9),max:.9}); } }
  const say=(text,x,y,color)=>floats.push({text,x,y,color,life:1});
  const mult=()=>Math.min(1+Math.floor(combo/3),5);
  function note(d){ missed.set(d.w,d.vi); }
  function hud(){
    const s=$("#rnS",v), c=$("#rnC",v), h=$("#rnH",v);
    if(s) s.textContent=score; if(c) c.textContent="x"+mult();
    if(h){ h.innerHTML=[0,1,2].map(i=>heart(i<hearts)).join(""); h.setAttribute("aria-label",`Còn ${hearts} tim`); }
  }
  function hurt(text){
    hearts--; combo=0; inv=1.1; flash=.35; if(!slow) shake=.35; mood="wow"; moodT=.9; sfx("wrong"); buzz([40,30,40]);
    say(text,catX+40,cy-56,"#FF7A6B"); burst(catX,cy,["#FF7A6B","#FFB199"],12);
    if(hearts<=0){ dying=1.1; mood="sad"; moodT=9; }
  }
  function collide(it){
    it.done=true; if(it.pair){ it.pair.done=true; it.pair.ghost=true; }
    if(it.type==="rock"){ it.ghost=true; hurt("Úi!"); }
    else if(it.good){
      combo++; bestCombo=Math.max(bestCombo,combo); hits++; const g=10*mult(); score+=g; it.fade=0; mood="cheer"; moodT=.6;
      sfx(combo%5===0?"combo":"right"); buzz(12); say("+"+g,it.x,cy-46,"#FFE27A"); burst(it.x,cy,["#FFE27A","#7EE0A8","#FFFFFF","#FFAD7A"],22);
      if(combo%5===0) say("Combo "+combo+"!",W/2,H*.3,"#FFFFFF");
      if(rule.target&&it.d===rule.target) say(it.d.w+" = "+it.d.vi,W/2,H*.36,"#FFFFFF");
    } else { note(it.d); if(rule.target) note(rule.target); it.fade=0; hurt(it.d.w+" = "+it.d.vi); }
    hud();
  }
  function setLane(n){ if(paused||dying||stopped||n===lane) return; lane=n; burst(catX-6,cy+28,["rgba(255,255,255,.85)"],6); sfx("tap"); }

  /* ----- update & draw ----- */
  const speed=()=>Math.max(120,Math.min(230,W*.36))*(1+Math.min(1,t/150))*(slow?.65:1);
  function update(dt){
    t+=dt; const sp=dying?speed()*.25:speed(); dist+=sp*dt;
    inv=Math.max(0,inv-dt); shake=Math.max(0,shake-dt); flash=Math.max(0,flash-dt); banner=Math.max(0,banner-dt);
    if(moodT>0){ moodT-=dt; if(moodT<=0) mood="happy"; }
    cy+=(laneY[lane]-cy)*Math.min(1,dt*(slow?10:15));
    if(!dying){
      if(ruleLeft<=0){ if(!items.length){ nextRule(); gap=1.2; } }
      else { gap-=dt; if(gap<=0){ spawn(); gap=Math.max(230,W*.72)/speed(); } }
    }
    for(const it of items){
      it.x-=sp*dt;
      const half=it.w/2;
      if(!it.done&&!dying&&it.lane===lane&&it.x-half<=catX+26&&it.x+half>=catX-18&&Math.abs(cy-laneY[lane])<60){
        if(it.type==="word"&&it.good) collide(it); else if(!inv) collide(it);
      }
      if(!it.done&&it.x+half<catX-18){ it.done=true; if(it.type==="word"&&it.good){ note(it.d); if(combo){ combo=0; hud(); } say("Lỡ mất "+it.d.w,Math.max(80,catX+30),laneY[it.lane]-34,"#FFFFFF"); } }
      if(it.ghost) it.fade=Math.max(.0,it.fade-dt*3);
    }
    items=items.filter(i=>i.fade>0&&i.x+i.w/2>-10);
    for(const p of parts){ p.life-=dt; p.x+=p.vx*dt; p.y+=p.vy*dt; p.vy+=340*dt; }
    parts=parts.filter(p=>p.life>0);
    for(const f of floats){ f.life-=dt*.8; f.y-=26*dt; } floats=floats.filter(f=>f.life>0);
    if(!dying&&!slow&&Math.random()<dt*14) parts.push({x:catX-22,y:cy+30,vx:-rnd(60,130),vy:-rnd(10,50),r:rnd(1.5,3.5),c:"rgba(255,240,220,.75)",life:.4,max:.9});
  }
  function layer(c,off){ const x=-((off%TILE)+TILE)%TILE; for(let px=x;px<W;px+=TILE) ctx.drawImage(c.c,px,c.top,TILE,c.h); }
  function paintScene(i,alpha){
    const s=scene(i); ctx.globalAlpha=alpha;
    const g=ctx.createLinearGradient(0,0,0,G); s.sky.forEach((c,k)=>g.addColorStop(k/(s.sky.length-1),c)); ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
    if(s.stars){ for(let k=0;k<44;k++){ const a=slow?.7:.45+.45*Math.sin(t*2+k); ctx.globalAlpha=alpha*a; dot(ctx,"#FFFFFF",(k*97.3+13)%W,(k*53.7+9)%(G*.55),k%5?1:1.7); } ctx.globalAlpha=alpha; }
    const [oc,ox,oy,or]=s.orb; ctx.globalAlpha=alpha*.25; dot(ctx,oc,W*ox,H*oy,or*1.8); ctx.globalAlpha=alpha; dot(ctx,oc,W*ox,H*oy,or);
    const k=slow?.4:1;
    layer(s.far,dist*.12*k); layer(s.mid,dist*.4*k); layer(s.near,dist); ctx.globalAlpha=1;
  }
  function paintCat(){
    const air=Math.abs(cy-laneY[lane]), phase=dist/17, run=dying?0:1;
    const bob=slow?0:Math.abs(Math.sin(phase))*5*run;
    /* shadow stays on the surface of the current lane */
    ctx.fillStyle="rgba(30,15,10,.32)"; ctx.beginPath(); ctx.ellipse(catX,laneY[lane]+36,30-Math.min(12,air*.12)-bob,6,0,0,7); ctx.fill();
    ctx.save(); ctx.translate(catX,cy+36-bob);
    const tilt=dying?-(1.1-dying)*1.4:(lane===0?-1:1)*Math.min(.22,air/300)+.06;
    ctx.rotate(tilt);
    if(inv>0&&!dying&&Math.floor(inv*10)%2) ctx.globalAlpha=.45;
    const paw=(x,ph,c)=>{ const s=Math.sin(phase+ph)*run; ctx.fillStyle=c; ctx.strokeStyle="rgba(80,45,30,.45)"; ctx.lineWidth=1; ctx.beginPath(); ctx.ellipse(x+Math.cos(phase+ph)*7*run,-4-Math.max(0,s)*8,8.5,5.2,s*.3,0,7); ctx.fill(); ctx.stroke(); };
    paw(-17,Math.PI*.5,"#D9C8B4"); paw(19,Math.PI*1.5,"#D9C8B4");
    const sq=slow?0:Math.sin(phase*2)*.035*run, S=88;
    ctx.save(); ctx.scale(1-sq,1+sq);
    const img=cats[mood]||cats.happy;
    if(img&&img.complete&&img.naturalWidth) ctx.drawImage(img,-S/2,-S*.925,S,S);
    else { dot(ctx,"#6E412E",0,-32,28); }
    ctx.restore();
    paw(-9,Math.PI*1.5,"#FFFDF8"); paw(11,Math.PI*.5,"#FFFDF8");
    ctx.restore(); ctx.globalAlpha=1;
  }
  function paintItem(it){
    const y=laneY[it.lane]+(slow?0:Math.sin(t*3+it.seed)*3);
    ctx.globalAlpha=it.fade;
    if(it.type==="rock"){
      const b=laneY[it.lane]+36;
      ctx.fillStyle="rgba(30,15,10,.3)"; ctx.beginPath(); ctx.ellipse(it.x,b+2,26,5,0,0,7); ctx.fill();
      poly(ctx,"#F07A3C",[[it.x-18,b],[it.x-4,b-44],[it.x+4,b-44],[it.x+18,b]]); box(ctx,"#FFF6EA",it.x-11,b-22,22,8); box(ctx,"#C85A24",it.x-23,b-4,46,7,3);
      ctx.strokeStyle="rgba(255,255,255,.85)"; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(it.x-4,b-44); ctx.lineTo(it.x+4,b-44); ctx.stroke();
    } else {
      const x=it.x-it.w/2, h=42;
      ctx.save(); ctx.shadowColor=dark?"rgba(255,190,120,.9)":"rgba(255,255,255,.95)"; ctx.shadowBlur=slow?8:14+4*Math.sin(t*4+it.seed);
      box(ctx,dark?"#3B2D25":"#FFFAF2",x,y-h/2,it.w,h,21); ctx.restore();
      ctx.strokeStyle=dark?"#E7A57F":"#B8654A"; ctx.lineWidth=2.5; rr(ctx,x,y-h/2,it.w,h,21); ctx.stroke();
      box(ctx,dark?"rgba(255,255,255,.08)":"rgba(255,255,255,.9)",x+13,y-h/2+5,it.w-26,6,3);
      ctx.fillStyle=dark?"#FFF1E0":"#33261D"; ctx.font=font; ctx.textAlign="center"; ctx.textBaseline="middle"; ctx.fillText(it.d.w,it.x,y+1.5);
      ctx.fillStyle="rgba(30,15,10,.18)"; ctx.beginPath(); ctx.ellipse(it.x,laneY[it.lane]+38,it.w*.34,4,0,0,7); ctx.fill();
    }
    ctx.globalAlpha=1;
  }
  function label(text,x,y,color,sizePx,alpha){
    ctx.font=font.replace(/\d+px/,sizePx+"px"); ctx.textAlign="center"; ctx.textBaseline="middle";
    const half=ctx.measureText(text).width/2+6; x=Math.max(half,Math.min(W-half,x));
    ctx.globalAlpha=Math.max(0,Math.min(1,alpha)); ctx.lineJoin="round"; ctx.lineWidth=4; ctx.strokeStyle="rgba(30,18,12,.75)"; ctx.strokeText(text,x,y); ctx.fillStyle=color; ctx.fillText(text,x,y); ctx.globalAlpha=1;
  }
  function draw(){
    ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,W,H);
    ctx.save();
    if(shake>0) ctx.translate(rnd(-5,5)*shake*2,rnd(-4,4)*shake*2);
    const si=Math.floor(t/30), cur=si%3, into=t-si*30;
    if(si>0&&into<1.2){ paintScene((si-1)%3,1); paintScene(cur,into/1.2); } else paintScene(cur,1);
    if(scene(cur).name!==sceneName){ sceneName=scene(cur).name; banner=2.2; }
    /* upper lane: a soft glowing ledge */
    ctx.fillStyle="rgba(255,248,230,.28)"; ctx.fillRect(0,laneY[0]+36,W,4);
    for(let x=-((dist%64+64)%64);x<W;x+=64) box(ctx,"rgba(255,248,230,.75)",x,laneY[0]+36,30,4,2);
    items.forEach(paintItem); paintCat();
    for(const p of parts){ ctx.globalAlpha=Math.max(0,p.life/p.max); dot(ctx,p.c,p.x,p.y,p.r); } ctx.globalAlpha=1;
    for(const f of floats) label(f.text,f.x,f.y,f.color,18,f.life*2.4);
    if(banner>0) label(sceneName,W/2,H*.23,"#FFF3DC",15,Math.min(1,banner));
    ctx.restore();
    if(flash>0){ ctx.fillStyle=`rgba(226,70,55,${flash*.8})`; ctx.fillRect(0,0,W,H); }
  }

  /* ----- loop & lifecycle ----- */
  const gone=()=>A._gen!==gen||location.hash!==hash||!cv.isConnected;
  function frame(now){
    raf=0; if(stopped) return; if(gone()){ cleanup(); return; }
    const dt=Math.min(.066,Math.max(0,(now-(last||now))/1000)); last=now;
    if(isDark()!==dark){ dark=isDark(); scenes={}; }
    size();
    if(!paused){ update(dt); if(dying){ dying-=dt; if(dying<=0){ end(); return; } } }
    draw();
    if(!paused) raf=requestAnimationFrame(frame);
  }
  function resume(){ if(stopped||!paused) return; paused=false; last=0; $("#rnPz",v).classList.remove("on"); if(!raf) raf=requestAnimationFrame(frame); }
  function pause(){ if(stopped||paused) return; paused=true; if(raf){ cancelAnimationFrame(raf); raf=0; } const p=$("#rnPz",v); if(p) p.classList.add("on"); }
  const onKey=e=>{
    if(gone()){ cleanup(); return; }
    if(e.key==="ArrowUp"){ e.preventDefault(); setLane(0); }
    else if(e.key==="ArrowDown"){ e.preventDefault(); setLane(1); }
    else if(e.key==="Escape"){ paused?resume():pause(); }
  };
  const onDown=e=>{ e.preventDefault(); const r=cv.getBoundingClientRect(); setLane(e.clientY-r.top<r.height/2?0:1); };
  const onVis=()=>{ if(document.hidden) pause(); };
  const onHash=()=>{ if(location.hash!==hash) cleanup(); };
  const onResize=()=>{ if(paused){ size(); draw(); } };
  function cleanup(){
    if(stopped) return; stopped=true; if(raf) cancelAnimationFrame(raf); raf=0;
    removeEventListener("keydown",onKey); removeEventListener("hashchange",onHash); removeEventListener("resize",onResize);
    document.removeEventListener("visibilitychange",onVis); cv.removeEventListener("pointerdown",onDown);
    items=[]; parts=[]; floats=[]; scenes={}; if(stopGame===cleanup) stopGame=null;
  }
  function end(){
    cleanup();
    const f=A.state.flags, prev=best(), nb=score>prev; if(nb) f.runner=score;
    const xp=5+Math.min(35,hits); A.addXP&&A.addXP(xp); A.save&&A.save(); sfx("level"); if(nb&&score>0&&A.confetti) A.confetti();
    const list=[...missed], show=list.slice(0,20);
    v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end rn-wrap">${mascot(score>=200?"cheer":score>=60?"happy":"think",110,"float")}
    <div class="big">${score}</div><p>${nb&&score>0?"Kỷ lục mới!":"Kỷ lục: "+prev}</p><p>Đón đúng ${hits} từ · Combo cao nhất ${bestCombo} · +${xp} XP</p>
    ${list.length?`<h2 style="font-size:16px;margin:18px 0 8px;color:var(--ink)">Từ cần xem lại (${list.length})</h2>
    <div style="display:grid;gap:6px">${show.map(([w,vi])=>`<div class="rn-miss"><b>${esc(w)}</b><span>${esc(vi)}</span></div>`).join("")}</div>
    ${list.length>show.length?`<p>và ${list.length-show.length} từ nữa</p>`:""}`:(hits?`<p>Không sót từ nào, quá đỉnh!</p>`:"")}
    <div class="gm-row"><button class="btn primary" id="gmAgain">Chơi lại</button><a class="btn ghost" href="#/train">Xong</a></div></section>`;
    $("#gmAgain",v).onclick=()=>play(v,slow);
    window.scrollTo(0,0);
  }

  stopGame=cleanup;
  addEventListener("keydown",onKey); addEventListener("hashchange",onHash); addEventListener("resize",onResize);
  document.addEventListener("visibilitychange",onVis); cv.addEventListener("pointerdown",onDown);
  $("#rnRes",v).onclick=resume;
  font=FONT(); size(); cy=laneY[lane]; hud(); nextRule();
  if(document.hidden) pause();
  raf=requestAnimationFrame(frame);
}
window.__runnerData={POS,CATS,RULES};
})();
