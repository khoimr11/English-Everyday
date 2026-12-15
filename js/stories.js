/* Cacao English — Friends of the worlds: a 3-part story per vocabulary world + collectible cards */
(function(){
const A = window.App, {route,view,$,$$,esc} = A;
// [world, friend name, animal glyph, Vietnamese role, [ [en, vi] x3 ] ]
const F = [
 ["basics","Mochi","🐰","Cô thỏ bán bánh ở chợ sáng",[
  ["Hello! I'm Mochi. I sell rice cakes at the morning market. Every day I wake up at five and open my small shop.","Xin chào! Mình là Mochi. Mình bán bánh gạo ở chợ sáng. Ngày nào mình cũng dậy lúc năm giờ và mở tiệm nhỏ của mình."],
  ["Today a hungry cat came to my shop. He had no money, but he could count to one hundred in English. So I gave him two cakes.","Hôm nay có một chú mèo đói ghé tiệm. Cậu ấy không có tiền, nhưng đếm được đến một trăm bằng tiếng Anh. Thế là mình tặng cậu hai cái bánh."],
  ["Now Cacao helps me every Sunday. He says the prices, the colours and the time to every customer. We are a good team!","Giờ Cacao giúp mình mỗi Chủ nhật. Cậu ấy đọc giá, màu sắc và giờ giấc cho từng khách. Tụi mình là một đội tuyệt vời!"]]],
 ["life","Bao","🐼","Anh gấu trúc chủ quán phở góc phố",[
  ["Welcome to Bao's Noodle Corner! The soup is hot and the music is loud. What would you like today?","Chào mừng đến Góc Phở của Bao! Nước dùng nóng hổi, nhạc thì to. Hôm nay bạn muốn ăn gì?"],
  ["Oh no, I have a fever and my shop is full of people. Could you take the orders for me, please?","Ôi không, mình bị sốt mà quán lại đông khách. Bạn nhận order giúp mình được không?"],
  ["You did it! Every customer paid, smiled and asked for more. Next week, let's go to the city festival together.","Bạn làm được rồi! Khách nào cũng trả tiền, cười tươi và gọi thêm. Tuần sau tụi mình cùng đi lễ hội thành phố nhé."]]],
 ["travel","Pip","🐧","Cậu chim cánh cụt mê du lịch",[
  ["Hi, I'm Pip. I'm a penguin, but I hate the cold! I have a passport, a map and one big dream: Japan in spring.","Chào, mình là Pip. Mình là chim cánh cụt nhưng ghét lạnh lắm! Mình có hộ chiếu, bản đồ và một giấc mơ lớn: Nhật Bản mùa xuân."],
  ["My flight was delayed and the hotel lost my booking. I stayed calm and asked politely. They gave me a room with a view!","Chuyến bay của mình bị trễ, khách sạn lại làm mất đặt phòng. Mình giữ bình tĩnh và hỏi thật lịch sự. Họ cho mình một phòng có view đẹp!"],
  ["Under the cherry blossoms, I wrote a postcard to you: thank you for every word. The world is smaller when you can ask for help.","Dưới tán hoa anh đào, mình viết tấm bưu thiếp gửi bạn: cảm ơn vì từng chữ. Thế giới nhỏ lại khi bạn biết cách nhờ giúp đỡ."]]],
 ["people","Luna","🦉","Cô cú lắng nghe tâm sự",[
  ["Good evening. I'm Luna. At night, many animals visit my tree to talk about their feelings. I mostly listen.","Chào buổi tối. Mình là Luna. Ban đêm nhiều con vật ghé cây của mình để kể chuyện cảm xúc. Mình chủ yếu là lắng nghe."],
  ["Two friends had a big argument today. I asked them to say how they felt, not what the other did wrong. It worked.","Hôm nay hai người bạn cãi nhau to. Mình bảo họ nói mình cảm thấy thế nào, chứ đừng nói người kia sai gì. Và nó hiệu quả."],
  ["You know, words can hurt or heal. Now you have the words to say: I understand, I'm proud of you, I'm here for you.","Bạn biết không, lời nói có thể làm đau hoặc chữa lành. Giờ bạn đã có những câu để nói: mình hiểu, mình tự hào về bạn, mình ở đây vì bạn."]]],
 ["work","Otto","🦦","Anh rái cá trưởng nhóm chăm chỉ",[
  ["Morning! I'm Otto, team leader at River Office. I have three meetings, forty emails and one coffee. Let's begin.","Chào buổi sáng! Mình là Otto, trưởng nhóm ở Văn phòng Bờ Sông. Mình có ba cuộc họp, bốn mươi email và một ly cà phê. Bắt đầu thôi."],
  ["My big presentation is tomorrow and I'm nervous. Can you help me with the slides and practise the opening with me?","Mai là buổi thuyết trình lớn mà mình hồi hộp quá. Bạn giúp mình làm slide và tập phần mở đầu cùng mình được không?"],
  ["The boss loved it! She said my English sounded clear and confident. Drinks are on me, partner.","Sếp rất thích! Chị ấy nói tiếng Anh của mình rõ ràng và tự tin. Hôm nay mình bao nhé, cộng sự."]]],
 ["business","Kiko","🦊","Cô cáo khởi nghiệp bán hàng online",[
  ["I'm Kiko, and I just started my own online shop. I sell handmade lamps. Sales are slow, but my plan is big.","Mình là Kiko, vừa mở shop online riêng. Mình bán đèn làm thủ công. Doanh số còn chậm nhưng kế hoạch thì lớn."],
  ["A big buyer from abroad wants a lower price. Let's negotiate together: we offer free shipping, not a discount.","Một khách sỉ lớn ở nước ngoài muốn giảm giá. Cùng đàm phán nhé: mình tặng phí ship, chứ không giảm giá."],
  ["We closed the deal! Revenue doubled this quarter. Thank you, partner. Every good business starts with a good conversation.","Chốt đơn rồi! Doanh thu quý này tăng gấp đôi. Cảm ơn cộng sự. Mọi việc kinh doanh tốt đều bắt đầu từ một cuộc trò chuyện tốt."]]],
 ["tech","Bit","🐙","Bạn bạch tuộc lập trình viên tám tay",[
  ["Hello, world! I'm Bit. With eight arms, I can type on four keyboards at once. Today I'm building an app.","Xin chào thế giới! Mình là Bit. Có tám tay nên mình gõ được bốn bàn phím cùng lúc. Hôm nay mình đang làm một ứng dụng."],
  ["There's a bug and the app keeps crashing. Let's read the error message slowly. The answer is usually right there.","Có lỗi và app cứ bị sập. Cùng đọc chậm thông báo lỗi nhé. Câu trả lời thường nằm ngay ở đó."],
  ["We fixed it and launched! Ten thousand people downloaded our app tonight. Let's update the password and celebrate.","Sửa xong và ra mắt rồi! Tối nay có mười nghìn người tải app của tụi mình. Đổi mật khẩu rồi ăn mừng thôi."]]],
 ["academic","Professor Hoot","🦔","Giáo sư nhím luyện thi IELTS",[
  ["Ah, a new student! I'm Professor Hoot. My spikes are sharp, but my advice is sharper. Shall we study?","À, học trò mới! Ta là Giáo sư Hoot. Gai của ta sắc, nhưng lời khuyên còn sắc hơn. Học chứ?"],
  ["Remember: an essay needs a clear position, two strong reasons and one good example. Do not just list ideas.","Nhớ nhé: một bài luận cần quan điểm rõ ràng, hai lý do mạnh và một ví dụ hay. Đừng chỉ liệt kê ý."],
  ["Outstanding work! Your arguments are logical and your vocabulary is precise. You are ready for the exam.","Xuất sắc! Lập luận của em chặt chẽ và từ vựng chính xác. Em đã sẵn sàng đi thi rồi."]]],
 ["society","Leo","🦁","Chú sư tử phóng viên thời sự",[
  ["Breaking news! I'm Leo, reporter for the Jungle Times. Today our town votes on a new park. Everyone has an opinion.","Tin nóng! Mình là Leo, phóng viên báo Rừng Xanh. Hôm nay thị trấn bỏ phiếu về công viên mới. Ai cũng có ý kiến riêng."],
  ["Some say the park helps families, others say it costs too much. A good reporter listens to both sides before writing.","Người bảo công viên tốt cho gia đình, người bảo tốn kém quá. Phóng viên giỏi phải nghe cả hai phía rồi mới viết."],
  ["My article was on the front page! Readers said it was fair and clear. Thank you for helping me find the right words.","Bài của mình lên trang nhất! Độc giả khen công bằng và dễ hiểu. Cảm ơn bạn đã giúp mình tìm đúng từ."]]],
 ["nature","Shelly","🐢","Bà rùa già canh giữ rạn san hô",[
  ["I'm Shelly. I'm one hundred and twenty years old, and I have seen this ocean change many times.","Ta là Shelly. Ta đã một trăm hai mươi tuổi và đã thấy đại dương này đổi thay nhiều lần."],
  ["This summer the water is too warm and the coral is turning white. We must tell the world, in a language the world understands.","Mùa hè này nước quá ấm và san hô đang bạc trắng. Chúng ta phải kể cho thế giới nghe, bằng thứ tiếng thế giới hiểu được."],
  ["Thanks to your message, divers came to clean the reef. Small actions, repeated every day, can save a whole ocean.","Nhờ thông điệp của cháu, thợ lặn đã đến dọn rạn san hô. Việc nhỏ làm mỗi ngày có thể cứu cả một đại dương."]]],
 ["homelife","Nana","🐨","Bà gấu koala yêu bếp núc",[
  ["Come in, dear, take off your shoes. I'm Nana. The soup is on the stove and the laundry is still on the line.","Vào đi con, cởi giày ra nào. Bà là Nana. Nồi canh đang trên bếp, còn quần áo thì vẫn phơi trên dây."],
  ["The sink is leaking and the grandchildren are coming tonight. Could you call the plumber and help me tidy up?","Bồn rửa bị rò mà tối nay các cháu lại sang. Con gọi thợ sửa ống nước rồi dọn dẹp giúp bà được không?"],
  ["Everyone is here, the table is full and the house smells of cinnamon. Home is not a place, dear. It's the people.","Cả nhà đông đủ, bàn đầy thức ăn, nhà thơm mùi quế. Nhà không phải là một nơi đâu con. Nhà là những con người."]]],
 ["speak","Rio","🦜","Cậu vẹt MC nói cực duyên",[
  ["Hey hey! Rio here, the chattiest parrot in town. Small talk? Big talk? Any talk! Let's have some fun.","Ê ê! Rio đây, chú vẹt nói nhiều nhất phố. Chuyện phiếm? Chuyện lớn? Chuyện gì cũng được! Vui lên nào."],
  ["Here's my secret: you don't need perfect grammar to sound natural. Just say 'you know', 'kind of' and smile.","Bí mật của mình nè: không cần ngữ pháp hoàn hảo mới nghe tự nhiên. Cứ nói 'you know', 'kind of' rồi cười lên."],
  ["Wow, you sound like a native now! Ready to host the show with me tonight? Break a leg, superstar!","Trời, giờ bạn nói như người bản xứ luôn! Sẵn sàng dẫn chương trình với mình tối nay chưa? Chúc may mắn nha, siêu sao!"]]]
];
const NEED=[1,4,8];
const byW = Object.fromEntries(F.map(f=>[f[0],f]));
const prog = wid => { const w=(window.VOCAB_WORLDS||[]).find(x=>x.id===wid); if(!w) return {c:0,g:0,n:12};
  const cr=w.topics.map(t=>A.crowns?A.crowns(t[0]):0); return {c:cr.filter(x=>x>0).length, g:cr.filter(x=>x>=5).length, n:cr.length}; };
const read = () => (A.state.flags.story=A.state.flags.story||{});
// card rarity: 0 none, 1 common (met), 2 rare (all 3 chapters read), 3 legendary (every topic 5 crowns)
function rarity(wid){ const r=read()[wid]||0, p=prog(wid); return p.g>=p.n?3: r>=3?2: r>=1?1:0; }
const RAR=["","Thường","Hiếm","Huyền thoại"];
function card(f,big){ const rr=rarity(f[0]), w=(window.VOCAB_WORLDS||[]).find(x=>x.id===f[0])||{color:"#888"};
  return `<a class="sc r${rr} ${big?"big":""}" href="#/friends/${f[0]}" style="--c:${w.color}"><span class="sc-shine"></span><span class="sc-art">${rr?Art.img(f[2],big?120:76):Art.img("🔒",big?80:48)}</span><b>${rr?esc(f[1]):"???"}</b><small>${rr?esc(f[3]):"Học vùng "+esc(w.name||"")+" để gặp"}</small>${rr?`<i class="sc-r">${"★".repeat(rr)} ${RAR[rr]}</i>`:""}</a>`; }
// Panel for the world page
window.Story = { panel(wid){ const f=byW[wid]; if(!f) return ""; const p=prog(wid), r=read()[wid]||0;
  return `<section class="sp reveal" style="--c:${((window.VOCAB_WORLDS||[]).find(x=>x.id===wid)||{}).color}"><div class="sp-head">${Art.img(f[2],72,"floaty")}<div><small>Người bạn của vùng</small><h3>${esc(f[1])}</h3><p>${esc(f[3])}</p></div></div>
    <div class="sp-ch">${f[4].map((c,i)=>{ const open=p.c>=NEED[i]; return `<a class="sp-c ${open?"open":""} ${r>i?"read":""}" ${open?`href="#/friends/${wid}/${i+1}"`:""}><b>Chương ${i+1}</b><small>${open?(r>i?"Đã đọc ✓":"Mở rồi, đọc ngay"):`🔒 Cần ${NEED[i]} chủ đề có 👑`}</small></a>`; }).join("")}</div></section>`; },
  card, rarity, FRIENDS:F };
route(/^\/friends$/, ()=>{ const v=view(); const got=F.filter(f=>rarity(f[0])>0).length;
  v.innerHTML=`${A.backLink("/mindmap","Thế giới từ vựng")}<div class="reveal"><div class="eyebrow">Bộ sưu tập · ${got}/${F.length} bạn</div><h1 class="display" style="font-size:clamp(30px,6vw,52px);margin:6px 0">Những người bạn <span class="hl">của Cacao</span></h1><p class="sub">Mỗi vùng từ vựng có một người bạn và một câu chuyện 3 chương. Đọc hết truyện để thẻ lên Hiếm, đạt 5 vương miện ở cả 12 chủ đề để thẻ thành Huyền thoại.</p></div>
  <div class="sc-grid">${F.map(f=>card(f)).join("")}</div>${A.eventCards?A.eventCards():""}`; });
route(/^\/friends\/(\w+)(?:\/(\d))?$/, (wid,ch)=>{ const f=byW[wid]; if(!f) return A.go("/friends"); const v=view(); const p=prog(wid);
  const w=(window.VOCAB_WORLDS||[]).find(x=>x.id===wid);
  if(!ch){ v.innerHTML=`${A.backLink("/friends","Bộ sưu tập")}<div class="sc-one">${card(f,true)}</div>${Story.panel(wid)}<a class="btn primary lg" style="display:flex;justify-content:center;margin:14px auto;max-width:320px" href="#/mindmap/w/${wid}">Vào vùng ${esc(w.name)}</a>`; return; }
  const i=+ch-1; if(i<0||i>2||p.c<NEED[i]) { A.toast(`Cần ${NEED[Math.max(0,Math.min(2,i))]} chủ đề có vương miện để mở chương này`); return A.go("/friends/"+wid); }
  const [en,vi]=f[4][i];
  v.innerHTML=`${A.backLink("/mindmap/w/"+wid,w.name)}<article class="st reveal" style="--c:${w.color}"><div class="st-scene"><span class="st-bg"></span>${Art.img(f[2],150,"floaty")}<span class="st-cacao">${Fun.mascot("happy",86,"float")}</span></div>
    <div class="eyebrow">Chương ${i+1}/3 · ${esc(f[1])}</div><div class="st-bubble"><p class="st-en">${A.wordSpans?A.wordSpans(en):esc(en)}</p><p class="st-vi" hidden>${esc(vi)}</p></div>
    <div class="row wrap" style="gap:8px;justify-content:center"><button class="btn" id="stPlay">🔊 Nghe</button><button class="btn" id="stSlow">🐢 Chậm</button><button class="btn ghost" id="stVi">Xem nghĩa</button></div>
    ${(window.STORY_Q&&STORY_Q[wid])?(([q,o,c])=>`<div class="st-q"><b>❓ ${esc(q)}</b><div class="st-qo">${o.map((x,k)=>`<button class="ls-opt" data-k="${k}" data-c="${c}">${esc(x)}</button>`).join("")}</div></div>`)(STORY_Q[wid][i]):""}
    <button class="btn primary lg" id="stDone" style="display:flex;margin:18px auto 0;min-width:240px;justify-content:center">${i<2?"Xong chương "+(i+1):"Kết thúc câu chuyện"}</button></article>`;
  $("#stPlay",v).onclick=()=>Speech.speak(en); $("#stSlow",v).onclick=()=>Speech.speak(en,{slow:true});
  $("#stVi",v).onclick=e=>{ const h=$(".st-vi",v); h.hidden=!h.hidden; e.target.textContent=h.hidden?"Xem nghĩa":"Ẩn nghĩa"; };
  setTimeout(()=>Speech.speak(en),500);
  const qd=$(".st-q",v); if(qd){ const dn=$("#stDone",v); dn.disabled=true; $$(".st-qo .ls-opt",v).forEach(b=>b.onclick=()=>{ const good=b.dataset.k===b.dataset.c; Fun.sfx(good?"right":"wrong"); if(good){ $$(".st-qo .ls-opt",v).forEach(x=>{ x.disabled=true; if(x.dataset.k===x.dataset.c) x.classList.add("right"); }); dn.disabled=false; A.addXP(3); } else { b.classList.add("wrong"); b.disabled=true; } }); }
  $("#stDone",v).onclick=()=>{ const r=read(); const before=rarity(wid); if((r[wid]||0)<i+1){ r[wid]=i+1; A.addXP(10); } A.save(); const after=rarity(wid);
    if(after>before){ A.confetti&&A.confetti(); A.toast(after===1?`Đã gặp ${f[1]}! Thẻ mới vào bộ sưu tập`:`Thẻ ${f[1]} lên ${RAR[after]}!`); A.go("/friends/"+wid); }
    else A.go("/mindmap/w/"+wid); };
});
})();
