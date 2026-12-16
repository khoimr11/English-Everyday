/* Cacao English: "Nhập vai nói", routes /speak-role and /speak-role/:id */
(function(){
const A=window.App,{route,view,$,$$,esc}=A;
if(!document.getElementById("rp-style")){const s=document.createElement("style");s.id="rp-style";s.textContent=`
.rp-box{max-width:100%;overflow:hidden}.rp-who{display:flex;gap:10px;align-items:flex-start;margin:8px 0 12px}
.rp-bubble{flex:1;min-width:0;padding:12px 14px;border-radius:16px;background:rgba(127,127,127,.14);color:inherit;border:1px solid rgba(127,127,127,.3);overflow-wrap:anywhere}
.rp-bubble small{display:block;opacity:.65;margin-bottom:4px}.rp-en{font-weight:700;font-size:17px}.rp-vi{opacity:.7;margin-top:4px;font-size:14px}
.rp-task{margin:10px 0;padding:10px 12px;border-radius:12px;background:rgba(127,127,127,.12);overflow-wrap:anywhere}
.rp-model{margin:8px 0;padding:10px 12px;border-radius:12px;border:1px dashed var(--line,rgba(127,127,127,.5));overflow-wrap:anywhere}
.rp-row{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;align-items:center}
.rp-mic.rec{background:#E5484D;color:#fff}.rp-ta{width:100%;box-sizing:border-box;min-height:70px;padding:10px;border-radius:12px;border:1px solid var(--line,rgba(127,127,127,.5));background:rgba(127,127,127,.1);color:inherit;font:inherit}
.rp-res{display:flex;gap:12px;align-items:center;margin-top:10px}.rp-res .cl-words{flex:1;min-width:0;overflow-wrap:anywhere;line-height:1.7}
.rp-list{display:grid;gap:10px;margin-top:12px}.rp-list a{display:flex;gap:12px;align-items:center;padding:12px;border-radius:14px;border:1px solid var(--line,rgba(127,127,127,.3));text-decoration:none;color:inherit}
.rp-list a>div{min-width:0}.rp-ic{font-size:28px}.rp-ans{display:flex;gap:8px;align-items:flex-start;padding:8px 0;border-bottom:1px solid rgba(127,127,127,.2);overflow-wrap:anywhere}.rp-ans>span{flex:1;min-width:0}
.rp-dots{display:flex;gap:6px;margin:6px 0}.rp-dots i{flex:1;height:6px;border-radius:3px;background:rgba(127,127,127,.3)}.rp-dots i.on{background:#58A700}
.rp-big{font-size:48px;font-weight:900}.rp-end{text-align:center}.rp-end .rp-ans{text-align:left}
`;document.head.appendChild(s);}
/* each turn: [their line, vi gloss, vi hint, model answer] */
const S={
call:{n:"Cuộc gọi khách hàng",ic:"📞",d:"Khách gọi hỏi về đơn hàng giao trễ, bạn là nhân viên hỗ trợ.",T:[
["Hello, I'm calling about my order. It was supposed to arrive three days ago.","Xin chào, tôi gọi về đơn hàng. Lẽ ra nó đã đến cách đây ba ngày.","Chào khách, xin lỗi về sự bất tiện và hỏi mã đơn hàng.","Hello, I'm sorry for the trouble. Could I have your order number, please?"],
["Sure, it's number four five seven eight.","Vâng, mã đơn là bốn năm bảy tám.","Nói bạn đang kiểm tra hệ thống và nhờ khách chờ một chút.","Thank you. Let me check the system. Could you hold on for a moment?"],
["Okay. So where is my package?","Vâng. Vậy gói hàng của tôi đang ở đâu?","Giải thích: hàng bị trễ do hãng vận chuyển, sẽ đến ngày mai.","It was delayed by the carrier, but it will arrive tomorrow."],
["That's not good enough. I needed it for a birthday.","Vậy chưa ổn. Tôi cần nó cho sinh nhật.","Xin lỗi chân thành và đề nghị giảm giá cho đơn sau.","I truly apologize. I can give you a ten percent discount on your next order."],
["Alright, thank you for your help.","Được rồi, cảm ơn bạn đã giúp.","Cảm ơn khách và hỏi còn cần hỗ trợ gì không.","You're welcome. Is there anything else I can help you with?"]]},
supplier:{n:"Đàm phán nhà cung cấp",ic:"🤝",d:"Thương lượng giá và số lượng đặt tối thiểu (MOQ) với nhà cung cấp.",T:[
["Thanks for contacting us. Which product are you interested in?","Cảm ơn đã liên hệ. Bạn quan tâm sản phẩm nào?","Nói bạn quan tâm mẫu bàn gỗ và muốn biết giá.","I'm interested in your wooden desk, and I'd like to know the price."],
["The price is twenty dollars per unit, and the minimum order is five hundred pieces.","Giá hai mươi đô một cái, đặt tối thiểu năm trăm cái.","Nói MOQ hơi cao, bạn muốn bắt đầu với hai trăm cái.","The minimum order is a bit high for us. Could we start with two hundred pieces?"],
["Two hundred is difficult. We could do three hundred.","Hai trăm thì khó. Chúng tôi có thể làm ba trăm.","Đồng ý ba trăm nếu giá giảm còn mười tám đô.","Three hundred works if you can lower the price to eighteen dollars."],
["Eighteen is too low. How about nineteen?","Mười tám thấp quá. Mười chín thì sao?","Chấp nhận giá mười chín và hỏi thời gian sản xuất.","Nineteen is fine. How long will production take?"],
["About four weeks after payment.","Khoảng bốn tuần sau khi thanh toán.","Chốt đơn và nhờ họ gửi hóa đơn.","Great, we have a deal. Please send me the invoice."]]},
oneonone:{n:"Họp 1:1 với quản lý",ic:"🧑‍💼",d:"Báo cáo tiến độ và đưa ra một đề nghị với quản lý.",T:[
["Hi, thanks for joining. How are things going this week?","Chào, cảm ơn bạn đã tham gia. Tuần này mọi việc thế nào?","Nói mọi việc ổn và bạn đã hoàn thành báo cáo doanh số.","Things are going well. I finished the sales report yesterday."],
["Great. Are you on track with the new product launch?","Tốt. Bạn có kịp tiến độ ra mắt sản phẩm mới không?","Nói bạn đang đúng tiến độ, còn phần hình ảnh chưa xong.","Yes, I'm on track. I only need to finish the product photos."],
["Is there anything blocking you?","Có gì đang cản trở bạn không?","Nói bạn đang chờ nhóm thiết kế gửi file.","I'm waiting for the design team to send me the files."],
["I'll talk to them. Anything else you'd like to discuss?","Tôi sẽ nói với họ. Bạn còn muốn bàn gì nữa không?","Đề nghị được tham gia một khóa học quảng cáo.","I'd like to join an advertising course to improve my skills."],
["That sounds reasonable. Send me the details.","Nghe hợp lý đấy. Gửi tôi thông tin nhé.","Cảm ơn và hứa gửi thông tin trong hôm nay.","Thank you so much. I'll send you the details today."]]},
meeting:{n:"Họp video",ic:"💻",d:"Tự giới thiệu và báo cáo công việc của bạn trong cuộc họp trực tuyến.",T:[
["Good morning, everyone. Let's start with a quick introduction. Could you go first?","Chào buổi sáng mọi người. Ta bắt đầu bằng phần giới thiệu nhanh. Bạn nói trước được không?","Chào mọi người, nói tên và vị trí của bạn.","Good morning, everyone. My name is Khoi, and I work on the e-commerce team."],
["Thanks. What are you working on right now?","Cảm ơn. Bạn đang làm việc gì lúc này?","Nói bạn đang tối ưu danh sách sản phẩm trên sàn.","I'm optimizing our product listings on the marketplace."],
["How is it going so far?","Đến giờ mọi việc thế nào?","Nói doanh số tăng mười phần trăm so với tháng trước.","Sales are up ten percent compared to last month."],
["Impressive. Do you need any support from the team?","Ấn tượng đấy. Bạn có cần nhóm hỗ trợ gì không?","Nhờ nhóm marketing chia sẻ thêm ý tưởng quảng cáo.","Yes, I'd appreciate some advertising ideas from the marketing team."],
["Sure. Anything else before we move on?","Được. Còn gì nữa trước khi sang mục khác không?","Cảm ơn mọi người, nói bạn sẽ gửi báo cáo cuối tuần.","No, that's all. Thank you, everyone. I'll send my report by Friday."]]}
};
const keys=["call","supplier","oneonone","meeting"];
const best=k=>((A.state.flags.speakRole||{})[k])||0;
const NULLSC=()=>({heard:"",total:0,perWord:[]});
let cleanup=null;
function words(t){return (window.Speech&&Speech.words)?Speech.words(t):String(t).toLowerCase().replace(/[^a-z0-9' ]/g," ").split(/\s+/).filter(Boolean);}
function typedScore(target,txt){const tw=words(target),hw=words(txt),set={};hw.forEach(w=>set[w]=(set[w]||0)+1);
  const pw=tw.map(w=>{const ok=set[w]>0;if(ok)set[w]--;return {w,s:ok?"ok":"bad"};});
  const n=pw.filter(p=>p.s==="ok").length;return {heard:txt.trim(),total:tw.length?Math.round(n/tw.length*100):0,perWord:pw};}
function resHTML(sc){return `<div class="rp-res"><div class="cl-score" style="--s:${sc.total}">${sc.total}</div><div class="cl-words">${(sc.perWord||[]).map(p=>`<span class="${p.s==="ok"?"ok":"bad"}">${esc(p.w)}</span>`).join(" ")}</div></div>`;}

route(/^\/speak-role$/,()=>{
  document.title="Nhập vai nói";const v=view();
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="reveal"><div class="eyebrow">Hội thoại công sở · 5 lượt mỗi tình huống</div><h1 class="display">Nhập vai nói</h1>
  <p class="muted">Nghe người kia nói, xem gợi ý tiếng Việt rồi nói bằng tiếng Anh. Cacao chấm từng từ.</p></section>
  <div class="rp-list">${keys.map(k=>{const s=S[k],b=best(k);return `<a href="#/speak-role/${k}"><span class="rp-ic">${s.ic}</span><div><b>${esc(s.n)}</b><div class="muted">${esc(s.d)}</div><div class="small muted">${b?`Điểm cao nhất: ${b}/100`:"Chưa thử"}</div></div></a>`}).join("")}</div>`;
});
route(/^\/speak-role\/(\w+)$/,key=>{
  const s=S[key];if(!s){location.hash="#/speak-role";return;}
  document.title="Nhập vai nói";const v=view();let i=0,scores=[],h=null,gone=false;
  const stopAll=()=>{gone=true;try{h&&h.stop();}catch(e){}h=null;try{Speech.stop();}catch(e){}window.removeEventListener("hashchange",stopAll);};
  if(cleanup)cleanup();cleanup=stopAll;window.addEventListener("hashchange",stopAll);
  const back=A.backLink("/speak-role","Tình huống");
  function draw(){
    if(i>=s.T.length)return end();
    const t=s.T[i];let tries=0,shown=false;
    v.innerHTML=`${back}<div class="rp-dots">${s.T.map((_,k)=>`<i class="${k<=i?"on":""}"></i>`).join("")}</div>
    <div class="rp-box"><div class="rp-who">${window.Fun&&Fun.mascot?Fun.mascot("think",64,"float"):""}<div class="rp-bubble"><small>${esc(s.n)} · Lượt ${i+1}/${s.T.length}</small><div class="rp-en">${esc(t[0])}</div><div class="rp-vi">${esc(t[1])}</div><button class="btn sm" id="rpP" type="button">🔊 Nghe lại</button></div></div>
    <div class="rp-task"><small class="muted">Bạn nói gì?</small><div>${esc(t[2])}</div></div>
    <div class="rp-row"><button class="btn sm" id="rpM" type="button">Xem câu mẫu</button></div><div id="rpMod"></div>
    <div class="rp-row">${Speech.srOK?`<button class="btn primary rp-mic" id="rpR" type="button">🎙️ Nói</button>`:""}<button class="btn sm ghost" id="rpT" type="button">⌨️ Gõ câu trả lời</button></div>
    <div id="rpTy"></div><div id="rpRes"></div><div id="rpNx"></div></div>`;
    $("#rpP").onclick=()=>Speech.speak(t[0]);A.later(()=>{if(!gone)Speech.speak(t[0]);},350);
    $("#rpM").onclick=()=>{shown=!shown;$("#rpM").textContent=shown?"Ẩn câu mẫu":"Xem câu mẫu";$("#rpMod").innerHTML=shown?`<div class="rp-model"><div class="rp-en">${esc(t[3])}</div><button class="btn sm" id="rpMs" type="button">🔊 Nghe mẫu</button></div>`:"";if(shown)$("#rpMs").onclick=()=>Speech.speak(t[3]);};
    const showRes=sc=>{tries++;scores[i]=Math.max(scores[i]||0,sc.total);$("#rpRes").innerHTML=resHTML(sc)+`<div class="small muted">${esc(sc.heard?"Bạn nói: "+sc.heard:"")}</div>`;
      $("#rpNx").innerHTML=`<div class="rp-row"><button class="btn" id="rpRt" type="button">Thử lại</button><button class="btn primary" id="rpN" type="button">${i===s.T.length-1?"Xem kết quả":"Tiếp"}</button></div>`;
      $("#rpRt").onclick=()=>{$("#rpRes").innerHTML="";$("#rpNx").innerHTML="";const b=$("#rpR");b&&b.focus();};
      $("#rpN").onclick=()=>{i++;draw();window.scrollTo(0,0);};};
    const typed=()=>{$("#rpTy").innerHTML=`<textarea class="rp-ta" id="rpTa" placeholder="Gõ câu trả lời bằng tiếng Anh"></textarea><div class="rp-row"><button class="btn primary" id="rpTk" type="button">Chấm điểm</button></div>`;
      $("#rpTk").onclick=()=>{const x=$("#rpTa").value;if(!x.trim())return;showRes(typedScore(t[3],x));};};
    $("#rpT").onclick=typed;
    const mic=$("#rpR");
    if(mic)mic.onclick=async()=>{
      if(h){try{h.stop();}catch(e){}return;}
      mic.classList.add("rec");mic.textContent="⏺ Đang nghe… (bấm để dừng)";
      let r;try{h=Speech.listen({});}catch(e){h=null;}
      if(!h){mic.classList.remove("rec");mic.textContent="🎙️ Nói";typed();return;}
      const hh=h;A.later(()=>{if(h===hh)try{hh.stop();}catch(e){}},Math.max(4000,t[3].split(" ").length*800));
      try{r=await hh.promise;}catch(e){r=null;}
      if(gone)return;h=null;mic.classList.remove("rec");mic.textContent="🎙️ Nói lại";
      let sc=null;try{sc=(Speech.score(t[3],r||{alts:[]})||NULLSC());}catch(e){sc=NULLSC();}
      if(!sc.heard){$("#rpRes").innerHTML=`<p class="small muted">Chưa nghe rõ. Thử lại hoặc gõ câu trả lời nhé.</p>`;typed();return;}
      showRes(sc);};
    if(!Speech.srOK)typed();
  }
  function end(){
    stopAll();const avg=Math.round(scores.reduce((a,b)=>a+(b||0),0)/s.T.length);const f=A.state.flags;f.speakRole=f.speakRole||{};
    const prev=f.speakRole[key]||0,nb=avg>prev;if(nb||f.speakRole[key]==null)f.speakRole[key]=Math.max(avg,prev);const xp=5+Math.round(avg/10);A.addXP(xp);A.save();window.Fun&&Fun.sfx&&Fun.sfx("level");
    v.innerHTML=`${back}<div class="rp-end">${window.Fun&&Fun.mascot?Fun.mascot(avg>=70?"proud":"happy",96,"float"):""}<div class="eyebrow">${esc(s.n)}</div><div class="rp-big">${avg}<small>/100</small></div>
    <p>+${xp} XP${nb?" · Kỷ lục mới!":` · Cao nhất: ${prev}/100`}</p><h3 style="text-align:left">Câu mẫu</h3>
    ${s.T.map((t,k)=>`<div class="rp-ans"><button class="btn sm" data-say="${k}" type="button" aria-label="Nghe">🔊</button><span>${esc(t[3])}<small class="muted"> · ${scores[k]||0}</small></span></div>`).join("")}
    <div class="rp-row" style="justify-content:center"><a class="btn primary" href="#/speak-role/${key}" onclick="event.preventDefault();App.render()">Chơi lại</a><a class="btn" href="#/speak-role">Tình huống khác</a></div></div>`;
    $$("[data-say]",v).forEach(b=>b.onclick=()=>Speech.speak(s.T[+b.dataset.say][3]));
    if(avg>=80)A.later(()=>A.confetti&&A.confetti(),300);
  }
  draw();
});
})();
