/* Cacao English — irregular verbs: table, search, listen, quiz */
(function(){
const A=window.App, {route,view,$,$$,esc}=A;
const RAW=`be|was/were|been|thì, là, ở
become|became|become|trở thành
begin|began|begun|bắt đầu
bend|bent|bent|uốn cong
bet|bet|bet|đánh cược
bite|bit|bitten|cắn
bleed|bled|bled|chảy máu
blow|blew|blown|thổi
break|broke|broken|làm vỡ
bring|brought|brought|mang đến
build|built|built|xây dựng
burn|burnt|burnt|đốt cháy
buy|bought|bought|mua
catch|caught|caught|bắt, bắt kịp
choose|chose|chosen|chọn
come|came|come|đến
cost|cost|cost|có giá
cut|cut|cut|cắt
deal|dealt|dealt|giải quyết
dig|dug|dug|đào
do|did|done|làm
draw|drew|drawn|vẽ
dream|dreamt|dreamt|mơ
drink|drank|drunk|uống
drive|drove|driven|lái xe
eat|ate|eaten|ăn
fall|fell|fallen|ngã, rơi
feed|fed|fed|cho ăn
feel|felt|felt|cảm thấy
fight|fought|fought|đánh nhau
find|found|found|tìm thấy
fly|flew|flown|bay
forbid|forbade|forbidden|cấm
forget|forgot|forgotten|quên
forgive|forgave|forgiven|tha thứ
freeze|froze|frozen|đông cứng
get|got|got|có được, trở nên
give|gave|given|cho
go|went|gone|đi
grow|grew|grown|lớn lên, trồng
hang|hung|hung|treo
have|had|had|có
hear|heard|heard|nghe thấy
hide|hid|hidden|giấu, trốn
hit|hit|hit|đánh, va
hold|held|held|cầm, tổ chức
hurt|hurt|hurt|làm đau
keep|kept|kept|giữ
know|knew|known|biết
lay|laid|laid|đặt, để
lead|led|led|dẫn dắt
learn|learnt|learnt|học
leave|left|left|rời đi
lend|lent|lent|cho mượn
let|let|let|để cho
lie|lay|lain|nằm
light|lit|lit|thắp sáng
lose|lost|lost|mất, thua
make|made|made|làm, chế tạo
mean|meant|meant|có nghĩa là
meet|met|met|gặp
pay|paid|paid|trả tiền
put|put|put|đặt
quit|quit|quit|bỏ
read|read|read|đọc
ride|rode|ridden|cưỡi, đi xe
ring|rang|rung|reo, gọi điện
rise|rose|risen|mọc, tăng
run|ran|run|chạy
say|said|said|nói
see|saw|seen|nhìn thấy
seek|sought|sought|tìm kiếm
sell|sold|sold|bán
send|sent|sent|gửi
set|set|set|đặt, thiết lập
shake|shook|shaken|lắc
shine|shone|shone|chiếu sáng
shoot|shot|shot|bắn, chụp
show|showed|shown|cho xem
shut|shut|shut|đóng
sing|sang|sung|hát
sink|sank|sunk|chìm
sit|sat|sat|ngồi
sleep|slept|slept|ngủ
slide|slid|slid|trượt
speak|spoke|spoken|nói
spend|spent|spent|tiêu, dành
split|split|split|chia
spread|spread|spread|lan ra
stand|stood|stood|đứng
steal|stole|stolen|ăn trộm
stick|stuck|stuck|dính, dán
sting|stung|stung|chích, đốt
strike|struck|struck|đánh
swear|swore|sworn|thề
sweep|swept|swept|quét
swim|swam|swum|bơi
swing|swung|swung|đung đưa
take|took|taken|lấy, cầm
teach|taught|taught|dạy
tear|tore|torn|xé
tell|told|told|kể, bảo
think|thought|thought|nghĩ
throw|threw|thrown|ném
understand|understood|understood|hiểu
wake|woke|woken|thức dậy
wear|wore|worn|mặc, đeo
win|won|won|thắng
write|wrote|written|viết
withdraw|withdrew|withdrawn|rút
overcome|overcame|overcome|vượt qua
mistake|mistook|mistaken|nhầm lẫn
undertake|undertook|undertaken|đảm nhận
upset|upset|upset|làm buồn
bear|bore|born|chịu đựng, sinh
beat|beat|beaten|đánh bại
bind|bound|bound|buộc
breed|bred|bred|nuôi, sinh sản
broadcast|broadcast|broadcast|phát sóng
creep|crept|crept|bò, rón rén
flee|fled|fled|chạy trốn
forecast|forecast|forecast|dự báo
grind|ground|ground|xay
kneel|knelt|knelt|quỳ
leap|leapt|leapt|nhảy vọt
seek|sought|sought|tìm kiếm
sew|sewed|sewn|may vá
shrink|shrank|shrunk|co lại
smell|smelt|smelt|ngửi
spill|spilt|spilt|làm đổ
spin|spun|spun|quay tròn
spit|spat|spat|khạc nhổ
stink|stank|stunk|bốc mùi
weep|wept|wept|khóc
wind|wound|wound|cuộn, lên dây`;
const V=[...new Map(RAW.trim().split("\n").map(l=>l.split("|")).map(x=>[x[0],x])).values()];
window.IRREGULAR=V;
const say=v=>`${v[0]}, ${v[1].replace("/"," or ")}, ${v[2]}`;
window.IRREGULAR_TEXT=V.map(say);
const grp=v=> v[0]===v[1]&&v[1]===v[2]?"AAA": v[1]===v[2]?"ABB": v[0]===v[2]?"ABA":"ABC";
const GN={AAA:"Giống hệt cả 3 (cut-cut-cut)",ABB:"V2 = V3 (buy-bought-bought)",ABA:"V1 = V3 (come-came-come)",ABC:"Khác cả 3 (go-went-gone)"};
route(/^\/irregular$/, ()=>{ const v=view(); let g="all", q="";
  v.innerHTML=`${A.backLink("/grammar","Ngữ pháp")}<section class="reveal"><div class="eyebrow">Ngữ pháp · ${V.length} động từ</div><h1 class="display" style="font-size:clamp(30px,6vw,52px);margin:6px 0">Động từ bất quy tắc</h1><p class="sub">Học theo nhóm cho dễ nhớ. Chạm vào một dòng để nghe cả 3 dạng.</p>
   <a class="sh-cta" href="#/irregular/quiz" style="background:linear-gradient(120deg,#B8654A,#C4873F)">✍️ <b>Kiểm tra nhanh 10 động từ</b><span>Cho V1 và nghĩa, gõ V2 và V3</span></a>
   <input class="input" id="iq" placeholder="Tìm: go, đi, went…" style="margin:10px 0"><div class="row wrap" style="gap:6px">${["all","AAA","ABB","ABA","ABC"].map(k=>`<button class="chip ${k==="all"?"on":""}" data-g="${k}">${k==="all"?"Tất cả":k}</button>`).join("")}</div><p class="small muted" id="gn" style="margin:8px 0"></p></section>
   <div class="iv-t" id="tb"></div>`;
  const draw=()=>{ const n=q.trim().toLowerCase(); const L=V.filter(x=>(g==="all"||grp(x)===g)&&(!n||x.join(" ").toLowerCase().includes(n)));
    $("#gn",v).textContent=g==="all"?"":GN[g]; $("#tb",v).innerHTML=`<div class="iv-r iv-h"><span>V1</span><span>V2</span><span>V3</span><span>Nghĩa</span></div>`+L.map(x=>`<button class="iv-r" data-s="${esc(say(x))}"><b>${esc(x[0])}</b><span>${esc(x[1])}</span><span>${esc(x[2])}</span><small>${esc(x[3])}</small></button>`).join("");
    $$(".iv-r[data-s]",v).forEach(b=>b.onclick=()=>Speech.speak(b.dataset.s)); };
  $("#iq",v).oninput=e=>{ q=e.target.value; draw(); }; $$("[data-g]",v).forEach(b=>b.onclick=()=>{ g=b.dataset.g; $$("[data-g]",v).forEach(x=>x.classList.toggle("on",x===b)); draw(); }); draw(); });
route(/^\/irregular\/quiz$/, ()=>{ const v=view(); const qs=A.shuffle(V.slice()).slice(0,10); let i=0, ok=0;
  const norm=s=>s.trim().toLowerCase(); const okAns=(inp,ans)=>ans.split("/").some(a=>norm(a)===norm(inp))||norm(inp)===norm(ans)||(ans==="burnt"&&norm(inp)==="burned")||(["learnt","dreamt","smelt","spilt","leapt","knelt"].includes(ans)&&norm(inp)===ans.replace(/t$/,"ed"));
  const show=()=>{ if(i>=qs.length){ A.addXP(8+ok); A.save(); Fun.sfx("level"); v.innerHTML=`<div class="ls-end">${Fun.mascot(ok>=8?"cheer":"happy",120,"bounce")}<h1 class="display">${ok}/10 đúng</h1><div class="row wrap" style="justify-content:center;gap:8px;margin-top:14px"><a class="btn primary lg" href="#/irregular/quiz">Làm lượt nữa</a><a class="btn lg" href="#/irregular">Xem bảng</a></div></div>`; return; }
    const x=qs[i]; v.innerHTML=`${A.backLink("/irregular","Bảng động từ")}<div class="sh"><div class="eyebrow" style="text-align:center">${i+1}/10</div><div class="sh-card"><p class="sh-en" style="font-size:34px">${esc(x[0])}</p><p class="muted" style="margin:0">${esc(x[3])}</p><div class="row" style="gap:8px;justify-content:center"><input class="input nm-in" id="a2" placeholder="V2" autocomplete="off" autocapitalize="off"><input class="input nm-in" id="a3" placeholder="V3" autocomplete="off" autocapitalize="off"></div><div id="fb"></div></div><div class="row" style="justify-content:center"><button class="btn primary lg" id="ck">Kiểm tra</button></div></div>`;
    $("#a2",v).focus(); $("#a2",v).onkeydown=e=>{ if(e.key==="Enter"){ e.preventDefault(); $("#a3",v).focus(); } }; $("#a3",v).onkeydown=e=>{ if(e.key==="Enter") $("#ck",v).click(); };
    $("#ck",v).onclick=()=>{ const g2=okAns($("#a2",v).value,x[1]), g3=okAns($("#a3",v).value,x[2]); const good=g2&&g3; $("#a2",v).classList.add(g2?"ok":"no"); $("#a3",v).classList.add(g3?"ok":"no"); if(good) ok++; Fun.sfx(good?"right":"wrong"); Speech.speak(say(x));
      $("#fb",v).innerHTML=`<p style="margin:6px 0"><b class="${good?"rf-en":""}">${good?"Chính xác!":"Đáp án:"}</b> ${esc(x[0])} – ${esc(x[1])} – ${esc(x[2])}</p>`; const b=$("#ck",v); b.textContent="Tiếp"; b.onclick=()=>{ i++; show(); }; }; };
  show(); });
})();
