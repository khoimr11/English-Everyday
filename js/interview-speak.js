/* Cacao English: "Phỏng vấn nói", routes /interview-speak and /interview-speak/:role */
(function(){
const A=window.App,{route,view,$,$$,esc}=A;
if(!document.getElementById("is-style")){const s=document.createElement("style");s.id="is-style";s.textContent=`
.is-box{max-width:100%;overflow:hidden}.is-who{display:flex;gap:10px;align-items:flex-start;margin:8px 0 12px}
.is-bubble{flex:1;min-width:0;padding:12px 14px;border-radius:16px;background:rgba(127,127,127,.14);color:inherit;border:1px solid rgba(127,127,127,.3);overflow-wrap:anywhere}
.is-bubble small{display:block;opacity:.65;margin-bottom:4px}.is-en{font-weight:700;font-size:17px}.is-vi{opacity:.7;margin-top:4px;font-size:14px}
.is-tips{margin:10px 0;padding:10px 12px;border-radius:12px;background:rgba(127,127,127,.12);overflow-wrap:anywhere;font-size:14px}.is-tips ul{margin:4px 0 0;padding-left:18px}
.is-row{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0;align-items:center}
.is-mic.rec{background:#E5484D;color:#fff}.is-ta{width:100%;box-sizing:border-box;min-height:90px;padding:10px;border-radius:12px;border:1px solid rgba(127,127,127,.5);background:rgba(127,127,127,.1);color:inherit;font:inherit}
.is-model{margin:8px 0;padding:10px 12px;border-radius:12px;border:1px dashed rgba(127,127,127,.5);overflow-wrap:anywhere}
.is-fb{margin-top:10px;padding:12px;border-radius:14px;border:1px solid rgba(127,127,127,.3);overflow-wrap:anywhere}
.is-head{display:flex;gap:12px;align-items:center}.is-score{flex:none;width:64px;height:64px;border-radius:50%;display:grid;place-items:center;font-weight:900;font-size:24px;border:5px solid #58A700}
.is-score.mid{border-color:#F5A524}.is-score.low{border-color:#E5484D}
.is-chips{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}.is-chips span{padding:4px 9px;border-radius:999px;font-size:13px;background:rgba(127,127,127,.15)}
.is-chips .ok{background:rgba(88,167,0,.2)}.is-chips .no{background:rgba(229,72,77,.2)}
.is-sug{margin:6px 0;padding-left:18px}.is-sug li{margin:4px 0}.is-heard{font-size:13px;opacity:.75;margin-top:6px}
.is-list{display:grid;gap:10px;margin-top:12px}.is-list a{display:flex;gap:12px;align-items:center;padding:12px;border-radius:14px;border:1px solid rgba(127,127,127,.3);text-decoration:none;color:inherit}
.is-list a>div{min-width:0}.is-ic{font-size:28px}
.is-dots{display:flex;gap:6px;margin:6px 0}.is-dots i{flex:1;height:6px;border-radius:3px;background:rgba(127,127,127,.3)}.is-dots i.on{background:#58A700}
.is-big{font-size:48px;font-weight:900}.is-end{text-align:center}.is-end .is-item{text-align:left;padding:8px 0;border-bottom:1px solid rgba(127,127,127,.2);overflow-wrap:anywhere}
.is-sum{display:grid;gap:8px;text-align:left;margin:10px 0}.is-sum div{padding:10px 12px;border-radius:12px;background:rgba(127,127,127,.12);overflow-wrap:anywhere}
`;document.head.appendChild(s);}
/* each Q: [question, vi gloss, [tip1, tip2], model answer, type] ; type: intro|str|star|scen|why|ask */
const R={
ecom:{n:"E-commerce Executive",ic:"🛒",d:"Vận hành gian hàng Shopee, Amazon: quảng cáo, tồn kho, doanh số.",kw:/\b(shopee|amazon|lazada|tiktok|store|stores|listing|listings|online|e-commerce|ecommerce|marketplace|conversion|ads|advertising|inventory|orders?|traffic|keywords?|products?|customers?)\b/,Q:[
["Tell me about yourself.","Hãy giới thiệu về bản thân.",["Theo công thức: hiện tại, kinh nghiệm, vì sao hợp vị trí này.","Nêu một con số thành tích, ví dụ tăng doanh thu bao nhiêu phần trăm."],
 "Sure. I've worked in e-commerce for three years, mostly managing online stores on Shopee and Amazon. I handle listings, ads, and inventory, and I like using data to improve sales. Recently I helped grow my store's revenue by 30 percent, and now I'm looking for a bigger challenge with your team.","intro"],
["What would you say is your greatest strength?","Điểm mạnh lớn nhất của bạn là gì?",["Chọn một điểm mạnh liên quan đến công việc, rồi đưa ví dụ thật.","Dùng \"For example,\" để chuyển sang ví dụ cho tự nhiên."],
 "I'm very detail-oriented. For example, I once found a pricing error in our listings that would have cost us about two thousand dollars. Because I check every number twice, my manager trusts me with important campaigns, and I think that would help me in this role too.","str"],
["Tell me about a time you improved sales for a product.","Hãy kể về một lần bạn làm tăng doanh số cho sản phẩm.",["Kể theo STAR: Situation, Task, Action, Result.","Kết thúc bằng kết quả có số liệu, ví dụ \"by 25 percent\"."],
 "Last year, one of our best products suddenly lost traffic. I was responsible for fixing it, so I checked the keywords and decided to rewrite the title and update the photos. As a result, our conversion rate rose by 25 percent in just one month.","star"],
["A product gets many views but few orders. What would you do?","Sản phẩm có nhiều lượt xem nhưng ít đơn. Bạn sẽ làm gì?",["Trả lời theo từng bước: First, Then, Finally.","Nhắc đến giá, hình ảnh, nội dung và đánh giá của khách."],
 "First, I'd compare our price with competitors. Then I'd improve the main image, rewrite the title and bullet points, and add reviews or a small promotion. Finally, I'd track the conversion rate for a week, because I want to make sure the change really works for our customers.","scen"],
["Why do you want to work for our company?","Vì sao bạn muốn làm việc cho công ty chúng tôi?",["Nói về công ty hoặc thương hiệu, đừng chỉ nói về lương.","Nối lý do của bạn với điều bạn có thể đóng góp."],
 "I've followed your brand for a long time, and I admire how you treat customers. I want to work for a company that is growing fast, because I can learn a lot and contribute at the same time. I think my online sales experience fits this role well.","why"],
["Do you have any questions for us?","Bạn có câu hỏi nào cho chúng tôi không?",["Luôn có câu hỏi, đừng trả lời \"No\".","Hỏi về mục tiêu, cách đo hiệu quả hoặc đào tạo, chưa hỏi lương vội."],
 "Yes, I do. What would success look like in this role during the first three months? Also, how does the team measure performance, and what tools do you use for advertising and reporting? I'd like to understand your expectations so that I can prepare well if I join your team.","ask"]]},
sales:{n:"Sales Executive",ic:"🤝",d:"Tư vấn, chốt đơn, chăm sóc khách và đạt chỉ tiêu doanh số.",kw:/\b(sales|sell|selling|customers?|clients?|target|targets|leads?|deal|deals|revenue|retail|products?|store|commission)\b/,Q:[
["Could you tell me a little about yourself?","Bạn hãy giới thiệu đôi nét về bản thân.",["Nói số năm kinh nghiệm và điều khách hàng nhận được từ bạn.","Giữ khoảng 30 giây, tránh kể chuyện đời tư."],
 "Of course. I've worked in retail sales for four years, and I really enjoy talking to customers and finding the right product for them. In my last job I reached my sales target for six months in a row. Now I'd like to join a bigger team like yours.","intro"],
["What's your greatest strength as a salesperson?","Điểm mạnh lớn nhất của bạn khi làm sale là gì?",["Nhà tuyển dụng thích kết quả đo được, như đạt target mấy tháng liên tiếp.","Nhấn vào việc lắng nghe khách, không phải nói nhiều."],
 "I'm a good listener. I always ask questions first, so I can recommend what really fits the customer. For example, this approach helped me reach my monthly target for six months in a row, and many customers came back to buy again because they trusted my advice.","str"],
["Tell me about a time you handled a difficult customer.","Hãy kể về lần bạn xử lý một khách hàng khó tính.",["Dùng STAR: tình huống, nhiệm vụ, hành động, kết quả.","Nói \"I decided to...\" để làm rõ hành động của chính bạn."],
 "Last year, a customer was upset about a late delivery. I was responsible for the order, so I apologized and listened to the whole problem. Then I decided to offer a discount on his next purchase. As a result, he stayed with us and bought three more times.","star"],
["You're about to miss your monthly sales target. What do you do?","Bạn sắp không đạt chỉ tiêu tháng. Bạn sẽ làm gì?",["Nói về ưu tiên khách tiềm năng và báo quản lý sớm.","Chia câu trả lời thành các bước rõ ràng."],
 "First, I'd focus on the most promising leads and follow up with them quickly. Then I'd call past customers who might need a new product. I would also tell my manager early if I need support, because teamwork can help us reach the target together.","scen"],
["Why do you want to join our company as a sales executive?","Vì sao bạn muốn vào công ty chúng tôi với vị trí sale?",["Khen sản phẩm hoặc thương hiệu một cách cụ thể.","Nói bạn sẽ mang lại gì, không chỉ bạn muốn nhận gì."],
 "Your products have a great reputation, and I enjoy selling things I believe in. I also like that your company invests in training. I want to grow my skills and bring my customer experience to your team, so that we can increase sales together.","why"],
["Do you have any questions for us?","Bạn có câu hỏi nào cho chúng tôi không?",["Hỏi về cách đánh giá hiệu quả và đào tạo cho người mới.","Tránh hỏi ngay về ngày nghỉ hoặc thưởng."],
 "Yes, I do. How is the sales team's performance measured in this role? Also, what kind of training do new members get in the first few months? I'd like to know what a successful salesperson looks like in your company, so that I can set the right goals from day one.","ask"]]},
cs:{n:"Customer Service Specialist",ic:"🎧",d:"Hỗ trợ khách hàng, xử lý khiếu nại, hoàn tiền và đổi trả.",kw:/\b(customers?|support|service|refund|refunds|replacement|complaints?|tickets?|chats?|emails?|policy|issues?|problems?|orders?|clients?)\b/,Q:[
["Could you introduce yourself, please?","Bạn hãy tự giới thiệu nhé.",["Chọn 2 phẩm chất hợp công việc: kiên nhẫn, giao tiếp rõ.","Thêm một con số, như điểm hài lòng của khách."],
 "Sure. I have two years of experience in customer support at an online store. I'm patient, I communicate clearly, and I really enjoy solving people's problems. I usually handle chats and emails, and my customer satisfaction score was above ninety percent. Now I'm looking for a new challenge at your company.","intro"],
["What would you say is your greatest strength?","Điểm mạnh lớn nhất của bạn là gì?",["Chọn điểm mạnh như bình tĩnh, kiên nhẫn, rồi đưa ví dụ.","Dùng \"Because of that,\" để nói kết quả."],
 "I stay calm under pressure. For example, during a big sale last year, we received hundreds of messages every day, and I still answered each customer politely and quickly. Because of that, my manager asked me to train two new team members, and I enjoyed helping them learn.","str"],
["Tell me about a time you turned an unhappy customer into a happy one.","Hãy kể về lần bạn biến khách không hài lòng thành hài lòng.",["Kể theo STAR và nhấn mạnh hành động của bạn.","Kết thúc bằng phản hồi của khách hoặc một con số."],
 "Last year, a customer received a damaged lamp and was very angry. I was responsible for the case, so I apologized and decided to send a replacement the same day. As a result, she gave us five stars and ordered again. The situation taught me that speed matters.","star"],
["A customer is shouting about a damaged product. What do you do?","Khách đang quát về sản phẩm bị hỏng. Bạn làm gì?",["Thứ tự vàng: bình tĩnh, xin lỗi, lắng nghe, giải pháp.","Nhớ nhắc việc theo dõi lại sau đó."],
 "First, I'd stay calm and apologize sincerely. Then I'd let the customer explain the whole problem without interrupting. After that, I'd offer a replacement or a refund, depending on our policy, and I'd follow up later to make sure the customer is happy with the solution.","scen"],
["Why do you want to work in customer service?","Vì sao bạn muốn làm chăm sóc khách hàng?",["Nêu động lực tích cực gắn với khách hàng.","Đừng nói công việc này \"dễ\" hay \"không có lựa chọn khác\"."],
 "I get real satisfaction from turning a frustrated customer into a happy one. I think good support builds trust in a brand, and that's why I want to work for your company. I'm also a fast learner, so I can quickly understand your products and help your customers.","why"],
["Do you have any questions for us?","Bạn có câu hỏi nào cho chúng tôi không?",["Hỏi về loại vấn đề khách hay gặp và cách team làm việc.","Chuẩn bị sẵn 2 câu hỏi để không bị bí."],
 "Yes. What are the most common issues customers contact your team about? Also, how does the team stay up to date on new products and policies? I'd like to understand the daily work in this role, so that I can prepare myself and help your customers from my first week.","ask"]]}
};
const keys=["ecom","sales","cs"];
const best=k=>((A.state.flags.interviewSpeak||{})[k])||0;
const NULLSC=()=>({heard:"",total:0,perWord:[]});
let cleanup=null;
const LINKS=["first","then","also","because","so","but","however","for example","for instance","as a result","finally","after that","in addition","therefore","while","although","which","so that","that's why","since","besides","moreover","next","and then","in the end"];
const NUMW="(?:one|two|three|four|five|six|seven|eight|nine|ten|twenty|thirty|forty|fifty|hundred|hundreds|thousand|million|percent)";
function analyze(q,role,txt){
  const L=" "+String(txt).toLowerCase().replace(/[’‘]/g,"'").replace(/[^a-z0-9'%\s,.-]/g," ").replace(/\s+/g," ")+" ";
  const toks=L.replace(/[,.]/g," ").split(/\s+/).filter(Boolean),n=toks.length,type=q[4];
  const wp=n>=25&&n<=60?25:n<25?Math.round(25*n/25):n<=80?18:10;
  let cp=0,cn=0,cl="",sig=[];
  if(type==="star"){
    const S=/\b(when|situation|last (year|month|week)|once|one time|at my (previous|last)|during|in my (previous|last))\b/.test(L),
    T=/\b(i was responsible|responsible for|my (task|job|goal|role)|i had to|i needed to|the goal)\b/.test(L),
    Ac=/\bi (decided|called|offered|apologized|checked|created|worked|led|talked|listened|started|fixed|rewrote|updated|sent|asked|set up|organized|suggested|replaced|explained)\b|\bso i\b/.test(L),
    Re=/\b(as a result|the result|in the end|ended up|which led|thanks to)\b|%|\d|\bpercent\b|\b(two|three|four|five|six|ten|twenty|hundred)\b/.test(L);
    cn=[S,T,Ac,Re].filter(Boolean).length;cp=Math.round(cn*7.5);cl="STAR "+cn+"/4";sig=[["S",S],["T",T],["A",Ac],["R",Re]];
  }else{
    const ex=/\b(for example|for instance|such as|once|last year|in my (last|previous))\b/.test(L),
    nu=/\d|%/.test(L)||new RegExp("\\b"+NUMW+"\\b").test(L),
    re=/\b(because|so that|since|that's why|which helps?)\b/.test(L),
    me=toks.filter(w=>w==="i"||w==="i'm"||w==="i've"||w==="i'd"||w==="my").length>=2;
    cn=[ex,nu,re,me].filter(Boolean).length;cp=Math.round(cn*7.5);cl="Chi tiết "+cn+"/4";sig=[["ví dụ",ex],["số liệu",nu],["lý do",re],["góc nhìn của bạn",me]];
  }
  const LT=" "+toks.join(" ")+" ";const used=LINKS.filter(w=>LT.includes(" "+w+" "));const lp=used.length>=2?15:used.length?8:0;
  let fil=0;const fl=[];
  toks.forEach((w,k)=>{const p=toks[k-1]||"",nx=toks[k+1]||"";
    if(/^(um+|uh+|uhm|er)$/.test(w)||w==="actually"){fil++;fl.push(w);}
    else if(w==="you"&&nx==="know"){fil++;fl.push("you know");}
    else if(w==="like"&&!/^(i|would|we|they|you|to|really|also|and|who|will|might|don't|do|not|something|anything|looks|look|feels|sounds|much|just|people|customers|if|what|how|would)$/.test(p)&&!/^(to|the|a|an|it|this|that|my|your|our|working|being|talking)$/.test(nx)){fil++;fl.push("like");}});
  const fp=[15,12,8,4][fil]!==undefined?[15,12,8,4][fil]:0;
  const ctx=R[role].kw.test(L),co=/\b(your (company|team|brand|store|products?|customers?)|this (role|position|job)|the company|your company's)\b/.test(L);
  const xp=ctx&&co?15:(ctx||co)?9:0;
  const total=Math.max(0,Math.min(100,wp+cp+lp+fp+xp));
  const sg=[];
  if(n<25)sg.push([25-wp,`Câu trả lời còn ngắn (${n} từ). Thêm một ví dụ hoặc lý do để đạt 25–60 từ.`]);
  else if(n>60)sg.push([25-wp,`Câu trả lời hơi dài (${n} từ). Hãy rút gọn còn 60 từ để nghe rõ ý hơn.`]);
  if(cp<30)sg.push([30-cp,type==="star"?"Hãy kể đủ STAR: "+sig.filter(s=>!s[1]).map(s=>({S:"tình huống (Last year, when...)",T:"nhiệm vụ (I was responsible for...)",A:"hành động (I decided to...)",R:"kết quả (As a result, ... 25 percent)"})[s[0]]).join(", ")+".":"Thêm "+sig.filter(s=>!s[1]).map(s=>s[0]).slice(0,2).join(" và ")+" để câu trả lời thuyết phục hơn."]);
  if(lp<15)sg.push([15-lp,"Dùng thêm từ nối như First, Then, Because, As a result để câu nghe mạch lạc hơn."]);
  if(fp<15)sg.push([15-fp,`Bạn dùng từ đệm (${[...new Set(fl)].join(", ")}). Thay bằng một nhịp dừng ngắn khi cần nghĩ.`]);
  if(xp<15)sg.push([15-xp,"Nhắc đến vị trí hoặc công ty, ví dụ \"in this role\" hay \"your team\", để cho thấy bạn đã chuẩn bị."]);
  sg.sort((a,b)=>b[0]-a[0]);let sug=sg.slice(0,3).map(x=>x[1]);
  if(sug.length<2)["Câu trả lời đầy đủ và tự nhiên. Hãy thử nói chậm và rõ từng ý.","Bấm \"Xem câu mẫu\" để học thêm cách diễn đạt khác."].forEach(x=>{if(sug.length<2)sug.push(x);});
  const chips=[[`${n} từ`,n>=25&&n<=60],[cl,cp>=22],[used.length?"Từ nối: "+used.slice(0,3).join(", "):"Chưa có từ nối",lp===15],[fil?`Từ đệm: ${fil}`:"Không từ đệm",fp>=12],[xp===15?"Có ngữ cảnh vị trí":"Thiếu ngữ cảnh",xp===15]];
  return {total,sug,chips};
}
function chipsHTML(c){return `<div class="is-chips">${c.map(x=>`<span class="${x[1]?"ok":"no"}">${x[1]?"✓":"✗"} ${esc(x[0])}</span>`).join("")}</div>`;}

route(/^\/interview-speak$/,()=>{
  document.title="Phỏng vấn nói";const v=view();
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="reveal"><div class="eyebrow">Phỏng vấn nói · 6 câu mỗi vị trí</div><h1 class="display">Phỏng vấn nói</h1>
  <p class="muted">Cacao hỏi, bạn trả lời bằng giọng nói. Cacao chấm độ dài, cấu trúc, từ nối và từ đệm.</p></section>
  <div class="is-list">${keys.map(k=>{const r=R[k],b=best(k);return `<a href="#/interview-speak/${k}"><span class="is-ic">${r.ic}</span><div><b>${esc(r.n)}</b><div class="muted">${esc(r.d)}</div><div class="small muted">${b?`Điểm cao nhất: ${b}/100`:"Chưa thử"}</div></div></a>`}).join("")}</div>`;
});
route(/^\/interview-speak\/(\w+)$/,key=>{
  const r=R[key];if(!r){location.hash="#/interview-speak";return;}
  document.title="Phỏng vấn nói";const v=view();let i=0,scores=[],h=null,gone=false;
  const stopAll=()=>{gone=true;try{h&&h.stop();}catch(e){}h=null;try{Speech.stop();}catch(e){}window.removeEventListener("hashchange",stopAll);};
  if(cleanup)cleanup();cleanup=stopAll;window.addEventListener("hashchange",stopAll);
  const back=A.backLink("/interview-speak","Chọn vị trí");
  function draw(){
    if(i>=r.Q.length)return end();
    const q=r.Q[i];let shown=false;
    v.innerHTML=`${back}<div class="is-dots">${r.Q.map((_,k)=>`<i class="${k<=i?"on":""}"></i>`).join("")}</div>
    <div class="is-box"><div class="is-who">${window.Fun&&Fun.mascot?Fun.mascot("think",64,"float"):""}<div class="is-bubble"><small>Cacao · ${esc(r.n)} · Câu ${i+1}/${r.Q.length}</small><div class="is-en">${esc(q[0])}</div><div class="is-vi">${esc(q[1])}</div><button class="btn sm" id="isP" type="button">🔊 Nghe lại</button></div></div>
    <div class="is-tips"><b>Mẹo</b><ul>${q[2].map(t=>`<li>${esc(t)}</li>`).join("")}</ul></div>
    <div class="is-row">${Speech.srOK?`<button class="btn primary is-mic" id="isR" type="button">🎙️ Nói</button>`:""}<button class="btn sm ghost" id="isT" type="button">⌨️ Gõ câu trả lời</button></div>
    <div id="isTy"></div><div id="isRes"></div></div>`;
    $("#isP").onclick=()=>Speech.speak(q[0]);A.later(()=>{if(!gone)Speech.speak(q[0]);},350);
    const showRes=txt=>{
      const a=analyze(q,key,txt);scores[i]=Math.max(scores[i]||0,a.total);const cls=a.total>=75?"":a.total>=50?"mid":"low";
      $("#isRes").innerHTML=`<div class="is-fb"><div class="is-head"><div class="is-score ${cls}">${a.total}</div><div><b>${a.total>=75?"Rất tốt":a.total>=50?"Khá ổn":"Cần luyện thêm"}</b><div class="small muted">Điểm câu này: ${a.total}/100</div></div></div>
      ${chipsHTML(a.chips)}<ul class="is-sug">${a.sug.map(s=>`<li>${esc(s)}</li>`).join("")}</ul><div class="is-heard">Bạn nói: ${esc(txt.trim())}</div></div>
      <div class="is-row"><button class="btn sm" id="isM" type="button">Xem câu mẫu</button></div><div id="isMod"></div>
      <div class="is-row"><button class="btn" id="isRt" type="button">Thử lại</button><button class="btn primary" id="isN" type="button">${i===r.Q.length-1?"Xem kết quả":"Câu tiếp"}</button></div>`;
      $("#isM").onclick=()=>{shown=!shown;$("#isM").textContent=shown?"Ẩn câu mẫu":"Xem câu mẫu";$("#isMod").innerHTML=shown?`<div class="is-model"><div>${esc(q[3])}</div><button class="btn sm" id="isMs" type="button">🔊 Nghe mẫu</button></div>`:"";if(shown)$("#isMs").onclick=()=>Speech.speak(q[3]);};
      $("#isRt").onclick=()=>{$("#isRes").innerHTML="";const b=$("#isR");b&&b.focus();};
      $("#isN").onclick=()=>{i++;draw();window.scrollTo(0,0);};
      const f=$("#isRes");f.scrollIntoView&&f.scrollIntoView({block:"nearest"});
    };
    const typed=()=>{if($("#isTa"))return;$("#isTy").innerHTML=`<textarea class="is-ta" id="isTa" placeholder="Gõ câu trả lời bằng tiếng Anh"></textarea><div class="is-row"><button class="btn primary" id="isTk" type="button">Chấm điểm</button></div>`;
      $("#isTk").onclick=()=>{const x=$("#isTa").value;if(!x.trim())return;showRes(x);};};
    $("#isT").onclick=typed;
    const mic=$("#isR");
    if(mic)mic.onclick=async()=>{
      if(h){try{h.stop();}catch(e){}return;}
      mic.classList.add("rec");mic.textContent="⏺ Đang nghe… (bấm để dừng)";
      let res;try{h=Speech.listen({});}catch(e){h=null;}
      if(!h){mic.classList.remove("rec");mic.textContent="🎙️ Nói";typed();return;}
      const hh=h;A.later(()=>{if(h===hh)try{hh.stop();}catch(e){}},45000);
      try{res=await hh.promise;}catch(e){res=null;}
      if(gone)return;h=null;mic.classList.remove("rec");mic.textContent="🎙️ Nói lại";
      let sc=null;try{sc=(Speech.score(q[3],res||{alts:[]})||NULLSC());}catch(e){sc=NULLSC();}
      let txt=sc.heard||"";
      if(!txt&&res){txt=((res.alts&&res.alts[0]&&res.alts[0].text)||String(res.interim||"")).trim();}
      if(!txt){$("#isRes").innerHTML=`<p class="small muted">Chưa nghe rõ. Thử lại hoặc gõ câu trả lời nhé.</p>`;typed();return;}
      showRes(txt);};
    if(!Speech.srOK)typed();
  }
  function end(){
    stopAll();const n=r.Q.length,avg=Math.round(scores.reduce((a,b)=>a+(b||0),0)/n);
    let bi=0,wi=0;r.Q.forEach((_,k)=>{if((scores[k]||0)>(scores[bi]||0))bi=k;if((scores[k]||0)<(scores[wi]||0))wi=k;});
    const f=A.state.flags;f.interviewSpeak=f.interviewSpeak||{};const prev=f.interviewSpeak[key]||0,nb=avg>prev;f.interviewSpeak[key]=Math.max(avg,prev);
    const xp=5+Math.round(avg/10);A.addXP(xp);A.save();window.Fun&&Fun.sfx&&Fun.sfx("level");
    v.innerHTML=`${back}<div class="is-end">${window.Fun&&Fun.mascot?Fun.mascot(avg>=70?"proud":"happy",96,"float"):""}<div class="eyebrow">${esc(r.n)}</div><div class="is-big">${avg}<small>/100</small></div>
    <p>+${xp} XP${nb?" · Kỷ lục mới!":` · Cao nhất: ${prev}/100`}</p>
    <div class="is-sum"><div>🏆 <b>Tốt nhất (${scores[bi]||0}):</b> ${esc(r.Q[bi][0])}</div><div>🎯 <b>Cần luyện (${scores[wi]||0}):</b> ${esc(r.Q[wi][0])}</div></div>
    <h3 style="text-align:left">Câu mẫu</h3>
    ${r.Q.map((q,k)=>`<div class="is-item"><b>${esc(q[0])}</b> <small class="muted">· ${scores[k]||0}</small><div>${esc(q[3])}</div><button class="btn sm" data-say="${k}" type="button" aria-label="Nghe">🔊 Nghe</button></div>`).join("")}
    <div class="is-row" style="justify-content:center"><a class="btn primary" href="#/interview-speak/${key}" onclick="event.preventDefault();App.render()">Phỏng vấn lại</a><a class="btn" href="#/interview-speak">Vị trí khác</a></div></div>`;
    $$("[data-say]",v).forEach(b=>b.onclick=()=>Speech.speak(r.Q[+b.dataset.say][3]));
    if(avg>=80)A.later(()=>A.confetti&&A.confetti(),300);
  }
  draw();
});
})();
