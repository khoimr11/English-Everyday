/* Cacao English: "Nói theo câu công sở", routes /shadow-biz and /shadow-biz/:set */
(function(){
const A=window.App,{route,view,$,$$,esc}=A;
if(!document.getElementById("sb-style")){const s=document.createElement("style");s.id="sb-style";s.textContent=`
.sb-list{display:grid;gap:10px;margin-top:12px}.sb-list a{display:flex;gap:12px;align-items:center;padding:12px;border-radius:14px;border:1px solid rgba(127,127,127,.3);text-decoration:none;color:inherit}
.sb-list a>div{min-width:0}.sb-ic{font-size:28px}
.sb-box{max-width:100%;overflow:hidden}.sb-dots{display:flex;gap:4px;margin:6px 0}.sb-dots i{flex:1;height:6px;border-radius:3px;background:rgba(127,127,127,.3)}.sb-dots i.on{background:#58A700}
.sb-card{padding:14px;border-radius:16px;background:rgba(127,127,127,.14);border:1px solid rgba(127,127,127,.3);overflow-wrap:anywhere;margin:10px 0}
.sb-en{font-weight:700;font-size:19px;line-height:1.4}.sb-vi{opacity:.75;margin-top:6px;font-size:14px}.sb-tip{margin-top:8px;padding:8px 10px;border-radius:10px;background:rgba(127,127,127,.12);font-size:13px}
.sb-row{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;align-items:center}.sb-mic.rec{background:#E5484D;color:#fff}
.sb-ta{width:100%;box-sizing:border-box;min-height:64px;padding:10px;border-radius:12px;border:1px solid rgba(127,127,127,.5);background:rgba(127,127,127,.1);color:inherit;font:inherit}
.sb-res{display:flex;gap:12px;align-items:center;margin-top:10px}.sb-res .cl-words{flex:1;min-width:0;overflow-wrap:anywhere;line-height:1.7}
.sb-end{text-align:center}.sb-big{font-size:48px;font-weight:900}.sb-ans{display:flex;gap:8px;align-items:flex-start;padding:8px 0;border-bottom:1px solid rgba(127,127,127,.2);overflow-wrap:anywhere;text-align:left}.sb-ans>span{flex:1;min-width:0}
`;document.head.appendChild(s);}
/* [English, Vietnamese, tip] */
const SETS={
meeting:{n:"Họp hành",ic:"🗓️",L:[
["Could we push the meeting to Thursday afternoon?","Mình dời cuộc họp sang chiều thứ Năm được không?","Nhấn push và Thursday; Could we lên giọng ở cuối câu hỏi."],
["Let's get started, since everyone is here now.","Bắt đầu thôi, vì mọi người đã có mặt đủ.","Nối Let's get thành 'lets-get'; nhấn started."],
["Can you walk us through the numbers?","Bạn trình bày từng bước các con số cho chúng tôi nhé?","Nối walk us thành 'wal-kus'; nhấn walk và numbers."],
["I'd like to add one more item to the agenda.","Tôi muốn thêm một mục nữa vào chương trình họp.","I'd like to nối nhanh; nhấn add và agenda."],
["Sorry to interrupt, but I have a quick question.","Xin lỗi vì ngắt lời, nhưng tôi có một câu hỏi nhanh.","Nhấn interrupt và quick; nói nhẹ nhàng, lịch sự."],
["Let's take this offline and follow up tomorrow.","Ta bàn riêng việc này và theo dõi tiếp vào ngày mai.","Nhấn offline và follow; âm t trong Let's take gần như nuốt."],
["Does anyone have any concerns before we move on?","Có ai còn băn khoăn gì trước khi ta chuyển tiếp không?","Câu hỏi Yes/No: lên giọng ở on; nhấn concerns."],
["Thanks for your time, everyone. Talk to you soon.","Cảm ơn mọi người đã dành thời gian. Hẹn sớm nói chuyện lại.","Xuống giọng ở cuối; nối Talk to you thành 'tokchu'."],
["I'll send out the meeting notes by end of day.","Tôi sẽ gửi biên bản họp trước cuối ngày.","Nối send out thành 'sen-dout'; nhấn notes và day."],
["Can everybody see my screen, or should I zoom in?","Mọi người thấy màn hình của tôi chưa, hay tôi nên phóng to?","Lên giọng ở screen, xuống giọng ở in; nhấn zoom."]]},
email:{n:"Email công việc",ic:"✉️",L:[
["I'm following up on the email I sent last week.","Tôi nhắn tiếp về email tôi đã gửi tuần trước.","Nhấn following và last; nối sent last thành 'sen-last'."],
["Please find the attached file for your review.","Vui lòng xem tệp đính kèm để bạn xem xét.","Nhấn find, attached và review; đọc đều, lịch sự."],
["I wanted to check if you had a chance to look.","Tôi muốn hỏi bạn đã có dịp xem qua chưa.","Nhấn check và chance; wanted to đọc nhanh 'wanna'."],
["Thanks for getting back to me so quickly.","Cảm ơn bạn đã phản hồi tôi nhanh như vậy.","Nối getting back to thành 'geding-back-to'; nhấn quickly."],
["Could you confirm the delivery date by Friday?","Bạn xác nhận ngày giao hàng trước thứ Sáu được không?","Nhấn confirm và Friday; lên giọng ở cuối câu."],
["I'll circle back with the numbers by end of day.","Tôi sẽ quay lại với các con số trước cuối ngày.","Nhấn circle và numbers; nối back with thành 'bak-with'."],
["Let me know if you have any questions.","Cho tôi biết nếu bạn có bất kỳ câu hỏi nào.","Nối Let me thành 'le-me'; nhấn know và questions."],
["Sorry for the delay in getting back to you.","Xin lỗi vì đã phản hồi bạn chậm trễ.","Nhấn Sorry và delay; xuống giọng nhẹ ở cuối."],
["I've copied my manager on this message for visibility.","Tôi đã cc quản lý của tôi vào thư này để nắm thông tin.","Nhấn copied và visibility; I've nối với copied."],
["Looking forward to hearing from you soon.","Mong sớm nhận được phản hồi từ bạn.","Nhấn forward và hearing; Looking forward đọc liền mạch."]]},
negotiate:{n:"Đàm phán",ic:"🤝",L:[
["That's a bit higher than our budget allows.","Mức đó cao hơn một chút so với ngân sách của chúng tôi.","Nhấn higher và budget; That's a bit nối nhanh."],
["Could you do better on the price if we order more?","Nếu đặt nhiều hơn, bạn giảm giá tốt hơn được không?","Nhấn better và more; lên giọng ở cuối câu hỏi."],
["We're willing to meet you halfway on this.","Chúng tôi sẵn sàng nhượng bộ một nửa với bạn việc này.","Nhấn willing và halfway; meet you nối thành 'meechu'."],
["I'm afraid we can't agree to those terms.","Tôi e là chúng tôi không thể đồng ý với các điều khoản đó.","Nhấn can't rõ để khỏi nghe thành can; nhấn terms."],
["What would it take to close this deal today?","Cần gì để chốt thỏa thuận này ngay hôm nay?","Nhấn take và close; would it nối thành 'wou-dit'."],
["Let's find a solution that works for both sides.","Hãy tìm giải pháp có lợi cho cả hai bên.","Nhấn solution và both; xuống giọng ở sides."],
["If you can commit to volume, we can adjust the rate.","Nếu bạn cam kết sản lượng, chúng tôi sẽ điều chỉnh giá.","Ngắt nhịp sau volume; nhấn commit và adjust."],
["We need a few days to review your offer.","Chúng tôi cần vài ngày để xem xét đề nghị của bạn.","Nhấn days và offer; review nhấn âm hai."],
["That sounds fair, so let's put it in writing.","Nghe công bằng đấy, vậy ta hãy ghi thành văn bản.","Nhấn fair và writing; put it nối thành 'pu-dit'."],
["Thank you for your flexibility throughout this process.","Cảm ơn sự linh hoạt của bạn trong suốt quá trình này.","flexibility nhấn âm thứ tư: flex-i-BI-li-ty; xuống giọng cuối."]]},
service:{n:"Chăm sóc khách hàng",ic:"🎧",L:[
["Thank you for calling. How can I help you today?","Cảm ơn bạn đã gọi. Hôm nay tôi giúp gì được cho bạn?","Nhấn calling và help; giọng ấm, xuống ở today."],
["I'm sorry for the inconvenience this has caused you.","Tôi xin lỗi vì sự bất tiện việc này gây ra cho bạn.","inconvenience nhấn âm hai: in-con-VEE-nience; giọng chân thành."],
["Could I have your order number, please?","Cho tôi xin mã đơn hàng của bạn được không?","Nhấn order và number; Could I nối thành 'cou-dai'."],
["Let me check that for you right away.","Để tôi kiểm tra việc đó cho bạn ngay.","Nối check that thành 'chek-that'; nhấn check và away."],
["Thanks for holding. I found the problem with your account.","Cảm ơn bạn đã chờ máy. Tôi đã thấy vấn đề ở tài khoản của bạn.","Nhấn holding, found và problem; ngắt nhịp sau holding."],
["We'll send you a replacement at no extra cost.","Chúng tôi sẽ gửi bạn hàng thay thế mà không thu thêm phí.","Nhấn replacement và extra; We'll đọc nhẹ."],
["You should receive a refund within five business days.","Bạn sẽ nhận được tiền hoàn trong vòng năm ngày làm việc.","Nhấn receive, refund và five; refund nhấn âm hai."],
["Is there anything else I can help you with?","Bạn còn cần tôi giúp gì khác không?","Nhấn anything và help; xuống giọng ở with."],
["I understand how frustrating that must be for you.","Tôi hiểu việc đó chắc hẳn khiến bạn bực mình thế nào.","Nhấn understand và frustrating; giọng thấu hiểu, chậm."],
["I'll escalate this to my supervisor and call you back.","Tôi sẽ chuyển việc này lên cấp trên và gọi lại cho bạn.","escalate nhấn âm đầu; nối call you thành 'caw-lyou'."]]},
present:{n:"Thuyết trình",ic:"📊",L:[
["Good morning, everyone. Thank you for joining us today.","Chào buổi sáng mọi người. Cảm ơn đã tham dự cùng chúng tôi hôm nay.","Nhấn morning và joining; mở đầu giọng tự tin, rõ ràng."],
["Today I'll walk you through our results for this quarter.","Hôm nay tôi sẽ trình bày kết quả quý này của chúng tôi.","Nhấn walk, results và quarter; nối Today I'll thành 'todayal'."],
["As you can see on this slide, sales grew twelve percent.","Như bạn thấy trên slide này, doanh số tăng mười hai phần trăm.","Nhấn see, grew và percent; ngắt nhịp sau slide."],
["The main reason for this growth was our new campaign.","Lý do chính của mức tăng này là chiến dịch mới của ta.","Nhấn main, growth và campaign; growth có âm th."],
["Let me highlight three key points before we continue.","Để tôi nhấn mạnh ba điểm chính trước khi ta tiếp tục.","Nhấn highlight, three và key; nghỉ nhẹ trước before."],
["Now I'd like to turn to the next topic.","Giờ tôi muốn chuyển sang chủ đề tiếp theo.","Nhấn turn và topic; Now xuống giọng, nghỉ một nhịp."],
["This chart shows how costs have changed over time.","Biểu đồ này cho thấy chi phí đã thay đổi thế nào theo thời gian.","Nhấn chart, costs và time; costs có cụm sts cuối."],
["To sum up, we are on track to hit our goal.","Tóm lại, chúng ta đang đúng tiến độ đạt mục tiêu.","Nhấn sum, track và goal; ngắt nhịp sau up."],
["I'd be happy to take any questions you may have.","Tôi rất sẵn lòng trả lời mọi câu hỏi bạn có.","Nhấn happy và questions; giọng thân thiện, mỉm cười."],
["That's a great question, and here is my answer.","Đó là câu hỏi hay, và đây là câu trả lời của tôi.","Nhấn great và answer; question ngắt nhịp sau dấu phẩy."]]},
smalltalk:{n:"Trò chuyện xã giao",ic:"☕",L:[
["How was your weekend? Did you do anything fun?","Cuối tuần của bạn thế nào? Bạn có làm gì vui không?","Câu 1 xuống giọng, câu 2 lên giọng ở fun."],
["It's been a pretty busy week, but I can't complain.","Tuần này khá bận, nhưng cũng không có gì phải than.","Nhấn busy và complain; nối can't complain đọc nhanh."],
["Do you want to grab a coffee after the meeting?","Bạn có muốn đi uống cà phê sau cuộc họp không?","Do you want to đọc nhanh 'dyuh-wanna'; lên giọng ở meeting."],
["I'm originally from Vietnam, but I live in Saigon.","Tôi gốc Việt Nam, nhưng tôi sống ở Sài Gòn.","Nhấn originally, Vietnam và live; originally nhấn âm hai."],
["Nice to meet you. I've heard a lot about you.","Rất vui được gặp bạn. Tôi đã nghe nhiều về bạn.","Nhấn Nice và lot; nối heard a lot thành 'hear-da-lot'."],
["How long have you been working at this company?","Bạn làm ở công ty này được bao lâu rồi?","Nhấn long và working; have you been nối nhanh."],
["The weather has been really nice lately, hasn't it?","Dạo này thời tiết thật đẹp, phải không?","Câu hỏi đuôi: lên giọng ở hasn't it nếu thật sự hỏi."],
["I'd love to hear more about your project sometime.","Tôi rất muốn nghe thêm về dự án của bạn khi nào đó.","Nhấn love, more và sometime; project danh từ nhấn âm đầu."],
["Have a great weekend, and see you on Monday.","Chúc cuối tuần vui vẻ, hẹn gặp bạn thứ Hai.","Nhấn great và Monday; nối see you thành 'seeyuh'."],
["It was great catching up with you today.","Hôm nay được trò chuyện cập nhật với bạn thật vui.","Nhấn great và catching; catching up đọc liền, xuống giọng cuối."]]}
};
const KEYS=["meeting","email","negotiate","service","present","smalltalk"];
window.SHADOW_BIZ=SETS;
const best=k=>((A.state.flags.shadowBiz||{})[k])||0;
const NULLSC=()=>({heard:"",total:0,perWord:[]});
let cleanup=null;
function words(t){return (window.Speech&&Speech.words)?Speech.words(t):String(t).toLowerCase().replace(/[^a-z0-9' ]/g," ").split(/\s+/).filter(Boolean);}
function typedScore(target,txt){const tw=words(target),hw=words(txt),set={};hw.forEach(w=>set[w]=(set[w]||0)+1);
  const pw=tw.map(w=>{const ok=set[w]>0;if(ok)set[w]--;return {w,s:ok?"ok":"bad"};});
  const n=pw.filter(p=>p.s==="ok").length;return {heard:txt.trim(),total:tw.length?Math.round(n/tw.length*100):0,perWord:pw};}
function resHTML(sc){return `<div class="sb-res"><div class="cl-score" style="--s:${sc.total}">${sc.total}</div><div class="cl-words">${(sc.perWord||[]).map(p=>`<span class="${p.s==="ok"?"ok":"bad"}">${esc(p.w)}</span>`).join(" ")}</div></div>`;}

route(/^\/shadow-biz$/,()=>{
  if(cleanup)cleanup();document.title="Nói theo câu công sở";const v=view();
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="reveal"><div class="eyebrow">6 chủ đề · 10 câu mỗi chủ đề</div><h1 class="display">Nói theo câu công sở</h1>
  <p class="muted">Nghe câu mẫu, nói theo thật giống, Cacao chấm từng từ.</p></section>
  <div class="sb-list">${KEYS.map(k=>{const s=SETS[k],b=best(k);return `<a href="#/shadow-biz/${k}"><span class="sb-ic">${s.ic}</span><div><b>${esc(s.n)}</b><div class="small muted">${b?`Điểm trung bình cao nhất: ${b}/100`:"Chưa luyện"}</div></div></a>`}).join("")}</div>`;
});
route(/^\/shadow-biz\/(\w+)$/,key=>{
  const s=SETS[key];if(!s){location.hash="#/shadow-biz";return;}
  if(cleanup)cleanup();document.title="Nói theo câu công sở";
  const v=view();let i=0,scores=[],h=null,gone=false;
  const stopAll=()=>{gone=true;try{h&&h.stop();}catch(e){}h=null;try{Speech.stop();}catch(e){}window.removeEventListener("hashchange",stopAll);if(cleanup===stopAll)cleanup=null;};
  cleanup=stopAll;window.addEventListener("hashchange",stopAll);
  const back=A.backLink("/shadow-biz","Chủ đề");
  function draw(){
    if(gone)return;
    if(i>=s.L.length)return end();
    const t=s.L[i];
    v.innerHTML=`${back}<div class="sb-dots">${s.L.map((_,k)=>`<i class="${k<=i?"on":""}"></i>`).join("")}</div>
    <div class="sb-box"><div class="small muted">${esc(s.n)} · Câu ${i+1}/${s.L.length}</div>
    <div class="sb-card"><div class="sb-en">${esc(t[0])}</div><div class="sb-vi">${esc(t[1])}</div><div class="sb-tip">💡 ${esc(t[2])}</div></div>
    <div class="sb-row"><button class="btn sm" id="sbP" type="button">🔊 Nghe</button><button class="btn sm" id="sbS" type="button">🐢 Nghe chậm</button></div>
    <div class="sb-row">${Speech.srOK?`<button class="btn primary sb-mic" id="sbR" type="button">🎙️ Nói</button>`:""}<button class="btn sm ghost" id="sbT" type="button">⌨️ Gõ lại câu</button></div>
    <div id="sbTy"></div><div id="sbRes"></div><div id="sbNx"></div></div>`;
    $("#sbP").onclick=()=>Speech.speak(t[0]);$("#sbS").onclick=()=>Speech.speak(t[0],{slow:true});
    const showRes=sc=>{scores[i]=Math.max(scores[i]||0,sc.total);$("#sbRes").innerHTML=resHTML(sc);
      $("#sbNx").innerHTML=`<div class="sb-row"><button class="btn" id="sbRt" type="button">Thử lại</button><button class="btn primary" id="sbN" type="button">${i===s.L.length-1?"Xem kết quả":"Tiếp"}</button></div>`;
      $("#sbRt").onclick=()=>{$("#sbRes").innerHTML="";$("#sbNx").innerHTML="";};
      $("#sbN").onclick=()=>{i++;draw();window.scrollTo(0,0);};};
    const typed=()=>{if($("#sbTa"))return;$("#sbTy").innerHTML=`<textarea class="sb-ta" id="sbTa" placeholder="Gõ lại câu tiếng Anh bạn vừa nghe"></textarea><div class="sb-row"><button class="btn primary" id="sbTk" type="button">Chấm điểm</button></div>`;
      $("#sbTk").onclick=()=>{const x=$("#sbTa").value;if(!x.trim())return;showRes(typedScore(t[0],x));};};
    $("#sbT").onclick=typed;
    const mic=$("#sbR");
    if(mic)mic.onclick=async()=>{
      if(h){try{h.stop();}catch(e){}return;}
      mic.classList.add("rec");mic.textContent="⏺ Đang nghe… (bấm để dừng)";
      try{h=Speech.listen({});}catch(e){h=null;}
      if(!h||!h.promise){h=null;mic.classList.remove("rec");mic.textContent="🎙️ Nói";$("#sbRes").innerHTML=`<p class="small muted">Chưa dùng được micro. Hãy gõ lại câu nhé.</p>`;typed();return;}
      const hh=h;A.later(()=>{if(h===hh)try{hh.stop();}catch(e){}},Math.max(4000,t[0].split(" ").length*800));
      let r=null;try{r=await hh.promise;}catch(e){r=null;}
      if(gone)return;h=null;mic.classList.remove("rec");mic.textContent="🎙️ Nói lại";
      let sc=null;try{sc=(Speech.score(t[0],r||{alts:[]})||NULLSC());}catch(e){sc=NULLSC();}
      if(!sc.heard){$("#sbRes").innerHTML=`<p class="small muted">Chưa nghe rõ. Thử lại hoặc gõ lại câu nhé.</p>`;typed();return;}
      showRes(sc);};
    if(!Speech.srOK)typed();
  }
  function end(){
    stopAll();const avg=Math.round(scores.reduce((a,b)=>a+(b||0),0)/s.L.length);const f=A.state.flags;f.shadowBiz=f.shadowBiz||{};
    const prev=f.shadowBiz[key]||0,nb=avg>prev;if(nb)f.shadowBiz[key]=avg;const xp=5+Math.round(avg/10);A.addXP(xp);A.save();window.Fun&&Fun.sfx&&Fun.sfx("level");
    const weak=s.L.map((t,k)=>({t,k,sc:scores[k]||0})).filter(x=>x.sc<70);
    v.innerHTML=`${back}<div class="sb-end"><div class="eyebrow">${esc(s.n)}</div><div class="sb-big">${avg}<small>/100</small></div>
    <p>+${xp} XP${nb?" · Kỷ lục mới!":` · Cao nhất: ${prev}/100`}</p>
    <h3 style="text-align:left">${weak.length?"Câu cần luyện thêm":"Tuyệt vời, không còn câu yếu!"}</h3>
    ${weak.map(x=>`<div class="sb-ans"><button class="btn sm" data-say="${x.k}" type="button" aria-label="Nghe">🔊</button><span>${esc(x.t[0])}<small class="muted"> · ${x.sc}</small></span></div>`).join("")}
    <div class="sb-row" style="justify-content:center"><a class="btn primary" href="#/shadow-biz/${key}" onclick="event.preventDefault();App.render()">Chơi lại</a><a class="btn" href="#/shadow-biz">Chủ đề khác</a></div></div>`;
    $$("[data-say]",v).forEach(b=>b.onclick=()=>Speech.speak(s.L[+b.dataset.say][0]));
  }
  draw();
});
})();
