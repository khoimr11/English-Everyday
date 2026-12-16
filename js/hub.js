/* Cacao English — "Luyện tập" hub: every feature grouped by skill, color-coded, one line each. */
(function(){
const A = window.App, {route,view,$,$$,esc} = A, ic = A.ic, ic3 = (n,sz)=>A.ic3?A.ic3(n,sz):ic(n);
const GROUPS = [
 {k:"V", name:"Từ vựng", e:"📚", col:"#6B7152", why:"Ôn đúng lúc sắp quên để nhớ lâu",
  items:[["/smart","Ôn tập thông minh","5 phút: từ sắp quên, từ hay sai, cặp âm dễ nhầm","brain"],["/recap","Tổng kết tuần","Biểu đồ 7 ngày, so với tuần trước và kế hoạch tuần tới","timer"],["/drill","Luyện nhanh từ vựng","10 câu theo chủ đề: nghĩa ↔ từ, nghe rồi chọn","brain"],["/pdrill","Luyện cụm từ","10 câu về cụm động từ và kết hợp từ, sai thì thêm vào ôn tập","brain"],["/industry","Từ vựng theo ngành","TMĐT, Amazon, máy ảnh, nội thất: 160 thuật ngữ có phiên âm, ví dụ, bài luyện","brain"],["/mindmap","Thế giới từ vựng có hình","12 vùng đất · 144 chủ đề · 5.000+ từ có hình 3D, câu ví dụ, sơ đồ tư duy","grid"],["/review","Ôn flashcard hôm nay","Thẻ đến hạn và từ mới","cards", ()=>{ const n=A.SRS.due().length; return n?`${n} thẻ đến hạn`:""; }],
         ["/vocab","Từ vựng theo ngành và chủ đề","15 ngành, 16 chủ đề đời sống","grid"],["/cards","Album thẻ từ","Thẻ lên hạng Hiếm, Huyền thoại khi nhớ lâu","star"],["/words","Sổ từ của tôi","Tra nghĩa, thêm từ riêng","book"],["/daily-words","Từ mới mỗi ngày","5 từ chọn sẵn cho hôm nay","star"]]},
 {k:"L", name:"Nghe", e:"🎧", col:"#5B7FA6", why:"Quen tai với giọng và tốc độ nói thật",
  items:[["/numbers","Nghe số, giá tiền, giờ giấc","Giá, số điện thoại, giờ, ngày tháng: nghe và gõ lại","ear"],["/podcast","Nghe như podcast","Bài đọc phát liền mạch theo trình độ, khóa màn hình vẫn nghe","ear"],["/dictation","Nghe chép chính tả","Nghe câu, gõ lại, chấm từng từ","ear"],["/library","Nghe bài đọc","Bật “Nghe trước, ẩn chữ” trong mỗi bài","speaker"],["/travel","Mẫu câu du lịch","Nghe và nhắc lại theo tình huống","plane"]]},
 {k:"S", name:"Nói", e:"🎙️", col:"#5E8A5A", why:"Chấm phát âm từng từ và sửa ngay",
  items:[["/interview","Phỏng vấn xin việc","Cacao hỏi, bạn chọn câu trả lời hay nhất: E-commerce, Sales, CSKH","mic"],["/speak-role","Nhập vai nói","4 tình huống công sở: nghe, nói, Cacao chấm từng từ","mic"],["/ielts","IELTS Speaking","Part 1 theo chủ đề, Part 2 có 1 phút chuẩn bị và ghi âm nghe lại","mic"],["/translate","Dịch câu Việt → Anh","Câu công sở, email, du lịch: viết hoặc nói, chấm từng từ","pen"],["/reflex","Phản xạ nói","Thấy câu tiếng Việt, nói ngay bằng tiếng Anh trước khi hết giờ","mic"],["/chat","Trò chuyện với Cacao","45 tình huống, sửa lỗi tức thì","chat"],["/clinic","Phòng khám phát âm","Sửa 10 lỗi người Việt hay mắc: th, s cuối, -ed, l/n…","mic"],["/sounds","Phát âm 44 âm IPA","Khẩu hình, cặp âm dễ nhầm","sound"],["/talk","Hội thoại nhập vai","Chấm điểm từng lượt nói","mic"],["/fluency","Nói tự do 2 phút","Đo tốc độ, từ đệm, độ trôi chảy","timer"]]},
 {k:"R", name:"Đọc", e:"📖", col:"#B8654A", why:"Đọc hiểu nhanh, học từ trong ngữ cảnh",
  items:[["/library","Thư viện đọc","Truyện, bản tin, tạp chí theo trình độ","book"],["/album","Bưu thiếp lịch sử","Chuyện của từng điểm đến trong Hành trình","globe"]]},
 {k:"W", name:"Viết", e:"✍️", col:"#8C6BA8", why:"Viết đúng, viết hay, có nhận xét chi tiết",
  items:[["/write","Luyện viết có chấm điểm","Email, đoạn văn, nhận xét từng lỗi","pen"],["/write2","Viết email & tin nhắn công sở","10 tình huống thật, có bài mẫu và tự chấm","pen"],["/writecheck","Chấm đoạn viết","Dán đoạn tiếng Anh, app chỉ ra lỗi người Việt hay mắc và chấm điểm","pen"],["/path","Bài viết theo khoá học","Mỗi bài học có một đề viết","path"]]},
 {k:"P", name:"Trò chơi & truyện", e:"🎮", col:"#C2566E", why:"Học mà chơi: game 60 giây và truyện Cacao đi làm",
  items:[["/game/rain","Mưa từ: game 60 giây","Bắt nghĩa từ đang rơi, càng nhanh combo càng cao","star"],["/game/build","Xếp câu tốc độ","Chạm từ ghép câu trước khi hết giờ","grid"],["/game/ear","Bắt âm","Nghe một từ, chọn đúng giữa các từ na ná","ear"],["/game/listen","Nghe số & giá","Giá tiền, số điện thoại, giờ, ngày, năm: nghe rồi chọn đúng dạng viết","ear"],["/game/pairs","Cặp âm dễ nhầm","ship hay sheep, light hay right? Nghe rồi chọn đúng từ, kèm mẹo khẩu hình","ear"],["/speedmatch","Ghép cặp tốc độ 60 giây","Thi với chính mình, phá kỷ lục","timer"],["/story/office","Cacao đi làm","Truyện 5 cảnh ở shop máy ảnh online, học câu công sở","book"],["/story/office2","Cacao đi làm · Chương 2","5 cảnh mới, mở sau chương 1","book"],["/story/office3","Cacao đi làm · Chương 3","Sale cuối năm, video viral, đào tạo thực tập sinh","book"],["/story/office4","Truyện: Cacao mở shop riêng","Chương 4: Cacao nghỉ việc, mở shop online bán đồ thủ công","book"],["/story/office5","Truyện: Cacao lên sàn quốc tế","Chương 5: Cacao đưa shop thủ công lên Amazon và Etsy","book"],["/story/office6","Truyện: Cacao tuyển nhân viên","Chương 6: shop lớn dần, Cacao tuyển nhân viên đầu tiên","book"]]},
 {k:"G", name:"Ngữ pháp và khoá học", e:"🧩", col:"#A88A5C", why:"Lộ trình 24 bài từ A1 đến B1+",
  items:[["/travel-kit","Bộ câu sinh tồn khi du lịch","60 câu: sân bay, khách sạn, nhà hàng, taxi, mua sắm, khẩn cấp","star"],["/emails","Mẫu email công việc","15 mẫu: nhắc việc, xin lỗi, báo giá, mời họp… có nút sao chép","pen"],["/patterns","40 mẫu câu nói tự nhiên","Would you mind…? I was wondering if… có giọng đọc","mic"],["/prepositions","Giới từ in · on · at","Mẹo tam giác ngược và 12 câu kiểm tra","book"],["/plan30","📅 Lộ trình 30 ngày","Mỗi ngày 2 việc cho người đi làm, có tích hoàn thành","star"],["/knowledge","🗺️ Bản đồ kiến thức","Mọi mục học từ cơ bản đến nâng cao trên một trang","star"],["/tenses","12 thì trên trục thời gian","Công thức, sơ đồ thời gian, câu mẫu có giọng đọc","book"],["/word-formation","Cấu tạo từ","Tiền tố và hậu tố: biết 1 từ đoán được 5 từ","book"],["/speech-flow","Nối âm & nói nhanh","gonna, wanna, nối âm: nghe phim dễ hơn","ear"],["/mistakes","80 lỗi người Việt hay mắc","Câu nghe quen mà sai: sửa, giải thích và bắt lỗi","check"],["/phrases","Cụm động từ & kết hợp từ","70 phrasal verbs, 40 collocations make/do/take/have, có ví dụ và kiểm tra","book"],["/irregular","Động từ bất quy tắc","134 động từ chia theo nhóm, nghe 3 dạng, kiểm tra nhanh V2 – V3","book"],["/grammar","Ngữ pháp A1 → C1","70 bài: từ loại, thì, câu điều kiện, bị động… có ví dụ đọc mẫu và kiểm tra","book"],["/grammar/endings","Phát âm đuôi -s/-es, -ed","Luyện phân biệt /s/ /z/ /ɪz/ và /t/ /d/ /ɪd/","ear"],["/grammar/wordclass","Đoán từ loại","Danh, động, tính, trạng từ qua đuôi từ","grid"],["/path","Lộ trình 24 bài","Ngữ pháp, bài tập từ dễ đến khó","path"],["/practice","Sổ lỗi sai","Ôn lại đúng những câu từng sai","repeat"],["/test","Kiểm tra 4 kỹ năng","Đo lại trình độ, so với lần trước","check"]]}
];
route(/^\/train$/, ()=>{
  const v=view(); const last=(A.state.tests||[]).filter(t=>t.type==="4skill").slice(-1)[0];
  const weak = last ? ["L","R","W","S"].filter(k=>last[k]!=null).sort((a,b)=>last[a]-last[b])[0] : null;
  const order = weak ? [...GROUPS].sort((a,b)=>(b.k===weak)-(a.k===weak)) : GROUPS;
  v.innerHTML=`<section class="train-hero reveal"><div><div class="eyebrow">Luyện tập</div><h1 class="display" style="margin:6px 0">Hôm nay luyện gì?</h1>
    <p class="sub">Bài luyện được xếp theo kỹ năng. Mỗi kỹ năng một màu, giống nhau ở mọi nơi trong app.</p>
    <div class="legend">${GROUPS.map(g=>`<a href="#g-${g.k}" style="--c:${g.col}"><i></i>${g.name}</a>`).join("")}</div></div>
    ${last?`<a class="glass tr-result" href="#/results"><span class="small muted">Trình độ gần nhất</span><b class="cefr-mid">${A.lvName(last.overall)}</b>${weak?`<span class="small">Nên ưu tiên: <b style="color:${A.SK[weak].col}">${A.SK[weak].name}</b></span>`:""}</a>`:`<a class="glass tr-result" href="#/test"><span class="small muted">Chưa đo trình độ</span><b>Kiểm tra 4 kỹ năng</b><span class="small">10–12 phút</span></a>`}</section>
  ${A.featureStrip?A.featureStrip("Nổi bật"):""}
  ${order.map(g=>`<section class="skill-sec reveal" id="g-${g.k}" style="--c:${g.col}"><div class="skill-head"><span class="sk-e">${window.Art?Art.img(g.e,46):g.e}</span><div><h2>${g.name}${weak===g.k?' <span class="badge">Ưu tiên cho bạn</span>':""}</h2><p class="muted small">${g.why}</p></div></div>
    <div class="skill-items">${g.items.map(([h,t,s,i,f])=>{ const extra=f?f():""; return `<a class="sk-item" href="#${h}"><span class="sk-ic">${ic3(i,32)}</span><span class="t"><b>${t}</b><span>${s}</span></span>${extra?`<span class="badge">${extra}</span>`:""}<span class="go">${ic("chev",'width="18" height="18"')}</span></a>`; }).join("")}</div></section>`).join("")}`;
  $$(".legend a",v).forEach(a=>a.onclick=e=>{ e.preventDefault(); const t=document.getElementById(a.getAttribute("href").slice(1)); t&&t.scrollIntoView({behavior:"smooth",block:"start"}); });
});

/* ---------------- install + invite ---------------- */
let deferred=null; addEventListener("beforeinstallprompt",e=>{ e.preventDefault(); deferred=e; });
const standalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone;
A.installCard = function(){
  if (standalone() || (A.state.flags&&A.state.flags.noInstall)) return "";
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
  return `<div class="glass task reveal inst" style="margin-top:14px"><span class="tile-ic blk c-olive-d">📲</span><span class="t"><b>Cài Cacao lên màn hình chính</b><span>${ios?"Trên Safari: bấm nút Chia sẻ ⬆️ rồi chọn “Thêm vào MH chính”.":"Mở nhanh như một app, dùng được cả khi mạng yếu."}</span></span>${ios?"":`<button class="btn sm primary" onclick="App.install()">Cài đặt</button>`}<button class="btn sm ghost" onclick="App.state.flags.noInstall=1;App.save();this.closest('.inst').remove()">Ẩn</button></div>`;
};
A.install = async function(){ if (!deferred){ A.toast("Mở menu trình duyệt và chọn “Cài đặt ứng dụng” hoặc “Thêm vào màn hình chính”."); return; } deferred.prompt(); await deferred.userChoice; deferred=null; };
A.invite = async function(){
  const url="https://khoimr11.github.io/English-Everyday/"; const u=A.state.profile.username;
  const text=`Mình đang học tiếng Anh cùng chú mèo Cacao, đi từ Hội An qua Nhật Bản đến London. Miễn phí, có chấm phát âm. Học cùng mình nhé${u?`, tìm @${u} trên bảng xếp hạng`:""}!`;
  if (navigator.share){ try{ await navigator.share({title:"Cacao English", text, url}); }catch(e){} }
  else { try{ await navigator.clipboard.writeText(text+" "+url); A.toast("Đã chép lời mời và đường link. Dán gửi bạn bè nhé!"); }catch(e){ prompt("Chép đường link này:", url); } }
};

route(/^\/leaderboard$/, async ()=>{
  const v=view(); v.innerHTML=`${A.backLink("/me","Tôi")}<div class="eyebrow reveal">Bảng xếp hạng tuần</div><h1 class="display reveal" style="margin:4px 0 14px">Ai chăm nhất tuần này?</h1><div id="lb" class="glass card">Đang tải…</div>`;
  const box=$("#lb",v);
  if (!(window.Cloud&&Cloud.enabled)) { box.innerHTML=`<p class="muted">Bảng xếp hạng cần bật đồng bộ đám mây.</p>`; return; }
  if (!Cloud.user){ box.innerHTML=`<p>Đăng nhập để thi đua cùng bạn bè và đồng nghiệp. Điểm xếp hạng là XP kiếm được từ thứ Hai tuần này.</p><a class="btn primary" href="#/account">Đăng nhập hoặc tạo tài khoản</a>`; return; }
  await Cloud.push(); const rows=await Cloud.leaderboard(); const me=Cloud.user.id;
  box.innerHTML = rows.length ? `<ol class="lb">${rows.map((r,i)=>`<li class="${r.id===me?"me":""}"><span class="rk">${i<3?["🥇","🥈","🥉"][i]:i+1}</span><span class="nm"><b>${esc(r.display_name||r.username)}</b><small>@${esc(r.username)} · ${esc(r.level||"A1")} · 🔥 ${r.streak||0}</small></span><span class="xp">${r.xp_week} XP</span></li>`).join("")}</ol>
    <div class="row between" style="margin-top:12px;gap:10px;flex-wrap:wrap"><p class="small muted" style="margin:0">Bảng làm mới mỗi thứ Hai.</p><button class="btn primary sm" onclick="App.invite()">Mời bạn bè</button></div>` : `<p class="muted">Chưa có ai trên bảng tuần này.</p>`;
});
})();
