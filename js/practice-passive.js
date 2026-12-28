/* Cacao English — Câu bị động (hiện tại/quá khứ đơn, tiếp diễn/hoàn thành, modal, khi nào dùng, get/have something done, It is said that…).
   6 bài, mỗi bài 1 thẻ công thức + 4 ví dụ nghe được và 12 câu.
   G(câu có ___, [ĐÚNG, sai, sai], giải thích) — chọn dạng đúng
   B(câu có ___, [ĐÚNG, sai, sai], giải thích) — điền vào chỗ trống
   R(câu chủ động, [câu bị động ĐÚNG, sai, sai], giải thích) — chuyển chủ động sang bị động
   S([các phần của câu], vị trí phần sai (từ 0), phần sửa lại, giải thích) — sửa lỗi sai
   (app tự xáo thứ tự câu và đáp án) */
(function(){
const A = window.App; if (!A) return;
const {route,view,$,$$,esc} = A;
if (!document.querySelector('link[href*="css/drill.css"]')){ const l=document.createElement("link"); l.rel="stylesheet"; l.href="css/drill.css"; document.head.appendChild(l); }
if (!document.getElementById("psv-css")){ const s=document.createElement("style"); s.id="psv-css"; s.textContent=`
.psv{padding-bottom:110px}
#psvNx{scroll-margin-bottom:120px}
.psv-card{padding:18px 16px;border-radius:var(--r-lg);border:1px solid var(--stroke);background:var(--surface-hi);margin:12px 0}
.psv-card h3{margin:0 0 6px;font-size:18px}
.psv-card p{margin:0 0 6px;line-height:1.55}
.psv-ex{display:flex;gap:10px;align-items:center;padding:10px 0;border-top:1px solid var(--stroke)}
.psv-ex:last-child{padding-bottom:0}
.psv-ex .btn{flex:0 0 auto;min-width:44px;min-height:44px}
.psv-ex div{min-width:0}.psv-ex b{display:block;font-weight:600;line-height:1.4}.psv-ex span{font-size:13px;color:var(--ink3)}
.psv-q{font-size:20px;font-weight:700;line-height:1.45}
.psv-why{margin-top:14px;padding:14px 16px;border-radius:var(--r-md);border:1px solid var(--stroke);border-left:4px solid var(--accent);background:var(--surface-hi);line-height:1.5}
.psv-why b.ok{color:var(--good)}.psv-why b.no{color:var(--bad)}
.psv-why .psv-ex{border:0;padding:10px 0 0}
.psv-rv{display:grid;gap:10px;text-align:left;margin:10px 0}
.psv-rv>div{padding:12px 14px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);line-height:1.5}
.psv-rv .psv-ex{border:0;padding:0 0 6px}
.psv-rv small{display:block;color:var(--ink3)}
`; document.head.appendChild(s); }

const C = (h,vi,ex) => ({h,vi,ex});
const G = (q,o,why) => ({t:"g",q,o,why});
const B = (q,o,why) => ({t:"b",q,o,why});
const R = (q,o,why) => ({t:"r",q,o,why});
const S = (p,bad,fix,why) => ({t:"s",p,bad,fix,why});

const UNITS = [
{id:"simple", e:"📦", name:"Bị động hiện tại đơn và quá khứ đơn", sub:"am/is/are + V3, was/were + V3",
 card:C("Việc được làm quan trọng hơn người làm","Công thức: <b>S + am/is/are + V3</b> (hiện tại đơn) và <b>S + was/were + V3</b> (quá khứ đơn). Tân ngữ của câu chủ động được đưa lên làm chủ ngữ, động từ <b>be</b> chia theo chủ ngữ mới và theo thì của câu gốc. Phủ định thêm <b>not</b> sau be; câu hỏi đảo be lên trước chủ ngữ.",
  [["Orders are shipped every morning.","Đơn hàng được gửi đi vào mỗi buổi sáng."],["The email was sent at nine o'clock.","Email đã được gửi lúc chín giờ."],["This product isn't sold in our online store.","Sản phẩm này không được bán ở cửa hàng online của chúng tôi."],["Were the invoices paid last week?","Các hóa đơn đã được thanh toán tuần trước chưa?"]]),
 qs:[
  G("Our orders ___ every day at 4 p.m.",["are packed","is packed","are packing"],"Orders số nhiều, việc lặp lại hằng ngày: are + V3."),
  G("The package ___ to the customer yesterday.",["was delivered","is delivered","delivered"],"Gói hàng được giao, hôm qua: was + V3."),
  G("English ___ in all our meetings with overseas clients.",["is spoken","is speaking","speaks"],"Tiếng Anh được nói: is + V3 (speak → spoken)."),
  B("The new chairs ___ made in Vietnam.",["are","is","do"],"Chủ ngữ số nhiều The new chairs đi với are + V3."),
  B("When was this report ___?",["written","wrote","write"],"Bị động cần V3: write → wrote → written."),
  B("The discount code ___ not accepted at checkout last night.",["was","were","did"],"The discount code số ít, quá khứ: was not + V3."),
  R("The warehouse team checks every item.",["Every item is checked by the warehouse team.","Every item is checking by the warehouse team.","Every item was checked by the warehouse team."],"checks là hiện tại đơn: every item + is + V3."),
  R("Someone cancelled the order.",["The order was cancelled.","The order is cancelled.","The order cancelled."],"cancelled là quá khứ đơn: was + V3. Không rõ ai hủy nên bỏ by someone."),
  R("We sent two emails last Monday.",["Two emails were sent last Monday.","Two emails was sent last Monday.","Two emails have sent last Monday."],"Two emails số nhiều, quá khứ đơn: were + V3."),
  S(["The invoice","was send","to the wrong address."],1,"was sent","Sau be dùng V3: send → sent."),
  S(["All returns","is handled","by our support team."],1,"are handled","All returns số nhiều nên dùng are."),
  S(["When","did the parcel","delivered?"],1,"was the parcel","Câu hỏi bị động dùng be, không dùng did: When was the parcel delivered?")
 ]},
{id:"aspects", e:"⏳", name:"Bị động tiếp diễn và hoàn thành", sub:"is being done, has been done",
 card:C("Đang được làm hay đã làm xong","<b>Tiếp diễn</b>: <b>am/is/are being + V3</b> (đang được làm), <b>was/were being + V3</b> (lúc đó đang được làm). <b>Hoàn thành</b>: <b>have/has been + V3</b> (đã được làm, tính đến nay), <b>had been + V3</b> (đã được làm trước một mốc trong quá khứ). Nhớ: <b>being</b> đi với tiếp diễn, <b>been</b> đi sau have, has, had.",
  [["Your order is being packed right now.","Đơn của bạn đang được đóng gói."],["The website was being updated when I logged in.","Lúc tôi đăng nhập thì trang web đang được cập nhật."],["The refund has been approved.","Khoản hoàn tiền đã được duyệt."],["The goods had been shipped before the customer called.","Hàng đã được gửi đi trước khi khách gọi."]]),
 qs:[
  G("Please wait. Your invoice ___ right now.",["is being printed","has being printed","is printing by us"],"right now, việc đang diễn ra: is being + V3."),
  G("So far, over 500 orders ___ this week.",["have been shipped","have being shipped","has been shipped"],"So far đi với hiện tại hoàn thành; orders số nhiều: have been + V3."),
  G("When I arrived at 8 a.m., the truck ___.",["was being loaded","was loading by the staff","has been loaded"],"Lúc tôi đến thì xe đang được chất hàng: was being + V3."),
  B("The new product photos are ___ edited at the moment.",["being","been","be"],"Bị động tiếp diễn: are being + V3."),
  B("The contract has ___ signed, so we can start.",["been","being","be"],"Sau has dùng been: has been + V3."),
  B("By the time the manager came in, all the emails ___ been answered.",["had","were","have"],"Xong trước một mốc quá khứ: had been + V3."),
  R("They are repairing the printer.",["The printer is being repaired.","The printer is repairing.","The printer has been repaired."],"Hiện tại tiếp diễn: is being + V3."),
  R("We have updated the price list.",["The price list has been updated.","The price list have been updated.","The price list has being updated."],"Hiện tại hoàn thành: has been + V3; price list số ít."),
  R("They were painting the office.",["The office was being painted.","The office was been painted.","The office were being painted."],"Quá khứ tiếp diễn: was being + V3."),
  S(["Your request","is been processed","by our team."],1,"is being processed","Đang xử lý: is being + V3. been chỉ đi sau have, has, had."),
  S(["The samples","have sent","to the client already."],1,"have been sent","Hàng mẫu được gửi: have been + V3."),
  S(["The meeting room","was being clean","when we arrived."],1,"was being cleaned","Sau being là V3.")
 ]},
{id:"modals", e:"🧰", name:"Bị động với động từ khuyết thiếu", sub:"can be done, must be sent",
 card:C("Modal + be + V3","Công thức: <b>S + can / will / must / should / may… + be + V3</b>. Sau modal luôn là <b>be</b> nguyên mẫu, không chia theo chủ ngữ. Phủ định: <b>cannot be + V3</b>. Câu hỏi đảo modal lên đầu. <b>have to</b>, <b>need to</b> cũng theo mẫu này: has to be done. Nói về quá khứ: <b>should have been + V3</b> (lẽ ra phải được làm).",
  [["This item can be returned within seven days.","Món hàng này có thể được trả lại trong vòng bảy ngày."],["The report must be sent by Friday.","Báo cáo phải được gửi chậm nhất là thứ Sáu."],["Your password should be changed regularly.","Bạn nên đổi mật khẩu thường xuyên."],["The parcel should have been delivered yesterday.","Lẽ ra kiện hàng phải được giao từ hôm qua."]]),
 qs:[
  G("All boxes must ___ before they leave the warehouse.",["be labeled","labeled","being labeled"],"Các thùng được dán nhãn: must be + V3."),
  G("The payment can ___ online or in cash.",["be made","made","be make"],"Sau can là be + V3; make → made."),
  G("The order should ___ last week, but it is still here.",["have been shipped","be shipped","have being shipped"],"Lẽ ra phải gửi từ tuần trước: should have been + V3."),
  B("This file is too large. It cannot ___ sent by email.",["be","is","being"],"Sau cannot dùng be nguyên mẫu."),
  B("The invoice has to be ___ by the end of the month.",["paid","pay","paying"],"has to be + V3; pay → paid."),
  B("Will the new catalog ___ printed before the trade fair?",["be","is","been"],"Câu hỏi với will: Will + S + be + V3?"),
  R("You must wear a helmet in the factory.",["A helmet must be worn in the factory.","A helmet must be wore in the factory.","A helmet must worn in the factory."],"must be + V3; wear → wore → worn."),
  R("We will send the tracking number tomorrow.",["The tracking number will be sent tomorrow.","The tracking number will send tomorrow.","The tracking number will be send tomorrow."],"will be + V3; send → sent."),
  R("Staff can't use this room on Sundays.",["This room can't be used by staff on Sundays.","This room can't used by staff on Sundays.","This room can't be using by staff on Sundays."],"can't be + V3."),
  S(["The form","must be fill in","before noon."],1,"must be filled in","Sau be là V3: filled."),
  S(["Refunds","can are requested","on our website."],1,"can be requested","Sau modal dùng be, không dùng are."),
  S(["The customer","should informed","about the delay."],1,"should be informed","Khách được thông báo: should be + V3, thiếu be.")
 ]},
{id:"when", e:"⚖️", name:"Khi nào dùng bị động, khi nào giữ chủ động", sub:"by + người làm, nội động từ",
 card:C("Chọn chủ ngữ theo điều mình muốn nói","Dùng <b>bị động</b> khi không biết, không cần nói ai làm, hoặc muốn nhấn vào đối tượng chịu tác động. Thêm <b>by + người làm</b> chỉ khi thông tin đó đáng nói; bỏ <b>by someone, by people</b>. Giữ <b>chủ động</b> khi người làm là trọng tâm, câu sẽ ngắn và rõ hơn. Các nội động từ như <b>happen, arrive, occur, rise</b> <b>không có dạng bị động</b>.",
  [["My account was hacked last night.","Tối qua tài khoản của tôi bị hack."],["This design was created by our youngest designer.","Mẫu này do nhà thiết kế trẻ nhất của chúng tôi tạo ra."],["Our team answers every message within an hour.","Đội của chúng tôi trả lời mọi tin nhắn trong vòng một giờ."],["The delay happened because of a storm.","Sự chậm trễ xảy ra là do bão."]]),
 qs:[
  G("The problem ___ during the sale last night.",["happened","was happened","has been happened"],"happen là nội động từ, không có dạng bị động."),
  G("Ms. Hoa ___ our sales team since 2022.",["has managed","has been managed","is managed"],"Hoa là người quản lý và phía sau có tân ngữ our sales team: dùng chủ động."),
  G("Our new office chair ___ by a young Vietnamese designer.",["was designed","designed","was designing"],"Cái ghế được thiết kế, người làm đứng sau by: bị động."),
  B("This video was edited ___ our intern.",["by","of","to"],"Người thực hiện hành động đứng sau by."),
  B("The goods ___ at the port this morning.",["arrived","were arrived","have been arrived"],"arrive là nội động từ, chỉ dùng chủ động."),
  B("Who was this email sent ___? The sender's name is missing.",["by","of","at"],"Hỏi ai là người gửi: sent by."),
  R("A famous chef wrote this recipe.",["This recipe was written by a famous chef.","This recipe was written from a famous chef.","This recipe wrote by a famous chef."],"Người viết là thông tin đáng chú ý nên giữ lại sau by."),
  R("Someone has stolen my wallet.",["My wallet has been stolen.","My wallet has stolen.","My wallet has being stolen."],"Không biết ai lấy: bỏ by someone, dùng has been + V3."),
  R("People grow a lot of coffee in Dak Lak.",["A lot of coffee is grown in Dak Lak.","A lot of coffee is growing by Dak Lak.","A lot of coffee is grew in Dak Lak."],"Người trồng là người dân nói chung nên bỏ by people; grow → grown."),
  S(["Prices","were risen","last month."],1,"rose","rise là nội động từ: Prices rose."),
  S(["The accident","was occurred","near our warehouse."],1,"occurred","occur không có dạng bị động."),
  S(["The report was prepared","from Minh","and checked by Lan."],1,"by Minh","Chỉ người thực hiện dùng by.")
 ]},
{id:"causative", e:"💇", name:"get/have something done", sub:"Nhờ hoặc thuê người khác làm",
 card:C("Mình không tự làm, người khác làm cho","Công thức: <b>S + have / get + đồ vật + V3</b>. Ví dụ <b>I cut my hair</b> là tự cắt, còn <b>I had my hair cut</b> là đi cắt tóc. <b>get</b> thân mật hơn <b>have</b>. Chia thì ở have/get: am having, have had, will get… Mẫu này còn dùng cho chuyện không may: <b>She had her bag stolen</b> (cô ấy bị mất túi). Khi nói rõ người làm: <b>have someone do</b>, <b>get someone to do</b>.",
  [["We had the sofa delivered to our office.","Chúng tôi đã cho người giao ghế sofa đến văn phòng."],["I need to get my laptop repaired.","Tôi cần mang laptop đi sửa."],["She is having her photos taken for the new catalog.","Cô ấy đang được chụp ảnh cho catalog mới."],["He had his phone stolen on the bus.","Anh ấy bị mất điện thoại trên xe buýt."]]),
 qs:[
  G("My car is making a strange noise. I need to have it ___.",["checked","check","checking"],"have + đồ vật + V3: nhờ thợ kiểm tra."),
  G("Yesterday we ___ the air conditioner cleaned.",["had","have","having"],"Yesterday: chia have ở quá khứ là had."),
  G("I'm going to get my assistant ___ the meeting room.",["to book","book","booked"],"Nói rõ người làm: get someone to do."),
  B("We are going to ___ new business cards printed.",["have","make","let"],"Thuê người in: have something done."),
  B("She had her hair ___ at a salon near the office.",["cut","cutting","to cut"],"V3 của cut vẫn là cut."),
  B("The manager had the intern ___ the files.",["scan","scanned","to scan"],"have someone do: sau người làm là động từ nguyên mẫu."),
  R("A technician installed our new camera system. (We paid for it.)",["We had our new camera system installed.","We had installed our new camera system.","We had our new camera system install."],"had + đồ vật + V3. had installed lại nghĩa là chính chúng tôi đã lắp."),
  R("A tailor is shortening my trousers for me.",["I am having my trousers shortened.","I am shortening my trousers.","I am having my trousers shorten."],"Đang nhờ người khác làm: am having + đồ vật + V3."),
  R("Someone broke into his shop last week. (Use his shop.)",["He had his shop broken into last week.","He had broken into his shop last week.","He had his shop broke into last week."],"Chuyện không may: had + đồ vật + V3 (broken), giữ giới từ into."),
  S(["I must","get repaired my printer","this week."],1,"get my printer repaired","Đồ vật đứng giữa get và V3."),
  S(["We had","the documents translate","into Japanese."],1,"the documents translated","have + đồ vật + V3."),
  S(["She will have","her website redesign","next month."],1,"her website redesigned","Trang web được người khác thiết kế lại: V3 redesigned.")
 ]},
{id:"reporting", e:"🗣️", name:"It is said that… / He is believed to… (B2)", sub:"Đưa tin, nêu ý kiến chung một cách khách quan",
 card:C("Người ta nói, người ta tin rằng…","Có hai cách. <b>It + is said / believed / expected / reported + that + mệnh đề</b>. Hoặc <b>S + is said / believed / expected… + to V</b>. Nếu việc trong mệnh đề xảy ra <b>trước</b> lúc người ta nói, dùng <b>to have + V3</b>; nếu đang diễn ra, dùng <b>to be + V-ing</b>. Lối nói này hay gặp trong tin tức và báo cáo.",
  [["It is said that this shop offers great service.","Người ta nói cửa hàng này phục vụ rất tốt."],["The company is expected to open a new warehouse.","Công ty được kỳ vọng sẽ mở một kho mới."],["He is believed to be a very fair manager.","Người ta tin rằng anh ấy là một quản lý rất công bằng."],["The goods are reported to have been damaged.","Theo tin báo, hàng đã bị hư hại."]]),
 qs:[
  G("It ___ that online sales will grow next year.",["is expected","expects","is expecting"],"Mẫu khách quan: It is + V3 + that."),
  G("The new manager is said ___ very strict.",["to be","be","that he is"],"S + is said + to V."),
  G("He is believed ___ the company ten years ago.",["to have joined","to join","joining"],"ten years ago xảy ra trước lúc người ta tin: to have + V3."),
  B("___ is believed that the price will go down soon.",["It","He","There"],"Mẫu It is believed that + mệnh đề."),
  B("The two brands are reported to be ___ a deal at the moment.",["discussing","discussed","discuss"],"Đang diễn ra: to be + V-ing."),
  B("It is said ___ the founder started with only one sewing machine.",["that","to","what"],"It is said that + mệnh đề đầy đủ."),
  R("People say that she is an excellent designer.",["She is said to be an excellent designer.","She is said be an excellent designer.","She says to be an excellent designer."],"Đưa she lên đầu: is said + to be."),
  R("Experts believe that the market is recovering.",["The market is believed to be recovering.","The market is believed to recovering.","The market believes to be recovering."],"Việc đang diễn ra: is believed to be + V-ing."),
  R("People think that the thief left through the back door.",["The thief is thought to have left through the back door.","The thief is thought to leave through the back door.","The thief thinks to have left through the back door."],"left là quá khứ, trước lúc người ta nghĩ: to have + V3."),
  S(["It is say","that the company","treats its staff well."],0,"It is said","Bị động cần V3: said."),
  S(["The product","is expected launching","in June."],1,"is expected to launch","be expected + to V."),
  S(["He is reported","to has resigned","last week."],1,"to have resigned","Sau to dùng have, không dùng has.")
 ]}
];


const cap = s => s.charAt(0).toUpperCase()+s.slice(1);
const full = x => cap((x.t==="s" ? x.p.map((t,i)=>i===x.bad?x.fix:t).join(" ") : x.t==="r" ? x.o[0] : x.q.replace("___",x.o[0])).replace(/\s+/g," ").trim());
const ans = x => x.t==="s" ? x.p[x.bad] : x.o[0];
const fixText = x => x.t==="s" ? `“${x.p[x.bad]}” → “${x.fix}”` : "";
const MODE = {g:"Chọn dạng đúng",b:"Điền vào chỗ trống",r:"Chuyển câu chủ động sang bị động",s:"Sửa lỗi: chạm vào phần sai"};
const say = t => `<button class="btn icon sm" data-say="${esc(t)}" aria-label="Nghe">${A.ic("speaker")}</button>`;
const best = id => ((A.state.flags.passive||{})[id]);
const BASE = "/practice/passive";
const TITLE = "Câu bị động";

route(/^\/practice\/passive$/, ()=>{
  const v=view();
  const done=UNITS.filter(u=>best(u.id)!=null).length;
  v.innerHTML=`<div class="psv">${A.backLink("/train","Luyện tập")}<div class="eyebrow">Bài học và luyện tập</div><h1 class="display">${esc(TITLE)}</h1><p class="sub">6 bài từ bị động hiện tại, quá khứ đơn đến get something done và It is said that. Đọc công thức, nghe ví dụ rồi làm 12 câu. Bạn đã làm ${done}/${UNITS.length} bài.</p>
    <div class="dr-list">${UNITS.map(u=>{ const b=best(u.id); return `<a class="dr-row" href="#${BASE}/${u.id}"><span class="e">${u.e}</span><span class="t"><b>${esc(u.name)}</b><span>${esc(u.sub)}</span></span><span class="dr-best ${b==null?"none":""}">${b==null?"Chưa làm":"Tốt nhất "+b+"/"+u.qs.length}</span></a>`; }).join("")}</div></div>`;
});

route(/^\/practice\/passive\/(\w+)$/, id=>{
  const v=view(); const u=UNITS.find(x=>x.id===id);
  if(!u){ v.innerHTML=`${A.backLink(BASE,TITLE)}<p class="sub">Không tìm thấy bài này.</p>`; return; }
  const back=A.backLink(BASE,TITLE);
  const top=()=>window.scrollTo({top:0,behavior:"instant"});

  const lesson=()=>{
    const c=u.card;
    v.innerHTML=`<div class="psv">${back}<div class="eyebrow">Bài học</div><h1 class="display">${esc(u.name)}</h1>
      <div class="psv-card"><h3>${esc(c.h)}</h3><p>${c.vi}</p>${c.ex.map(([en,vi])=>`<div class="psv-ex">${say(en)}<div><b>${esc(en)}</b><span>${esc(vi)}</span></div></div>`).join("")}</div>
      <div class="dr-acts"><button class="btn primary lg" id="psvGo">Làm ${u.qs.length} câu</button></div></div>`;
    $("#psvGo",v).onclick=quiz;
  };

  const quiz=()=>{
    const qs=A.shuffle(u.qs.slice()); let i=0, score=0; const missed=[];
    const show=()=>{
      const x=qs[i], spot=x.t==="s";
      /* phần câu "tìm chỗ sai" giữ thứ tự trong câu, còn lại xáo trộn */
      const opts = spot ? x.p.map((t,k)=>[String(k),t]) : A.shuffle(x.o.slice()).map(o=>[o,o]);
      const right = spot ? String(x.bad) : x.o[0];
      v.innerHTML=`<div class="psv">${back}<div class="dr-top"><div class="dr-bar"><i style="width:${i/qs.length*100}%"></i></div><div class="dr-n">${i+1}/${qs.length}</div></div><div class="dr-q"><div class="dr-mode">${MODE[x.t]}</div><div class="psv-q">${esc(spot?x.p.join(" "):x.q)}</div></div><div class="dr-opts">${opts.map(([val,text])=>`<button class="opt" data-o="${esc(val)}">${esc(text)}</button>`).join("")}</div><div id="psvFb" aria-live="polite"></div></div>`;
      top();
      $$(".opt",v).forEach(b=>b.onclick=()=>{
        const ok=b.dataset.o===right;
        $$(".opt",v).forEach(o=>{ o.disabled=true; if(o.dataset.o===right) o.classList.add("right"); });
        if(ok) score++; else { b.classList.add("wrong"); missed.push({x,picked:b.textContent}); }
        try{ Fun.sfx(ok?"right":"wrong"); }catch(e){}
        const s=full(x);
        $("#psvFb",v).innerHTML=`<div class="psv-why"><b class="${ok?"ok":"no"}">${ok?"Đúng rồi!":"Chưa đúng."}</b>${spot?`<div>Sửa: ${esc(fixText(x))}</div>`:""}<div>${esc(x.why)}</div><div class="psv-ex">${say(s)}<div><b>${esc(s)}</b></div></div></div>
          <div class="dr-acts"><button class="btn primary" id="psvNx">${i+1<qs.length?"Câu tiếp":"Xem kết quả"}</button></div>`;
        const nx=$("#psvNx",v); nx.onclick=()=>{ i++; i<qs.length?show():end(); };
        nx.scrollIntoView({behavior:"smooth",block:"nearest"});
      });
    };

    const end=()=>{
      const f=A.state.flags; f.passive=f.passive||{}; const prev=f.passive[u.id]; const isBest=prev==null||score>prev; if(isBest) f.passive[u.id]=score;
      const n=qs.length, xp=5+score;
      A.addXP(xp); A.save();
      if(score>=n*.8){ try{ A.confetti(); Fun.sfx("level"); }catch(e){} }
      const msg=score===n?"Trọn điểm, quá đỉnh!":score>=n*.8?"Rất tốt!":score>=n*.5?"Khá ổn, làm thêm một lượt nữa nhé.":"Chưa chắc lắm, đọc lại công thức rồi thử lại nhé.";
      const next=UNITS[UNITS.indexOf(u)+1];
      const review=missed.map(({x,picked})=>{
        const s=full(x);
        return `<div><div class="psv-ex">${say(s)}<div><b>${esc(s)}</b></div></div><small>Bạn chọn: ${esc(picked)} · ${x.t==="s"?"Sửa: "+esc(fixText(x)):"Đáp án: "+esc(ans(x))}</small>${esc(x.why)}</div>`;
      }).join("");
      v.innerHTML=`<div class="psv">${back}<div class="dr-end"><div class="dr-big">${score>=n*.8?"🎉":score>=n*.5?"👍":"💪"}</div><div class="dr-score">${score}/${n}</div><p class="sub">${msg}${isBest&&prev!=null&&score>prev?" Kỷ lục mới của bài này.":""}</p><p class="muted small">+${xp} XP</p>
        ${missed.length?`<h3 style="text-align:left;margin:18px 0 0">Xem lại câu sai (${missed.length})</h3><div class="psv-rv">${review}</div>`:`<p class="muted">Không sai câu nào.</p>`}
        <div class="dr-acts">${next?`<a class="btn primary" href="#${BASE}/${next.id}">Bài tiếp: ${esc(next.name)}</a>`:""}<button class="btn" id="psvAgain">Làm lại bài này</button><button class="btn" id="psvRead">Đọc lại công thức</button><a class="btn" href="#${BASE}">Chọn bài khác</a></div></div></div>`;
      top();
      $("#psvAgain",v).onclick=quiz;
      $("#psvRead",v).onclick=()=>{ lesson(); top(); };
    };
    show();
  };
  lesson();
});
})();
