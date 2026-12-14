/* Cacao English — "Luyện tập" hub: every feature grouped by skill, color-coded, one line each. */
(function(){
const A = window.App, {route,view,$,$$,esc} = A, ic = A.ic;
const GROUPS = [
 {k:"V", name:"Từ vựng", e:"📚", col:"#6B7152", why:"Nhớ từ lâu bằng ôn ngắt quãng, đúng lúc sắp quên",
  items:[["/review","Ôn flashcard hôm nay","Thẻ đến hạn và từ mới","cards", ()=>{ const n=A.SRS.due().length; return n?`${n} thẻ đến hạn`:""; }],
         ["/vocab","Từ vựng theo ngành và chủ đề","13 ngành, 16 chủ đề đời sống","grid"],["/words","Sổ từ của tôi","Tra nghĩa, thêm từ riêng","book"],["/daily-words","Từ mới mỗi ngày","5 từ chọn sẵn cho hôm nay","star"]]},
 {k:"L", name:"Nghe", e:"🎧", col:"#5B7FA6", why:"Quen tai với tốc độ và giọng thật",
  items:[["/dictation","Nghe chép chính tả","Nghe câu, gõ lại, chấm từng từ","ear"],["/library","Nghe bài đọc","Bật “Nghe trước, ẩn chữ” trong mỗi bài","speaker"],["/travel","Mẫu câu du lịch","Nghe và nhắc lại theo tình huống","plane"]]},
 {k:"S", name:"Nói", e:"🎙️", col:"#5E8A5A", why:"Chấm phát âm từng từ và sửa ngay",
  items:[["/chat","Trò chuyện với Cacao","8 tình huống, sửa lỗi tức thì","chat"],["/sounds","Phát âm 44 âm IPA","Khẩu hình, cặp âm dễ nhầm","sound"],["/talk","Hội thoại nhập vai","Chấm điểm từng lượt nói","mic"],["/fluency","Nói tự do 2 phút","Đo tốc độ, từ đệm, độ trôi chảy","timer"]]},
 {k:"R", name:"Đọc", e:"📖", col:"#B8654A", why:"Đọc hiểu nhanh, học từ trong ngữ cảnh",
  items:[["/library","Thư viện đọc","Truyện, bản tin, tạp chí theo trình độ","book"],["/album","Bưu thiếp lịch sử","Chuyện của từng điểm đến trong Hành trình","globe"]]},
 {k:"W", name:"Viết", e:"✍️", col:"#8C6BA8", why:"Viết đúng, viết hay, có nhận xét chi tiết",
  items:[["/write","Luyện viết có chấm điểm","Email, đoạn văn, nhận xét từng lỗi","pen"],["/path","Bài viết theo khoá học","Mỗi bài học có một đề viết","path"]]},
 {k:"G", name:"Ngữ pháp và khoá học", e:"🧩", col:"#A88A5C", why:"Lộ trình 24 bài từ A1 đến B1+",
  items:[["/path","Lộ trình 24 bài","Ngữ pháp, bài tập từ dễ đến khó","path"],["/practice","Sổ lỗi sai","Ôn lại đúng những câu từng sai","repeat"],["/test","Kiểm tra 4 kỹ năng","Đo lại trình độ, so với lần trước","check"]]}
];
route(/^\/train$/, ()=>{
  const v=view(); const last=(A.state.tests||[]).filter(t=>t.type==="4skill").slice(-1)[0];
  const weak = last ? ["L","R","W","S"].filter(k=>last[k]!=null).sort((a,b)=>last[a]-last[b])[0] : null;
  const order = weak ? [...GROUPS].sort((a,b)=>(b.k===weak)-(a.k===weak)) : GROUPS;
  v.innerHTML=`<section class="train-hero reveal"><div><div class="eyebrow">Luyện tập</div><h1 class="display" style="margin:6px 0">Hôm nay luyện gì?</h1>
    <p class="sub">Mọi bài luyện được xếp theo kỹ năng. Mỗi màu là một kỹ năng, dùng thống nhất khắp app.</p>
    <div class="legend">${GROUPS.map(g=>`<a href="#g-${g.k}" style="--c:${g.col}"><i></i>${g.name}</a>`).join("")}</div></div>
    ${last?`<a class="glass tr-result" href="#/results"><span class="small muted">Trình độ gần nhất</span><b class="cefr-mid">${A.lvName(last.overall)}</b>${weak?`<span class="small">Nên ưu tiên: <b style="color:${A.SK[weak].col}">${A.SK[weak].name}</b></span>`:""}</a>`:`<a class="glass tr-result" href="#/test"><span class="small muted">Chưa đo trình độ</span><b>Kiểm tra 4 kỹ năng</b><span class="small">10–12 phút</span></a>`}</section>
  ${order.map(g=>`<section class="skill-sec reveal" id="g-${g.k}" style="--c:${g.col}"><div class="skill-head"><span class="sk-e">${g.e}</span><div><h2>${g.name}${weak===g.k?' <span class="badge">Ưu tiên cho bạn</span>':""}</h2><p class="muted small">${g.why}</p></div></div>
    <div class="skill-items">${g.items.map(([h,t,s,i,f])=>{ const extra=f?f():""; return `<a class="sk-item" href="#${h}"><span class="sk-ic">${ic(i,'width="22" height="22"')}</span><span class="t"><b>${t}</b><span>${s}</span></span>${extra?`<span class="badge">${extra}</span>`:""}<span class="go">${ic("chev",'width="18" height="18"')}</span></a>`; }).join("")}</div></section>`).join("")}`;
  $$(".legend a",v).forEach(a=>a.onclick=e=>{ e.preventDefault(); const t=document.getElementById(a.getAttribute("href").slice(1)); t&&t.scrollIntoView({behavior:"smooth",block:"start"}); });
});
})();
