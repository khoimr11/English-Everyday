/* Cacao English: "Ếch nhảy trọng âm", route /game/stress.
   Mỗi âm tiết là một lá sen. Chạm âm tiết nhấn trọng âm để ếch nhảy qua từ tiếp theo, chạm sai thì ếch rơi xuống nước.
   Kỷ lục: state.flags.frog = {A2:điểm, B1:điểm, B2:điểm}
   Phiên âm Mỹ. Trọng âm chỉ lấy những từ Anh và Mỹ nhấn giống nhau. */
(function(){
const A=window.App; if(!A||!A.route) return;
const {route,view,$,$$,esc}=A;

const ROUNDS=15, LIVES=3;
const LV={A2:{vi:"Cơ bản"},B1:{vi:"Trung cấp"},B2:{vi:"Trung cao cấp"}};
/* âm tiết (âm nhấn VIẾT HOA)|IPA|nghĩa|từ loại (chỉ khi từ loại đổi trọng âm)|mẹo */
const D={
A2:`ho-TEL|hoʊˈtel|khách sạn
PHO-to-graph|ˈfoʊtəɡræf|bức ảnh
VEG-e-ta-ble|ˈvedʒtəbəl|rau củ||Âm "e" thứ hai gần như không đọc: VEG-ta-ble.
COM-for-ta-ble|ˈkʌmftərbəl|thoải mái||Đọc gọn thành 3 âm: KUMF-ter-bl.
IN-ter-est-ing|ˈɪntrəstɪŋ|thú vị||Thường đọc gọn: IN-trest-ing.
CHOC-o-late|ˈtʃɑːklət|sô-cô-la||Âm "o" giữa thường không đọc.
BREAK-fast|ˈbrekfəst|bữa sáng
BEAU-ti-ful|ˈbjuːtɪfəl|xinh đẹp
DIF-fer-ent|ˈdɪfərənt|khác nhau
FA-vo-rite|ˈfeɪvərət|yêu thích
FAM-i-ly|ˈfæməli|gia đình
im-POR-tant|ɪmˈpɔːrtənt|quan trọng
to-MOR-row|təˈmɑːroʊ|ngày mai
to-GETH-er|təˈɡeðər|cùng nhau
re-MEM-ber|rɪˈmembər|nhớ
ba-NA-na|bəˈnænə|quả chuối
com-PU-ter|kəmˈpjuːtər|máy tính
po-LICE|pəˈliːs|cảnh sát
ma-CHINE|məˈʃiːn|cái máy
gui-TAR|ɡɪˈtɑːr|đàn ghi-ta
Ju-LY|dʒʊˈlaɪ|tháng Bảy
Sep-TEM-ber|sepˈtembər|tháng Chín
No-VEM-ber|noʊˈvembər|tháng Mười Một
um-BREL-la|ʌmˈbrelə|cái ô
EL-e-phant|ˈeləfənt|con voi
HOS-pi-tal|ˈhɑːspɪtəl|bệnh viện
RES-tau-rant|ˈrestərɑːnt|nhà hàng
SU-per-mar-ket|ˈsuːpərmɑːrkət|siêu thị
Jap-a-NESE|ˌdʒæpəˈniːz|người Nhật, tiếng Nhật||Đuôi -ese được nhấn.
Vi-et-NAM|ˌviːetˈnɑːm|Việt Nam
Vi-et-nam-ESE|ˌviːetnəˈmiːz|người Việt, tiếng Việt||Đuôi -ese được nhấn.
mu-SE-um|mjuˈziːəm|bảo tàng
i-DE-a|aɪˈdiːə|ý tưởng
be-CAUSE|bɪˈkɔːz|bởi vì
po-TA-to|pəˈteɪtoʊ|khoai tây
to-MA-to|təˈmeɪtoʊ|cà chua
ex-PEN-sive|ɪkˈspensɪv|đắt
de-LI-cious|dɪˈlɪʃəs|ngon
en-JOY|ɪnˈdʒɔɪ|thích thú, tận hưởng
be-TWEEN|bɪˈtwiːn|ở giữa
af-ter-NOON|ˌæftərˈnuːn|buổi chiều
LI-brar-y|ˈlaɪbreri|thư viện
e-LEV-en|ɪˈlevən|số mười một
OR-ange|ˈɔːrɪndʒ|quả cam
CAL-en-dar|ˈkæləndər|lịch`,
B1:`de-VEL-op|dɪˈveləp|phát triển
suc-CESS|səkˈses|sự thành công
pho-TOG-ra-pher|fəˈtɑːɡrəfər|nhiếp ảnh gia
pho-TOG-ra-phy|fəˈtɑːɡrəfi|nghề chụp ảnh
e-CON-o-my|ɪˈkɑːnəmi|nền kinh tế
tech-NIQUE|tekˈniːk|kỹ thuật, thủ thuật
tech-NOL-o-gy|tekˈnɑːlədʒi|công nghệ
bi-OL-o-gy|baɪˈɑːlədʒi|sinh học
ca-REER|kəˈrɪr|sự nghiệp
e-VENT|ɪˈvent|sự kiện
per-CENT|pərˈsent|phần trăm
en-gi-NEER|ˌendʒɪˈnɪr|kỹ sư
in-for-MA-tion|ˌɪnfərˈmeɪʃən|thông tin||Đuôi -tion: nhấn âm ngay trước nó.
com-mu-ni-CA-tion|kəˌmjuːnɪˈkeɪʃən|giao tiếp
ed-u-CA-tion|ˌedʒəˈkeɪʃən|giáo dục
de-CI-sion|dɪˈsɪʒən|quyết định
OP-po-site|ˈɑːpəzət|đối diện, trái ngược
de-TER-mine|dɪˈtɜːrmɪn|xác định
EX-er-cise|ˈeksərsaɪz|bài tập, tập thể dục
in-tro-DUCE|ˌɪntrəˈduːs|giới thiệu
rec-om-MEND|ˌrekəˈmend|đề xuất, giới thiệu
un-der-STAND|ˌʌndərˈstænd|hiểu
pro-NOUNCE|prəˈnaʊns|phát âm
pro-nun-ci-A-tion|prəˌnʌnsiˈeɪʃən|cách phát âm||Động từ là pro-NOUNCE, danh từ đổi cả âm lẫn chính tả.
COL-league|ˈkɑːliːɡ|đồng nghiệp
ef-FI-cient|ɪˈfɪʃənt|hiệu quả
MAN-age-ment|ˈmænɪdʒmənt|sự quản lý
IN-dus-try|ˈɪndəstri|ngành công nghiệp
de-POS-it|dɪˈpɑːzət|tiền đặt cọc
a-VAIL-a-ble|əˈveɪləbəl|có sẵn
CAL-cu-late|ˈkælkjəleɪt|tính toán
or-gan-i-ZA-tion|ˌɔːrɡənəˈzeɪʃən|tổ chức
cer-TIF-i-cate|sərˈtɪfɪkət|chứng chỉ
REC-ord|ˈrekərd|bản ghi, kỷ lục|n
re-CORD|rɪˈkɔːrd|ghi âm, ghi lại|v
PRES-ent|ˈprezənt|món quà|n
pre-SENT|prɪˈzent|trình bày|v
PROJ-ect|ˈprɑːdʒekt|dự án|n
pro-JECT|prəˈdʒekt|chiếu (hình ảnh), dự kiến|v
DES-ert|ˈdezərt|sa mạc|n
de-SERT|dɪˈzɜːrt|bỏ rơi|v
IN-sult|ˈɪnsʌlt|lời xúc phạm|n
in-SULT|ɪnˈsʌlt|xúc phạm|v
OB-ject|ˈɑːbdʒekt|đồ vật|n
ob-JECT|əbˈdʒekt|phản đối|v`,
B2:`pho-to-GRAPH-ic|ˌfoʊtəˈɡræfɪk|thuộc về nhiếp ảnh||Đuôi -ic: nhấn âm ngay trước nó.
ec-o-NOM-ic|ˌekəˈnɑːmɪk|thuộc về kinh tế
ec-o-NOM-i-cal|ˌekəˈnɑːmɪkəl|tiết kiệm
e-CON-o-mist|ɪˈkɑːnəmɪst|nhà kinh tế học
de-MOC-ra-cy|dɪˈmɑːkrəsi|nền dân chủ
dem-o-CRAT-ic|ˌdeməˈkrætɪk|dân chủ
POL-i-tics|ˈpɑːlətɪks|chính trị||Ngoại lệ của đuôi -ic: nhấn âm đầu.
po-LIT-i-cal|pəˈlɪtɪkəl|thuộc về chính trị
pol-i-TI-cian|ˌpɑːləˈtɪʃən|chính trị gia
a-NAL-y-sis|əˈnæləsɪs|sự phân tích
an-a-LYT-i-cal|ˌænəˈlɪtɪkəl|có tính phân tích
u-ni-VER-si-ty|ˌjuːnɪˈvɜːrsəti|trường đại học
re-spon-si-BIL-i-ty|rɪˌspɑːnsəˈbɪləti|trách nhiệm
op-por-TU-ni-ty|ˌɑːpərˈtuːnəti|cơ hội
en-VI-ron-ment|ɪnˈvaɪrənmənt|môi trường
en-vi-ron-MEN-tal|ɪnˌvaɪrənˈmentəl|thuộc về môi trường
ne-CES-si-ty|nəˈsesəti|sự cần thiết
NEC-es-sar-y|ˈnesəseri|cần thiết
hy-POTH-e-sis|haɪˈpɑːθəsɪs|giả thuyết
ca-TAS-tro-phe|kəˈtæstrəfi|thảm họa
en-tre-pre-NEUR|ˌɑːntrəprəˈnɜːr|doanh nhân khởi nghiệp
ques-tion-NAIRE|ˌkwestʃəˈner|bảng câu hỏi
u-NIQUE|juˈniːk|độc nhất
e-lec-TRIC-i-ty|ɪˌlekˈtrɪsəti|điện
ad-min-is-TRA-tion|ədˌmɪnɪˈstreɪʃən|công tác quản trị
vol-un-TEER|ˌvɑːlənˈtɪr|tình nguyện viên
guar-an-TEE|ˌɡærənˈtiː|bảo đảm, bảo hành
in-DUS-tri-al|ɪnˈdʌstriəl|thuộc về công nghiệp
phe-NOM-e-non|fəˈnɑːmənɑːn|hiện tượng
pre-FER|prɪˈfɜːr|thích hơn
PREF-er-ence|ˈprefrəns|sự ưa thích hơn
com-PET-i-tive|kəmˈpetətɪv|có tính cạnh tranh
com-pe-TI-tion|ˌkɑːmpəˈtɪʃən|cuộc thi, sự cạnh tranh
PER-mit|ˈpɜːrmɪt|giấy phép|n
per-MIT|pərˈmɪt|cho phép|v
CON-tract|ˈkɑːntrækt|hợp đồng|n
con-TRACT|kənˈtrækt|co lại|v
CON-duct|ˈkɑːndʌkt|cách cư xử|n
con-DUCT|kənˈdʌkt|tiến hành|v
SUS-pect|ˈsʌspekt|nghi phạm|n
sus-PECT|səˈspekt|nghi ngờ|v
REB-el|ˈrebəl|kẻ nổi loạn|n
re-BEL|rɪˈbel|nổi loạn|v
CON-vict|ˈkɑːnvɪkt|tù nhân|n
con-VICT|kənˈvɪkt|kết án|v`
};
const POS={n:"danh từ",v:"động từ",adj:"tính từ"};
const CAP=/^(japanese|vietnam|vietnamese|july|september|november)$/;
function words(level){
  return D[level].split("\n").map(line=>{
    const p=line.split("|"), raw=p[0].split("-");
    const k=raw.findIndex(s=>s===s.toUpperCase());
    const syl=raw.map(s=>s.toLowerCase());
    let w=syl.join("");
    if(CAP.test(w)){ w=w[0].toUpperCase()+w.slice(1); syl[0]=syl[0][0].toUpperCase()+syl[0].slice(1); }
    return {w,syl,k,ipa:p[1],vi:p[2],pos:p[3]||"",tip:p[4]||""};
  });
}

const sfx=n=>{ try{ window.Fun&&Fun.sfx&&Fun.sfx(n); }catch(e){} };
const buzz=p=>{ try{ window.Fun&&Fun.buzz&&Fun.buzz(p); }catch(e){} };
const mascot=(m,s,c)=>window.Fun&&Fun.mascot?Fun.mascot(m,s,c):"";
/* Cặp danh từ/động từ viết giống nhau: đọc kèm "a/the/to" bằng giọng máy để đúng trọng âm.
   Không dùng file âm thanh hay ghép từ rời, vì có thể phát nhầm dạng còn lại. */
function say(it){
  try{
    const S=window.Speech; if(!S) return;
    if(!it.pos){ S.speak(it.w,{}); return; }
    if(!S.ttsOK) return;
    const u=new SpeechSynthesisUtterance(it.pos==="v"?"to "+it.w:it.pos==="adj"?"It's "+it.w+".":"the "+it.w);
    const vo=S.pickVoice&&S.pickVoice((A.state.settings||{}).voice);
    if(vo) u.voice=vo;
    u.lang=(vo&&vo.lang)||"en-US"; u.rate=.85;
    S.stop&&S.stop(); speechSynthesis.cancel(); speechSynthesis.speak(u);
  }catch(e){}
}
const bests=()=>(A.state.flags&&A.state.flags.frog)||{};
const best=l=>+bests()[l]||0;
const heart=on=>`<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M12 21l-8.3-8.1a5.3 5.3 0 0 1 8.3-6.6 5.3 5.3 0 0 1 8.3 6.6z" fill="${on?"#E4505A":"none"}" stroke="${on?"#E4505A":"currentColor"}" stroke-width="2" opacity="${on?1:.4}"/></svg>`;
const FROG=`<svg viewBox="0 0 64 56" width="56" height="49" aria-hidden="true"><ellipse cx="13" cy="46" rx="11" ry="7" fill="#5C8246"/><ellipse cx="51" cy="46" rx="11" ry="7" fill="#5C8246"/><ellipse cx="32" cy="35" rx="21" ry="18" fill="#7BA65A"/><ellipse cx="32" cy="42" rx="13" ry="10" fill="#F2E3B8"/><circle cx="20" cy="15" r="10" fill="#7BA65A"/><circle cx="44" cy="15" r="10" fill="#7BA65A"/><circle cx="20" cy="14" r="6" fill="#FFF9F0"/><circle cx="44" cy="14" r="6" fill="#FFF9F0"/><circle cx="21" cy="15" r="3" fill="#2A1A12"/><circle cx="43" cy="15" r="3" fill="#2A1A12"/><path d="M22 29q10 7 20 0" fill="none" stroke="#2A1A12" stroke-width="2.4" stroke-linecap="round"/></svg>`;

function css(){
  if(document.getElementById("fsCss")) return;
  const s=document.createElement("style"); s.id="fsCss"; s.textContent=`
.fs-wrap{max-width:620px;margin:0 auto}
.fs-hud{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px}
.fs-hearts{display:flex;gap:2px;min-width:72px;color:var(--ink)}
.fs-word{text-align:center;color:var(--ink);margin:6px 0 8px;min-height:62px}
.fs-word b{display:block;font-size:28px;line-height:1.2;overflow-wrap:anywhere}
.fs-word span{display:inline-block;margin-top:4px;padding:2px 10px;border-radius:99px;background:#8C5A43;color:#FFF9F0;font-size:13px;font-weight:700}
.fs-stage{position:relative;overflow:hidden;height:220px;border-radius:var(--r-xl);border:1px solid var(--stroke);box-shadow:var(--shadow);background:linear-gradient(180deg,#F6E8D2 0,#F6E8D2 30%,#C79E79 30%,#8E6350 100%)}
[data-theme="dark"] .fs-stage{background:linear-gradient(180deg,#4A362C 0,#4A362C 30%,#3A281F 30%,#201713 100%)}
.fs-bank{position:absolute;left:50%;top:48px;width:96px;height:22px;margin-left:-48px;border-radius:12px;background:#6B4433;border-top:5px solid #8FA66A}
.fs-pads{position:absolute;left:4px;right:4px;bottom:22px;display:flex;justify-content:center;gap:4px}
.fs-pad{flex:1 1 0;min-width:0;max-width:112px;height:66px;padding:0 1px;border:0;border-radius:50%;background:#6F9355;color:#FFF9F0;font:inherit;font-weight:800;font-size:17px;cursor:pointer;touch-action:manipulation;box-shadow:0 6px 0 #48663A,0 12px 14px -6px rgba(30,14,6,.6);text-shadow:0 1px 2px rgba(20,30,10,.6)}
.fs-pads.many .fs-pad{font-size:14px}
.fs-pad:focus-visible{outline:3px solid #FFF9F0;outline-offset:2px}
.fs-pad.good{background:#3F8454;box-shadow:0 6px 0 #275535,0 0 0 4px #F4D58A}
.fs-pad.bad{background:#B5463A;box-shadow:0 2px 0 #7A2D25;transform:translateY(6px)}
.fs-pad:disabled{cursor:default}
.fs-frog{position:absolute;left:50%;top:6px;width:56px;margin-left:-28px;pointer-events:none;z-index:2;transition:left .45s linear,top .45s cubic-bezier(.4,-.7,.7,1)}
.fs-frog i{display:block;line-height:0}
.fs-frog.hop i{animation:fsHop .45s ease-in-out}
.fs-frog.sink i{animation:fsSink .5s .45s ease-in forwards}
.fs-splash{position:absolute;width:70px;height:28px;margin:-14px 0 0 -35px;border-radius:50%;border:3px solid #DDEBF0;opacity:0;pointer-events:none;z-index:3;animation:fsSplash .8s .55s ease-out}
.fs-card{min-height:108px;margin-top:10px;padding:10px 14px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);text-align:center;font-size:14px;line-height:1.5;display:flex;flex-direction:column;justify-content:center;gap:3px}
.fs-card .st{font-size:19px;font-weight:700}
.fs-card .st b{color:#A0522D;text-transform:uppercase}
[data-theme="dark"] .fs-card .st b{color:#F0B48C}
.fs-card small{color:var(--ink2);font-size:13px}
.fs-act{display:flex;gap:8px;justify-content:center;margin-top:8px;min-height:44px}
.fs-act .btn{min-height:44px}
.fs-levels{display:grid;gap:8px;margin:14px auto 0;max-width:360px}
.fs-levels .btn{min-height:52px;justify-content:space-between;display:flex;align-items:center;gap:10px;width:100%}
.fs-row{display:block;width:100%;min-height:44px;padding:9px 12px;border-radius:var(--r-md);border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font:inherit;font-size:14px;text-align:left;line-height:1.45;cursor:pointer}
.fs-row span{display:block;color:var(--ink2)}
@keyframes fsHop{50%{transform:scale(1.18,1.25)}}
@keyframes fsSink{to{transform:translateY(30px) scale(.4);opacity:0}}
@keyframes fsSplash{0%{opacity:1;transform:scale(.3)}100%{opacity:0;transform:scale(1.6)}}
@media (prefers-reduced-motion:reduce){.fs-frog{transition:none}.fs-frog.hop i{animation:none}.fs-splash{animation:none}}`;
  document.head.appendChild(s);
}

/* ---------- màn hình ---------- */
route(/^\/game\/stress$/, ()=>{ css(); menu(view()); });

function menu(v){
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end fs-wrap">${mascot("happy",110,"float")}
  <h1 class="display">Ếch nhảy trọng âm</h1><p>Mỗi lá sen là một âm tiết. Chạm vào âm được nhấn mạnh để ếch nhảy tới. ${ROUNDS} từ, ${LIVES} tim, nhảy sai là ùm xuống nước.</p>
  <div class="fs-levels">${Object.keys(LV).map((l,i)=>`<button class="btn ${i?"ghost":"primary"}" data-lv="${l}"><b>${l} · ${LV[l].vi}</b><span>Kỷ lục ${best(l)}</span></button>`).join("")}</div></section>`;
  $$("[data-lv]",v).forEach(b=>b.onclick=()=>play(v,b.dataset.lv));
}

function play(v,level){
  const gen=A._gen;
  /* mỗi ván không lặp lại cùng một mặt chữ (vd record danh từ và động từ) */
  const seen=new Set();
  const items=A.shuffle(words(level)).filter(x=>{ const k=x.w.toLowerCase(); if(seen.has(k)) return false; seen.add(k); return true; }).slice(0,ROUNDS), total=items.length;
  v.innerHTML=`<div class="fs-wrap">${A.backLink("/train","Thoát")}<div class="fs-hud"><div class="fs-hearts" id="fsH" role="img"></div>
  <div class="gm-stat" style="text-align:center"><small>Từ</small><span id="fsR"></span></div>
  <div class="gm-stat" style="text-align:center"><small>Combo</small><span id="fsC">x1</span></div>
  <div class="gm-stat" style="text-align:right;min-width:56px"><small>Điểm</small><span id="fsS">0</span></div></div>
  <div class="fs-word" id="fsW"></div>
  <div class="fs-stage" id="fsStage"><div class="fs-bank"></div><div class="fs-pads" id="fsP" role="group" aria-label="Chọn âm tiết được nhấn"></div><div class="fs-frog" id="fsF"><i>${FROG}</i></div></div>
  <div class="fs-card" id="fsM" aria-live="polite"></div>
  <div class="fs-act" id="fsA"></div></div>`;
  const stage=$("#fsStage",v), pads=$("#fsP",v), frog=$("#fsF",v), card=$("#fsM",v), act=$("#fsA",v);
  let r=0, score=0, combo=0, bestCombo=0, hits=0, lives=LIVES, locked=false;
  const missed=[];
  const alive=()=>A._gen===gen&&stage.isConnected;
  const mult=()=>Math.min(1+Math.floor(combo/3),5);
  const marked=it=>it.syl.map((s,i)=>i===it.k?`<b>${esc(s)}</b>`:esc(s)).join("·");

  function hud(){
    $("#fsS",v).textContent=score; $("#fsC",v).textContent="x"+mult(); $("#fsR",v).textContent=(r+1)+"/"+total;
    const h=$("#fsH",v); h.innerHTML=[0,1,2].map(i=>heart(i<lives)).join(""); h.setAttribute("aria-label",`Còn ${lives} tim`);
  }
  function home(){
    frog.style.transition="none"; frog.className="fs-frog"; frog.style.left=""; frog.style.top="";
    void frog.offsetWidth; frog.style.transition="";
  }

  function round(){
    const it=items[r]; locked=false; home(); $$(".fs-splash",stage).forEach(x=>x.remove());
    $("#fsW",v).innerHTML=`<b lang="en">${esc(it.w)}</b>${it.pos?`<span>${POS[it.pos]}</span>`:""}`;
    pads.className="fs-pads"+(it.syl.length>4?" many":"");
    pads.innerHTML=it.syl.map((s,i)=>`<button type="button" class="fs-pad" data-i="${i}" lang="en">${esc(s)}</button>`).join("");
    $$(".fs-pad",pads).forEach(b=>b.onclick=()=>pick(b,it));
    card.innerHTML="<small>Âm tiết nào được nhấn mạnh? Chạm vào lá sen đó.</small>"; act.innerHTML="";
    hud();
  }

  function pick(b,it){
    if(locked||!alive()) return; locked=true;
    const ok=+b.dataset.i===it.k, all=$$(".fs-pad",pads);
    all.forEach(x=>x.disabled=true);
    const sr=stage.getBoundingClientRect(), br=b.getBoundingClientRect();
    const x=br.left-sr.left+br.width/2, y=br.top-sr.top;
    frog.style.left=x+"px"; frog.style.top=(y-30)+"px"; frog.classList.add("hop");
    all[it.k].classList.add("good");
    let head;
    if(ok){
      combo++; bestCombo=Math.max(bestCombo,combo); hits++; const g=10*mult(); score+=g;
      head=`Đúng rồi! +${g}`; sfx(combo%5===0?"combo":"right"); buzz(12);
    } else {
      combo=0; lives--; missed.push(it); b.classList.add("bad");
      frog.classList.add("sink");
      stage.insertAdjacentHTML("beforeend",`<i class="fs-splash" style="left:${x}px;top:${y+20}px"></i><i class="fs-splash" style="left:${x}px;top:${y+20}px;animation-delay:.75s"></i>`);
      head="Ùm! Chưa đúng."; sfx("wrong"); buzz([40,30,40]);
    }
    card.innerHTML=`<small>${head}</small><div class="st" lang="en">${marked(it)}</div><div>/${esc(it.ipa)}/ · ${it.pos?"("+POS[it.pos]+") ":""}${esc(it.vi)}</div>${it.tip?`<small>${esc(it.tip)}</small>`:""}`;
    hud();
    A.later(()=>{ if(alive()) say(it); },450);
    const last=lives<=0||r+1>=total;
    act.innerHTML=`<button type="button" class="btn ghost" id="fsSay">🔊 Nghe lại</button><button type="button" class="btn primary" id="fsNext">${last?"Xem kết quả":"Từ tiếp ▶"}</button>`;
    $("#fsSay",v).onclick=()=>say(it);
    /* đúng thì tự nhảy tiếp; sai thì chờ người chơi đọc xong rồi bấm */
    const at=r;
    let done=false;
    const go=()=>{ if(done||!alive()||r!==at) return; done=true; if(last) end(); else { r++; round(); } };
    $("#fsNext",v).onclick=go;
    if(ok) A.later(go,2600);
  }

  function end(){
    if(!alive()) return;
    const prev=best(level), nb=score>prev;
    if(nb){ A.state.flags=A.state.flags||{}; A.state.flags.frog={...bests(),[level]:score}; }
    const xp=5+Math.min(35,hits*2); A.addXP&&A.addXP(xp); A.save&&A.save(); sfx("level"); if(nb&&A.confetti) A.confetti();
    v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end fs-wrap">${mascot(hits>=12?"cheer":hits>=7?"happy":"think",110,"float")}
    <div class="big">${score}</div><p>${lives<=0?"Ếch hết tim rồi.":"Ếch đã qua đầm!"} ${nb?"Kỷ lục mới!":"Kỷ lục "+level+": "+prev}</p><p>Đúng ${hits}/${total} từ · Combo cao nhất ${bestCombo} · +${xp} XP</p>
    ${missed.length?`<h2 style="font-size:16px;margin:18px 0 8px;color:var(--ink)">Từ cần luyện lại (${missed.length})</h2>
    <div style="display:grid;gap:6px">${missed.map((it,i)=>`<button type="button" class="fs-row" data-m="${i}"><b lang="en">🔊 ${marked(it).replace(/<b>(.*?)<\/b>/,(m,s)=>s.toUpperCase())}</b><span>/${esc(it.ipa)}/ · ${it.pos?"("+POS[it.pos]+") ":""}${esc(it.vi)}</span></button>`).join("")}</div>`:""}
    <div class="gm-row"><button class="btn primary" id="gmAgain">Chơi lại</button><button class="btn ghost" id="fsLv">Đổi cấp độ</button><a class="btn ghost" href="#/train">Xong</a></div></section>`;
    $$("[data-m]",v).forEach(b=>b.onclick=()=>say(missed[+b.dataset.m]));
    $("#gmAgain",v).onclick=()=>play(v,level);
    $("#fsLv",v).onclick=()=>menu(v);
    window.scrollTo(0,0);
  }

  window.scrollTo(0,0);
  round();
}
})();
