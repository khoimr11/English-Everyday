/* Cacao English — IELTS Reading: True / False / Not Given. 8 short passages x 6 statements (/ielts-reading). */
(function(){
const A = window.App; if(!A) return;
const {route,view,$,$$,esc} = A;
if(!document.getElementById("ird-style")){
  const st=document.createElement("style"); st.id="ird-style";
  st.textContent=`
.ird-wrap,.ird-list{max-width:680px;margin:0 auto}
.ird-list{display:grid;gap:10px}
.ird-tips{padding:14px 16px;box-sizing:border-box;max-width:100%;margin:12px auto}
.ird-tips h3{margin:0 0 8px;font-size:15px}
.ird-tips ul{margin:0;padding-left:18px;font-size:14px;line-height:1.55;color:var(--ink2)}
.ird-tips li{margin:3px 0;overflow-wrap:anywhere}
.ird-tips b{color:var(--ink)}
.ird-card{display:flex;align-items:center;gap:12px;padding:14px;border-radius:var(--r-lg);text-decoration:none;color:var(--ink);box-sizing:border-box;max-width:100%}
.ird-n{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:var(--surface-lo);font-weight:700;font-size:14px;flex:none}
.ird-card .t{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.ird-card .t span{font-size:13px;color:var(--ink3)}
.ird-best{font-size:12px;font-weight:700;color:var(--warn);white-space:nowrap}
.ird-best.ok{color:var(--good)}
.ird-box{padding:16px;box-sizing:border-box;max-width:100%;margin-bottom:12px}
.ird-p{display:flex;gap:8px;align-items:flex-start;margin:0 0 12px}
.ird-p:last-child{margin-bottom:0}
.ird-p p{flex:1;min-width:0;margin:0;font-size:15.5px;line-height:1.65;color:var(--ink);overflow-wrap:anywhere}
.ird-p button{flex:none;border:0;background:var(--surface-lo);color:var(--ink);border-radius:999px;width:36px;height:36px;min-height:36px;padding:0;display:grid;place-items:center;cursor:pointer;font-size:15px}
.ird-q{padding:12px 0;border-bottom:1px dashed var(--stroke)}
.ird-q:last-of-type{border:0}
.ird-qt{display:flex;gap:8px;font-size:15px;line-height:1.5;color:var(--ink);margin-bottom:8px}
.ird-qt b{flex:none;min-width:20px;color:var(--ink3)}
.ird-qt span{min-width:0;overflow-wrap:anywhere}
.ird-opts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
.ird-o{min-height:44px;padding:6px 4px;border-radius:var(--r-md);border:1.5px solid var(--stroke);background:var(--surface-lo);color:var(--ink);font:inherit;font-size:13.5px;font-weight:600;cursor:pointer;box-sizing:border-box;line-height:1.2}
.ird-o[aria-pressed=true]{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 22%,transparent);font-weight:800}
.ird-o:disabled{cursor:default}
.ird-o.good{border-color:var(--good);background:color-mix(in srgb,var(--good) 26%,transparent)}
.ird-o.bad{border-color:var(--bad);background:color-mix(in srgb,var(--bad) 22%,transparent)}
.ird-fb{font-size:13.5px;line-height:1.5;margin-top:8px;overflow-wrap:anywhere;color:var(--ink2)}
.ird-fb.y b{color:var(--good)}.ird-fb.n b{color:var(--bad)}
.ird-fb em{font-style:normal;font-weight:700;color:var(--ink)}
.ird-go{margin-top:12px;width:100%}
.ird-score{display:flex;align-items:center;gap:12px;padding:12px;border-radius:var(--r-md);background:var(--surface-lo);margin-bottom:12px}
.ird-score b{font-size:30px;flex:none;color:var(--warn);white-space:nowrap}.ird-score.ok b{color:var(--good)}.ird-score.lo b{color:var(--bad)}
.ird-score span{font-size:14px;color:var(--ink2)}
[data-theme=dark] .ird-score span,[data-theme=dark] .ird-tips ul,[data-theme=dark] .ird-fb{color:var(--ink)}
@media (max-width:380px){.ird-o{font-size:12.5px}}
`;
  document.head.appendChild(st);
}

/* ---------- data: p = paragraphs, q = [statement, T|F|NG, Vietnamese explanation] ---------- */
const D=[
{id:"farm",title:"Nông nghiệp đô thị",sub:"Urban farming",
 p:["Urban farming, the practice of growing food inside cities, has expanded rapidly over the past two decades. Some projects use rooftops, while others take over empty car parks or disused factories. In Singapore, where almost all food is imported, the government has encouraged building owners to turn unused roofs into small farms. Supporters argue that growing vegetables close to customers reduces the distance food must travel, which can lower transport costs and keep produce fresher.",
 "Vertical farms are one of the most visible forms of the trend. They stack trays of plants in tall racks and use LED lights instead of sunlight. Because the water circulates in a closed system, these farms can use far less water than traditional fields. However, the lights and climate controls need a great deal of electricity, and this makes the cost of each lettuce higher than on a conventional farm. Several early companies closed for this reason.",
 "Community gardens offer a different kind of benefit. A 2019 survey of gardeners in one European city found that most of them met new neighbours through their plots, and many said they ate more fresh vegetables than before. Urban farming is unlikely to feed a whole city, but researchers believe it can supply a useful share of leafy greens and herbs."],
 q:[["Singapore imports almost all of its food.","T","Bài viết nói “where almost all food is imported”, nghĩa là gần như toàn bộ thực phẩm của Singapore là nhập khẩu."],
 ["Vertical farms use natural sunlight to grow plants in tall racks.","F","Bài viết nói “use LED lights instead of sunlight”, tức là dùng đèn LED thay cho ánh sáng mặt trời."],
 ["Vertical farms can use less water than traditional fields.","T","“can use far less water than traditional fields”: dùng ít nước hơn ruộng truyền thống."],
 ["Lettuce from a vertical farm usually costs less than lettuce from a conventional farm.","F","Bài viết nói “the cost of each lettuce higher than on a conventional farm”: giá cao hơn, không phải rẻ hơn."],
 ["Most of the gardeners in the 2019 survey were retired people.","NG","Bài chỉ nói người làm vườn gặp hàng xóm mới và ăn nhiều rau hơn. Không có thông tin nào về tuổi hay việc nghỉ hưu."],
 ["Community gardens are more popular in Europe than in Asia.","NG","Bài chỉ nhắc một khảo sát ở “one European city”. Không hề so sánh mức độ phổ biến giữa châu Âu và châu Á."]]},
{id:"sleep",title:"Nghiên cứu về giấc ngủ",sub:"Sleep research",
 p:["For many years, scientists thought that sleep was simply a time when the brain rested. Modern research shows that this idea is wrong. During sleep, the brain stays very active, and it carries out tasks that are difficult to perform while we are awake. One of the most important of these is moving new memories from short-term storage to long-term storage.",
 "A well-known study at a university in Germany asked two groups of students to learn a list of word pairs. One group slept for eight hours afterwards, while the other stayed awake for the same period. When both groups were tested, the students who had slept remembered about 20 percent more pairs. The researchers concluded that sleep helps the brain to organise new information.",
 "Sleep is also linked to health. Adults who regularly sleep for fewer than six hours a night are more likely to gain weight, and they often find it harder to concentrate at work. Teenagers face a special problem, because their body clocks naturally shift later, which makes early school starts difficult. Some schools that moved their first lesson to nine o'clock reported that students were less often late. Experts still disagree about the ideal amount of sleep, but most recommend seven to nine hours for adults."],
 q:[["Scientists once believed that the brain simply rested during sleep.","T","“scientists thought that sleep was simply a time when the brain rested”: đúng, trước đây giới khoa học tin như vậy."],
 ["In the German study, both groups of students slept for eight hours.","F","Chỉ một nhóm ngủ tám tiếng; nhóm kia “stayed awake for the same period” (thức suốt)."],
 ["The students who slept remembered more word pairs than the students who stayed awake.","T","“the students who had slept remembered about 20 percent more pairs”: nhóm ngủ nhớ nhiều hơn."],
 ["The students in the German study were tested again after one year.","NG","Bài chỉ nói hai nhóm được kiểm tra sau khoảng thời gian đó. Không nhắc tới bài kiểm tra lại sau một năm."],
 ["Experts agree on the ideal amount of sleep for adults.","F","Bài viết nói “Experts still disagree about the ideal amount of sleep”: các chuyên gia vẫn chưa thống nhất."],
 ["Students at schools with a nine o'clock start achieved better exam results.","NG","Bài chỉ nói học sinh “less often late” (ít đi trễ hơn). Không có thông tin về kết quả thi."]]},
{id:"coffee",title:"Lịch sử buôn bán cà phê",sub:"History of the coffee trade",
 p:["Coffee plants are native to Ethiopia, but the drink we know today began in Yemen in the fifteenth century. Merchants there sold roasted beans to travellers, and from the port of Mocha the trade spread across the Arabian Peninsula. By the early 1500s, coffee houses had opened in Cairo and Istanbul, where people met to talk, play chess and listen to music.",
 "European traders first brought coffee to Venice in the early seventeenth century. At first, some religious leaders called it a dangerous drink, but its popularity grew quickly. The Dutch were the first to grow coffee outside the Arab world, and they planted trees in Java in the 1690s. Other countries followed, and by the eighteenth century French and Portuguese colonies were growing coffee in the Caribbean and in Brazil.",
 "Brazil became the world's largest producer in the 1830s, a position it still holds today. The work on the early plantations was done mainly by enslaved people, and this brutal system continued in Brazil until 1888. Today, coffee is one of the most traded products in the world, but many of the farmers who grow it earn very little. Fair-trade schemes try to guarantee a minimum price, although critics say the benefits reach only a small number of growers."],
 q:[["Coffee plants originally come from Ethiopia.","T","“Coffee plants are native to Ethiopia”: cây cà phê có nguồn gốc từ Ethiopia."],
 ["The Dutch planted the first coffee trees outside the Arab world in Brazil.","F","Người Hà Lan trồng cà phê đầu tiên ở “Java in the 1690s”, không phải ở Brazil."],
 ["Brazil has been the largest coffee producer since the 1830s.","T","“became the world's largest producer in the 1830s, a position it still holds today”."],
 ["Coffee drinkers in Istanbul preferred their coffee with sugar.","NG","Bài chỉ nói có quán cà phê ở Istanbul, nơi người ta trò chuyện và chơi cờ. Không nói gì về cách uống hay đường."],
 ["Fair-trade schemes have solved the problem of low incomes for coffee farmers.","F","Bài nói “critics say the benefits reach only a small number of growers”, và nhiều nông dân vẫn “earn very little”."],
 ["Fair-trade coffee costs twice as much as ordinary coffee.","NG","Bài chỉ nhắc fair-trade “guarantee a minimum price”. Không có con số hay so sánh giá bán với cà phê thường."]]},
{id:"returns",title:"Trả hàng trong thương mại điện tử",sub:"E-commerce returns",
 p:["Online shopping has grown quickly, but it has brought a costly problem for retailers: returns. In many countries, around one in five items bought online is sent back, compared with fewer than one in ten items bought in physical shops. Clothing has the highest rate of all, partly because customers cannot try it on before buying. Some shoppers even order the same jacket in three sizes, intending to keep only one.",
 "Handling a returned item is expensive. It must be collected, checked, cleaned and repackaged, and the process can cost a retailer more than the item's original profit. As a result, a growing number of companies have started to charge for returns. One large fashion retailer introduced a fee of about two dollars for each parcel, and the company reported that returns fell soon afterwards.",
 "Returned products also harm the environment. Some items cannot be resold, and they are thrown away or burned, while others travel long distances to a warehouse in another region. To reduce the problem, several websites now use size-guide tools that recommend a size based on the customer's height and weight. Early results suggest that these tools reduce size-related returns, although they work better for some types of clothing than for others."],
 q:[["Items bought online are returned more often than items bought in physical shops.","T","Khoảng “one in five” đồ mua online bị trả, so với “fewer than one in ten” ở cửa hàng."],
 ["Electronics have the highest return rate of any product category.","F","Bài viết nói “Clothing has the highest rate of all”: quần áo mới là nhóm có tỷ lệ trả cao nhất."],
 ["Dealing with a return can cost a retailer more than the profit on the item.","T","“the process can cost a retailer more than the item's original profit”."],
 ["The fashion retailer introduced its return fee in 2019.","NG","Bài nêu mức phí khoảng hai đô la nhưng không nói rõ năm áp dụng."],
 ["Size-guide tools have completely ended size-related returns.","F","Bài chỉ nói các công cụ này “reduce size-related returns” (giảm), không phải chấm dứt hoàn toàn."],
 ["Most customers who return items are under thirty years old.","NG","Bài không đưa bất kỳ thông tin nào về độ tuổi của người trả hàng."]]},
{id:"coral",title:"Rạn san hô",sub:"Coral reefs",
 p:["Coral reefs cover less than one percent of the ocean floor, yet they support around a quarter of all marine species. Fish use the reefs to find food and to hide from predators, and many young fish spend the first part of their lives among the corals. Reefs also protect coastlines by reducing the force of waves, which saves coastal towns from expensive damage during storms.",
 "Corals are tiny animals that live together in large colonies. Most of them depend on microscopic algae that live inside their tissue and provide them with food and colour. When the water becomes too warm, the corals push the algae out, and they turn white. This process is known as bleaching. A bleached coral is not dead, but it is weak, and it may die if the temperature does not fall within a few weeks.",
 "Mass bleaching events have become more frequent. Australia's Great Barrier Reef experienced several of them in the last decade, and scientists estimate that a large share of the shallow corals were affected. Researchers are now testing ways to help reefs, including growing heat-tolerant corals in laboratories and planting them on damaged sections. These projects are small so far, and most experts agree that reducing carbon emissions is the only long-term solution."],
 q:[["Coral reefs cover about a quarter of the ocean floor.","F","Rạn san hô phủ “less than one percent” đáy biển; “a quarter” là tỷ lệ loài sinh vật biển mà chúng nuôi dưỡng."],
 ["Reefs help to protect coastal towns from storm damage.","T","“protect coastlines by reducing the force of waves, which saves coastal towns from expensive damage during storms”."],
 ["Corals get food from algae that live inside them.","T","“microscopic algae that live inside their tissue and provide them with food and colour”."],
 ["A bleached coral always dies.","F","Bài nói “A bleached coral is not dead”: san hô bị tẩy trắng chưa chết, chỉ yếu đi và có thể chết."],
 ["The Great Barrier Reef is the largest coral reef in the world.","NG","Bài nhắc Great Barrier Reef nhưng không nói về kích thước hay việc nó lớn nhất thế giới."],
 ["Most of the bleached corals on the Great Barrier Reef have since recovered.","NG","Bài chỉ nói nhiều san hô nông bị ảnh hưởng. Không có thông tin nào về việc chúng có phục hồi hay không."]]},
{id:"remote",title:"Làm việc từ xa",sub:"Remote work",
 p:["Before 2020, only a small minority of employees worked from home regularly. When offices closed during the pandemic, millions of people suddenly had to adapt, and many companies discovered that their staff could be productive away from the office. Since then, a hybrid model, in which employees work at home for part of the week, has become common in many industries.",
 "Workers report several benefits. The most popular is saving the time and money spent on commuting, which for some people amounts to more than two hours a day. Many also say that they have more flexibility to look after children or to exercise during the day. A survey of 3,000 office workers in one country found that two thirds would look for a new job if they were forced to return to the office full-time.",
 "However, remote work has disadvantages. Some employees feel isolated, and younger workers in particular may miss the chance to learn from more experienced colleagues. Managers also worry that ideas are shared less easily when teams do not meet in person. A few large companies have therefore asked their staff to come back to the office at least three days a week. Researchers say that the best arrangement probably depends on the type of job, and that more long-term studies are needed."],
 q:[["Before 2020, most employees worked from home regularly.","F","Bài viết nói “only a small minority of employees worked from home regularly”: chỉ một thiểu số."],
 ["In a hybrid model, employees work at home for part of the week.","T","“a hybrid model, in which employees work at home for part of the week”."],
 ["For some workers, commuting takes more than two hours a day.","T","“which for some people amounts to more than two hours a day”."],
 ["Managers believe that ideas are shared more easily when teams work remotely.","F","Bài nói managers lo ngại “ideas are shared less easily” khi không gặp trực tiếp, tức là ngược lại."],
 ["Remote workers usually earn lower salaries than office workers.","NG","Bài không đề cập đến mức lương của người làm việc từ xa."],
 ["All the workers in the survey of 3,000 people worked in the technology industry.","NG","Bài chỉ nói “3,000 office workers in one country”, không nêu ngành nghề."]]},
{id:"plastic",title:"Tái chế nhựa",sub:"Plastic recycling",
 p:["Since the 1950s, humans have produced more than eight billion tonnes of plastic, and only a small fraction of it has been recycled. Most of the rest has been buried in landfills or has ended up in the environment. Part of the problem is that there are many different types of plastic, and each type must be recycled separately. The numbers printed on the bottom of plastic containers show which type they are made from.",
 "Two types are recycled most often: PET, which is used for drink bottles, and HDPE, which is used for milk containers. These plastics can be melted and formed into new products such as clothing, carpets or garden furniture. Other types, including the thin film used for food packaging, are much harder to process, and many recycling centres refuse to accept them. When different plastics are mixed together, or when containers are dirty, the whole batch may be rejected.",
 "Many people believe that recycling alone can solve the plastic problem, but experts are less certain. Recycling plastic often produces a lower-quality material, so a bottle can usually be recycled only a few times. For this reason, environmental groups argue that the most effective step is to use less plastic in the first place. Some countries have banned single-use plastic bags, and the number of bags found on beaches has fallen in several of them."],
 q:[["Humans have made more than eight billion tonnes of plastic since the 1950s.","T","“Since the 1950s, humans have produced more than eight billion tonnes of plastic”."],
 ["Different types of plastic can all be recycled together.","F","Bài nói “each type must be recycled separately”: mỗi loại phải tái chế riêng."],
 ["PET plastic is used to make drink bottles.","T","“PET, which is used for drink bottles”."],
 ["Recycling centres in Asia accept more types of plastic than centres in Europe.","NG","Bài chỉ nói chung “many recycling centres refuse to accept” một số loại. Không so sánh theo khu vực."],
 ["A plastic bottle can be recycled an unlimited number of times.","F","Bài viết nói “a bottle can usually be recycled only a few times”: chỉ vài lần."],
 ["Banning plastic bags has reduced the cost of cleaning beaches.","NG","Bài chỉ nói số túi trên bãi biển giảm ở một số nước. Không nhắc đến chi phí dọn dẹp."]]},
{id:"museum",title:"Hướng dẫn âm thanh trong bảo tàng",sub:"Museum audio guides",
 p:["Audio guides were first used in museums in the 1950s, when a Dutch museum let visitors listen to a recorded talk through headphones. The early devices were heavy, and they played the same recording to every visitor in the same order. During the following decades, museums replaced them with handheld players that allowed people to choose which objects to hear about by typing a number.",
 "Today many museums have moved away from specialised equipment. Instead, they ask visitors to download an app and use their own phones and headphones. This saves the museum the cost of buying and cleaning thousands of devices, and it allows the content to be updated easily. Some apps use the phone's location to start the correct audio automatically when a visitor enters a room.",
 "Not everyone is convinced. Some curators worry that visitors who wear headphones spend more time looking at a screen than at the objects. In a small study at one art museum, visitors with audio guides stayed about ten minutes longer than those without, but they talked less with their companions. Museums are also trying to make guides more inclusive. Several now offer versions in simple language or with descriptions for visitors who are blind."],
 q:[["Audio guides were first used in museums in the 1950s.","T","“Audio guides were first used in museums in the 1950s”."],
 ["The first audio guides let visitors choose which objects to hear about.","F","Thiết bị đời đầu “played the same recording to every visitor in the same order”; việc chọn đồ vật xuất hiện về sau."],
 ["Some apps can start the right audio automatically using the phone's location.","T","“use the phone's location to start the correct audio automatically when a visitor enters a room”."],
 ["Using an app makes it harder for a museum to update its content.","F","Bài nói ứng dụng “allows the content to be updated easily”: cập nhật dễ hơn, không phải khó hơn."],
 ["Visitors with audio guides spent more money in the museum shop.","NG","Bài chỉ nói người dùng audio guide ở lại lâu hơn khoảng mười phút. Không nhắc đến việc mua sắm ở cửa hàng."],
 ["Children enjoy audio guides more than adults do.","NG","Bài không so sánh trẻ em với người lớn, cũng không nói về mức độ thích thú."]]}
];
const KEY={T:"True",F:"False",NG:"Not Given"};
const FULL={T:"True (Đúng)",F:"False (Sai)",NG:"Not Given (Không có thông tin)"};

/* ---------- state ---------- */
const today=()=>{ const d=new Date(); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); };
const store=k=>{ try{ if(!A.state) return {}; const f=(A.state.flags=A.state.flags||{}); return (f[k]=f[k]||{}); }catch(e){ return {}; } };
const save=()=>{ try{ A.save&&A.save(); }catch(e){} };
const addXP=n=>{ try{ A.addXP&&A.addXP(n); }catch(e){} };
let tok=0, live=false;
const stopPlay=()=>{ tok++; if(live){ live=false; try{ window.Speech&&Speech.stop&&Speech.stop(); }catch(e){} try{ window.speechSynthesis&&speechSynthesis.cancel(); }catch(e){} } };
window.addEventListener("hashchange",stopPlay);
const speak=t=>{ live=true; try{ return Speech.speak(t); }catch(e){ return Promise.resolve(); } };
const toast=m=>{ try{ A.toast&&A.toast(m); }catch(e){} };

const TIPS=`<section class="glass ird-tips"><h3>Mẹo phân biệt True / False / Not Given</h3><ul>
<li><b>True</b>: bài viết nói điều <b>giống</b> với câu hỏi (có thể diễn đạt khác từ).</li>
<li><b>False</b>: bài viết nói điều <b>ngược lại</b> với câu hỏi.</li>
<li><b>Not Given</b>: bài viết <b>không đề cập</b> đến ý đó. Đừng chọn dựa vào kiến thức của bạn.</li>
<li>Gạch chân từ khóa trong câu, tìm đoạn tương ứng, rồi so sánh từng chi tiết (số liệu, từ như “all”, “most”, “only”).</li></ul></section>`;

route(/^\/ielts-reading(?:\/([a-z]+))?$/, id=>{
  stopPlay();
  const v=view(); if(!v) return;
  document.title="IELTS Reading: True / False / Not Given";
  const data=Array.isArray(D)?D.filter(d=>d&&Array.isArray(d.p)&&Array.isArray(d.q)&&d.q.length):[];
  if(!id){
    const f=store("ieltsRead");
    v.innerHTML=`${A.backLink("/train","Luyện tập")}<div class="ird-wrap"><div class="eyebrow">Luyện đọc</div><h1 class="display" style="margin:4px 0">IELTS Reading: True / False / Not Given</h1><p class="sub">8 đoạn văn ngắn, mỗi đoạn 6 câu. Đọc kỹ rồi chọn True, False hoặc Not Given.</p>${TIPS}</div>
    <div class="ird-list section">${data.map((d,i)=>{ const b=f[d.id]; return `<a class="glass ird-card" href="#/ielts-reading/${esc(d.id)}"><span class="ird-n">${i+1}</span><span class="t"><b>${esc(d.title)}</b><span>${esc(d.sub)}</span></span><span class="ird-best${b>=5?" ok":""}">${typeof b==="number"?b+"/6":"Chưa làm"}</span></a>`; }).join("")}</div>`;
    return;
  }
  const d=data.find(x=>x.id===id);
  if(!d){ if(A.go) A.go("/ielts-reading"); return; }
  const draw=()=>{
    stopPlay();
    const best=store("ieltsRead")[d.id];
    const ans=new Array(d.q.length).fill(null);
    v.innerHTML=`${A.backLink("/ielts-reading","Danh sách bài")}<div class="ird-wrap">
    <section class="glass ird-box"><div class="eyebrow">IELTS Reading</div><h2 style="margin:4px 0 2px">${esc(d.title)}</h2><p class="sub" style="margin:0 0 12px">${esc(d.sub)}${typeof best==="number"?" · Tốt nhất: "+best+"/6":""}</p>
      ${d.p.map((t,i)=>`<div class="ird-p"><p>${esc(t)}</p><button type="button" data-i="${i}" aria-label="Nghe đoạn ${i+1}">🔊</button></div>`).join("")}</section>
    <section class="glass ird-box"><h3 style="margin:0 0 4px;font-size:16px">Câu hỏi: True / False / Not Given</h3>
      <p class="sub" style="margin:0 0 6px;font-size:13px">Thông tin trong câu có khớp với bài đọc không?</p>
      ${d.q.map((q,n)=>`<div class="ird-q" id="irdQ${n}"><div class="ird-qt"><b>${n+1}.</b><span>${esc(q[0])}</span></div>
        <div class="ird-opts" role="group" aria-label="Câu ${n+1}">${["T","F","NG"].map(k=>`<button type="button" class="ird-o" data-n="${n}" data-k="${k}" aria-pressed="false">${KEY[k]}</button>`).join("")}</div><div class="ird-fb" hidden></div></div>`).join("")}
      <button class="btn primary ird-go" id="irdGo" type="button">Chấm bài</button></section>
    <div id="irdRes" aria-live="polite"></div></div>`;
    $$(".ird-p button",v).forEach(b=>b.onclick=()=>{ stopPlay(); const t=d.p[+b.dataset.i]; if(t) speak(t); });
    $$(".ird-o",v).forEach(b=>b.onclick=()=>{
      const n=+b.dataset.n; ans[n]=b.dataset.k;
      $$(`.ird-o[data-n="${n}"]`,v).forEach(o=>o.setAttribute("aria-pressed",o===b?"true":"false")); });
    $("#irdGo",v).onclick=()=>{
      stopPlay();
      const left=ans.filter(x=>!x).length;
      if(left&&!window.confirm(`Còn ${left} câu chưa chọn, vẫn chấm bài?`)) return;
      let ok=0;
      d.q.forEach((q,n)=>{
        const right=ans[n]===q[1]; if(right) ok++;
        $$(`.ird-o[data-n="${n}"]`,v).forEach(o=>{ o.disabled=true; if(o.dataset.k===q[1]) o.classList.add("good"); else if(o.dataset.k===ans[n]) o.classList.add("bad"); });
        const fb=$("#irdQ"+n+" .ird-fb",v); fb.hidden=false; fb.className="ird-fb "+(right?"y":"n");
        fb.innerHTML=`<b>${right?"✓ Đúng":"✗ Sai"}</b>${right?"":" · Bạn chọn: "+(ans[n]?esc(KEY[ans[n]]):"chưa chọn")}. Đáp án: <em>${esc(FULL[q[1]]||q[1])}</em><br>${esc(q[2])}`; });
      const f=store("ieltsRead"), xpd=store("ieltsReadXP"), dd=today(); let xp=0;
      if(typeof f[d.id]!=="number"||ok>f[d.id]) f[d.id]=ok;
      if(ok>0&&xpd[d.id]!==dd){ xpd[d.id]=dd; xp=5+ok; addXP(xp); }
      save();
      $("#irdGo",v).remove();
      if(ok===d.q.length&&A.confetti){ try{ A.confetti(); }catch(e){} }
      if(xp) toast("+"+xp+" XP");
      const cls=ok>=5?"ok":ok<=2?"lo":"";
      const res=$("#irdRes",v);
      res.innerHTML=`<section class="glass ird-box"><div class="ird-score ${cls}"><b>${ok}/${d.q.length}</b><span>${ok} đúng${xp?" · +"+xp+" XP":""}<br>${ok===d.q.length?"Tuyệt vời, đúng hết!":"Xem giải thích ở từng câu phía trên."} Tốt nhất: ${f[d.id]}/${d.q.length}</span></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn" id="irdAgain" type="button">Làm lại</button><a class="btn ghost" href="#/ielts-reading">Chọn bài khác</a></div></section>`;
      $("#irdAgain",v).onclick=()=>{ draw(); window.scrollTo(0,0); };
      res.scrollIntoView({behavior:"smooth",block:"start"});
    };
  };
  draw();
});
window.IeltsReading={list:D};
})();
