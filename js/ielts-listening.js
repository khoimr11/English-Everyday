/* Cacao English — IELTS Listening Part 1: 8 phone dialogues with a form to fill, tolerant grading, transcript (/ielts-listen). */
(function(){
const A = window.App; if(!A) return;
const {route,view,$,$$,esc} = A;
if(!document.getElementById("il-style")){
  const st=document.createElement("style"); st.id="il-style";
  st.textContent=`
.il-wrap,.il-list{max-width:680px;margin:0 auto}
.il-list{display:grid;gap:10px}
.il-card{display:flex;align-items:center;gap:12px;padding:14px;border-radius:var(--r-lg);text-decoration:none;color:var(--ink);box-sizing:border-box;max-width:100%}
.il-n{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:var(--surface-lo);font-weight:700;font-size:14px;flex:none}
.il-card .t{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.il-card .t span{font-size:13px;color:var(--ink3)}
.il-best{font-size:12px;font-weight:700;color:var(--warn);white-space:nowrap}
.il-best.ok{color:var(--good)}
.il-box{padding:16px;box-sizing:border-box;max-width:100%;margin-bottom:12px}
.il-sc{font-size:14px;line-height:1.5;color:var(--ink2);margin:6px 0}
.il-bar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-top:10px}
.il-st{font-size:13px;color:var(--ink3);min-width:0;overflow-wrap:anywhere}
.il-slow[aria-pressed=true]{background:var(--surface-lo);color:var(--ink);border-color:var(--ink2);font-weight:700}
.il-form h3{margin:0 0 8px;font-size:16px}
.il-row{padding:8px 0;border-bottom:1px dashed var(--stroke)}
.il-row:last-of-type{border:0}
.il-row label{display:flex;gap:8px;font-size:14px;font-weight:600;color:var(--ink2);margin-bottom:4px}
.il-row label b{flex:none;min-width:22px;color:var(--ink3)}
.il-in{width:100%;box-sizing:border-box;font:inherit;min-height:42px}
.il-row.y .il-in{border-color:var(--good)}.il-row.n .il-in{border-color:var(--bad)}
.il-fb{font-size:13.5px;line-height:1.45;margin-top:4px;overflow-wrap:anywhere}
.il-row.y .il-fb{color:var(--good)}.il-row.n .il-fb{color:var(--bad)}
.il-fb em{font-style:normal;color:var(--ink);font-weight:700}
.il-go{margin-top:12px;width:100%}
.il-score{display:flex;align-items:center;gap:12px;padding:12px;border-radius:var(--r-md);background:var(--surface-lo);margin-bottom:12px}
.il-score b{font-size:30px;flex:none;color:var(--warn);white-space:nowrap}.il-score.ok b{color:var(--good)}.il-score.lo b{color:var(--bad)}
.il-score span{font-size:14px;color:var(--ink2)}
.il-ln{display:flex;gap:8px;align-items:center;padding:7px 0;border-bottom:1px dashed var(--stroke);line-height:1.55;font-size:15px}
.il-ln:last-child{border:0}
.il-ln button{flex:none;border:0;background:var(--surface-lo);color:var(--ink);border-radius:999px;width:34px;height:34px;min-height:34px;padding:0;display:grid;place-items:center;cursor:pointer;font-size:14px}
.il-ln .sp{flex:none;width:18px;align-self:flex-start;padding-top:2px;font-weight:700;color:var(--ink3)}
.il-ln span.tx{min-width:0;overflow-wrap:anywhere}
.il-hl{background:color-mix(in srgb,var(--good) 24%,transparent);color:inherit;border-radius:4px;padding:0 2px}
.il-hl sup{font-size:10px;font-weight:700;margin-left:1px}
[data-theme=dark] .il-in,[data-theme=dark] .il-score,[data-theme=dark] .il-row label{color:var(--ink)}
[data-theme=dark] .il-hl{background:color-mix(in srgb,var(--good) 38%,transparent)}
`;
  document.head.appendChild(st);
}

/* ---------- data ---------- */
const G=(l,a,k,t,v)=>({l,a,k,t:t||"s",v:v||[]});
const D=[
{id:"hotel",title:"Đặt phòng khách sạn",sub:"Riverside Hotel",form:"Riverside Hotel: Booking form",
 sc:"Bạn gọi đến khách sạn để đặt phòng đôi. A là khách, B là lễ tân. Nghe và điền vào form.",
 L:[["B","Good morning, Riverside Hotel. How can I help you?"],
 ["A","Hello, I'd like to book a double room, please."],
 ["B","Certainly. Can I have your surname?"],
 ["A","It's Harrington. H, A, double R, I, N, G, T, O, N."],
 ["B","Thank you. And what's your phone number?"],
 ["A","It's zero seven nine one, two three four, five six eight."],
 ["B","Great. When would you like to arrive?"],
 ["A","On the twenty-third of March, and I'd like to stay for four nights."],
 ["B","So you leave on the twenty-seventh of March. Check-in is from two thirty in the afternoon. The room is sixty pounds a night, no sorry, it's sixty-five pounds a night."],
 ["A","That's fine. Is breakfast included?"],
 ["B","Yes, breakfast is served from seven fifteen in the morning. Could I have your postcode for the booking?"],
 ["A","Yes, it's S, W, one, A, two, A, A."],
 ["B","Thank you. Your booking code is R, B, four, seven, nine. See you on the twenty-third!"]],
 G:[G("Surname","Harrington","H, A, double R, I, N, G, T, O, N"),G("Phone number","0791234568","zero seven nine one, two three four, five six eight","n"),
 G("Arrival date","23 March","the twenty-third of March","d"),G("Number of nights","4","four nights","n"),G("Departure date","27 March","the twenty-seventh of March","d"),
 G("Check-in from","2:30 pm","two thirty in the afternoon","t",["half past two","14:30"]),G("Price per night","£65","sixty-five pounds a night","p"),
 G("Breakfast from","7:15 am","seven fifteen in the morning","t",["quarter past seven"]),G("Postcode","SW1A 2AA","S, W, one, A, two, A, A"),G("Booking code","RB479","R, B, four, seven, nine")]},
{id:"gym",title:"Đăng ký phòng gym",sub:"FitZone Gym",form:"FitZone Gym: Membership form",
 sc:"Bạn gọi hỏi cách đăng ký thành viên phòng gym. A là khách, B là nhân viên.",
 L:[["B","FitZone Gym, good afternoon. How can I help?"],
 ["A","Hi, I'd like to join the gym. What are your membership prices?"],
 ["B","Monthly membership is thirty pounds, no sorry, it's thirty-five pounds a month. There is also a joining fee of twenty pounds."],
 ["A","OK, that sounds fine. Can I sign up now?"],
 ["B","Of course. What's your surname?"],
 ["A","It's Kowalczyk. K, O, W, A, L, C, Z, Y, K."],
 ["B","Thank you. And your postcode?"],
 ["A","It's M, one, four, six, E, B."],
 ["B","And a contact number?"],
 ["A","Zero seven eight three, nine zero one, two four four."],
 ["B","Perfect. Your induction is on the ninth of January at six forty-five in the evening. The gym opens at five thirty every morning."],
 ["A","Great. Which locker can I use?"],
 ["B","Locker number forty-two. Your membership number is F, Z, eight, one, three."]],
 G:[G("Monthly fee","£35","thirty-five pounds a month","p"),G("Joining fee","£20","twenty pounds","p"),G("Surname","Kowalczyk","K, O, W, A, L, C, Z, Y, K"),
 G("Postcode","M14 6EB","M, one, four, six, E, B"),G("Phone number","0783901244","Zero seven eight three, nine zero one, two four four","n"),
 G("Induction date","9 January","the ninth of January","d"),G("Induction time","6:45 pm","six forty-five","t",["quarter to seven"]),
 G("Gym opens at","5:30 am","five thirty every morning","t",["half past five"]),G("Locker number","42","forty-two","n"),G("Membership number","FZ813","F, Z, eight, one, three")]},
{id:"lost",title:"Báo mất đồ",sub:"Central Station",form:"Central Station: Lost property form",
 sc:"Bạn để quên túi trên tàu và gọi đến phòng đồ thất lạc. A là khách, B là nhân viên.",
 L:[["B","Central Station lost property office. Can I help you?"],
 ["A","Yes, I left a black laptop bag on the train this morning."],
 ["B","I'm sorry to hear that. Can I take your surname?"],
 ["A","Yes, it's Fitzgerald. F, I, T, Z, G, E, R, A, L, D."],
 ["B","And when was your train?"],
 ["A","It left at eight twenty in the morning, on the fifteenth of November."],
 ["B","Was there anything valuable inside?"],
 ["A","Yes, a camera. It cost two hundred pounds, no sorry, it's two hundred and fifty pounds."],
 ["B","OK. Can I have a contact number?"],
 ["A","Sure. It's zero eight six five, four one two, seven seven nine."],
 ["B","And your postcode, please?"],
 ["A","It's E, C, two, R, eight, A, H."],
 ["B","Thank you. We open at nine thirty, and there is a handling fee of five pounds. You can collect it on the twentieth of November. Your reference number is L, P, six, six, two."]],
 G:[G("Surname","Fitzgerald","F, I, T, Z, G, E, R, A, L, D"),G("Train time","8:20 am","eight twenty in the morning","t",["twenty past eight"]),
 G("Date lost","15 November","the fifteenth of November","d"),G("Camera value","£250","two hundred and fifty pounds","p"),
 G("Phone number","0865412779","zero eight six five, four one two, seven seven nine","n"),G("Postcode","EC2R 8AH","E, C, two, R, eight, A, H"),
 G("Office opens at","9:30 am","nine thirty","t",["half past nine"]),G("Handling fee","£5","five pounds","p"),
 G("Collection date","20 November","the twentieth of November","d"),G("Reference number","LP662","L, P, six, six, two")]},
{id:"course",title:"Đăng ký khóa tiếng Anh",sub:"Bright Language Centre",form:"Bright Language Centre: Enrolment form",
 sc:"Bạn gọi đăng ký khóa tiếng Anh buổi tối. A là học viên, B là nhân viên trung tâm.",
 L:[["B","Bright Language Centre, good morning."],
 ["A","Hello, I'm interested in the evening English course."],
 ["B","Of course. The course starts on the sixth of September. Could I take your surname?"],
 ["A","It's Okonkwo. O, K, O, N, K, W, O."],
 ["B","And a phone number?"],
 ["A","It's zero seven four five, six one eight, three zero two."],
 ["B","Thanks. Classes run from six fifteen to eight in the evening, and the course lasts twelve weeks."],
 ["A","How much is it, and where are the classes?"],
 ["B","The fee is three hundred and forty pounds. Classes are in room twelve, no sorry, room fifteen, on the second floor."],
 ["A","Fine. Where is the centre?"],
 ["B","It's at forty Park Road, postcode B, one five, two, T, T."],
 ["A","Thank you very much."],
 ["B","You're welcome. Your student number is S, K, three, nine, zero."]],
 G:[G("Start date","6 September","the sixth of September","d"),G("Surname","Okonkwo","O, K, O, N, K, W, O"),
 G("Phone number","0745618302","zero seven four five, six one eight, three zero two","n"),G("Class starts","6:15 pm","six fifteen","t",["quarter past six"]),
 G("Class ends","8:00 pm","eight in the evening","t",["eight o'clock"]),G("Course length (weeks)","12","twelve weeks","n"),
 G("Fee","£340","three hundred and forty pounds","p"),G("Room number","15","room fifteen","n"),G("Postcode","B15 2TT","B, one five, two, T, T"),G("Student number","SK390","S, K, three, nine, zero")]},
{id:"rental",title:"Hỏi thuê căn hộ",sub:"Greenfield Lettings",form:"Greenfield Lettings: Viewing form",
 sc:"Bạn gọi hỏi thuê căn hộ hai phòng ngủ và hẹn xem nhà. A là khách, B là nhân viên môi giới.",
 L:[["B","Greenfield Lettings, how can I help?"],
 ["A","Hello, I'm calling about the two-bedroom flat on Maple Street."],
 ["B","Yes, it's still available. The rent is nine hundred pounds a month, no sorry, it's nine hundred and fifty pounds a month."],
 ["A","And what about the deposit?"],
 ["B","The deposit is five hundred pounds."],
 ["A","OK. I'd like to arrange a viewing."],
 ["B","Certainly. Can I take your surname?"],
 ["A","It's Abernathy. A, B, E, R, N, A, T, H, Y."],
 ["B","And your phone number?"],
 ["A","Zero seven seven one, five five nine, three two six."],
 ["B","How about the twelfth of April at four forty-five in the afternoon?"],
 ["A","That's perfect."],
 ["B","Great. The flat's postcode is N, W, three, five, P, Q. The contract lasts twelve months, and you could move in on the first of May. Your viewing reference is V, five, eight, two."]],
 G:[G("Monthly rent","£950","nine hundred and fifty pounds a month","p"),G("Deposit","£500","five hundred pounds","p"),G("Surname","Abernathy","A, B, E, R, N, A, T, H, Y"),
 G("Phone number","0771559326","Zero seven seven one, five five nine, three two six","n"),G("Viewing date","12 April","the twelfth of April","d"),
 G("Viewing time","4:45 pm","four forty-five in the afternoon","t",["quarter to five"]),G("Flat postcode","NW3 5PQ","N, W, three, five, P, Q"),
 G("Contract (months)","12","twelve months","n"),G("Move-in date","1 May","the first of May","d"),G("Viewing reference","V582","V, five, eight, two")]},
{id:"tour",title:"Đặt tour tham quan",sub:"Harbour Tours",form:"Harbour Tours: Booking form",
 sc:"Bạn gọi đặt tour tham quan lâu đài cho nhóm sáu người. A là khách, B là nhân viên công ty tour.",
 L:[["B","Harbour Tours, good morning."],
 ["A","Hi, I'd like to book the castle tour for next month."],
 ["B","Certainly. We have places on the eighteenth of June. The tour leaves at nine forty in the morning."],
 ["A","Great. How much is it?"],
 ["B","It's twenty pounds per person, no sorry, it's twenty-five pounds per person."],
 ["A","OK, there will be six of us."],
 ["B","Lovely. Can I take a surname?"],
 ["A","It's Villanueva. V, I, L, L, A, N, U, E, V, A."],
 ["B","And a contact number?"],
 ["A","It's zero seven nine nine, three one four, eight eight zero."],
 ["B","Thanks. The coach returns at five thirty in the afternoon. We can pick you up from your hotel. What's the hotel's postcode?"],
 ["A","It's O, X, one, two, J, D."],
 ["B","Perfect. Your booking reference is T, R, seven, four, four. Please arrive at the meeting point by nine fifteen."]],
 G:[G("Tour date","18 June","the eighteenth of June","d"),G("Departure time","9:40 am","nine forty in the morning","t",["twenty to ten"]),
 G("Price per person","£25","twenty-five pounds per person","p"),G("Number of people","6","six of us","n"),G("Surname","Villanueva","V, I, L, L, A, N, U, E, V, A"),
 G("Phone number","0799314880","zero seven nine nine, three one four, eight eight zero","n"),G("Coach returns","5:30 pm","five thirty in the afternoon","t",["half past five"]),
 G("Hotel postcode","OX1 2JD","O, X, one, two, J, D"),G("Booking reference","TR744","T, R, seven, four, four"),G("Arrive by","9:15 am","nine fifteen","t",["quarter past nine"])]},
{id:"doctor",title:"Đặt lịch khám bệnh",sub:"Parkside Medical Centre",form:"Parkside Medical Centre: Appointment form",
 sc:"Bạn gọi đặt lịch khám với bác sĩ. A là bệnh nhân, B là lễ tân phòng khám.",
 L:[["B","Parkside Medical Centre, how can I help?"],
 ["A","Hello, I'd like to make an appointment with a doctor, please."],
 ["B","Of course. Can I have your surname?"],
 ["A","It's Montgomery. M, O, N, T, G, O, M, E, R, Y."],
 ["B","And your phone number?"],
 ["A","Zero seven zero five, nine eight one, six six three."],
 ["B","Thank you. Dr Patel has an appointment on the third of February at eleven fifteen in the morning."],
 ["A","That's fine. Is there a charge?"],
 ["B","For private patients it's forty pounds, no sorry, it's forty-five pounds."],
 ["A","OK, no problem."],
 ["B","Could I have your postcode too?"],
 ["A","Yes, it's L, S, six, one, B, N."],
 ["B","Thank you. The doctor's room is room twenty-three. Your patient number is P, M, two, nine, four. The clinic closes at six thirty, and if you need a follow-up, we have a free slot on the tenth of February."]],
 G:[G("Surname","Montgomery","M, O, N, T, G, O, M, E, R, Y"),G("Phone number","0705981663","Zero seven zero five, nine eight one, six six three","n"),
 G("Appointment date","3 February","the third of February","d"),G("Appointment time","11:15 am","eleven fifteen in the morning","t",["quarter past eleven"]),
 G("Fee","£45","forty-five pounds","p"),G("Postcode","LS6 1BN","L, S, six, one, B, N"),G("Room number","23","room twenty-three","n"),
 G("Patient number","PM294","P, M, two, nine, four"),G("Clinic closes at","6:30 pm","six thirty","t",["half past six"]),G("Follow-up date","10 February","the tenth of February","d")]},
{id:"delivery",title:"Hẹn lại giao hàng",sub:"Swift Delivery",form:"Swift Delivery: Redelivery form",
 sc:"Bạn lỡ nhận hàng và gọi hẹn giao lại. A là khách, B là nhân viên chăm sóc khách hàng.",
 L:[["B","Swift Delivery, customer service. How can I help?"],
 ["A","Hi, I missed a delivery yesterday and I need to rearrange it."],
 ["B","No problem. Can I have your surname?"],
 ["A","It's Lindqvist. L, I, N, D, Q, V, I, S, T."],
 ["B","Thanks. And the order number?"],
 ["A","It's D, K, five, five, zero, eight."],
 ["B","Got it. We can redeliver on the twenty-ninth of October, between ten thirty and twelve thirty."],
 ["A","How much is the delivery fee?"],
 ["B","It's twelve pounds, no sorry, it's fifteen pounds."],
 ["A","OK. I live in flat fourteen. The postcode is B, S, eight, two, R, T."],
 ["B","Thank you. Could I have a phone number for the driver?"],
 ["A","Yes, it's zero seven eight eight, two one six, four four zero."],
 ["B","Perfect. Your tracking code is S, D, nine, one, seven."]],
 G:[G("Surname","Lindqvist","L, I, N, D, Q, V, I, S, T"),G("Order number","DK5508","D, K, five, five, zero, eight"),
 G("Redelivery date","29 October","the twenty-ninth of October","d"),G("Window starts","10:30","ten thirty","t",["half past ten"]),
 G("Window ends","12:30","twelve thirty","t",["half past twelve"]),G("Delivery fee","£15","fifteen pounds","p"),G("Flat number","14","flat fourteen","n"),
 G("Postcode","BS8 2RT","B, S, eight, two, R, T"),G("Phone number","0788216440","zero seven eight eight, two one six, four four zero","n"),G("Tracking code","SD917","S, D, nine, one, seven")]}
];
D.forEach(d=>d.G.forEach(g=>{ g.i=d.L.findIndex(x=>x[1].includes(g.k)); }));

/* ---------- tolerant matching ---------- */
const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const UN={zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,seventeen:17,eighteen:18,nineteen:19};
const OR={first:1,second:2,third:3,fourth:4,fifth:5,sixth:6,seventh:7,eighth:8,ninth:9,tenth:10,eleventh:11,twelfth:12,thirteenth:13,fourteenth:14,fifteenth:15,sixteenth:16,seventeenth:17,eighteenth:18,nineteenth:19,twentieth:20,thirtieth:30};
const TN={twenty:20,thirty:30,forty:40,fourty:40,fifty:50,sixty:60,seventy:70,eighty:80,ninety:90};
const MON=["january","february","march","april","may","june","july","august","september","october","november","december"];
const isN=w=>/^\d+$/.test(w);
const toks=s=>String(s).toLowerCase().replace(/(\d)\s*([ap])\.?m\b\.?/g,"$1 $2m").replace(/['’]/g,"").replace(/(\d),(?=\d{3}(?!\d))/g,"$1").replace(/[^a-z0-9]+/g," ").trim().split(" ").filter(Boolean);
function nums(t){ const o=[];
  for(let i=0;i<t.length;i++){ const w=t[i]; let m;
    if((m=/^(\d+)(?:st|nd|rd|th)$/.exec(w))){ o.push(m[1]); continue; }
    if(has(TN,w)){ const x=t[i+1]; const u=has(UN,x)&&UN[x]>0&&UN[x]<10?UN[x]:has(OR,x)&&OR[x]<10?OR[x]:0; if(u){ o.push(String(TN[w]+u)); i++; } else o.push(String(TN[w])); continue; }
    if(has(UN,w)){ o.push(String(UN[w])); continue; }
    if(has(OR,w)){ o.push(String(OR[w])); continue; }
    if(w==="hundred"&&o.length&&isN(o[o.length-1])){ o[o.length-1]=String(+o[o.length-1]*100); continue; }
    o.push(w); }
  const r=[];
  for(let i=0;i<o.length;i++){ const w=o[i];
    if(isN(w)&&+w%100===0&&+w>0&&w.length<=4&&!/^0/.test(w)){ if(isN(o[i+1]||"")&&+o[i+1]<100){ r.push(String(+w+ +o[i+1])); i++; continue; } if(o[i+1]==="and"&&isN(o[i+2]||"")&&+o[i+2]<100){ r.push(String(+w+ +o[i+2])); i+=2; continue; } }
    r.push(w); }
  return r; }
const SKIPT=new Set("am pm a m p oclock in the at morning afternoon evening".split(" "));
const CUR=new Set("pounds pound gbp usd dollars dollar euros euro a per night each only".split(" "));
function canon(t,s){
  let w=nums(toks(s));
  if(t==="n"){ const d=w.filter(isN); return d.length?d.join(""):w.join(""); }
  if(t==="p"){ w=w.filter(x=>!CUR.has(x)); const d=w.filter(isN); if(d.length===2&&+d[1]===0) return d[0]; if(d.length===2&&d[1].length===2) return d[0]+"."+d[1]; return d.length?d.join(""):w.join(""); }
  if(t==="d"){ w=w.filter(x=>x!=="the"&&x!=="of"&&x!=="on");
    w=w.map(x=>{ if(!isN(x)&&x.length>=3){ const m=MON.find(n=>n.startsWith(x)||(x==="sept"&&n==="september")); return m||x; } return x; });
    w=w.map(x=>isN(x)?String(+x):x);
    if(!w.some(x=>MON.includes(x))){ const d=w.filter(isN); if(d.length===2&&+d[1]>=1&&+d[1]<=12) w=[d[0],MON[+d[1]-1]]; }
    return w.sort().join(" "); }
  if(t==="t"){ let h=null,m=0;
    const hp=w.indexOf("half"), qp=w.indexOf("quarter"), x=w.filter(isN).map(Number);
    if(hp>=0&&x.length){ h=x[0]; m=30; }
    else if(qp>=0&&x.length){ if(w.includes("to")){ h=x[0]-1; m=45; } else { h=x[0]; m=15; } }
    else { w=w.filter(q=>!SKIPT.has(q)); const y=w.filter(isN).map(Number); if(!y.length) return w.join("");
      if(y.length===1){ if(y[0]>=100){ h=Math.floor(y[0]/100); m=y[0]%100; } else h=y[0]; } else { h=y[0]; m=y[1]; } }
    if(h>12) h-=12; if(h===0) h=12; return h+":"+String(m).padStart(2,"0"); }
  return w.join("");
}
function check(g,input){ if(!String(input||"").trim()) return false;
  const c=canon(g.t,input); return [g.a].concat(g.v).some(a=>canon(g.t,a)===c); }

/* ---------- state ---------- */
const today = () => { const d=new Date(); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); };
const store = k => (A.state.flags[k] = A.state.flags[k] || {});
let tok=0, live=false, slow=false;
const stopPlay = () => { tok++; if(live){ live=false; try{ window.Speech && Speech.stop && Speech.stop(); }catch(e){} try{ window.speechSynthesis && speechSynthesis.cancel(); }catch(e){} } };
window.addEventListener("hashchange",stopPlay);
const speak = (t) => { live=true; try{ return Speech.speak(t,{slow}); }catch(e){ return Promise.resolve(); } };

function hl(d,i){ const raw=d.L[i][1], r=[];
  d.G.forEach((g,n)=>{ if(g.i===i){ const s=raw.indexOf(g.k); if(s>=0) r.push([s,s+g.k.length,n+1]); } });
  r.sort((a,b)=>a[0]-b[0]); let o="",p=0;
  r.forEach(([s,e,n])=>{ if(s<p) return; o+=esc(raw.slice(p,s))+`<mark class="il-hl">${esc(raw.slice(s,e))}<sup>${n}</sup></mark>`; p=e; });
  return o+esc(raw.slice(p)); }

route(/^\/ielts-listen(?:\/([a-z]+))?$/, id=>{
  stopPlay();
  const v = view();
  document.title = "IELTS Listening Part 1";
  if(!id){
    const f = store("ieltsL");
    v.innerHTML = `${A.backLink("/train","Luyện tập")}<div class="eyebrow reveal">Luyện nghe</div><h1 class="display reveal" style="margin:4px 0">IELTS Listening Part 1</h1><p class="sub reveal">8 cuộc gọi điện thoại. Nghe rồi điền form 10 chỗ trống: tên đánh vần, số điện thoại, ngày giờ, giá tiền, mã bưu điện.</p>
    <div class="il-list section">${D.map((d,i)=>{ const b=f[d.id]; return `<a class="glass il-card reveal" href="#/ielts-listen/${d.id}"><span class="il-n">${i+1}</span><span class="t"><b>${esc(d.title)}</b><span>${esc(d.sub)}</span></span><span class="il-best${b>=8?" ok":""}">${b!=null?b+"/10":"Chưa làm"}</span></a>`; }).join("")}</div>`;
    A.reveal && A.reveal(v); return;
  }
  const d = D.find(x=>x.id===id); if(!d) return A.go("/ielts-listen");
  const draw = () => {
    stopPlay();
    const best = store("ieltsL")[d.id];
    v.innerHTML = `${A.backLink("/ielts-listen","Danh sách bài")}<div class="il-wrap">
    <section class="glass il-box reveal"><div class="eyebrow">IELTS Listening Part 1</div><h2 style="margin:4px 0">${esc(d.title)}</h2>
      <p class="il-sc">${esc(d.sc)}</p>
      <div class="il-bar"><button class="btn primary" id="ilPlay" type="button">▶ Nghe cả bài</button><button class="btn il-slow" id="ilSlow" type="button" aria-pressed="${slow}">Chậm</button><span class="il-st" id="ilSt" aria-live="polite">${best!=null?"Điểm tốt nhất: "+best+"/10":""}</span></div></section>
    <section class="glass il-box il-form reveal"><h3>${esc(d.form)}</h3>
      ${d.G.map((g,n)=>`<div class="il-row" id="ilR${n}"><label for="ilI${n}"><b>${n+1}.</b><span>${esc(g.l)}</span></label><input class="input il-in" id="ilI${n}" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${esc(g.l)}"><div class="il-fb"></div></div>`).join("")}
      <button class="btn primary il-go" id="ilGo" type="button">Nộp bài</button></section>
    <div id="ilRes" aria-live="polite"></div></div>`;
    const btn=$("#ilPlay",v), st=$("#ilSt",v), sl=$("#ilSlow",v);
    const reset=()=>{ btn.textContent="▶ Nghe cả bài"; };
    sl.onclick=()=>{ slow=!slow; sl.setAttribute("aria-pressed",slow); };
    btn.onclick=()=>{
      if(btn.dataset.on==="1"){ stopPlay(); btn.dataset.on="0"; reset(); st.textContent="Đã dừng"; return; }
      stopPlay(); const my=tok; btn.dataset.on="1"; btn.textContent="■ Dừng"; live=true;
      const go=i=>{ if(my!==tok||!document.body.contains(btn)) return;
        if(i>=d.L.length){ btn.dataset.on="0"; reset(); st.textContent="Đã nghe xong"; live=false; return; }
        st.textContent=`Đang phát câu ${i+1}/${d.L.length}`;
        speak(d.L[i][1]).then(()=>{ if(my!==tok) return; A.later(()=>go(i+1),slow?1400:900); }); };
      go(0); };
    $("#ilGo",v).onclick=()=>{
      stopPlay(); btn.dataset.on="0"; reset();
      let ok=0;
      d.G.forEach((g,n)=>{ const inp=$("#ilI"+n,v), row=$("#ilR"+n,v), fb=row.querySelector(".il-fb"), right=check(g,inp.value);
        if(right) ok++; inp.readOnly=true; row.classList.add(right?"y":"n");
        fb.innerHTML = right ? `✓ Đúng: <em>${esc(g.a)}</em>` : `✗ ${inp.value.trim()?`Bạn viết: ${esc(inp.value.trim())}. `:"Chưa điền. "}Đáp án: <em>${esc(g.a)}</em>`; });
      const f=store("ieltsL"), xpd=store("ieltsLXP"), dd=today(); let xp=false;
      if(f[d.id]==null||ok>f[d.id]) f[d.id]=ok;
      if(xpd[d.id]!==dd){ xpd[d.id]=dd; A.addXP(10); xp=true; }
      A.save();
      $("#ilGo",v).remove();
      const cls=ok>=8?"ok":ok<5?"lo":"";
      $("#ilRes",v).innerHTML = `<section class="glass il-box"><div class="il-score ${cls}"><b>${ok}/10</b><span>${ok===10?"Tuyệt vời, đúng hết!":ok>=8?"Rất tốt!":"Nghe lại và xem bản ghi bên dưới."}${xp?" · +10 XP":""}<br>Tốt nhất: ${f[d.id]}/10</span></div>
        <h3 style="margin:0 0 6px">Bản ghi (đáp án được tô sáng)</h3>
        ${d.L.map((l,i)=>`<div class="il-ln"><button type="button" data-i="${i}" aria-label="Nghe câu ${i+1}">▶</button><span class="sp">${l[0]}</span><span class="tx">${hl(d,i)}</span></div>`).join("")}
        <button class="btn" id="ilAgain" type="button" style="margin-top:12px">Làm lại</button></section>`;
      $$(".il-ln button",v).forEach(b=>b.onclick=()=>{ stopPlay(); speak(d.L[+b.dataset.i][1]); });
      $("#ilAgain",v).onclick=()=>{ draw(); window.scrollTo(0,0); };
      $("#ilRes",v).scrollIntoView({behavior:"smooth",block:"start"});
    };
    A.reveal && A.reveal(v);
  };
  draw();
});
window.IeltsListening = {list:D, canon, check};
})();
