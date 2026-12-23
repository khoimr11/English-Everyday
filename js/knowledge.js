/* Cacao English — knowledge pages: connected speech, 12 tenses, word formation, knowledge map */
(function(){
const A=window.App, {route,view,$,$$,esc}=A;
const sayBtn=(t,label)=>`<button class="kn-say" data-s="${esc(t)}">🔊 ${esc(label||t)}</button>`;
const bindSay=v=>$$(".kn-say",v).forEach(b=>b.onclick=()=>Speech.speak(b.dataset.s));

/* ---------- Connected speech ---------- */
const CS=[
 ["Nối phụ âm với nguyên âm","Khi từ trước kết thúc bằng phụ âm và từ sau bắt đầu bằng nguyên âm, hai âm dính vào nhau như một từ.",[["turn it off","tur-ni-toff"],["pick it up","pi-ki-tup"],["an apple","a-napple"],["look at it","loo-ka-tit"]]],
 ["Rút gọn trong văn nói","Người bản xứ nói nhanh nên gộp từ. Nghe hiểu được là quan trọng, nhưng khi viết trang trọng vẫn viết đầy đủ.",[["I'm going to call you.","gonna"],["I want to go home.","wanna"],["I've got to leave now.","gotta"],["Do you want to eat?","d'you wanna"],["Let me see.","lemme"],["Give me a minute.","gimme"]]],
 ["Dạng yếu của từ nhỏ","Các từ chức năng như to, for, and, of, can thường đọc rất nhẹ với âm /ə/.",[["a cup of tea","cuppa tea"],["fish and chips","fish 'n' chips"],["I can swim.","I k'n swim"],["It's for you.","f'r you"]]],
 ["Âm cuối bị nuốt","Âm /t/ và /d/ ở giữa hai phụ âm thường gần như biến mất.",[["next week","nex week"],["last night","las night"],["I don't know.","I dunno"],["just now","jus now"]]],
 ["T kiểu Mỹ","Giữa hai nguyên âm, /t/ của người Mỹ đọc nhẹ như /d/ nhanh.",[["water","wader"],["better","bedder"],["a lot of","a lodda"],["get it","geddit"]]]
];
route(/^\/speech-flow$/, ()=>{ const v=view();
  v.innerHTML=`${A.backLink("/grammar","Ngữ pháp")}<section class="reveal"><div class="eyebrow">Phát âm nâng cao</div><h1 class="display kn-h">Nối âm & nói nhanh như người bản xứ</h1><p class="sub">Vì sao nghe phim khó hiểu dù biết hết từ? Vì người bản xứ nối âm, nuốt âm và rút gọn. Học 5 quy luật này là nghe ra ngay.</p></section>
  ${CS.map(([t,d,ex],k)=>`<section class="kn-card reveal"><h2><span class="kn-n">${k+1}</span>${esc(t)}</h2><p>${esc(d)}</p><div class="kn-ex">${ex.map(([en,how])=>`<div class="kn-row">${sayBtn(en)}<span class="kn-how">nghe như: <b>${esc(how)}</b></span></div>`).join("")}</div></section>`).join("")}`;
  bindSay(v); });

/* ---------- 12 tenses ---------- */
const TN=[
 ["Hiện tại đơn","Present simple","S + V(s/es)","Thói quen, sự thật","I work from home on Fridays.","now","dots"],
 ["Hiện tại tiếp diễn","Present continuous","S + am/is/are + V-ing","Đang xảy ra lúc nói","I am writing an email right now.","now","bar"],
 ["Hiện tại hoàn thành","Present perfect","S + have/has + V3","Đã xảy ra, còn liên quan tới bây giờ","I have finished the report.","past-now","arrow"],
 ["Hiện tại hoàn thành tiếp diễn","Present perfect continuous","S + have/has been + V-ing","Bắt đầu trong quá khứ, vẫn đang tiếp tục","I have been learning English for two years.","past-now","bar"],
 ["Quá khứ đơn","Past simple","S + V2/ed","Việc đã xong trong quá khứ","I visited Japan last year.","past","dot"],
 ["Quá khứ tiếp diễn","Past continuous","S + was/were + V-ing","Đang xảy ra tại một lúc trong quá khứ","I was cooking when you called.","past","bar"],
 ["Quá khứ hoàn thành","Past perfect","S + had + V3","Xảy ra trước một việc khác trong quá khứ","The train had left when we arrived.","past","arrow"],
 ["Quá khứ hoàn thành tiếp diễn","Past perfect continuous","S + had been + V-ing","Kéo dài tới một mốc trong quá khứ","She had been waiting for an hour.","past","bar"],
 ["Tương lai đơn","Future simple","S + will + V","Quyết định tức thì, dự đoán, lời hứa","I will call you tomorrow.","future","dot"],
 ["Tương lai tiếp diễn","Future continuous","S + will be + V-ing","Sẽ đang xảy ra tại một lúc trong tương lai","This time tomorrow, I will be flying to Seoul.","future","bar"],
 ["Tương lai hoàn thành","Future perfect","S + will have + V3","Sẽ xong trước một mốc tương lai","I will have finished the project by Friday.","future","arrow"],
 ["Tương lai hoàn thành tiếp diễn","Future perfect continuous","S + will have been + V-ing","Kéo dài tới một mốc tương lai","By June, I will have been working here for five years.","future","bar"]
];
window.KN_TEXT=[...CS.flatMap(x=>x[2].map(e=>e[0])),...TN.map(t=>t[4])];
function tl(span,shape){ const X={past:[30,110],now:[150,150],"past-now":[40,150],future:[190,270]}[span]; const [a,b]=X;
  const mark=shape==="dots"?[60,110,160,210,260].map(x=>`<circle cx="${x}" cy="30" r="5" fill="var(--c)"/>`).join(""):shape==="dot"?`<circle cx="${a+(b-a)/2}" cy="30" r="8" fill="var(--c)"/>`:shape==="arrow"?`<path d="M${a} 30 L${b-6} 30" stroke="var(--c)" stroke-width="5" stroke-linecap="round"/><path d="M${b-12} 22 L${b} 30 L${b-12} 38" fill="none" stroke="var(--c)" stroke-width="4" stroke-linecap="round"/>`:`<rect x="${a}" y="22" width="${Math.max(16,b-a)}" height="16" rx="8" fill="var(--c)" opacity=".85"/>`;
  return `<svg viewBox="0 0 300 56" class="kn-tl"><line x1="10" y1="30" x2="290" y2="30" stroke="currentColor" stroke-opacity=".25" stroke-width="3"/><line x1="150" y1="12" x2="150" y2="48" stroke="#C2566E" stroke-width="3" stroke-dasharray="4 3"/><text x="150" y="10" text-anchor="middle" font-size="10" fill="#C2566E" font-weight="700">BÂY GIỜ</text><text x="14" y="54" font-size="9" fill="currentColor" opacity=".55">quá khứ</text><text x="286" y="54" text-anchor="end" font-size="9" fill="currentColor" opacity=".55">tương lai</text>${mark}</svg>`; }
route(/^\/tenses$/, ()=>{ const v=view(); const C={0:"#6E8F5E",4:"#C4873F",8:"#5B7FA6"};
  v.innerHTML=`${A.backLink("/grammar","Ngữ pháp")}<section class="reveal"><div class="eyebrow">Ngữ pháp · tổng quan</div><h1 class="display kn-h">12 thì trên một trục thời gian</h1><p class="sub">Mỗi thì có công thức, cách dùng, sơ đồ thời gian và câu mẫu có giọng đọc. Học theo hàng: Hiện tại, Quá khứ, Tương lai.</p></section>
  <div class="kn-grid">${TN.map((t,k)=>`<section class="kn-card kn-t reveal" style="--c:${C[Math.floor(k/4)*4]}"><small>${esc(t[1])}</small><h3>${esc(t[0])}</h3><code>${esc(t[2])}</code>${tl(t[5],t[6])}<p>${esc(t[3])}</p>${sayBtn(t[4])}</section>`).join("")}</div>`;
  bindSay(v); });

/* ---------- Word formation ---------- */
const WF=[
 ["un-","không, ngược lại","happy → unhappy","tiền tố",["unhappy","unusual","unfair","unlock"]],
 ["dis-","không, ngược lại","agree → disagree","tiền tố",["disagree","dislike","disappear","dishonest"]],
 ["re-","làm lại","write → rewrite","tiền tố",["rewrite","restart","rebuild","reuse"]],
 ["over-","quá mức","work → overwork","tiền tố",["overwork","oversleep","overpriced","overcooked"]],
 ["mis-","sai","understand → misunderstand","tiền tố",["misunderstand","misspell","mislead","misplace"]],
 ["-tion / -sion","danh từ chỉ hành động","decide → decision","hậu tố → danh từ",["decision","information","education","discussion"]],
 ["-ment","danh từ","develop → development","hậu tố → danh từ",["development","payment","agreement","management"]],
 ["-er / -or","người làm việc gì","teach → teacher","hậu tố → danh từ",["teacher","driver","actor","visitor"]],
 ["-ness","danh từ chỉ tính chất","kind → kindness","hậu tố → danh từ",["kindness","happiness","darkness","weakness"]],
 ["-ful","đầy, có nhiều","help → helpful","hậu tố → tính từ",["helpful","careful","beautiful","useful"]],
 ["-less","không có","care → careless","hậu tố → tính từ",["careless","useless","homeless","endless"]],
 ["-able / -ible","có thể","read → readable","hậu tố → tính từ",["readable","comfortable","possible","available"]],
 ["-ous","có tính chất","danger → dangerous","hậu tố → tính từ",["dangerous","famous","nervous","delicious"]],
 ["-ly","trạng từ: một cách…","quick → quickly","hậu tố → trạng từ",["quickly","slowly","carefully","easily"]],
 ["-ize / -ise","biến thành, làm cho","modern → modernize","hậu tố → động từ",["modernize","organize","realize","apologize"]]
];
route(/^\/word-formation$/, ()=>{ const v=view();
  v.innerHTML=`${A.backLink("/grammar","Ngữ pháp")}<section class="reveal"><div class="eyebrow">Từ vựng · cấu tạo từ</div><h1 class="display kn-h">Biết 1 từ, đoán được 5 từ</h1><p class="sub">Thêm tiền tố hoặc hậu tố vào từ gốc là ra từ mới. Nắm 15 mảnh ghép này, gặp từ lạ cũng đoán được nghĩa và từ loại.</p>
  <a class="sh-cta" href="#/word-formation/quiz" style="background:linear-gradient(120deg,#5E8A5A,#2F6F6A)">🧩 <b>Ghép từ 10 câu</b><span>Chọn tiền tố hoặc hậu tố đúng</span></a></section>
  <div class="kn-grid">${WF.map(w=>`<section class="kn-card reveal"><small>${esc(w[3])}</small><h3>${esc(w[0])} <span class="kn-m">${esc(w[1])}</span></h3><p class="kn-how">${esc(w[2])}</p><div class="row wrap" style="gap:6px">${w[4].map(x=>sayBtn(x)).join("")}</div></section>`).join("")}</div>`;
  bindSay(v); });
route(/^\/word-formation\/quiz$/, ()=>{ const v=view(); const items=WF.flatMap(w=>w[4].slice(0,3).map(x=>({w:x,a:w[0],m:w[1]}))); const qs=A.shuffle(items).slice(0,10); let i=0, ok=0;
  const show=()=>{ if(i>=qs.length){ A.addXP(8+ok); A.save(); Fun.sfx("level"); v.innerHTML=`<div class="ls-end">${Fun.mascot(ok>=8?"cheer":"happy",120,"bounce")}<h1 class="display">${ok}/10 đúng</h1><div class="row wrap" style="justify-content:center;gap:8px;margin-top:14px"><a class="btn primary lg" href="#/word-formation/quiz">Lượt nữa</a><a class="btn lg" href="#/word-formation">Xem bảng</a></div></div>`; return; }
    const q=qs[i]; const opts=A.shuffle(A.shuffle(WF.map(w=>w[0]).filter(x=>x!==q.a)).slice(0,3).concat([q.a]));
    v.innerHTML=`${A.backLink("/word-formation","Cấu tạo từ")}<div class="sh"><div class="eyebrow" style="text-align:center">${i+1}/10 · Từ này ghép bằng mảnh nào?</div><div class="sh-card"><p class="sh-en" style="font-size:34px">${esc(q.w)}</p></div><div class="ls-opts">${opts.map(o=>`<button class="ls-opt" data-k="${esc(o)}">${esc(o)}</button>`).join("")}</div></div>`;
    Speech.speak(q.w);
    $$(".ls-opt",v).forEach(b=>b.onclick=()=>{ const good=b.dataset.k===q.a; if(good) ok++; Fun.sfx(good?"right":"wrong"); $$(".ls-opt",v).forEach(y=>{ y.disabled=true; if(y.dataset.k===q.a) y.classList.add("right"); else if(y===b) y.classList.add("wrong"); }); A.toast(`${q.a}: ${q.m}`); App.later(()=>{ i++; show(); },1500); }); };
  show(); });

/* ---------- Knowledge map ---------- */
route(/^\/knowledge$/, ()=>{ const v=view(); const f=A.state.flags||{};
  const G=[
   ["Từ vựng",[["#/mindmap","Thế giới từ vựng","5.072 từ · 144 chủ đề"],["#/words","Từ điển","tra mọi từ"],["#/smart","Ôn tập thông minh","từ sắp quên"],["#/phrases","Cụm động từ & kết hợp từ","110 cụm"],["#/word-formation","Cấu tạo từ","15 tiền tố, hậu tố"]]],
   ["Ngữ pháp",[["#/tenses","12 thì","trục thời gian"],["#/grammar","86 chủ điểm A1 → C1","có bài luyện"],["#/irregular","Động từ bất quy tắc","134 động từ"],["#/mistakes","80 lỗi hay mắc","câu sai → câu đúng"],["#/prepositions","Giới từ in/on/at","mẹo tam giác"],["#/grammar/wordclass","Từ loại","danh, động, tính, trạng"]]],
   ["Phát âm",[["#/clinic","Phòng khám phát âm","10 lỗi người Việt"],["#/grammar/endings","Đuôi -s / -ed","/s/ /z/ /ɪz/ · /t/ /d/ /ɪd/"],["#/speech-flow","Nối âm & nói nhanh","gonna, wanna, nối âm"],["#/sounds","44 âm IPA","bảng âm"]]],
   ["Nghe",[["#/podcast","Nghe như podcast","681 bài"],["#/numbers","Số, giá, giờ","120 câu"],["#/dictation","Nghe chép chính tả",""]]],
   ["Nói",[["#/chat","Trò chuyện với Cacao","45 tình huống"],["#/reflex","Phản xạ nói","6 giây"],["#/ielts","IELTS Speaking","Part 1 & 2"],["#/patterns","40 mẫu câu","nói tự nhiên"],["#/travel-kit","Câu sinh tồn du lịch","60 câu"]]],
   ["Đọc & viết",[["#/library","Thư viện đọc","681 bài"],["#/translate","Dịch câu Việt → Anh","340 câu"],["#/emails","Mẫu email công việc","15 mẫu"],["#/write","Luyện viết",""]]]];
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="reveal"><div class="eyebrow">Bản đồ kiến thức</div><h1 class="display kn-h">Mọi thứ Cacao dạy, trên một trang</h1><p class="sub">Từ cơ bản đến nâng cao, chia theo kỹ năng. Chọn mục bạn đang yếu nhất để bắt đầu.</p></section>
  <a class="sh-cta reveal" href="#/plan30" style="background:linear-gradient(120deg,#B8654A,#8B5CA8)">📅 <b>Lộ trình 30 ngày tiếng Anh công sở</b><span>Mỗi ngày 2 việc, 15–20 phút</span></a>
  ${G.map(([g,it])=>`<section class="kn-card reveal"><h2>${esc(g)}</h2><div class="kn-mods">${it.map(([h,n,s])=>`<a class="kn-mod" href="${h}"><b>${esc(n)}</b>${s?`<small>${esc(s)}</small>`:""}</a>`).join("")}</div></section>`).join("")}`; });
})();

/* 30-day starter plan for office workers */
(function(){
const A=window.App, {route,view,$,$$,esc}=A;
const P=[
 ["Làm quen",[["#/test","Đo trình độ 4 kỹ năng"],["#/clinic/th","Phát âm: âm TH"]]],
 ["Chào hỏi",[["#/mindmap/me/hacknao","Hack não: Bản thân"],["#/chat/meet","Hội thoại: Làm quen"]]],
 ["Số & giờ",[["#/numbers","Nghe số, giá, giờ"],["#/grammar/to-be","Ngữ pháp: to be"]]],
 ["Công việc của tôi",[["#/mindmap/w/work","Vùng Công sở: chủ đề đầu"],["#/patterns","10 mẫu câu đầu tiên"]]],
 ["Thì hiện tại",[["#/tenses","12 thì: xem tổng quan"],["#/grammar/present-simple/practice","Luyện hiện tại đơn"]]],
 ["Âm cuối",[["#/clinic/s","Phát âm: S cuối"],["#/grammar/endings/s","Luyện đọc -s/-es"]]],
 ["Ôn tuần 1",[["#/smart","Ôn tập thông minh"],["#/reflex","Phản xạ nói"]]],
 ["Email đầu tiên",[["#/emails","Mẫu email: Cảm ơn, Xác nhận họp"],["#/translate/A2","Dịch câu A2"]]],
 ["Gọi điện",[["#/chat/call_supplier","Hội thoại: Gọi nhà cung cấp"],["#/phrases","Cụm động từ: call back, follow up"]]],
 ["Quá khứ",[["#/irregular","Động từ bất quy tắc"],["#/grammar/past-simple/practice","Luyện quá khứ đơn"]]],
 ["Đuôi -ed",[["#/clinic/ed","Phát âm: đuôi -ed"],["#/grammar/endings/ed","Luyện đọc -ed"]]],
 ["Họp",[["#/chat/project_update","Hội thoại: Báo cáo tiến độ"],["#/patterns","Mẫu câu: nêu ý kiến"]]],
 ["Lỗi hay mắc",[["#/mistakes","80 lỗi người Việt"],["#/mistakes/quiz","Bắt lỗi 10 câu"]]],
 ["Ôn tuần 2",[["#/smart","Ôn tập thông minh"],["#/shadow/w3_work","Shadowing: bài công sở"]]],
 ["Giới từ",[["#/prepositions","in · on · at"],["#/prepositions/quiz","Kiểm tra 12 câu"]]],
 ["Khách hàng",[["#/chat/complaint","Hội thoại: Khách phàn nàn"],["#/emails","Mẫu email: Trả lời phàn nàn"]]],
 ["Hiện tại hoàn thành",[["#/grammar/present-perfect","Bài học"],["#/grammar/present-perfect/practice","Luyện tập"]]],
 ["Nghe chủ động",[["#/podcast/B1","Podcast B1"],["#/speech-flow","Nối âm & nói nhanh"]]],
 ["Kinh doanh",[["#/mindmap/w/business","Vùng Kinh doanh"],["#/word-formation","Cấu tạo từ"]]],
 ["Đàm phán",[["#/chat/negotiate_price","Hội thoại: Đàm phán giá"],["#/grammar/cond-1","Câu điều kiện loại 1"]]],
 ["Ôn tuần 3",[["#/smart","Ôn tập thông minh"],["#/reflex/work","Phản xạ nói: Công sở"]]],
 ["Bị động",[["#/grammar/passive-basic","Câu bị động"],["#/translate/B1","Dịch câu B1"]]],
 ["Âm khó",[["#/clinic/ln","Phát âm: L và N"],["#/clinic/stress","Trọng âm từ"]]],
 ["Thuyết trình",[["#/ielts/p2/0","Nói 2 phút có chuẩn bị"],["#/patterns","Mẫu câu: kể chuyện"]]],
 ["Đọc hiểu",[["#/read/w3_business","Bài đọc: Video shopping"],["#/read/w4_business","Bài đọc: Đàm phán"]]],
 ["Từ nối",[["#/grammar/linking-words","Từ nối"],["#/emails","Mẫu email: Báo trễ deadline"]]],
 ["Phỏng vấn",[["#/chat/job_interview","Hội thoại: Phỏng vấn"],["#/ielts/p1/0","IELTS Part 1: Công việc"]]],
 ["Ôn tuần 4",[["#/smart","Ôn tập thông minh"],["#/mindmap/w/work/quiz","Ôn tập vùng Công sở"]]],
 ["Tổng duyệt",[["#/mistakes/quiz","Bắt lỗi"],["#/irregular/quiz","Động từ bất quy tắc"]]],
 ["Về đích",[["#/test","Đo lại trình độ"],["#/recap","Xem tổng kết"]]]
];
A.plan30Card=function(){ const st=A.state; if(!((st.profile.goals||[]).includes("work"))) return ""; const f=st.flags.p30||{}; const i=P.findIndex((_,k)=>!f[k]); if(i<0) return ""; const [t,it]=P[i];
  return `<section class="kn-card reveal p30-today"><div class="row between"><small>📅 Lộ trình 30 ngày · Ngày ${i+1}</small><a class="small" href="#/plan30">Xem cả lộ trình</a></div><h3 style="margin:4px 0 8px">${esc(t)}</h3><div class="row wrap" style="gap:6px">${it.map(([h,l])=>`<a class="chip" href="${h}">${esc(l)}</a>`).join("")}<button class="chip on" onclick="(App.state.flags.p30=App.state.flags.p30||{})[${i}]=App.ymd();App.addXP(5);App.save();App.render()">✓ Xong ngày ${i+1}</button></div></section>`; };
route(/^\/plan30$/, ()=>{ const v=view(); const f=A.state.flags; f.p30=f.p30||{}; const n=Object.keys(f.p30).length;
  const cur=P.findIndex((_,i)=>!f.p30[i]);
  v.innerHTML=`${A.backLink("/knowledge","Bản đồ kiến thức")}<section class="reveal"><div class="eyebrow">Lộ trình 30 ngày · ${n}/30</div><h1 class="display kn-h">30 ngày tiếng Anh công sở</h1><p class="sub">Mỗi ngày 2 việc, khoảng 15–20 phút. Làm xong thì tích vào ô của ngày đó.</p><div class="hf-bar"><i style="width:${n/30*100}%;background:#B8654A"></i></div></section>
   <div class="p30">${P.map(([t,it],i)=>`<div class="p30-d ${f.p30[i]?"done":""} ${i===cur?"cur":""}"><button class="p30-c" data-i="${i}">${f.p30[i]?"✓":i+1}</button><div><b>Ngày ${i+1} · ${esc(t)}</b><div class="row wrap" style="gap:6px;margin-top:6px">${it.map(([h,l])=>`<a class="chip" href="${h}">${esc(l)}</a>`).join("")}</div></div></div>`).join("")}</div>`;
  const c=v.querySelector(".p30-d.cur"); if(c) setTimeout(()=>c.scrollIntoView({block:"center",behavior:"smooth"}),400);
  $$(".p30-c",v).forEach(b=>b.onclick=()=>{ const i=+b.dataset.i; if(f.p30[i]) delete f.p30[i]; else { f.p30[i]=A.ymd?A.ymd():1; A.addXP(5); Fun.sfx("right"); } A.save(); A.go("/plan30"); }); });
})();

/* What's new */
(function(){
const A=window.App, {route,view,esc}=A;
const N=[["16/12/2026",[
 ["✨","Thẻ Có gì mới","Vuốt xem nhanh 7 tính năng vừa thêm và bấm Thử ngay để vào học luôn"],["📗","1400 từ cốt lõi A1→B2","Bộ từ thông dụng nhất chia theo cấp độ và 30 chủ đề. Mỗi lượt học 10 từ bằng thẻ lật có câu ví dụ để nghe, rồi làm bài kiểm tra 3 kiểu. Từ chưa nhớ tự vào phần Ôn tập"],["🎬","Ngữ pháp hoạt hình","8 bài giảng có Cacao chuyển động: in/on/at chỉ nơi chốn và thời gian, hiện tại hoàn thành và quá khứ đơn trên trục thời gian, so sánh hơn và nhất, danh từ đếm được và không đếm được, câu bị động, giới từ chỉ chuyển động. Có quiz cuối mỗi bài"],["🏃","Game Cacao chạy đua","Cacao chạy qua phố Hà Nội, London về đêm và bãi biển. Chạm để đổi làn, nhặt đúng danh từ, động từ, tính từ hoặc nghĩa của từ, né từ sai. Càng chạy càng nhanh"],["🟩","Game Đoán chữ Cacao","Kiểu Wordle: mỗi ngày một từ 5 chữ cái, 6 lượt đoán, ô đổi màu xanh/vàng/xám. Đoán xong có nghĩa tiếng Việt, câu ví dụ để nghe, nút thêm vào Ôn tập, chuỗi ngày và nút chia sẻ"],["🇬🇧","Truyện mới: Cacao ở London","5 chương: qua cửa nhập cảnh ở Heathrow, nhận phòng hostel, lạc đường ở Camden, phỏng vấn ở quán cà phê Soho và đêm cuối bên sông Thames. Chọn câu trả lời, nghe, nói và đọc biển báo để đi tiếp"],["🎧","Nghe ý chính","36 đoạn nghe ngắn A2–B2: lời nhắn thoại, thông báo sân bay, bản tin thời tiết, quảng cáo, cập nhật trong cuộc họp. Mỗi đoạn có câu hỏi ý chính và chi tiết, xem lời thoại kèm bản dịch, nghe từng câu"],["📐","Thêm 16 chủ điểm ngữ pháp (86 bài)","Trạng từ tần suất, câu mệnh lệnh, too/enough, so/such, must/might/can't để suy đoán, phrasal verb tách được, câu hỏi gián tiếp, động từ trạng thái, have/get something done, would rather/had better. Mỗi bài có công thức, ví dụ, lỗi hay mắc và 8 câu luyện"],["👂","Âm cuối & nối âm","Lỗi phát âm số 1 của người Việt: nghe 120 cặp từ dễ nhầm (rice/rise, bet/bed), đọc đúng đuôi -s/-ed và nói liền 38 cụm như pick it up"],["🔐","Game Thoát khỏi phòng","Cùng Cacao thoát khỏi khách sạn, văn phòng và bảo tàng lúc nửa đêm: đọc biển báo, nghe lời nhắn, giải đố tiếng Anh để ghép mã mở cửa"],["🧩","Cụm từ đi kèm (Collocation Lab)","164 cụm từ tự nhiên theo 8 nhóm: make hay do, take/have/get, họp và email, tiền bạc, du lịch. Mỗi cụm có ví dụ để nghe, câu sai người Việt hay nói, quiz 3 kiểu và nút thêm vào Ôn tập"],["⏱️","Game Chọn thì nhanh","60 giây chọn đúng thì theo dấu hiệu thời gian, trả lời liên tiếp để nhân điểm, cuối game xem lại câu sai kèm lý do. Thêm 10 bài đọc, 10 hội thoại (401 bài, 360 hội thoại)"],["📖","IELTS Reading True / False / Not Given","8 đoạn văn kiểu đề thật, mỗi đoạn 6 câu, có giải thích tiếng Việt cho từng đáp án. Thêm 10 bài đọc, 10 hội thoại (391 bài, 350 hội thoại)"],["💬","Game Xếp lại hội thoại","Chạm các câu chat bị xáo trộn theo đúng thứ tự để ghép lại đoạn hội thoại, nghe từng câu để đoán. Thêm 10 bài đọc, 10 hội thoại (381 bài, 340 hội thoại)"],["✏️","Game Điền từ vào câu","Câu lấy từ các bài đọc, chọn từ còn thiếu theo trình độ A2/B1/B2, nghe lại cả câu. Thêm 10 bài đọc, 10 hội thoại (371 bài, 330 hội thoại)"],["🗣️","Phỏng vấn nói & sửa đáp án đọc hiểu","Trả lời phỏng vấn bằng giọng nói cho 3 vị trí, có nhận xét và câu mẫu. Sửa 68 câu hỏi đọc hiểu bị sai đáp án. Thêm 10 bài đọc, 10 hội thoại"],["🔎","Tìm bài luyện & game Đồng nghĩa – trái nghĩa","Ô tìm kiếm trong Luyện tập, gõ không dấu cũng được. Game 60 giây chọn từ đồng nghĩa, trái nghĩa. Thêm 10 bài đọc, 10 hội thoại"],["🔁","Ôn lại lỗi sai","Gom những từ bạn hay quên thành bài 10 câu: nghĩa, nghe, chính tả. Thêm 10 bài đọc, 10 hội thoại (371 bài, 330 hội thoại)"],["🎤","Nói theo câu công sở & Chứng nhận tuần","60 câu công việc có mẹo nhấn âm, nghe chậm, chấm từng từ. Ảnh chứng nhận tuần có tên bạn để tải về, chia sẻ. Thêm 10 bài đọc, 10 hội thoại"],["🏠","Thẻ gợi ý trên trang chủ","Mở app là thấy ngay việc nên học, bấm ✕ để ẩn trong ngày. Thêm 10 bài đọc, 10 hội thoại (371 bài, 330 hội thoại)"],["🧭","Hôm nay học gì? & Sổ từ của tôi","Cacao gợi ý 3 việc nên làm dựa trên tiến độ của bạn. Sổ từ: tìm, lọc, xoá, xuất CSV, in thẻ từ. Thêm 10 bài đọc, 10 hội thoại"],["🎂","Chương cuối: Cacao 1 năm nhìn lại","Truyện Cacao đi làm đã đủ 10 chương. Hoàn thành hết sẽ có thẻ chúc mừng riêng. Thêm 10 bài đọc, 10 hội thoại (371 bài, 330 hội thoại)"],["🎧","IELTS Listening Part 1 & Thử thách hôm nay","8 bài nghe điền form như đề thật: tên đánh vần, số điện thoại, ngày giờ. Mỗi ngày 12 câu hỗn hợp, giữ chuỗi ngày. Thêm 10 bài đọc, 10 hội thoại"],["🏷️","Truyện chương 9: Cacao xây thương hiệu","Chọn logo, hợp tác KOL, xử lý khủng hoảng trên mạng xã hội, video xin lỗi khách, đêm trao giải. Thêm 10 bài đọc, 10 hội thoại"],["📝","IELTS Writing Task 2 & Trọng âm từ","10 đề Writing có dàn ý, bài mẫu, chấm ước tính band. 165 từ hay nhấn sai trọng âm, có quy tắc. Thêm 10 bài đọc, 10 hội thoại"],["🎪","Truyện chương 8: Cacao đi hội chợ quốc tế","Dựng gian hàng ở Las Vegas, chào hàng, xử lý chê giá, ăn tối với nhà phân phối, chốt hợp đồng. Thêm 10 bài đọc, 10 hội thoại"],["📧","Viết email theo tình huống & game Nghe, đánh vần","12 tình huống email công việc có chấm điểm và email mẫu. Game gõ chính tả 167 từ hay viết sai. Thêm 10 bài đọc, 10 hội thoại"],["🏬","Truyện chương 7: Cacao gọi vốn & mở showroom","Pitch với nhà đầu tư, thương lượng điều khoản, khai trương showroom, trả lời phỏng vấn báo chí. Thêm 10 bài đọc, 10 hội thoại"],["💼","Từ vựng theo ngành & Nhập vai nói","160 thuật ngữ TMĐT, Amazon, máy ảnh, nội thất có phiên âm và ví dụ. Nhập vai nói 4 tình huống công sở, Cacao chấm từng từ. Thêm 10 bài đọc, 10 hội thoại"],["🤝","Truyện chương 6: Cacao tuyển nhân viên đầu tiên","Viết tin tuyển dụng, phỏng vấn, gọi báo trúng tuyển, góp ý cho nhân viên, họp nhóm. Thêm 10 bài đọc, 10 hội thoại"],["👂","Game Cặp âm dễ nhầm & Tổng kết tuần","Phân biệt ship/sheep, light/right, three/tree… kèm mẹo khẩu hình. Trang Tổng kết tuần có biểu đồ 7 ngày và gợi ý tuần tới. Thêm 10 bài đọc, 10 hội thoại"],["🌏","Truyện chương 5: Cacao lên sàn quốc tế","Đưa shop lên Amazon, Etsy: viết tiêu đề sản phẩm, trả lời email khách Mỹ, tờ khai hải quan, gọi đối tác lệch múi giờ. Thêm 10 bài đọc, 10 hội thoại"],["✍️","Chấm đoạn viết & game Nghe số, giá","Dán đoạn tiếng Anh để app bắt lỗi kiểu \"I am agree\", quên -s, quên chia quá khứ. Game 60 giây nghe giá tiền, số điện thoại, giờ, ngày. Thêm 10 bài đọc, 10 hội thoại"],["🛍️","Truyện chương 4: Cacao mở shop riêng","8 cảnh: đặt tên shop, gọi nhà cung cấp, trả lời khách, xử lý review 1 sao, đơn lớn đầu tiên. Thêm 10 bài đọc và 10 hội thoại mới"],["💼","Phỏng vấn xin việc & luyện cụm từ","Cacao phỏng vấn bạn cho 3 vị trí E-commerce, Sales, CSKH; thêm bài luyện nhanh cụm động từ và kết hợp từ"],["📚","681 bài đọc, 640 hội thoại","Thêm 10 bài lịch sử và phát minh kiểu IELTS (giấy, máy in, bức ảnh đầu tiên, xe đạp, mì gói, chữ Quốc ngữ, máy tính đầu tiên, GPS) và 10 hội thoại ở bảo tàng, tiệm đồ cổ, đêm đố vui. Thêm 10 bài về cách tự học tiếng Anh (ôn từ theo lịch giãn cách, shadowing, viết nhật ký, vượt giai đoạn chững lại, 15 phút mỗi ngày) và 10 hội thoại với gia sư, bạn trao đổi ngôn ngữ, câu lạc bộ tiếng Anh. Thêm 10 bài về giải trí và âm nhạc (vì sao mê K-drama, học tiếng Anh qua phụ đề phim, karaoke ở Việt Nam, podcast trên đường đi làm, quán board game) và 10 hội thoại chọn phim, mua vé concert, rủ chơi board game. Thêm 10 bài kỹ năng trưởng nhóm (tuần đầu làm leader, giao việc không ôm việc, họp 1:1, mục tiêu SMART, xử lý mâu thuẫn, xin thêm người) và 10 hội thoại giao việc, phỏng vấn, đón người mới. Thêm 10 bài xử lý sự cố thường ngày (quên chìa khóa, thủng lốp, mất điện, chảo dầu bắt lửa, trẹo chân khi leo núi, cuộc gọi lừa đảo) và 10 hội thoại gọi thợ khóa, báo mất đồ, nhờ giúp đỡ. Thêm 10 bài về nhiếp ảnh (khẩu độ, tốc độ màn trập, ISO, chọn ống kính, bố cục 1/3, giờ vàng, giữ máy khi trời nồm) và 10 hội thoại ở cửa hàng máy ảnh, buổi chụp sản phẩm, lớp học chụp ảnh. Thêm 10 bài về thiên nhiên và động vật (mèo kêu rừ rừ, voi nhớ lâu, hang Sơn Đoòng, bạch tuộc giải đố, cực quang, Sahara từng xanh tươi) và 10 hội thoại ở sở thú, bác sĩ thú y, trại cứu hộ chó. Thêm 10 bài về bán nội thất trên sàn Mỹ (viết listing, inch và pound, hàng vỡ khi vận chuyển, hướng dẫn lắp ráp, chuẩn bị hàng cho Q4) và 10 hội thoại với khách, kho và nhà vận chuyển. Cột mốc 600 bài! Thêm 10 bài dễ về gia đình và ngày lễ (sinh nhật bà 80 tuổi, em bé mới, ngày đầu đi học, Trung thu với con, Giáng sinh ở Sài Gòn) và 10 hội thoại đời thường. Thêm 10 bài tiếng Anh bán hàng và chăm sóc khách (chào khách ở showroom, giải thích bảo hành, khách chê đắt, trả lời đánh giá 1 sao, đổi trả) và 10 hội thoại bạn đóng vai nhân viên, Cacao đóng vai khách. Thêm 10 truyện ngắn dạy phrasal verb và thành ngữ trong ngữ cảnh (run out of, put off, call it a day, under the weather) kèm 10 hội thoại dùng chúng tự nhiên. Thêm 10 bài về sức khỏe và khoa học đời thường (vì sao ngáp, ngủ trưa, vì sao trời xanh, caffeine và giấc ngủ) và 10 bài về môi trường, thành phố (ngập ở Sài Gòn, xe máy điện, cấm túi nilon, vườn trên sân thượng, tiếng ồn). Thêm 10 bài du lịch châu Á (xe khách đêm lên Sapa, ẩm thực Bangkok, phép lịch sự ở Nhật, trek Hà Giang, bảo hiểm du lịch) và 10 bài kỹ năng sự nghiệp (viết CV, trả lời tell me about yourself, xin thăng chức, từ chối việc thêm, networking). Thêm 10 bài về tiền bạc và việc nhà (lập ngân sách, chia tiền nhà, hoá đơn điện tăng, mua đồ cũ) và 10 truyện ngắn, bài về thể thao và sở thích (cờ tướng ở công viên, lá thư trong sách cũ, giải cầu lông công ty). Thêm 10 bài về đặt dịch vụ (khách sạn, thuê xe, gym, nha sĩ, gói cước khi đi nước ngoài) và 10 bài về công nghệ, AI và mạng xã hội (email lừa đảo, xác thực 2 lớp, dùng AI ở chỗ làm, đánh giá giả). Thêm 10 bài để kể về Việt Nam bằng tiếng Anh (giải thích Tết, chuyện phở, cà phê trứng, giao thông Sài Gòn, may đồ ở Hội An, chợ nổi) và 10 hội thoại giúp khách nước ngoài: chỉ đường phố cổ, mặc cả ở chợ, giải thích tiền lì xì. Thêm 10 bài A1–A2 thật dễ (giờ giấc, giá cả, nhà cửa, sở thích, mùa ở Việt Nam) với 10 hội thoại A1 câu ngắn, và 10 bài công sở B1 (báo cáo tuần, chụp ảnh sản phẩm máy ảnh, sale 12.12, khách khiếu nại sofa, giao hàng trễ). Thêm 10 bài về cảm xúc, sức khỏe và các mối quan hệ (từ chối khéo, xin lỗi đúng cách, Tết với đồng nghiệp nước ngoài) và 10 bài B2 kiểu IELTS (đảo nhiệt đô thị, vi nhựa, não song ngữ, thời trang nhanh, Con đường tơ lụa); thêm hội thoại luyện IELTS Speaking và du học. Thêm 20 bài về sống và du lịch nước ngoài (nhập cảnh, thuê phòng ở London, khám bác sĩ, mở tài khoản, tiền tip ở Mỹ, mất hộ chiếu) và bán hàng online (viết tiêu đề, livestream, xử lý đánh giá xấu, quảng cáo, nhà cung cấp Quảng Châu). Thêm 6 bài A1–A2 thật dễ cho người mới (dậy sớm, ăn trưa, hỏi đường, bữa cơm gia đình, mua giày) và 10 bài B2 cho công việc: đàm phán, góp ý, đọc biểu đồ, dùng AI, xử lý khách giận, đi hội chợ. Thư viện có thêm bộ lọc A1. Thêm bài về mỏi mắt vì màn hình, tàu đêm ra Đà Nẵng, nhóm đầu tư lừa đảo, đom đóm rừng ngập mặn, thử làm 4 ngày/tuần, múa lân Trung thu, đi nha sĩ không sợ. Thêm bài về hàng giao bị vỡ, chọn máy ảnh đầu tiên, sofa sai màu, họp không có agenda, đạp xe Ninh Bình, flash sale hết hàng, email đầu tiên gửi khách. Thêm bài về mất điện, thả đèn hoa đăng Hội An, phỏng vấn bằng tiếng Anh, tiền cọc nhà thuê, chạy 10 km đầu tiên, gửi nhầm hoá đơn, wifi chập chờn. Thêm bài về chăm máy ảnh mùa mưa, chọn sofa nhà nhỏ, chargeback, bảo hiểm du lịch, livestream bán hàng, họp ít mà hiệu quả, xin lùi deadline, đề nghị tăng lương, đặt bàn tiếp đối tác.","#/library"],
 ["✍️","340 câu dịch Việt → Anh","Đủ từ A1 đến B2, không còn câu trùng. Thêm câu email công việc và xử lý khách khó tính.","#/translate"],
 ["🕵️","80 lỗi người Việt hay mắc, 90 câu nói mỗi ngày","Thêm go home, very well, by Friday, looking forward to meeting…","#/mistakes"],
 ["✉️","Viết email & tin nhắn công sở","10 tình huống thật: nhắc việc, trả lời khiếu nại, báo giao chậm, hỏi báo giá, mở case Amazon… có bài mẫu và tự chấm.","#/write2"],
 ["🧠","Luyện nhanh từ vựng & game Bắt âm","10 câu theo chủ đề, từ sai tự vào ôn tập; Bắt âm luyện nghe phân biệt từ na ná; truyện Cacao đi làm có chương 3.","#/drill"],
 ["🎮","2 game mới & truyện Cacao đi làm","Mưa từ (bắt nghĩa từ rơi), Xếp câu tốc độ, và truyện 2 chương ở shop máy ảnh online.","#/game/rain"],
 ["🌙","Giao diện tối dễ đọc hơn","Chữ phụ, nút đáp án, nút lọc và tiêu đề nhỏ đều rõ hơn trên nền tối.","#/me"]]],
["15/12/2026",[
 ["🎧","Giọng đọc Mỹ mới cho toàn bộ app","20.600 câu và từ được thu sẵn, iPhone nghe được cả khi không có mạng.","#/clinic"],
 ["📚","5.072 từ vựng, hack não cho mọi từ","144 chủ đề, có IPA, từ loại, chế độ Hack não 3 bước.","#/mindmap"],
 ["🧠","86 chủ điểm ngữ pháp A1 → C1","Kèm bài luyện, 12 thì trên trục thời gian, động từ bất quy tắc, 80 lỗi hay mắc.","#/grammar"],
 ["💼","Bộ công cụ công sở","15 mẫu email, 40 mẫu câu, 5 hội thoại công việc, dịch câu Việt → Anh.","#/emails"],
 ["🧳","Bộ câu sinh tồn du lịch","60 câu cho sân bay, khách sạn, nhà hàng, khẩn cấp.","#/travel-kit"],
 ["✈️","Học offline","Tải trước giọng đọc và hình để học trên máy bay.","#/offline"],
 ["📅","Lộ trình 30 ngày","Mỗi ngày 2 việc cho người đi làm, có thẻ ngay trên trang Hôm nay.","#/plan30"],
 ["🏆","Thử thách tuần, giấy chứng nhận, tổng kết tuần","Thẻ sự kiện giới hạn, chứng nhận từng vùng, biểu đồ tiến bộ.","#/recap"]]]];
route(/^\/whatsnew$/, ()=>{ const v=view();
  v.innerHTML=`${A.backLink("/me","Tôi")}<section class="reveal"><div class="eyebrow">Có gì mới</div><h1 class="display kn-h">Cacao vừa lớn lên rất nhiều</h1></section>
  ${N.map(([d,it])=>`<section class="kn-card reveal"><small>${d}</small>${it.map(([e,t,s,h])=>`<a class="wn-it" href="${h}">${Art.img(e,40)}<span><b>${esc(t)}</b><small>${esc(s)}</small></span></a>`).join("")}</section>`).join("")}`; });
})();
