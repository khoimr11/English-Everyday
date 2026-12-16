/* Cacao English — Write pack 2: 10 workplace writing tasks (/write2). */
(function(){
const A = window.App; if(!A) return;
const {route,view,$,$$,esc} = A;
const T = [
{id:"followup",title:"Email nhắc lại (follow-up)",level:"A2",minWords:50,
 brief:"Tuần trước bạn gửi báo giá cho một đối tác nhưng chưa thấy họ trả lời. Hãy viết email nhắc nhẹ nhàng.",
 keyPhrases:["I'm writing to follow up","as discussed","Could you let me know","by Friday","Thank you for your time"],
 model:"Hi Mark,\n\nI'm writing to follow up on the quote I sent last Monday. As discussed, we can offer the same price for orders placed this month. Could you let me know if you have any questions or need changes? If possible, I would appreciate your reply by Friday so we can plan our stock.\n\nThank you for your time, and I look forward to hearing from you.\n\nBest regards,\nKhoi"},
{id:"complaint",title:"Trả lời khách khiếu nại",level:"B1",minWords:60,
 brief:"Khách nhận được ghế bị trầy xước và rất bực. Hãy xin lỗi, đề nghị hướng giải quyết và hẹn thời gian.",
 keyPhrases:["I'm sorry to hear that","I sincerely apologize","Could you please send","a full refund","we will make it right"],
 model:"Hello Sarah,\n\nI'm sorry to hear that your chair arrived scratched. I sincerely apologize for the trouble this has caused. Could you please send us two photos of the damage and the shipping label? Once we receive them, we can arrange a replacement or a full refund, whichever you prefer. We will ship the new item within two business days at no extra cost.\n\nThank you for your patience. We will make it right.\n\nKind regards,\nKhoi, Customer Care"},
{id:"delay",title:"Thông báo giao hàng chậm",level:"B1",minWords:55,
 brief:"Lô hàng của khách bị trễ khoảng một tuần do kẹt cảng. Hãy báo trước, giải thích ngắn gọn và đền bù hợp lý.",
 keyPhrases:["We regret to inform you","has been delayed","due to","new estimated delivery date","as a gesture of goodwill"],
 model:"Dear Mr. Lee,\n\nWe regret to inform you that your order #4821 has been delayed. Due to heavy congestion at the port, the shipment will arrive about one week later than planned. The new estimated delivery date is December 22.\n\nAs a gesture of goodwill, we would like to offer you a 10% discount on your next purchase. We apologize for the inconvenience and will keep you updated every step of the way.\n\nSincerely,\nKhoi"},
{id:"quote",title:"Hỏi báo giá nhà cung cấp",level:"B1",minWords:55,
 brief:"Bạn cần báo giá 500 chiếc tủ phòng tắm từ một nhà cung cấp mới. Hãy hỏi giá, MOQ và thời gian giao.",
 keyPhrases:["I would like to request a quote","minimum order quantity","lead time","payment terms","Please find attached"],
 model:"Dear Ms. Chen,\n\nI would like to request a quote for 500 bathroom vanities, as shown in the specifications. Please find attached our drawings and packaging requirements.\n\nCould you also confirm your minimum order quantity, the lead time for production, and your payment terms? If you can offer a better price for repeat orders, please let us know.\n\nI would be grateful for your reply by next Wednesday.\n\nBest regards,\nKhoi Bui\nVHG Pacific"},
{id:"thanks",title:"Lời cảm ơn đồng nghiệp",level:"A2",minWords:40,
 brief:"Một đồng nghiệp đã ở lại muộn để giúp cả đội kịp đợt sale. Hãy viết lời cảm ơn chân thành.",
 keyPhrases:["I just wanted to say thank you","I really appreciate","couldn't have done it without you","went above and beyond","made a big difference"],
 model:"Hi Phu,\n\nI just wanted to say thank you for staying late last night. I really appreciate your help with the orders. We couldn't have done it without you. You went above and beyond, and your work made a big difference to our sale results.\n\nLet's grab lunch together this week. My treat!\n\nKhoi"},
{id:"recap",title:"Tóm tắt cuộc họp",level:"B1",minWords:70,
 brief:"Bạn vừa họp xong với nhóm về kế hoạch khuyến mãi. Hãy gửi email tóm tắt quyết định và việc cần làm.",
 keyPhrases:["Thanks for joining","Here is a quick summary","we agreed to","Action items","by the end of the week"],
 model:"Hi team,\n\nThanks for joining today's meeting. Here is a quick summary of what we discussed.\n\nWe agreed to start the year-end promotion on December 20 and to focus on our top ten products. The budget for ads stays the same as last month.\n\nAction items:\n- Trang will update the product titles and images by the end of the week.\n- Phu will prepare the voucher plan.\n- I will confirm stock levels with the warehouse.\n\nPlease reply if I missed anything.\n\nThanks,\nKhoi"},
{id:"amazon",title:"Mở case với Amazon Seller Support",level:"B2",minWords:70,
 brief:"Listing của bạn bị gỡ nhầm vì cảnh báo vi phạm chính sách. Hãy viết case rõ ràng để Amazon xem xét lại.",
 keyPhrases:["I am writing to request","my listing was suspended","I believe this was a mistake","I have attached","Please review and reinstate"],
 model:"Hello Seller Support,\n\nI am writing to request a review of ASIN B0XXXXXXX. On December 10, my listing was suspended for a policy violation about product claims. I believe this was a mistake, because the description matches the product and our test report.\n\nI have attached the test report, the supplier invoice, and updated photos of the product. We have also revised the bullet points to follow the guidelines.\n\nPlease review and reinstate the listing as soon as possible, as it is our best seller. I am happy to provide any other documents you need.\n\nThank you,\nKhoi Bui"},
{id:"announce",title:"Thông báo cho team (chat)",level:"A2",minWords:40,
 brief:"Tuần sau cả đội đổi lịch làm việc vì đợt sale lớn. Hãy viết tin nhắn ngắn, rõ ràng trên nhóm chat.",
 keyPhrases:["Quick update","starting next Monday","Please make sure","If you have any questions","Thanks, everyone"],
 model:"Hi all,\n\nQuick update: starting next Monday, we will start work at 8:30 instead of 9:00 because of the big sale. Please make sure you check your orders before 10:00 every day. We will have a short meeting on Friday at 4 pm.\n\nIf you have any questions, just message me.\n\nThanks, everyone!"},
{id:"leave",title:"Xin nghỉ phép",level:"A2",minWords:45,
 brief:"Bạn muốn xin nghỉ 3 ngày để đi việc gia đình. Hãy viết email lịch sự cho quản lý và nói rõ ai sẽ thay bạn.",
 keyPhrases:["I would like to request","annual leave","from December 26 to 28","I will make sure","Please let me know if"],
 model:"Dear Kelly,\n\nI would like to request three days of annual leave, from December 26 to 28, for a family matter. I will make sure all urgent orders are finished before I leave, and Trang will cover my tasks while I am away.\n\nPlease let me know if you need anything else from me before then. Thank you for your understanding.\n\nBest regards,\nKhoi"},
{id:"feedback",title:"Góp ý cho đồng nghiệp",level:"B2",minWords:70,
 brief:"Một bạn trong team hay trả lời khách chậm. Hãy viết tin nhắn góp ý tế nhị, có điểm tốt và hướng cải thiện.",
 keyPhrases:["I wanted to share some feedback","I really like how you","One thing that could be improved","it would help if","I'm happy to support you"],
 model:"Hi Duy,\n\nI wanted to share some feedback on customer chats. I really like how you stay polite and explain products clearly. Customers often say they feel well taken care of.\n\nOne thing that could be improved is the reply time. Some messages waited more than an hour last week. It would help if you could check the inbox every 30 minutes during peak hours.\n\nI'm happy to support you, for example by setting up quick replies. Let's talk on Thursday if that works for you.\n\nThanks,\nKhoi"}
];
const wc = s => (s.match(/[A-Za-z0-9']+/g)||[]).length;
const norm = s => s.toLowerCase().replace(/[‘’]/g,"'").replace(/\s+/g," ");
const flags = () => (A.state.flags.write2 = A.state.flags.write2 || {});
const LV = {A2:"#7A9A6B",B1:"#C98A3C",B2:"#A76D5E"};

route(/^\/write2(?:\/(\d+))?$/, k=>{
  const v = view();
  if (k==null){
    const f = flags(), done = T.filter(t=>f[t.id]>=60).length;
    v.innerHTML = `${A.backLink("/train","Luyện tập")}<div class="eyebrow reveal">Luyện viết</div><h1 class="display reveal" style="margin:4px 0">Viết email công việc</h1><p class="sub reveal">10 tình huống hay gặp khi làm e-commerce. Viết xong bấm Kiểm tra để so với bài mẫu. Đã đạt ${done}/10.</p>
    <div class="w2-list section">${T.map((t,i)=>{ const s=f[t.id]; return `<a class="glass w2-card reveal" href="#/write2/${i}"><span class="w2-n">${i+1}</span><span class="t"><b>${esc(t.title)}</b><span>${t.minWords}+ từ</span></span><span class="w2-lv" style="background:${LV[t.level]}">${t.level}</span>${s!=null?`<span class="w2-done ${s>=60?"ok":""}">${s>=60?"Đã xong":"Thử lại"} ${s}%</span>`:""}</a>`; }).join("")}</div>`;
    A.reveal && A.reveal(v); return;
  }
  const t = T[+k]; if(!t) return A.go("/write2");
  v.innerHTML = `${A.backLink("/write2","Danh sách đề")}<section class="glass write-card reveal"><span class="badge">${t.level} · tối thiểu ${t.minWords} từ</span><h1 class="display" style="font-size:28px;margin:8px 0">${esc(t.title)}</h1><p class="sub">${esc(t.brief)}</p>
    <div class="small muted" style="margin-top:10px">Cụm nên dùng (chạm để nghe):</div>
    <div class="w2-chips">${t.keyPhrases.map(p=>`<button class="w2-chip" type="button" data-p="${esc(p)}">${esc(p)}</button>`).join("")}</div>
    <textarea class="input" id="w2tx" rows="10" placeholder="Viết bằng tiếng Anh..."></textarea>
    <div class="row between" style="margin-top:8px"><div class="small muted"><span id="w2wc">0</span>/${t.minWords} từ</div><button class="btn primary" id="w2go" type="button">Kiểm tra</button></div>
    <div id="w2fb"></div></section>`;
  $$(".w2-chip",v).forEach(b=>b.onclick=()=>{ try{ Speech.speak(b.dataset.p); }catch(e){} });
  const tx=$("#w2tx",v), upd=()=>{ $("#w2wc",v).textContent=wc(tx.value); }; tx.oninput=upd;
  $("#w2go",v).onclick=()=>{
    const n=wc(tx.value), fb=$("#w2fb",v);
    if(n<3){ fb.innerHTML=`<div class="feedback no">Bạn hãy viết vài câu trước đã nhé.</div>`; return; }
    const low=norm(tx.value), hit=t.keyPhrases.map(p=>low.includes(norm(p)));
    const nh=hit.filter(Boolean).length;
    const sc=Math.round(Math.min(1,n/t.minWords)*40 + nh/t.keyPhrases.length*60);
    const f=flags(), first=(f[t.id]==null||f[t.id]<60)&&sc>=60;
    if(f[t.id]==null||sc>f[t.id]) f[t.id]=sc;
    if(first){ A.addXP(10); try{Fun.sfx("level");A.confetti();}catch(e){} } else { try{Fun.sfx(sc>=60?"right":"wrong");}catch(e){} }
    A.save();
    const msg = sc>=80?"Rất tốt! Bài viết đủ ý và dùng nhiều cụm chuẩn.":sc>=60?"Khá ổn. Thử dùng thêm vài cụm còn thiếu cho tự nhiên hơn.":"Chưa đạt. Hãy viết thêm và dùng các cụm gợi ý, rồi kiểm tra lại.";
    fb.innerHTML = `<div class="w2-res"><div class="w2-score ${sc>=60?"ok":""}"><b>${sc}%</b><span>${msg}${first?" +10 XP":""}</span></div>
      <p class="small"><b>Độ dài:</b> ${n}/${t.minWords} từ ${n>=t.minWords?"(đủ)":"(còn ngắn)"}</p>
      <p class="small"><b>Cụm đã dùng ${nh}/${t.keyPhrases.length}:</b></p>
      <div class="w2-chips">${t.keyPhrases.map((p,i)=>`<span class="w2-tag ${hit[i]?"y":"n"}">${hit[i]?"✓":"○"} ${esc(p)}</span>`).join("")}</div>
      <h3 style="margin:14px 0 6px">Bài mẫu</h3><div class="w2-model">${esc(t.model)}</div>
      <button class="btn" id="w2hear" type="button" style="margin-top:10px">Nghe mẫu</button></div>`;
    $("#w2hear",v).onclick=()=>{ try{ Speech.speak(t.model.replace(/\n+/g," ")); }catch(e){} };
    fb.scrollIntoView({behavior:"smooth"});
  };
});
})();
