/* Cacao English: "Âm cuối & nối âm", routes /pron-ending[/listen|/ends|/link|/review] */
(function(){
const A=window.App, {route,view,$,$$,esc}=A;

/* ---------- 1. Cặp âm cuối: từ A|từ B|nhóm|kiểu đối lập ---------- */
const CATS=[["","Tất cả"],["s","-s / -es"],["ed","-ed"],["tdk","/t/ /d/ /k/"],["lv","/l/ /v/"],["th","/θ/ /ʃ/ /tʃ/ /dʒ/"]];
const TIPS={
 "+s":"/s/: hai hàm răng khép gần, đầu lưỡi sát lợi trên, xì hơi dài như rắn, cổ họng không rung.",
 "+z":"/z/: miệng giống /s/ nhưng cổ họng rung, nghe như tiếng ong. Đặt tay lên cổ để kiểm tra.",
 "+iz":"/ɪz/: thêm hẳn một âm tiết “iz” ngắn. Từ dài ra một nhịp.",
 "+t":"Đuôi -ed đọc /t/: đầu lưỡi chạm lợi trên rồi bật hơi nhẹ, không thêm “ơ” hay “ét”.",
 "+d":"Đuôi -ed đọc /d/: đầu lưỡi chạm lợi trên, cổ họng rung, buông rất nhẹ.",
 "+id":"Đuôi -ed đọc /ɪd/ sau t, d: thêm một âm tiết “id”, từ dài ra một nhịp.",
 "s/z":"/s/ không rung cổ, nguyên âm trước nó ngắn. /z/ rung cổ, nguyên âm trước kéo dài hơn.",
 "t/d":"Cả hai chạm đầu lưỡi vào lợi trên. /t/: nguyên âm ngắn, chặn dứt khoát. /d/: nguyên âm dài hơn, cổ còn rung.",
 "k/g":"Cuống lưỡi chạm vòm mềm. /k/ chặn gọn, không rung. /g/ kéo nguyên âm dài hơn và rung cổ.",
 "+k":"/k/ cuối: nâng cuống lưỡi chạm vòm mềm, chặn hơi lại. Đừng bỏ lửng ở nguyên âm.",
 "+l":"/l/ cuối: đầu lưỡi phải đưa lên chạm lợi trên và giữ lại, không tròn môi thành “u”.",
 "l/d":"/l/: đầu lưỡi giữ ở lợi trên, hơi thoát hai bên. /d/: chặn hẳn rồi buông.",
 "f/v":"Răng trên chạm môi dưới. /f/ chỉ thổi hơi. /v/ rung cổ và nguyên âm trước dài hơn.",
 "+v":"/v/ cuối: cắn nhẹ môi dưới bằng răng trên và rung cổ, đừng dừng ở nguyên âm.",
 "θ/t":"/θ/: đầu lưỡi đặt giữa hai hàm răng, hơi thoát ra liên tục. /t/: lưỡi chạm lợi rồi bật.",
 "θ/s":"/θ/: thấy được đầu lưỡi giữa hai răng. /s/: lưỡi ở trong răng, tiếng xì sắc hơn.",
 "θ/k":"/θ/: đầu lưỡi giữa hai răng, thổi hơi. /k/: cuống lưỡi chặn ở vòm mềm.",
 "+θ":"/θ/ cuối: đưa đầu lưỡi ra giữa hai hàm răng rồi thổi hơi nhẹ.",
 "ʃ/tʃ":"/ʃ/: chu môi, hơi thoát liên tục (“sh” kéo được). /tʃ/: chặn lưỡi trước rồi mới bật, không kéo dài được.",
 "s/ʃ":"/s/: môi dẹt, lưỡi sát lợi. /ʃ/: môi chu tròn, lưỡi lùi vào một chút.",
 "tʃ/dʒ":"Cùng chu môi và chặn rồi bật. /tʃ/ không rung, nguyên âm ngắn. /dʒ/ rung cổ, nguyên âm dài hơn.",
 "tʃ/t":"/tʃ/: chu môi, bật ra có tiếng xát “ch”. /t/: môi thả lỏng, chỉ bật gọn.",
 "tʃ/z":"/tʃ/: chu môi, chặn rồi bật. /z/: môi dẹt, rung cổ và kéo dài được.",
 "dʒ/d":"/dʒ/: chu môi, bật ra có tiếng xát. /d/: lưỡi buông gọn, không xát."
};
const PAIRS=`cat|cats|s|+s
book|books|s|+s
stop|stops|s|+s
like|likes|s|+s
work|works|s|+s
cup|cups|s|+s
dog|dogs|s|+z
car|cars|s|+z
play|plays|s|+z
need|needs|s|+z
call|calls|s|+z
bag|bags|s|+z
bus|buses|s|+iz
watch|watches|s|+iz
wash|washes|s|+iz
page|pages|s|+iz
price|prices|s|+iz
box|boxes|s|+iz
rice|rise|s|s/z
price|prize|s|s/z
ice|eyes|s|s/z
peace|peas|s|s/z
bus|buzz|s|s/z
race|raise|s|s/z
loose|lose|s|s/z
niece|knees|s|s/z
advice|advise|s|s/z
place|plays|s|s/z
sauce|saws|s|s/z
watch|watched|ed|+t
work|worked|ed|+t
stop|stopped|ed|+t
look|looked|ed|+t
wash|washed|ed|+t
laugh|laughed|ed|+t
play|played|ed|+d
call|called|ed|+d
clean|cleaned|ed|+d
open|opened|ed|+d
love|loved|ed|+d
need|needed|ed|+id
want|wanted|ed|+id
visit|visited|ed|+id
start|started|ed|+id
end|ended|ed|+id
decide|decided|ed|+id
bet|bed|tdk|t/d
hat|had|tdk|t/d
seat|seed|tdk|t/d
write|ride|tdk|t/d
sat|sad|tdk|t/d
heart|hard|tdk|t/d
cart|card|tdk|t/d
coat|code|tdk|t/d
neat|need|tdk|t/d
mat|mad|tdk|t/d
wrote|road|tdk|t/d
bright|bride|tdk|t/d
white|wide|tdk|t/d
back|bag|tdk|k/g
pick|pig|tdk|k/g
lock|log|tdk|k/g
duck|dug|tdk|k/g
leak|league|tdk|k/g
dock|dog|tdk|k/g
rack|rag|tdk|k/g
lie|like|tdk|+k
we|week|tdk|+k
may|make|tdk|+k
buy|bike|tdk|+k
lay|lake|tdk|+k
fee|feel|lv|+l
too|tool|lv|+l
go|goal|lv|+l
my|mile|lv|+l
why|while|lv|+l
toe|toll|lv|+l
see|seal|lv|+l
tie|tile|lv|+l
say|sail|lv|+l
bed|bell|lv|l/d
leaf|leave|lv|f/v
safe|save|lv|f/v
half|have|lv|f/v
proof|prove|lv|f/v
belief|believe|lv|f/v
surf|serve|lv|f/v
die|dive|lv|+v
way|wave|lv|+v
bat|bath|th|θ/t
mat|math|th|θ/t
boat|both|th|θ/t
pat|path|th|θ/t
fate|faith|th|θ/t
tent|tenth|th|θ/t
mouse|mouth|th|θ/s
moss|moth|th|θ/s
pass|path|th|θ/s
force|fourth|th|θ/s
worse|worth|th|θ/s
boo|booth|th|+θ
wash|watch|th|ʃ/tʃ
dish|ditch|th|ʃ/tʃ
cash|catch|th|ʃ/tʃ
mash|match|th|ʃ/tʃ
wish|witch|th|ʃ/tʃ
mess|mesh|th|s/ʃ
lease|leash|th|s/ʃ
rich|ridge|th|tʃ/dʒ
batch|badge|th|tʃ/dʒ
lunch|lunge|th|tʃ/dʒ
search|surge|th|tʃ/dʒ
beat|beach|th|tʃ/t
coat|coach|th|tʃ/t
peas|peach|th|tʃ/z
aid|age|th|dʒ/d
paid|page|th|dʒ/d
raid|rage|th|dʒ/d
bad|badge|th|dʒ/d
lard|large|th|dʒ/d`.split("\n").map(l=>{const [a,b,c,t]=l.split("|");return {a,b,c,t,id:"L:"+a+"|"+b};});

/* ---------- 2. Đuôi -s / -ed: từ|âm cuối của từ gốc|từ gốc|nghĩa ----------
   Đáp án suy ra từ âm cuối của từ gốc nên luôn khớp quy tắc. */
const E=`books|k|book|những quyển sách
cats|t|cat|những con mèo
stops|p|stop|dừng lại
laughs|f|laugh|cười
months|θ|month|những tháng
cups|p|cup|những cái cốc
likes|k|like|thích
wants|t|want|muốn
helps|p|help|giúp đỡ
desks|k|desk|những cái bàn
reports|t|report|những bản báo cáo
chefs|f|chef|những đầu bếp
dogs|g|dog|những con chó
plays|eɪ|play|chơi
bags|g|bag|những cái túi
cars|r|car|những chiếc xe
loves|v|love|yêu
calls|l|call|gọi điện
rooms|m|room|những căn phòng
pens|n|pen|những cây bút
needs|d|need|cần
goes|oʊ|go|đi
days|eɪ|day|những ngày
emails|l|email|những thư điện tử
songs|ŋ|song|những bài hát
jobs|b|job|những công việc
buses|s|bus|những xe buýt
watches|tʃ|watch|xem; đồng hồ
washes|ʃ|wash|rửa, giặt
boxes|s|box|những cái hộp
pages|dʒ|page|những trang
changes|dʒ|change|thay đổi
prices|s|price|giá cả
sizes|z|size|các kích cỡ
dishes|ʃ|dish|món ăn, bát đĩa
teaches|tʃ|teach|dạy
garages|ʒ|garage|những nhà để xe
worked|k|work|đã làm việc
watched|tʃ|watch|đã xem
stopped|p|stop|đã dừng
laughed|f|laugh|đã cười
washed|ʃ|wash|đã rửa
missed|s|miss|đã bỏ lỡ
looked|k|look|đã nhìn
helped|p|help|đã giúp
fixed|s|fix|đã sửa
asked|k|ask|đã hỏi
finished|ʃ|finish|đã hoàn thành
booked|k|book|đã đặt chỗ
played|eɪ|play|đã chơi
called|l|call|đã gọi
cleaned|n|clean|đã dọn dẹp
opened|n|open|đã mở
loved|v|love|đã yêu
arrived|v|arrive|đã đến
changed|dʒ|change|đã thay đổi
closed|z|close|đã đóng
enjoyed|ɔɪ|enjoy|đã tận hưởng
agreed|iː|agree|đã đồng ý
emailed|l|email|đã gửi thư
answered|ər|answer|đã trả lời
followed|oʊ|follow|đã theo dõi
wanted|t|want|đã muốn
needed|d|need|đã cần
waited|t|wait|đã đợi
decided|d|decide|đã quyết định
started|t|start|đã bắt đầu
ended|d|end|đã kết thúc
visited|t|visit|đã thăm
added|d|add|đã thêm vào
invited|t|invite|đã mời
attended|d|attend|đã tham dự`.split("\n").map(l=>{
  const [w,f,base,m]=l.split("|"), ed=/ed$/.test(w);
  const voiceless=["p","t","k","f","θ","s","ʃ","tʃ"].includes(f);
  const k=ed ? (f==="t"||f==="d"?"ɪd":voiceless?"t":"d") : (["s","z","ʃ","ʒ","tʃ","dʒ"].includes(f)?"ɪz":voiceless?"s":"z");
  const vowel=["eɪ","oʊ","ɔɪ","iː","ər"].includes(f);
  const why=ed
    ? `“${base}” kết thúc bằng /${f}/${k==="ɪd"?" (t hoặc d)":vowel?" (nguyên âm, hữu thanh)":voiceless?" (vô thanh)":" (hữu thanh)"} nên -ed đọc /${k}/.`
    : `“${base}” kết thúc bằng /${f}/${k==="ɪz"?" (âm xì, xát)":vowel?" (nguyên âm, hữu thanh)":voiceless?" (vô thanh)":" (hữu thanh)"} nên -s/-es đọc /${k}/.`;
  return {w,ed,k,m,why,id:"E:"+w};
});

/* ---------- 3. Nối âm: cụm|dấu nối|đọc gần đúng|kiểu|nghĩa ---------- */
const LT={
 cv:["Phụ âm + nguyên âm","Phụ âm cuối của từ trước chuyển sang mở đầu từ sau."],
 same:["Hai phụ âm giống nhau","Chỉ đọc một lần nhưng giữ lâu hơn một chút, không bật hai lần."],
 flap:["/t/ giữa hai nguyên âm","Giọng Mỹ đọc /t/ lướt nhẹ, nghe gần như /d/."],
 y:["/t/ /d/ + you","/t/ + y thành /tʃ/, /d/ + y thành /dʒ/."],
 vv:["Nguyên âm + nguyên âm","Chèn nhẹ /j/ (sau i, ai, ây) hoặc /w/ (sau u, ô) để hai từ dính liền."]
};
const LINKS=`pick it up|pick‿it‿up|pi-ki-tup|cv|nhặt nó lên
an apple|an‿apple|ơ-NAE-pồl|cv|một quả táo
turn off|turn‿off|tơr-NOFF|cv|tắt đi
turn it on|turn‿it‿on|tơr-ni-TON|cv|bật nó lên
check it out|check‿it‿out|che-ki-DAUT|flap|xem thử đi
not at all|not‿at‿all|na-đơ-ĐOL|flap|không hề
put it on|put‿it‿on|pu-đi-ĐON|flap|mặc vào, đặt lên
get out|get‿out|ghe-ĐAUT|flap|ra ngoài
a lot of|a lot‿of|ơ-LA-đơv|flap|rất nhiều
what about it|what‿about‿it|wơ-đơ-BAU-đit|flap|thế còn nó thì sao
come in|come‿in|kơ-MIN|cv|mời vào
look at it|look‿at‿it|lu-KAE-đit|flap|nhìn vào nó
take it easy|take‿it‿easy|tây-ki-ĐI-zi|flap|cứ từ từ
hold on|hold‿on|hôl-ĐON|cv|đợi chút
find out|find‿out|fain-ĐAUT|cv|tìm ra
work out|work‿out|wơr-KAUT|cv|tập thể dục; có kết quả
fill it in|fill‿it‿in|fi-li-ĐIN|flap|điền vào
give it a try|give‿it‿a try|ghi-vi-đơ TRAI|flap|thử xem
one of us|one‿of‿us|wơ-nơ-VƠS|cv|một người trong chúng ta
keep in touch|keep‿in touch|ki-pin TƠCH|cv|giữ liên lạc
far away|far‿away|fa-rơ-WÂY|cv|xa xôi
first of all|first‿of‿all|fơrs-tơ-VOL|cv|trước hết
as soon as I can|as soon‿as‿I can|əz-SU-nə-zai-kən|cv|sớm nhất có thể
bus stop|bus‿stop|bơ-STOP|same|trạm xe buýt
black coffee|black‿coffee|blae-KO-fi|same|cà phê đen
big game|big‿game|bi-GÂYM|same|trận đấu lớn
next time|next‿time|neks-TAIM|same|lần sau
gas station|gas‿station|gae-STÂY-shần|same|trạm xăng
did you|did‿you|ĐI-jơ|y|bạn đã … chưa
meet you|meet‿you|MI-chu|y|gặp bạn
would you|would‿you|WU-jơ|y|bạn có … không
don't you|don't‿you|ĐÔN-chơ|y|bạn không … à
could you help me|could‿you help me|KU-jơ HELP mi|y|bạn giúp tôi được không
go on|go‿on|gô-WON|vv|tiếp tục
I am|I‿am|ai-YAEM|vv|tôi là
see it|see‿it|si-YIT|vv|thấy nó
do it|do‿it|đu-WIT|vv|làm đi
the end|the‿end|đi-YEND|vv|kết thúc`.split("\n").map(l=>{const [w,mk,say,t,m]=l.split("|");return {w,mk,say,t,m,id:"K:"+w};});

window.__pronEnd={PAIRS,E,LINKS,TIPS,speakables:()=>[...new Set([...PAIRS.flatMap(p=>[p.a,p.b]),...E.map(x=>x.w),...LINKS.map(x=>x.w)])]};

function css(){
  if(document.getElementById("pe-style")) return;
  const s=document.createElement("style"); s.id="pe-style";
  s.textContent=`.pe-menu{display:grid;gap:10px;margin-top:12px}
.pe-menu a{display:flex;align-items:center;gap:12px;padding:14px;border-radius:var(--r-lg);background:var(--surface-hi);border:1px solid var(--stroke);text-decoration:none;color:var(--ink);box-shadow:var(--shadow)}
.pe-menu a>i{font-style:normal;font-size:28px;flex:none}.pe-menu a>span{flex:1;min-width:0}.pe-menu small{display:block;color:var(--ink3);font-size:12.5px}
.pe-menu em{font-style:normal;font-weight:800;color:var(--accent);white-space:nowrap;font-size:13px}
.pe-hear{width:92px;height:92px;border-radius:50%;border:1px solid var(--stroke);background:radial-gradient(circle at 32% 28%,var(--surface-hi),color-mix(in oklab,var(--accent) 30%,var(--surface-hi)));font-size:38px;cursor:pointer;margin:10px auto 4px;display:block;box-shadow:var(--shadow)}
.pe-hear:active{transform:scale(.93)}
.pe-opts{display:grid;gap:10px;grid-template-columns:repeat(var(--n,2),minmax(0,1fr));margin-top:12px}
.pe-opt{min-height:64px;padding:10px 6px;font:inherit;font-size:clamp(19px,5.6vw,25px);font-weight:800;border-radius:var(--r-lg);border:2px solid var(--stroke);background:var(--surface-hi);color:var(--ink);cursor:pointer;overflow-wrap:anywhere}
.pe-opt:active{transform:scale(.96)}.pe-opt:disabled{cursor:default;color:var(--ink)}
.pe-opt.good{border-color:var(--good);background:color-mix(in oklab,var(--good) 35%,var(--surface-hi))}
.pe-opt.bad{border-color:var(--bad);background:color-mix(in oklab,var(--bad) 30%,var(--surface-hi))}
.pe-word{font-size:clamp(28px,9vw,40px);font-weight:800;color:var(--ink);overflow-wrap:anywhere;line-height:1.25}
.pe-say{display:inline-block;margin:8px 0;padding:6px 14px;border-radius:999px;background:color-mix(in oklab,var(--accent) 16%,transparent);font-weight:700;color:var(--ink)}
.pe-rules{text-align:left;margin-top:12px;padding:12px 14px}.pe-rules summary{cursor:pointer;font-weight:700}
.pe-rules p{margin:8px 0;font-size:14px;color:var(--ink2)}
.pe-miss{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 0;border-top:1px solid var(--stroke);text-align:left}
.pe-miss span{min-width:0;overflow-wrap:anywhere}.pe-miss small{display:block;color:var(--ink3)}
.pe-words span{display:inline-block;margin:2px 4px;font-weight:700;color:var(--bad)}.pe-words span.ok{color:var(--good)}
.pe-mic.rec{background:var(--bad)!important;color:var(--surface-hi)!important}`;
  document.head.appendChild(s);
}

/* ---------- tiến độ: flags.pronEnd = {best:{listen,ends,link}, miss:{id:1}} ---------- */
function P(){ const f=A.state.flags; const p=f.pronEnd=f.pronEnd||{}; p.best=p.best||{}; p.miss=p.miss||{}; return p; }
const ITEM={}; PAIRS.forEach(x=>ITEM[x.id]={mod:"listen",x}); E.forEach(x=>ITEM[x.id]={mod:"ends",x}); LINKS.forEach(x=>ITEM[x.id]={mod:"link",x});
const missIds=()=>Object.keys(P().miss).filter(id=>ITEM[id]);
function mark(id,ok){ const m=P().miss; if(ok) delete m[id]; else m[id]=1; A.save(); }
const sfx=n=>{ try{ window.Fun&&Fun.sfx&&Fun.sfx(n); }catch(e){} };
const mascot=(m,s)=>window.Fun&&Fun.mascot?Fun.mascot(m,s,"float"):"";
const N={listen:12,ends:12,link:8,review:12};

/* ---------- màn hình chính ---------- */
route(/^\/pron-ending$/, ()=>{
  css(); const v=view(), b=P().best, n=missIds().length;
  const row=(h,ic,t,s,score)=>`<a href="#/pron-ending/${h}"><i>${ic}</i><span><b>${t}</b><small>${s}</small></span>${score?`<em>${score}</em>`:""}</a>`;
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot("happy",100)}
  <h1 class="display">Âm cuối & nối âm</h1><p>Hai lỗi người Việt hay gặp nhất: nuốt âm cuối và đọc rời từng từ. Luyện tai trước, rồi luyện miệng.</p></section>
  <div class="pe-menu">${row("listen","👂","Nghe âm cuối",`${PAIRS.length} cặp từ dễ nhầm`,b.listen!=null?b.listen+"/"+N.listen:"")}
  ${row("ends","🐍","Đuôi -s và -ed",`${E.length} từ, chọn đúng cách đọc`,b.ends!=null?b.ends+"/"+N.ends:"")}
  ${row("link","🔗","Nối âm",`${LINKS.length} cụm từ, nghe rồi nói theo`,b.link!=null?b.link+"/"+N.link:"")}
  ${row("review","🔁","Ôn câu sai",n?`${n} mục đang chờ ôn`:"Chưa có mục nào cần ôn",n||"")}</div>`;
});

/* ---------- chọn chế độ từng phần ---------- */
function intro(mod){
  css(); const v=view();
  const back=A.backLink("/pron-ending","Âm cuối & nối âm");
  const chips=list=>`<div class="gm-row" id="peF">${list.map(([k,t],i)=>`<button class="btn sm ${i?"ghost":"primary"}" data-f="${k}">${t}</button>`).join("")}</div>`;
  const cfg={
    listen:["Nghe âm cuối","Bấm 🔊, nghe kỹ phần cuối rồi chọn đúng từ bạn nghe được.",CATS],
    ends:["Đuôi -s và -ed","Nhìn từ, chọn âm mà đuôi của nó được đọc.",[["","Trộn cả hai"],["s","-s / -es"],["ed","-ed"]]],
    link:["Nối âm","Nghe cụm từ, để ý dấu ‿ rồi nói liền một hơi.",[["","Tất cả"],...Object.keys(LT).map(k=>[k,LT[k][0]])]]
  }[mod];
  let f="";
  const rules=mod==="ends"?`<details class="glass pe-rules" open><summary>📘 Quy tắc đọc</summary>
    <p><b>-s / -es</b><br>• /s/ sau /p t k f θ/: stops, cats, books<br>• /z/ sau âm hữu thanh và nguyên âm: dogs, cars, plays<br>• /ɪz/ sau /s z ʃ ʒ tʃ dʒ/: buses, washes, watches, pages</p>
    <p><b>-ed</b><br>• /ɪd/ sau /t d/: wanted, needed<br>• /t/ sau âm vô thanh còn lại /p k f s ʃ tʃ θ/: worked, watched, missed<br>• /d/ sau âm hữu thanh và nguyên âm: played, called, loved</p>
    <p>Mẹo: quy tắc tính theo <b>âm</b> cuối, không theo chữ cái. “laugh” kết thúc bằng /f/ nên laughed đọc /t/.</p></details>`
    : mod==="link"?`<details class="glass pe-rules"><summary>📘 Các kiểu nối âm</summary>${Object.values(LT).map(x=>`<p><b>${x[0]}:</b> ${x[1]}</p>`).join("")}</details>`:"";
  v.innerHTML=`${back}<section class="glass gm-end">${mascot("think",90)}<h1 class="display">${cfg[0]}</h1><p>${cfg[1]}</p>
  <p>${N[mod]} câu mỗi lượt</p>${chips(cfg[2])}<div class="gm-row"><button class="btn primary" id="peGo">Bắt đầu</button></div></section>${rules}`;
  $$("#peF button",v).forEach(b=>b.onclick=()=>{ f=b.dataset.f; $$("#peF button",v).forEach(x=>{x.classList.toggle("primary",x===b);x.classList.toggle("ghost",x!==b);}); });
  $("#peGo",v).onclick=()=>{
    const pool=mod==="listen"?PAIRS.filter(x=>!f||x.c===f) : mod==="ends"?E.filter(x=>!f||(x.ed?"ed":"s")===f) : LINKS.filter(x=>!f||x.t===f);
    play(mod,A.shuffle(pool.slice()).slice(0,N[mod]).map(x=>x.id));
  };
}
route(/^\/pron-ending\/(listen|ends|link)$/, intro);
route(/^\/pron-ending\/review$/, ()=>{
  css(); const v=view(), ids=missIds();
  v.innerHTML=`${A.backLink("/pron-ending","Âm cuối & nối âm")}<section class="glass gm-end">${mascot(ids.length?"think":"cheer",100)}
  <h1 class="display">Ôn câu sai</h1><p>${ids.length?`Bạn có ${ids.length} mục cần ôn. Làm đúng thì mục đó được gỡ khỏi danh sách.`:"Chưa có mục nào cần ôn. Luyện một lượt rồi quay lại nhé."}</p>
  <div class="gm-row">${ids.length?`<button class="btn primary" id="peGo">Ôn ngay</button>`:`<a class="btn primary" href="#/pron-ending">Chọn bài luyện</a>`}</div></section>`;
  const go=$("#peGo",v); if(go) go.onclick=()=>play("review",A.shuffle(missIds()).slice(0,N.review));
});

/* ---------- một lượt chơi ---------- */
function play(mod,ids){
  const v=view(); let r=0, score=0; const missed=[];
  function top(){
    return `${A.backLink(mod==="review"?"/pron-ending":"/pron-ending/"+mod,"Thoát")}<div class="gm-top"><div class="gm-stat"><small>Câu</small><span>${r+1}/${ids.length}</span></div>
    <div class="gm-stat" style="text-align:right"><small>Đúng</small><span id="peS">${score}</span></div></div>
    <div class="gm-bar"><i style="transform:scaleX(${(r+1)/ids.length})"></i></div>`;
  }
  function result(id,ok){ if(ok){score++; $("#peS",v).textContent=score;} else missed.push(id); mark(id,ok); }
  const nextBtn=()=>`<button class="btn primary" id="peNext">${r+1<ids.length?"Tiếp":"Xem kết quả"}</button>`;
  const bindNext=()=>{ $("#peNext",v).onclick=()=>{ r++; r<ids.length?round():end(); window.scrollTo(0,0); }; };
  function round(){
    const id=ids[r], {mod:m,x}=ITEM[id];
    m==="listen"?qListen(id,x):m==="ends"?qEnds(id,x):qLink(id,x);
  }
  function choose(opts,right,cb){
    let done=false;
    $$(".pe-opt",v).forEach(b=>b.onclick=()=>{
      if(done) return; done=true;
      const pick=opts[+b.dataset.k], ok=pick===right;
      $$(".pe-opt",v).forEach(o=>{ o.disabled=true; if(opts[+o.dataset.k]===right) o.classList.add("good"); else if(o===b) o.classList.add("bad"); });
      sfx(ok?"right":"wrong"); cb(ok);
    });
  }
  const optHtml=(opts,label)=>`<div class="pe-opts" style="--n:${opts.length}">${opts.map((o,k)=>`<button class="pe-opt" type="button" data-k="${k}">${esc(label(o))}</button>`).join("")}</div>`;
  function qListen(id,p){
    const target=Math.random()<.5?p.a:p.b, opts=[p.a,p.b];
    v.innerHTML=`${top()}<section class="glass gm-end"><p>Bạn nghe được từ nào?</p>
    <button class="pe-hear" id="peH" type="button" aria-label="Nghe">🔊</button><button class="btn sm ghost" id="peSlow" type="button">🐢 Nghe chậm</button></section>
    ${optHtml(opts,o=>o)}<div id="peFb"></div>`;
    $("#peH",v).onclick=()=>Speech.speak(target);
    $("#peSlow",v).onclick=()=>Speech.speak(target,{slow:true});
    choose(opts,target,ok=>{
      result(id,ok);
      $("#peFb",v).innerHTML=`<div class="st-fb"><b>${ok?"Đúng rồi!":"Chưa đúng."}</b> Từ vừa phát là <b>${esc(target)}</b>.<br>👄 ${esc(TIPS[p.t])}</div>
      <div class="gm-row">${opts.map((o,k)=>`<button class="btn sm" type="button" data-say="${k}">🔊 ${esc(o)}</button>`).join("")}</div><div class="gm-row">${nextBtn()}</div>`;
      $$("[data-say]",v).forEach(b=>b.onclick=()=>Speech.speak(opts[+b.dataset.say]));
      bindNext();
    });
    A.later(()=>Speech.speak(target),350);
  }
  function qEnds(id,x){
    const opts=x.ed?["t","d","ɪd"]:["s","z","ɪz"];
    v.innerHTML=`${top()}<section class="glass gm-end"><p>Đuôi <b>${x.ed?"-ed":"-s / -es"}</b> trong từ này đọc thế nào?</p>
    <div class="pe-word">${esc(x.w)}</div><p>${esc(x.m)}</p></section>${optHtml(opts,o=>"/"+o+"/")}<div id="peFb"></div>`;
    choose(opts,x.k,ok=>{
      result(id,ok);
      $("#peFb",v).innerHTML=`<div class="st-fb"><b>${ok?"Đúng rồi!":"Chưa đúng, đáp án là /"+x.k+"/."}</b><br>${esc(x.why)}<br>👄 ${esc(TIPS["+"+(x.k==="ɪd"?"id":x.k==="ɪz"?"iz":x.k)])}</div>
      <div class="gm-row"><button class="btn sm" id="peH" type="button">🔊 Nghe lại</button>${nextBtn()}</div>`;
      $("#peH",v).onclick=()=>Speech.speak(x.w); bindNext();
      A.later(()=>Speech.speak(x.w),250);
    });
  }
  function qLink(id,x){
    const gen=A._gen, mine=r; let h=null, best=null, audio=null;
    const alive=()=>A._gen===gen&&r===mine&&$("#peRes",v);
    v.innerHTML=`${top()}<section class="glass gm-end"><p style="font-weight:800;font-size:12px;letter-spacing:.06em;color:var(--accent)">${esc(LT[x.t][0]).toUpperCase()}</p>
    <div class="pe-word">${esc(x.mk)}</div><div class="pe-say">🗣️ ${esc(x.say)}</div><p>${esc(x.m)}</p><p style="font-size:13px">${esc(LT[x.t][1])}</p>
    <div class="gm-row"><button class="btn" id="peH" type="button">🔊 Nghe</button><button class="btn" id="peSlow" type="button">🐢 Chậm</button></div>
    <div class="gm-row">${Speech.srOK||Speech.recOK?`<button class="btn primary pe-mic" id="peR" type="button">🎙️ Nói</button>`:""}<button class="btn ghost" id="peSkip" type="button">Bỏ qua</button></div></section>
    <div id="peRes"></div><div class="gm-row" id="peNx"></div>`;
    $("#peH",v).onclick=()=>Speech.speak(x.w);
    $("#peSlow",v).onclick=()=>Speech.speak(x.w,{slow:true});
    const finish=()=>{ if(h){try{h.stop();}catch(e){}} result(id,best!=null&&best>=70); r++; r<ids.length?round():end(); window.scrollTo(0,0); };
    const scored=s=>{ best=Math.max(best||0,s); $("#peSkip",v).style.display="none";
      $("#peNx",v).innerHTML=nextBtn(); $("#peNext",v).onclick=finish; };
    $("#peSkip",v).onclick=finish;
    const self=note=>{
      $("#peRes",v).innerHTML=`<div class="st-fb">${note}${audio?`<div class="gm-row"><button class="btn sm" id="peMine" type="button">▶️ Giọng tôi</button></div>`:""}
      <div class="gm-row"><button class="btn sm good" type="button" data-self="85">Đã nối được</button><button class="btn sm" type="button" data-self="40">Chưa nối được</button></div></div>`;
      const m=$("#peMine",v); if(m) m.onclick=()=>new Audio(audio).play();
      $$("[data-self]",v).forEach(b=>b.onclick=()=>{ scored(+b.dataset.self); $$("[data-self]",v).forEach(o=>o.disabled=true); });
    };
    const mic=$("#peR",v);
    if(!mic){ self("Máy này không ghi âm được. Nghe mẫu, nói theo rồi tự đánh giá."); return; }
    const idle=()=>{ mic.classList.remove("rec"); mic.textContent="🎙️ Nói lại"; };
    mic.onclick=async()=>{
      if(h){ try{h.stop();}catch(e){} return; }
      try{Speech.stop();}catch(e){}
      try{ h=Speech.listen({}); }catch(e){ h=null; }
      if(!h||!h.promise){ h=null; self("Chưa dùng được micro. Nói theo mẫu rồi tự đánh giá nhé."); return; }
      mic.classList.add("rec"); mic.textContent="⏺ Đang nghe… (bấm để dừng)";
      const hh=h, stop=()=>{ try{hh.stop();}catch(e){} };
      window.addEventListener("hashchange",stop,{once:true});
      A.later(()=>{ if(h===hh) stop(); },6000);
      let res=null; try{ res=await hh.promise; }catch(e){}
      window.removeEventListener("hashchange",stop);
      if(!alive()||h!==hh) return; h=null; idle(); res=res||{alts:[]};
      audio=res.audioURL||null;
      if(res.error==="not-allowed"||res.micError==="NotAllowedError"){ self("Bạn chưa cho phép dùng micro. Hãy cho phép trong cài đặt trình duyệt, hoặc tự đánh giá."); return; }
      if(!Speech.srOK){ self("Trình duyệt này chưa nhận dạng được giọng nói. Nghe lại giọng bạn và so với mẫu."); return; }
      let sc; try{ sc=Speech.score(x.w,res)||{heard:"",total:0,perWord:[]}; }catch(e){ sc={heard:"",total:0,perWord:[]}; }
      if(!sc.heard){ self("Máy chưa nghe rõ. Bấm nói lại, hoặc tự đánh giá."); return; }
      sfx(sc.total>=70?"right":"wrong"); scored(sc.total);
      $("#peRes",v).innerHTML=`<div class="st-fb"><b>${sc.total}/100</b> · ${sc.total>=85?"Rất mượt!":sc.total>=70?"Đạt. Thử nói liền hơn nữa.":"Nghe lại mẫu chậm rồi thử lần nữa."}
      <div class="pe-words">${(sc.perWord||[]).map(p=>`<span class="${p.s==="ok"?"ok":""}">${esc(p.w)}</span>`).join("")}</div>Máy nghe được: “${esc(sc.heard)}”</div>`;
    };
    A.later(()=>{ if(!h) Speech.speak(x.w); },350);
  }
  function end(){
    const p=P(), n=ids.length;
    const nb=mod!=="review"&&score>(p.best[mod]||0);
    if(mod!=="review"&&(p.best[mod]==null||score>p.best[mod])) p.best[mod]=score;
    const xp=score?3+score:1; A.addXP(xp); A.save(); sfx("level"); if(score===n) A.confetti&&A.confetti();
    const pct=score/n, name=id=>{ const {mod:m,x}=ITEM[id]; return m==="listen"?[x.a+" / "+x.b,x.a+". "+x.b,TIPS[x.t]] : m==="ends"?[x.w+"  /"+x.k+"/",x.w,x.why] : [x.mk,x.w,x.say]; };
    v.innerHTML=`${A.backLink("/pron-ending","Âm cuối & nối âm")}<section class="glass gm-end">${mascot(pct>=.8?"cheer":pct>=.5?"happy":"think",110)}
    <div class="big">${score}/${n}</div><p>${pct>=.8?"Tai và miệng đang rất tốt.":pct>=.5?"Khá ổn. Xem lại mấy mục dưới đây.":"Chưa sao. Nghe chậm từng mục rồi làm lại."}${nb?" Kỷ lục mới!":""}</p><p>+${xp} XP</p>
    ${missed.length?`<div style="margin-top:10px"><p><b>Cần ôn lại</b></p>${missed.map((id,k)=>{const [t,,s]=name(id);return `<div class="pe-miss"><span><b>${esc(t)}</b><small>${esc(s)}</small></span><button class="btn sm ghost" type="button" data-say="${k}" aria-label="Nghe">🔊</button></div>`;}).join("")}</div>`:`<p>Không sai mục nào!</p>`}
    <div class="gm-row">${missIds().length?`<a class="btn primary" href="#/pron-ending/review" id="peRv">Ôn câu sai</a>`:""}<button class="btn" id="peAgain" type="button">Lượt mới</button><a class="btn ghost" href="#/pron-ending">Xong</a></div></section>`;
    $$("[data-say]",v).forEach(b=>b.onclick=async()=>{ const id=missed[+b.dataset.say], {mod:m,x}=ITEM[id];
      if(m==="listen"){ const g=A._gen; await Speech.speak(x.a); if(A._gen===g) A.later(()=>Speech.speak(x.b),350); } else Speech.speak(x.w); });
    const rv=$("#peRv",v); if(rv) rv.onclick=e=>{ if(location.hash==="#/pron-ending/review"){ e.preventDefault(); A.render(); } };
    $("#peAgain",v).onclick=()=>A.render();
  }
  round();
}
})();
