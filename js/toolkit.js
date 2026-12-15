/* Cacao English — work toolkit: email templates, speaking patterns, prepositions in/on/at */
(function(){
const A=window.App, {route,view,$,$$,esc}=A;
const sayBtn=(t)=>`<button class="kn-say" data-s="${esc(t)}">🔊 ${esc(t)}</button>`;
const bindSay=v=>$$(".kn-say",v).forEach(b=>b.onclick=()=>Speech.speak(b.dataset.s));

/* ---------- Email templates ---------- */
const EM=[
 ["Hỏi lại sau khi chưa thấy phản hồi","Follow-up on [topic]","Hi [Name],\n\nI hope you're well. I'm just following up on my email from [day] about [topic]. Could you let me know if you've had a chance to look at it?\n\nThanks in advance,\n[Your name]"],
 ["Xin lỗi vì giao hàng trễ","Apologies for the delay in your order","Dear [Name],\n\nI'm very sorry that your order [order number] has been delayed. This was caused by [reason]. Your order will now arrive on [date].\n\nAs an apology, we would like to offer you [discount / free shipping] on your next order.\n\nBest regards,\n[Your name]"],
 ["Nhờ đồng nghiệp giúp","Quick favour: [task]","Hi [Name],\n\nWould you be able to help me with [task]? I need it by [deadline] for [reason]. Please let me know if that works for you.\n\nThanks a lot,\n[Your name]"],
 ["Trả lời khách phàn nàn","Re: Your recent experience with us","Dear [Name],\n\nThank you for letting us know about [problem]. I completely understand your frustration, and I'm sorry for the inconvenience.\n\nWe have [action taken], and [solution]. Please don't hesitate to contact me if there's anything else I can do.\n\nKind regards,\n[Your name]"],
 ["Mời họp","Meeting invitation: [topic] on [date]","Hi team,\n\nI'd like to invite you to a meeting about [topic] on [date] at [time] in [place / online link]. The meeting will take about [duration].\n\nAgenda:\n1. [point 1]\n2. [point 2]\n\nPlease confirm if you can attend.\n\nBest,\n[Your name]"],
 ["Gửi báo giá","Quotation for [product]","Dear [Name],\n\nThank you for your interest in [product]. Please find our quotation below:\n\n- Unit price: [price]\n- Minimum order: [quantity]\n- Delivery time: [time]\n- Payment terms: [terms]\n\nThis offer is valid until [date]. I'd be happy to answer any questions.\n\nBest regards,\n[Your name]"],
 ["Xác nhận cuộc họp","Confirming our meeting on [date]","Hi [Name],\n\nThanks for your time today. Just to confirm, we will meet on [date] at [time] at [place]. I'll bring [documents].\n\nSee you then,\n[Your name]"],
 ["Tóm tắt sau cuộc họp","Summary of today's meeting","Hi all,\n\nThanks for joining today's meeting. Here is a quick summary:\n\n- Decision: [decision]\n- Next steps: [person] will [task] by [date]\n- Next meeting: [date]\n\nPlease let me know if I missed anything.\n\nBest,\n[Your name]"],
 ["Xin nghỉ phép","Leave request: [dates]","Hi [Manager],\n\nI would like to request annual leave from [start date] to [end date]. I will make sure [task] is finished before I leave, and [colleague] has agreed to cover [responsibilities].\n\nPlease let me know if this works.\n\nThank you,\n[Your name]"],
 ["Báo trễ deadline","Update on [project] deadline","Hi [Name],\n\nI wanted to let you know that [task] will be delayed by [time] because [reason]. The new expected date is [date].\n\nI'm sorry for any inconvenience, and I'll keep you updated on our progress.\n\nBest regards,\n[Your name]"],
 ["Giới thiệu bản thân với đối tác","Introduction: [Your name] from [Company]","Dear [Name],\n\nMy name is [Your name], and I'm the [position] at [Company]. I'll be your main contact for [project / account] from now on.\n\nI look forward to working with you. Please feel free to reach out anytime.\n\nBest regards,\n[Your name]"],
 ["Cảm ơn","Thank you","Hi [Name],\n\nI just wanted to say thank you for [what they did]. It really helped [result], and I appreciate your support.\n\nBest wishes,\n[Your name]"],
 ["Đề nghị hợp tác","Partnership opportunity with [Company]","Dear [Name],\n\nI'm reaching out from [Company]. We [what you do], and I believe there is a great opportunity for us to work together on [idea].\n\nWould you be available for a 20-minute call next week to discuss this?\n\nKind regards,\n[Your name]"],
 ["Nhắc thanh toán","Payment reminder: invoice [number]","Dear [Name],\n\nThis is a friendly reminder that invoice [number] for [amount] was due on [date]. If you have already made the payment, please ignore this email.\n\nIf not, could you let us know when we can expect it?\n\nThank you,\n[Your name]"],
 ["Từ chối lịch sự","Re: [request]","Hi [Name],\n\nThank you for thinking of me for [request]. Unfortunately, I won't be able to [do it] because [reason]. I'd be happy to [alternative] instead.\n\nBest regards,\n[Your name]"]
];
route(/^\/emails$/, ()=>{ const v=view();
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="reveal"><div class="eyebrow">Công sở · ${EM.length} mẫu</div><h1 class="display kn-h">Mẫu email công việc</h1><p class="sub">Điền vào chỗ [ngoặc vuông], bấm Sao chép rồi dán vào email. Mỗi mẫu viết đúng giọng lịch sự, tự nhiên của người bản xứ.</p></section>
  <div class="kn-grid">${EM.map((e,k)=>`<section class="kn-card em reveal"><small>${esc(e[0])}</small><h3>${esc(e[1])}</h3><pre class="em-b">${esc(e[2]).replace(/\[([^\]]+)\]/g,'<mark>[$1]</mark>')}</pre><button class="btn sm" data-k="${k}">📋 Sao chép</button></section>`).join("")}</div>`;
  $$("[data-k]",v).forEach(b=>b.onclick=async()=>{ const e=EM[+b.dataset.k]; const t=`Subject: ${e[1]}\n\n${e[2]}`; try{ await navigator.clipboard.writeText(t); A.toast("Đã sao chép email"); }catch(_){ A.toast("Không sao chép được, hãy chọn và copy thủ công"); } }); });

/* ---------- Speaking patterns ---------- */
const PT=[
 ["Lịch sự khi nhờ vả",[["Would you mind…?","Would you mind closing the window?"],["Could you possibly…?","Could you possibly send it today?"],["I was wondering if…","I was wondering if you could help me."],["Is it okay if I…?","Is it okay if I leave a bit early?"],["Do you happen to know…?","Do you happen to know where the meeting room is?"]]],
 ["Nêu ý kiến",[["In my opinion,…","In my opinion, we should wait."],["I'd say that…","I'd say that the price is fair."],["The way I see it,…","The way I see it, we need more people."],["I'm not sure, but…","I'm not sure, but I think it's on Monday."],["To be honest,…","To be honest, I prefer the first design."]]],
 ["Đồng ý & phản đối mềm",[["That's a good point.","That's a good point. Let's try it."],["I see what you mean, but…","I see what you mean, but it's too expensive."],["I couldn't agree more.","I couldn't agree more."],["I'm afraid I disagree.","I'm afraid I disagree with that idea."],["Fair enough.","Fair enough. Let's do it your way."]]],
 ["Gợi ý & đề xuất",[["How about…?","How about meeting at three?"],["Why don't we…?","Why don't we take a break?"],["It might be a good idea to…","It might be a good idea to call them first."],["Let's…","Let's start with the budget."],["Have you thought about…?","Have you thought about hiring a designer?"]]],
 ["Giữ hội thoại",[["Sorry, could you say that again?","Sorry, could you say that again?"],["What do you mean by…?","What do you mean by flexible?"],["So what you're saying is…","So what you're saying is we need more time."],["Let me think for a second.","Let me think for a second."],["Anyway, …","Anyway, let's get back to the plan."]]],
 ["Kể chuyện & cảm xúc",[["The thing is,…","The thing is, I didn't know about it."],["It turned out that…","It turned out that he was right."],["I can't believe…","I can't believe it's already December."],["I'm so glad that…","I'm so glad that you came."],["It's not a big deal.","Don't worry, it's not a big deal."]]],
 ["Công việc",[["I'll get back to you on that.","I'll get back to you on that by Friday."],["Let me check and confirm.","Let me check and confirm this afternoon."],["Just to clarify,…","Just to clarify, the deadline is Monday?"],["I'm working on it.","I'm working on it right now."],["Could we push it to…?","Could we push it to next week?"]]],
 ["Kết thúc lịch sự",[["It was nice talking to you.","It was nice talking to you."],["I'd better get going.","I'd better get going. See you soon!"],["Let's keep in touch.","Let's keep in touch."],["Talk to you soon.","Talk to you soon."],["Have a good one!","Thanks a lot. Have a good one!"]]]
];
window.TK_TEXT=PT.flatMap(g=>g[1].map(x=>x[1]));
route(/^\/patterns$/, ()=>{ const v=view();
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="reveal"><div class="eyebrow">Nói · 40 mẫu câu</div><h1 class="display kn-h">Mẫu câu nói tự nhiên</h1><p class="sub">Thuộc khung câu là nói được ngay, không cần dịch trong đầu. Bấm để nghe câu mẫu, rồi nói lại theo.</p></section>
  ${PT.map(([g,it])=>`<section class="kn-card reveal"><h2>${esc(g)}</h2>${it.map(([p,ex])=>`<div class="pt-r"><b>${esc(p)}</b>${sayBtn(ex)}</div>`).join("")}</section>`).join("")}`; bindSay(v); });

/* ---------- Prepositions in / on / at ---------- */
const PR={
 at:{e:"📍",t:"Điểm cụ thể",time:["at 7 o'clock","at night","at the weekend","at lunchtime"],place:["at the bus stop","at home","at work","at the door"],ex:"I'll meet you at the bus stop at seven."},
 on:{e:"📅",t:"Bề mặt, ngày",time:["on Monday","on 5th May","on my birthday","on Christmas Day"],place:["on the table","on the wall","on the second floor","on the bus"],ex:"The keys are on the table, and the party is on Friday."},
 in:{e:"📦",t:"Bên trong, khoảng lớn",time:["in the morning","in July","in 2025","in summer"],place:["in the box","in Hanoi","in the car","in the kitchen"],ex:"I live in Hanoi, and I was born in July."}
};
window.TK_TEXT=window.TK_TEXT.concat(Object.values(PR).map(x=>x.ex));
const PQ=Object.entries(PR).flatMap(([k,x])=>[...x.time,...x.place].map(s=>({k,s})));
route(/^\/prepositions$/, ()=>{ const v=view();
  v.innerHTML=`${A.backLink("/grammar","Ngữ pháp")}<section class="reveal"><div class="eyebrow">Ngữ pháp · giới từ</div><h1 class="display kn-h">in · on · at</h1><p class="sub">Mẹo nhớ hình tam giác ngược: IN rộng nhất (tháng, năm, thành phố), ON ở giữa (ngày, bề mặt), AT nhỏ nhất (giờ, một điểm).</p>
  <div class="pp-tri"><div style="--w:100%">IN · tháng, năm, mùa, thành phố, bên trong</div><div style="--w:72%">ON · ngày, thứ, bề mặt, phương tiện lớn</div><div style="--w:44%">AT · giờ, một điểm</div></div>
  <a class="sh-cta" href="#/prepositions/quiz" style="background:linear-gradient(120deg,#5B7FA6,#2F6F6A)">🎯 <b>Chọn in / on / at · 12 câu</b><span>Thời gian và nơi chốn</span></a></section>
  <div class="kn-grid">${Object.entries(PR).map(([k,x])=>`<section class="kn-card reveal"><h2>${Art.img(x.e,36)} ${k.toUpperCase()} <span class="kn-m">${esc(x.t)}</span></h2><p class="kn-how"><b>Thời gian:</b> ${x.time.map(esc).join(" · ")}</p><p class="kn-how"><b>Nơi chốn:</b> ${x.place.map(esc).join(" · ")}</p>${sayBtn(x.ex)}</section>`).join("")}</div>`; bindSay(v); });
route(/^\/prepositions\/quiz$/, ()=>{ const v=view(); const qs=A.shuffle(PQ.slice()).slice(0,12); let i=0, ok=0;
  const show=()=>{ if(i>=qs.length){ A.addXP(8+ok); A.save(); Fun.sfx("level"); v.innerHTML=`<div class="ls-end">${Fun.mascot(ok>=10?"cheer":"happy",120,"bounce")}<h1 class="display">${ok}/12 đúng</h1><div class="row wrap" style="justify-content:center;gap:8px;margin-top:14px"><a class="btn primary lg" href="#/prepositions/quiz">Lượt nữa</a><a class="btn lg" href="#/prepositions">Xem lại mẹo</a></div></div>`; return; }
    const q=qs[i]; const rest=q.s.replace(/^(in|on|at) /,"");
    v.innerHTML=`${A.backLink("/prepositions","in · on · at")}<div class="sh"><div class="eyebrow" style="text-align:center">${i+1}/12</div><div class="sh-card"><p class="sh-en" style="font-size:30px">___ ${esc(rest)}</p></div><div class="row" style="gap:10px;justify-content:center">${["in","on","at"].map(o=>`<button class="ls-opt pp-o" data-k="${o}">${o}</button>`).join("")}</div></div>`;
    $$(".ls-opt",v).forEach(b=>b.onclick=()=>{ const good=b.dataset.k===q.k; if(good) ok++; Fun.sfx(good?"right":"wrong"); $$(".ls-opt",v).forEach(y=>{ y.disabled=true; if(y.dataset.k===q.k) y.classList.add("right"); else if(y===b) y.classList.add("wrong"); }); setTimeout(()=>{ i++; show(); },1100); }); };
  show(); });
})();
