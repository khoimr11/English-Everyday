/* Cacao English — "Ngữ pháp hoạt hình": 8 hoạt cảnh ngữ pháp bằng SVG + Web Animations API, route #/anim-grammar.
   Nguyên tắc: khung SVG luôn được vẽ ở TRẠNG THÁI CUỐI; hoạt ảnh chỉ đi "từ đâu đó về vị trí cuối" (fill backwards),
   nên khi giảm chuyển động chỉ cần bỏ qua animate(). Chỉ động tới transform và opacity. */
(function(){
const A = window.App; if (!A) return;
const {route,view,$,$$,esc} = A;

/* ---------------- CSS ---------------- */
if (!document.getElementById("ag-style")){
  const s=document.createElement("style"); s.id="ag-style";
  s.textContent=`
.ag-wrap{padding-bottom:110px}
.ag-wrap h1{margin:8px 0 4px}
.ag-wrap>p.sub{color:var(--ink2);margin:0}
.ag-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin:14px 0}
@media(min-width:720px){.ag-grid{grid-template-columns:repeat(4,minmax(0,1fr))}}
.ag-card{position:relative;display:flex;flex-direction:column;gap:6px;padding:8px 8px 12px;border-radius:var(--r-lg);border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);text-decoration:none;box-shadow:var(--shadow);transition:transform .25s var(--spring);animation:agUp .55s var(--ease) backwards}
.ag-card:hover{transform:translateY(-3px)}.ag-card:active{transform:scale(.97)}
.ag-card b{font-size:14.5px;line-height:1.3;padding:0 4px}
.ag-card small{font-size:12px;color:var(--ink3);padding:0 4px;line-height:1.35}
.ag-ok{position:absolute;top:13px;right:13px;z-index:2;width:24px;height:24px;border-radius:50%;background:var(--good);color:var(--surface-hi);display:grid;place-items:center;font-size:14px;font-weight:900}
.ag-th{position:relative;height:88px;border-radius:var(--r-md);overflow:hidden;background:linear-gradient(160deg,color-mix(in oklab,var(--c) 34%,var(--surface-hi)),color-mix(in oklab,var(--c) 12%,var(--surface-lo)))}
.ag-th i,.ag-th em{position:absolute;display:block;font-style:normal}
.ag-th i{background:var(--c);border-radius:8px}
.ag-th em{font-weight:900;color:var(--ink);font-size:15px;line-height:1;white-space:nowrap}
@keyframes agUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes agHop{0%,15%{transform:translate(0,0)}45%{transform:translate(26px,-24px)}75%,100%{transform:translate(52px,0)}}
@keyframes agSpin{to{transform:rotate(360deg)}}
@keyframes agPulse{0%,100%{transform:scale(.75)}50%{transform:scale(1.15)}}
@keyframes agSlide{0%,10%{transform:translateX(0)}60%,100%{transform:translateX(var(--x,50px))}}
@keyframes agGrow{0%,100%{transform:scaleY(.25)}60%,85%{transform:scaleY(1)}}
@keyframes agBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
.ag-top{display:flex;align-items:center;justify-content:space-between;gap:8px}
.ag-title{font-size:19px;font-weight:800;color:var(--ink);line-height:1.25;margin:2px 0 10px}
.ag-dots{display:flex;gap:5px;margin-bottom:10px}
.ag-dots button{flex:1;height:22px;padding:0;border:0;background:none;cursor:pointer;position:relative}
.ag-dots button::before,.ag-dots i{content:"";position:absolute;left:0;right:0;top:8px;height:6px;border-radius:6px;background:var(--stroke)}
.ag-dots button.past::before{background:var(--c)}
.ag-dots i{background:var(--c);transform-origin:left;transform:scaleX(0)}
.ag-dots button.on i{transform:scaleX(1)}
.ag-stage{position:relative;border-radius:var(--r-xl);overflow:hidden;border:1px solid var(--stroke);box-shadow:var(--shadow);background:linear-gradient(180deg,color-mix(in oklab,var(--c) 22%,var(--surface-hi)),var(--surface-hi) 62%,var(--surface-lo))}
.ag-bg{position:absolute;inset:-12px;pointer-events:none;transition:transform .5s var(--ease)}
.ag-bg i{position:absolute;display:block;border-radius:50%;background:radial-gradient(circle,color-mix(in oklab,var(--c) 40%,transparent),transparent 68%);animation:agFloat 11s ease-in-out infinite alternate}
.ag-bg i:nth-child(1){width:190px;height:190px;left:-50px;top:-40px}
.ag-bg i:nth-child(2){width:230px;height:230px;right:-80px;top:40px;animation-duration:15s;animation-delay:-5s}
.ag-bg i:nth-child(3){width:150px;height:150px;left:34%;bottom:-70px;animation-duration:13s;animation-delay:-8s}
@keyframes agFloat{from{transform:translate3d(-12px,-6px,0) scale(.94)}to{transform:translate3d(18px,12px,0) scale(1.08)}}
.ag-stage svg.ag-svg{position:relative;display:block;width:100%;height:auto;max-height:62vh}
.ag-svg text{font-family:var(--rounded);font-weight:800;fill:var(--ink);text-anchor:middle}
.ag-svg .s{font-size:12.5px;font-weight:700}
.ag-svg .m{font-size:16px}
.ag-svg .l{font-size:24px}
.ag-svg .xl{font-size:38px}
.ag-svg .dim{fill:var(--ink2)}
.ag-svg .acc{fill:var(--accent2)}
.ag-svg .on-c{fill:#fff8ef}
.ag-svg .card{fill:var(--surface-hi);stroke:var(--stroke);stroke-width:1.5}
.ag-svg .main{fill:var(--c)}
.ag-svg .soft{fill:color-mix(in oklab,var(--c) 30%,var(--surface-hi))}
.ag-svg .line{stroke:var(--ink2);stroke-width:3;fill:none;stroke-linecap:round;stroke-linejoin:round}
.ag-svg .cline{stroke:var(--c);stroke-width:4;fill:none;stroke-linecap:round;stroke-linejoin:round}
.ag-svg .ground{fill:color-mix(in oklab,var(--olive) 26%,var(--surface-lo))}
.ag-svg .wood{fill:#B98255}.ag-svg .wood2{fill:#94603D}
.ag-svg .ag-a{transform-box:fill-box;transform-origin:center}
.ag-word{position:absolute;left:12px;top:10px;height:36px;pointer-events:none}
.ag-word span{position:absolute;left:0;top:0;white-space:nowrap;padding:6px 14px;border-radius:999px;background:var(--ink);color:var(--bg);font:900 16px/1.4 var(--rounded);letter-spacing:.01em;transform-origin:left center}
.ag-cap{margin-top:12px;padding:14px;border-radius:var(--r-lg);border:1px solid var(--stroke);border-left:5px solid var(--c);background:var(--surface-hi);color:var(--ink);font-size:15px;line-height:1.55;min-height:74px}
.ag-en{display:flex;align-items:center;gap:10px;margin-top:8px;padding:10px 12px;border-radius:var(--r-lg);border:1px solid var(--stroke);background:var(--surface-hi)}
.ag-en p{flex:1;margin:0;font-size:17px;font-weight:800;line-height:1.4;color:var(--ink);overflow-wrap:anywhere}
.ag-en p span{display:inline-block;margin-right:.28em;animation:agUp .4s var(--ease) backwards}
.ag-say{flex:0 0 auto;width:44px;height:44px;border-radius:50%;border:1px solid var(--stroke);background:var(--surface);color:var(--ink);cursor:pointer;font-size:18px;line-height:1}
.ag-say:active{transform:scale(.92)}
.ag-ctl{display:grid;grid-template-columns:1fr 1.25fr 1.5fr;gap:8px;margin-top:10px}
.ag-ctl .btn{justify-content:center;padding-inline:8px}
.ag-quiz{margin-top:12px}
.ag-q{font-size:18px;font-weight:800;color:var(--ink);line-height:1.45;margin-top:8px;overflow-wrap:anywhere}
.ag-paused *,.ag-paused *::before{animation-play-state:paused!important}
@media (prefers-reduced-motion:reduce){.ag-wrap *,.ag-wrap *::before{animation:none!important;transition:none!important}}
`;
  document.head.appendChild(s);
}
if (!document.querySelector('link[href*="css/game.css"]')){ const l=document.createElement("link"); l.rel="stylesheet"; l.href="css/game.css"; document.head.appendChild(l); }

/* ---------------- SVG helpers ---------------- */
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const EO="cubic-bezier(.2,.8,.2,1)", SP="cubic-bezier(.34,1.56,.64,1)", IO="cubic-bezier(.65,0,.35,1)";
/* g(): bọc nội dung trong nhóm có hoạt ảnh. kf = keyframes, d = trễ, t = thời lượng */
const g = (kf,d,t,inner,o={}) => `<g class="ag-a" data-k='${JSON.stringify({kf,d,t,...o})}'${o.org?` style="transform-origin:${o.org}"`:""}>${inner}</g>`;
const pop  = (d,inner,o) => g([{opacity:0,transform:"scale(.3)"},{opacity:1,transform:"scale(1)"}],d,600,inner,{e:SP,...o});
const rise = (d,inner) => g([{opacity:0,transform:"translateY(18px)"},{opacity:1,transform:"translateY(0)"}],d,650,inner);
const from = (dx,dy,d,t,inner,o) => g([{opacity:0,transform:`translate(${dx}px,${dy}px)`,offset:0},{opacity:1,offset:.2},{opacity:1,transform:"translate(0px,0px)",offset:1}],d,t,inner,{e:IO,...o});
const loop = (kf,t,inner,o={}) => g(kf,o.d||0,t,inner,{loop:1,e:"ease-in-out",...o});
const bob  = (inner,t=2200,d=0,h=5) => loop([{transform:"translateY(0)"},{transform:`translateY(${-h}px)`},{transform:"translateY(0)"}],t,inner,{d});
/* along(): đi dọc đường path; nội dung được vẽ tại gốc (0,0), vị trí nghỉ là điểm cuối của path */
const along = (path,d,t,inner,o={}) => { const n=path.match(/-?\d+(\.\d+)?/g).map(Number), ex=n[n.length-2], ey=n[n.length-1];
  return `<g transform="translate(${ex},${ey})"><g class="ag-a" data-p="${path}" data-k='${JSON.stringify({d,t,...o})}'>${inner}</g></g>`; };
const cat = (cx,foot,size,mood="happy") => `<g transform="translate(${cx-size/2},${foot-size*.94})">${Fun.cat(mood,size,{})}</g>`;
const T = (x,y,s,cls="m") => `<text x="${x}" y="${y}" class="${cls}">${s}</text>`;
const pill = (x,y,w,s,o={}) => `<rect x="${x-w/2}" y="${y-15}" width="${w}" height="30" rx="15" class="${o.c||"card"}"/>${T(x,y+5,s,(o.t||"m")+(o.c==="main"?" on-c":""))}`;
const floor = (y=218) => `<path class="ground" d="M0 ${y}Q85 ${y-9} 170 ${y}T340 ${y}V260H0Z"/>`;
/* chấm nối đuôi nhau theo đường cong bậc 2 (thay cho vẽ nét) + đầu mũi tên */
const dots = (a,c,b,d0,n=18,head=true) => { let out="";
  for (let i=0;i<=n;i++){ const t=i/n, u=1-t; out+=pop(d0+i*45,`<circle cx="${(u*u*a[0]+2*u*t*c[0]+t*t*b[0]).toFixed(1)}" cy="${(u*u*a[1]+2*u*t*c[1]+t*t*b[1]).toFixed(1)}" r="3.4" class="main"/>`); }
  if (head){ const ang=Math.atan2(b[1]-c[1],b[0]-c[0])*180/Math.PI; out+=pop(d0+n*45+80,`<g transform="translate(${b[0]},${b[1]}) rotate(${ang.toFixed(1)})"><path d="M12 0L-4 -9L0 0L-4 9Z" class="main"/></g>`); }
  return out; };
const clock = (x,y,r,h,m,d=0) => `<circle cx="${x}" cy="${y}" r="${r}" class="card"/><circle cx="${x}" cy="${y}" r="${r-3}" class="cline"/>`
  +[...Array(12)].map((_,i)=>{ const a=i*Math.PI/6; return `<circle cx="${(x+Math.sin(a)*(r-11)).toFixed(1)}" cy="${(y-Math.cos(a)*(r-11)).toFixed(1)}" r="${i%3?1.4:2.8}" style="fill:var(--ink2)"/>`; }).join("")
  +[[h*30+m/2,r*.45,5,-360],[m*6,r*.68,3,-1080]].map(([deg,len,w,spin])=>`<g transform="translate(${x},${y})"><g data-k='${JSON.stringify({kf:[{transform:`rotate(${spin}deg)`},{transform:"rotate(0deg)"}],d,t:1800,e:IO})}'><g transform="rotate(${deg})"><path d="M0 4V${-len}" class="line" style="stroke-width:${w}"/></g></g></g>`).join("")
  +`<circle cx="${x}" cy="${y}" r="4" class="main"/>`;
const month = (x,y,w,title,hi,d=0,every=false) => { const cw=(w-16)/7; let s=`<rect x="${x}" y="${y}" width="${w}" height="${30+cw*5+8}" rx="14" class="card"/><rect x="${x+6}" y="${y+6}" width="${w-12}" height="22" rx="9" class="main"/>${T(x+w/2,y+22,title,"s on-c")}`;
  for (let i=0;i<35;i++){ const cx=x+8+cw*(i%7)+cw/2, cy=y+34+cw*Math.floor(i/7)+cw/2, n=i+1;
    if (n>(title.startsWith("JUNE")?30:31)) break; const on=every||hi.includes(n);
    s+= on ? pop(d+(every?i*55:300),`<circle cx="${cx}" cy="${cy}" r="${cw/2-1}" class="main"/>${T(cx,cy+3.5,every?"✓":n,"s on-c")}`) : `<text x="${cx}" y="${cy+3.5}" class="dim" style="font-size:10px">${n}</text>`; }
  return s; };
const apple = (x,y) => `<g transform="translate(${x},${y})"><path d="M0-9C10-18 20-8 17 4S6 20 0 16C-6 20-14 16-17 4S-10-18 0-9Z" fill="#C9503F"/><path d="M0-10q1-8 5-10" stroke="#6B4A2A" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M2-15q8-8 13-3q-6 7-13 3Z" fill="#7E9460"/><ellipse cx="-8" cy="-3" rx="3.4" ry="6" fill="#fff" opacity=".35"/></g>`;
const fish = (x,y,s=1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-22 0C-10-18 14-16 24 0C14 16-10 18-22 0Z" fill="#7FA6C4"/><path d="M-20 0L-38-14V14Z" fill="#5B7FA6"/><circle cx="12" cy="-3" r="3" fill="#1f2b36"/><path d="M2-7q-6 7 0 14" stroke="#5B7FA6" stroke-width="2" fill="none"/></g>`;
const water = (x,y,w,h,level,d=0) => `<g>${g([{transform:"scaleY(.02)"},{transform:"scaleY(1)"}],d,2200,`<rect x="${x+4}" y="${y+h-h*level}" width="${w-8}" height="${h*level-4}" rx="6" fill="#6FB3D9" opacity=".85"/>`,{org:"center bottom",e:IO})}<path d="M${x} ${y}l4 ${h-6}q1 6 7 6h${w-22}q6 0 7-6l4 ${6-h}" class="line"/></g>`;
const timeline = () => `<path class="line" d="M16 170H322"/><path class="line" d="M314 163l10 7-10 7"/>${T(46,192,"QUÁ KHỨ","s dim")}${T(300,192,"TƯƠNG LAI","s dim")}`
  +`<g transform="translate(250,170)">${loop([{transform:"scale(1)",opacity:.45},{transform:"scale(2.4)",opacity:0}],1700,`<circle r="9" class="main"/>`,{e:"ease-out"})}<circle r="8" class="main"/></g><path class="line" style="stroke-dasharray:4 6" d="M250 60V158"/>${pill(250,216,72,"NOW",{c:"main"})}`;

/* ---------------- Nội dung 8 chủ đề ---------------- */
const BOX_BACK=`<path d="M105 148l16-18h98l16 18Z" class="wood2"/>`;
const BOX_FRONT=`<rect x="105" y="148" width="130" height="70" rx="6" class="wood"/><path d="M105 148l-22 22M235 148l22 22" class="line" style="stroke:#94603D;stroke-width:8"/><path d="M150 172h40" class="line" style="stroke:#FFF3E2;opacity:.6"/>`;
const TABLE=`<rect x="80" y="152" width="180" height="14" rx="6" class="wood"/><path d="M95 166v54M245 166v54" class="line" style="stroke:#94603D;stroke-width:10"/>`;
const DOOR=`<rect x="206" y="72" width="86" height="148" rx="6" class="wood2"/><rect x="214" y="80" width="70" height="140" rx="4" class="wood"/><rect x="224" y="94" width="50" height="46" rx="4" class="soft"/><circle cx="224" cy="160" r="5" fill="#EDB64C"/>`;

const TOPICS = [
{id:"place", icon:"📦", c:"#C98A67", title:"in · on · at (nơi chốn)", sub:"Trong hộp, trên bàn, ở cửa",
 th:`<i style="left:34%;top:42px;width:54px;height:36px"></i><i style="left:20%;top:30px;width:20px;height:20px;border-radius:50%;background:var(--ink);animation:agHop 2.4s var(--ease) infinite"></i><em style="right:8px;top:8px">in·on·at</em>`,
 steps:[
  {w:"Where?",c:"Ba giới từ chỉ nơi chốn hay gặp nhất: <b>in</b> (bên trong), <b>on</b> (trên bề mặt), <b>at</b> (tại một điểm).",e:"Where is Cacao?",
   s:()=>floor()+[["in",62],["on",170],["at",278]].map(([t,x],i)=>pop(200+i*220,bob(`<circle cx="${x}" cy="80" r="42" class="soft"/>${T(x,93,t,"xl")}`,2400,i*300))).join("")+rise(900,cat(170,222,100,"think"))},
  {w:"in",c:"<b>in</b> = ở <b>bên trong</b> một không gian có ranh giới bao quanh: hộp, phòng, túi, thành phố.",e:"Cacao is in the box.",
   s:()=>floor()+BOX_BACK+along("M40 214C50 60 150 20 170 186",300,1900,cat(0,0,96,"happy"))+BOX_FRONT+pop(2100,pill(170,50,110,"IN the box",{c:"main"}))},
  {w:"on",c:"<b>on</b> = <b>chạm trên một bề mặt</b>: mặt bàn, sàn nhà, bức tường, trang giấy.",e:"Cacao is on the table.",
   s:()=>floor()+TABLE+along("M36 218C40 80 110 50 170 153",300,1600,cat(0,0,96,"cheer"))+g([{transform:"scaleX(0)",opacity:0},{transform:"scaleX(1)",opacity:1}],1800,500,`<path d="M84 150h172" class="cline"/>`)+pop(2000,pill(170,40,120,"ON the table",{c:"main"}))},
  {w:"at",c:"<b>at</b> = ở <b>một điểm, một vị trí</b> cụ thể: cửa ra vào, trạm xe buýt, quầy lễ tân.",e:"Cacao is at the door.",
   s:()=>floor()+DOOR+along("M46 220L96 214L140 220L182 218",300,2000,bob(cat(0,0,96,"happy"),500,0,4))+`<g transform="translate(182,224)">${loop([{transform:"scale(.6)",opacity:.9},{transform:"scale(1.7)",opacity:.1}],1500,`<ellipse rx="30" ry="8" class="cline"/>`,{d:2300})}</g>`+pop(2200,pill(130,50,116,"AT the door",{c:"main"}))},
  {w:"in · on",c:"Đồ vật cũng vậy: sữa nằm <b>trong</b> tủ lạnh (in), ảnh treo <b>trên</b> tường (on).",e:"The milk is in the fridge and the photo is on the wall.",
   s:()=>floor()+rise(100,`<rect x="32" y="60" width="100" height="160" rx="14" class="card"/><path d="M32 112h100" class="line"/><path d="M118 82v18M118 126v26" class="line"/>`)+from(70,-30,700,1100,`<path d="M60 150l8-12h18l8 12v44H60Z" fill="#fff" stroke="#8aa9c4" stroke-width="2"/><text x="77" y="176" class="s" style="fill:#3A5368">MILK</text>`)
     +from(0,-70,1400,900,`<rect x="190" y="66" width="112" height="86" rx="6" class="wood"/><rect x="198" y="74" width="96" height="70" class="soft"/>${cat(246,142,62,"smile")}`)+pop(2300,pill(82,40,70,"in",{c:"main"}))+pop(2500,pill(246,190,70,"on",{c:"main"}))},
  {w:"at",c:"Đứng chờ ở một địa điểm như trạm xe: dùng <b>at</b>.",e:"I am waiting at the bus stop.",
   s:()=>floor()+`<path d="M230 218V70" class="line" style="stroke-width:6"/><rect x="200" y="50" width="62" height="34" rx="8" class="main"/>${T(231,73,"BUS","m on-c")}`
     +from(-220,0,900,2200,`<rect x="12" y="112" width="130" height="78" rx="16" fill="#EDB64C"/>${[22,62,102].map(x=>`<rect x="${x}" y="124" width="30" height="26" rx="6" fill="#FFF6E4"/>`).join("")}<circle cx="44" cy="192" r="15" fill="#3A2A20"/><circle cx="114" cy="192" r="15" fill="#3A2A20"/>`)+rise(200,bob(cat(278,220,90,"think"),2600))},
  {w:"Tóm tắt",c:"Mẹo nhớ: <b>in</b> = bọc quanh, <b>on</b> = chạm mặt, <b>at</b> = một chấm trên bản đồ.",e:"In the box, on the table, at the door.",
   s:()=>floor()+rise(100,`<rect x="22" y="96" width="84" height="66" rx="10" class="cline"/><circle cx="64" cy="134" r="14" class="main"/>`)+rise(450,`<path d="M128 148h84" class="line" style="stroke-width:6"/><circle cx="170" cy="131" r="14" class="main"/>`)+rise(800,`<circle cx="276" cy="130" r="38" class="cline" style="stroke-dasharray:5 8"/><circle cx="276" cy="130" r="14" class="main"/>`)
     +[["in",64],["on",170],["at",276]].map(([t,x],i)=>pop(500+i*350,T(x,64,t,"xl acc"))).join("")+pop(1700,cat(170,230,66,"proud"))}
 ],
 quiz:[["She lives ___ a very small room.","in","on","at"],["There is a big map ___ the wall.","on","in","at"],["Let us meet ___ the bus stop.","at","in","on"]]},

{id:"time", icon:"⏰", c:"#5B7FA6", title:"in · on · at (thời gian)", sub:"Giờ, ngày, tháng, năm",
 th:`<i style="right:18px;top:16px;width:58px;height:58px;border-radius:50%"></i><i style="right:46px;top:24px;width:4px;height:42px;background:none"></i><i style="right:45px;top:24px;width:4px;height:21px;background:var(--surface-hi);transform-origin:bottom center;animation:agSpin 4s linear infinite"></i><em style="left:10px;top:36px">at 7:00</em>`,
 steps:[
  {w:"Khi nào?",c:"Hình dung một cái phễu: khoảng thời gian <b>càng dài</b> dùng <b>in</b>, một <b>ngày</b> dùng <b>on</b>, một <b>thời điểm</b> dùng <b>at</b>.",e:"When do we use in, on and at?",
   s:()=>[["in: tháng, năm, mùa",290,50,.35],["on: thứ, ngày",206,112,.6],["at: giờ",124,174,1]].map(([t,w,y,o],i)=>from(0,-40,200+i*450,800,`<rect x="${170-w/2}" y="${y}" width="${w}" height="50" rx="16" class="main" opacity="${o}"/>${T(170,y+31,t,"m"+(i===2?" on-c":""))}`)).join("")},
  {w:"at",c:"<b>at</b> + giờ cụ thể: at seven o'clock, at 9:30, at noon.",e:"I get up at seven o'clock.",
   s:()=>clock(170,118,84,7,0,200)+pop(1900,pill(170,234,130,"at 7:00",{c:"main"}))+[0,1].map(i=>loop([{transform:"rotate(-7deg)"},{transform:"rotate(7deg)"},{transform:"rotate(-7deg)"}],420,`<circle cx="${i?250:90}" cy="44" r="16" class="soft"/><path d="M${i?262:78} 26l${i?8:-8} -10" class="line"/>`,{d:i*100})).join("")},
  {w:"on",c:"<b>on</b> + thứ trong tuần hoặc ngày tháng: on Monday, on 5th May, on my birthday.",e:"We have a meeting on Monday.",
   s:()=>rise(100,month(66,18,208,"JUNE 2026",[1,8,15,22,29],500))+pop(1500,pill(170,236,150,"on Monday",{c:"main"}))},
  {w:"in",c:"<b>in</b> + tháng: nhìn rộng ra cả một tháng, không chỉ một ngày.",e:"My birthday is in May.",
   s:()=>g([{opacity:0,transform:"scale(2.6)"},{opacity:1,transform:"scale(1)"}],100,1400,month(66,18,208,"MAY",[],0),{e:IO})+pop(1400,`<g transform="translate(284,60)">${bob(`<text class="xl">🎂</text>`)}</g>`)+pop(1700,pill(170,236,130,"in May",{c:"main"}))},
  {w:"in",c:"Thu nhỏ nữa: <b>in</b> + năm, mùa, thế kỷ (in 2024, in summer).",e:"Cacao was born in 2024.",
   s:()=>g([{transform:"scale(2.2)"},{transform:"scale(1)"}],100,1500,["J","F","M","A","M","J","J","A","S","O","N","D"].map((m,i)=>`<rect x="${22+(i%4)*77}" y="${30+Math.floor(i/4)*52}" width="66" height="44" rx="10" class="card"/>${T(55+(i%4)*77,58+Math.floor(i/4)*52,m,"m dim")}`).join(""),{e:IO})
     +pop(1600,`<rect x="86" y="70" width="168" height="66" rx="20" class="main"/>${T(170,116,"2024","xl on-c")}`)+pop(2100,cat(170,246,70,"love"))},
  {w:"in ≠ at",c:"Nhớ kỹ: <b>in the morning / afternoon / evening</b> nhưng <b>at night</b>.",e:"I study English in the morning, but I sleep at night.",
   s:()=>rise(100,`<rect x="14" y="24" width="150" height="200" rx="20" fill="#F6D98F"/><g transform="translate(89,82)">${loop([{transform:"rotate(0deg)"},{transform:"rotate(360deg)"}],14000,[...Array(8)].map((_,i)=>`<path d="M0-34v-10" transform="rotate(${i*45})" stroke="#D9902C" stroke-width="5" stroke-linecap="round"/>`).join(""),{e:"linear",org:"center"})}<circle r="24" fill="#EDA93C"/></g>${cat(89,198,68,"happy")}<text x="89" y="214" class="s" style="fill:#3A2A20">in the morning</text>`)
     +rise(600,`<rect x="176" y="24" width="150" height="200" rx="20" fill="#2E3552"/><path d="M262 54a30 30 0 1 0 22 46a26 26 0 0 1-22-46Z" fill="#F7E7A6"/>${[[196,48],[214,100],[308,44],[300,128]].map(([x,y],i)=>`<g transform="translate(${x},${y})">${loop([{opacity:.3,transform:"scale(.6)"},{opacity:1,transform:"scale(1.2)"},{opacity:.3,transform:"scale(.6)"}],1800,`<circle r="3" fill="#fff"/>`,{d:i*300})}</g>`).join("")}${cat(251,198,68,"sleepy")}<text x="251" y="214" class="s" style="fill:#fff">at night</text>`)},
  {w:"Không cần!",c:"Trước <b>next, last, this, every</b> thì <b>không dùng</b> giới từ: <s>on</s> next Monday.",e:"See you next Monday.",
   s:()=>["next","last","this","every"].map((t,i)=>pop(200+i*220,bob(pill(48+i*81,80,70,t),2400,i*200))).join("")+pop(1300,pill(170,142,190,"next Monday",{c:"main",t:"l"}))+g([{transform:"scale(3)",opacity:0},{transform:"scale(1)",opacity:1}],1900,500,`<path d="M44 174l36 36M80 174l-36 36" class="line" style="stroke:var(--bad);stroke-width:8"/>`,{e:EO})+T(62,196,"in / on / at","s dim")+rise(2200,cat(170,252,70,"cheer"))}
 ],
 quiz:[["The class starts ___ 8:30.","at","in","on"],["I was born ___ October.","in","on","at"],["We will have dinner together ___ Friday.","on","in","at"]]},

{id:"perfect", icon:"🕰️", c:"#8C6BA8", title:"Hiện tại hoàn thành & quá khứ đơn", sub:"Còn dính tới hiện tại hay đã khép lại?",
 th:`<i style="left:8px;right:8px;top:62px;height:4px"></i><i style="left:22px;top:56px;width:16px;height:16px;border-radius:50%;background:var(--ink)"></i><i style="right:20px;top:54px;width:20px;height:20px;border-radius:50%;animation:agPulse 1.6s ease-in-out infinite"></i><i style="left:45px;top:44px;width:12px;height:12px;border-radius:50%;--x:76px;animation:agSlide 2.2s var(--ease) infinite"></i><em style="left:10px;top:12px">did / have done</em>`,
 steps:[
  {w:"Dòng thời gian",c:"Hai thì này đều nói về quá khứ. Khác nhau ở chỗ: chuyện đó <b>có nối tới NOW</b> hay không.",e:"The past and the present on one line.",
   s:()=>timeline()+rise(600,cat(250,100,72,"think"))+pop(1100,T(120,100,"?","xl acc"))},
  {w:"Past simple",c:"<b>Quá khứ đơn</b>: một chấm <b>đóng kín</b> trong quá khứ. Biết rõ lúc nào (last year) và đã xong.",e:"I visited Da Nang last year.",
   s:()=>timeline()+from(0,-90,400,900,`<circle cx="92" cy="170" r="15" class="main"/>${T(92,176,"✓","m on-c")}`)+pop(1300,`<rect x="72" y="150" width="40" height="40" rx="10" class="cline" style="stroke-dasharray:6 6"/>`)+rise(1600,pill(92,112,104,"last year"))+rise(1900,cat(92,96,62,"smile"))+pop(2300,pill(170,32,200,"V2 / V-ed + thời điểm",{c:"main"}))},
  {w:"Present perfect",c:"<b>Hiện tại hoàn thành</b>: trải nghiệm <b>tính đến bây giờ</b>, không quan tâm chính xác lúc nào. Vẫn còn có thể đi thêm lần nữa.",e:"I have visited Da Nang three times.",
   s:()=>timeline()+dots([40,160],[145,-10],[244,154],300)+[66,128,190].map((x,i)=>pop(1300+i*300,`<circle cx="${x}" cy="170" r="11" class="soft"/>${T(x,175,i+1,"s")}`)).join("")+pop(2300,pill(122,32,170,"have / has + V3",{c:"main"}))},
  {w:"for · since",c:"Việc bắt đầu trong quá khứ và <b>vẫn đang tiếp diễn</b>: dùng hiện tại hoàn thành với <b>for</b> (bao lâu) hoặc <b>since</b> (từ lúc nào).",e:"I have lived here for five years.",
   s:()=>timeline()+g([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],500,2000,`<rect x="70" y="158" width="180" height="24" rx="12" class="main" opacity=".75"/>`,{org:"left center",e:IO})+rise(200,`<path d="M54 118l26-24 26 24v26H54Z" class="card"/><rect x="73" y="124" width="14" height="20" class="main"/>`)+along("M80 154L250 154",500,2000,cat(0,0,62,"happy"))+pop(2400,pill(162,60,130,"5 years → now"))},
  {w:"đã kết thúc",c:"So sánh: nói <b>in 2020</b> là khoảng đó đã <b>đóng lại</b>, bây giờ không còn ở Huế nữa.",e:"I lived in Hue in 2020.",
   s:()=>timeline()+g([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],400,1200,`<rect x="84" y="158" width="88" height="24" rx="4" class="main" opacity=".75"/>`,{org:"left center",e:IO})+from(0,-40,1500,500,`<path d="M84 148v44M172 148v44" class="line" style="stroke-width:6"/>`)+pop(1800,pill(128,118,80,"2020",{c:"main"}))+rise(2100,`<path d="M186 162q26-28 54 0" class="line" style="stroke-dasharray:3 8"/>${T(212,136,"khoảng cách","s dim")}`)},
  {w:"Kết quả",c:"Hành động đã xảy ra nhưng <b>hậu quả còn ở hiện tại</b>: mất chìa khoá nên giờ không vào nhà được.",e:"I have lost my keys.",
   s:()=>timeline()+from(0,0,300,500,`<text x="90" y="162" class="l">🔑</text>`)+dots([100,140],[176,40],[242,142],900,12)+rise(1700,cat(250,104,84,"worried"))+pop(2200,T(302,56,"🚪🔒","l"))},
  {w:"Từ nhận biết",c:"<b>Quá khứ đơn</b>: yesterday, ago, last week, in 2020. <b>Hoàn thành</b>: ever, never, just, already, yet, since, for.",e:"Have you ever eaten snails? Yes, I ate some yesterday.",
   s:()=>pill(88,36,140,"Past simple")+pill(252,36,150,"Present perfect",{c:"main"})+["yesterday","two days ago","last week","in 2020"].map((t,i)=>from(-60,0,200+i*200,600,pill(88,84+i*40,130,t))).join("")+["ever / never","just","already / yet","since / for"].map((t,i)=>from(60,0,300+i*200,600,pill(252,84+i*40,134,t))).join("")+rise(1500,cat(170,258,54,"proud"))}
 ],
 quiz:[["I ___ that film yesterday.","saw","have seen","see"],["She ___ in this company since 2022.","has worked","worked","works"],["___ you ever been to Japan?","Have","Did","Are"]]},

{id:"continuous", icon:"🔁", c:"#4E8C7C", title:"Hiện tại tiếp diễn & hiện tại đơn", sub:"Đang làm hay thói quen?",
 th:`<i style="left:18px;top:30px;width:34px;height:34px;background:none;border:6px solid var(--c);border-top-color:transparent;border-radius:50%;animation:agSpin 1.2s linear infinite"></i>${[0,1,2,3,4,5].map(i=>`<i style="right:${12+(i%3)*18}px;top:${30+Math.floor(i/3)*20}px;width:13px;height:13px;border-radius:4px;animation:agPulse 1.8s ${i*.2}s ease-in-out infinite"></i>`).join("")}<em style="left:10px;top:8px">V-ing / V</em>`,
 steps:[
  {w:"Hai kiểu hiện tại",c:"Cùng là hiện tại nhưng một bên là <b>đoạn phim đang chạy</b>, một bên là <b>lịch lặp lại</b>.",e:"Right now or every day?",
   s:()=>floor()+rise(100,`<rect x="18" y="40" width="146" height="110" rx="14" class="card"/><g transform="translate(91,95)">${loop([{transform:"scale(1)"},{transform:"scale(1.18)"},{transform:"scale(1)"}],900,`<path d="M-14-22L24 0L-14 22Z" class="main"/>`)}</g>`)+rise(500,month(184,36,142,"EVERY DAY",[],900,true))+rise(900,cat(170,226,72,"think"))},
  {w:"am / is / are + V-ing",c:"<b>Hiện tại tiếp diễn</b>: việc <b>đang xảy ra ngay lúc nói</b>.",e:"Cacao is sleeping right now.",
   s:()=>floor()+`<ellipse cx="170" cy="208" rx="100" ry="22" class="soft"/>`+loop([{transform:"scale(1)"},{transform:"scale(1.04,.96)"},{transform:"scale(1)"}],2400,cat(170,212,130,"sleepy"),{org:"center bottom"})+[0,1,2].map(i=>`<g transform="translate(218,96)">${loop([{transform:"translate(0px,0px) scale(.5)",opacity:0},{opacity:1,offset:.3},{transform:"translate(54px,-64px) scale(1.4)",opacity:0}],2400,T(0,0,"z","l acc"),{d:i*800,e:"linear"})}</g>`).join("")+T(250,80,"z","l acc")+pop(500,pill(92,44,130,"is sleeping",{c:"main"}))},
  {w:"V / V-s",c:"<b>Hiện tại đơn</b>: <b>thói quen</b> lặp đi lặp lại. Chủ ngữ he / she / it thì thêm <b>-s</b>.",e:"Cacao sleeps twelve hours every day.",
   s:()=>rise(100,month(32,22,208,"EVERY DAY",[],400,true))+rise(300,cat(290,214,86,"happy"))+pop(2400,pill(170,236,150,"sleep<tspan class='acc'>s</tspan>"))},
  {w:"tạm thời",c:"Tiếp diễn còn dùng cho việc <b>tạm thời</b> trong giai đoạn này, khác với thói quen bình thường.",e:"I usually work in an office, but today I am working from home.",
   s:()=>floor()+rise(100,`<rect x="26" y="76" width="96" height="142" rx="8" class="card"/>${[0,1,2,3,4,5,6,7,8].map(i=>`<rect x="${40+(i%3)*26}" y="${90+Math.floor(i/3)*32}" width="18" height="20" rx="4" class="soft"/>`).join("")}`)+pop(600,pill(74,48,92,"usually"))
     +rise(800,`<path d="M186 130l66-54 66 54v88H186Z" class="card"/>${cat(236,214,76,"happy")}<rect x="262" y="184" width="46" height="30" rx="5" fill="#5E4A3C"/><path d="M254 216h62" class="line"/>`)+pop(1400,pill(252,48,86,"today",{c:"main"}))+[0,1,2].map(i=>`<g transform="translate(${272+i*10},176)">${loop([{opacity:.2},{opacity:1},{opacity:.2}],600,`<circle r="3" class="main"/>`,{d:i*200})}</g>`).join("")},
  {w:"stative verbs",c:"Động từ chỉ <b>cảm xúc, suy nghĩ, sở hữu</b> (like, know, want, have) thường <b>không</b> thêm -ing.",e:"I like coffee and I know the answer.",
   s:()=>["like","love","know","want","need"].map((t,i)=>pop(200+i*180,bob(pill(40+i*65,58,58,t),2200,i*250))).join("")+pop(1300,pill(170,128,220,"I like ✓",{c:"main",t:"l"}))+rise(1700,T(170,182,"I am liking ✗","l dim"))+rise(2100,cat(170,256,66,"love"))},
  {w:"Từ nhận biết",c:"<b>Tiếp diễn</b>: now, right now, at the moment, Look!. <b>Đơn</b>: always, usually, often, every day, on Sundays.",e:"Look! It is raining. It often rains here in July.",
   s:()=>`<g>${[...Array(14)].map((_,i)=>`<g transform="translate(${20+i*23},${20+(i%3)*22})">${loop([{transform:"translate(0px,-20px)",opacity:0},{opacity:1,offset:.25},{transform:"translate(-14px,150px)",opacity:.2}],1100+(i%4)*160,`<path d="M0 0l-3 12" stroke="#6FB3D9" stroke-width="3" stroke-linecap="round"/>`,{d:i*90,e:"linear"})}</g>`).join("")}</g>`+pill(90,60,120,"now",{c:"main"})+pill(250,60,120,"often")+floor()+rise(400,`<path d="M108 150q62-70 124 0Z" class="main"/><path d="M170 150v34" class="line"/>`)+cat(170,232,78,"wow")}
 ],
 quiz:[["Please be quiet. The baby ___.","is sleeping","sleeps","sleep"],["My father ___ coffee every morning.","drinks","is drinking","drink"],["I ___ what you mean.","understand","am understanding","understanding"]]},

{id:"compare", icon:"📏", c:"#B8654A", title:"So sánh hơn & so sánh nhất", sub:"big → bigger → the biggest",
 th:`${[[14,22],[38,36],[70,56]].map(([x,h],i)=>`<i style="left:${x+x*.4}px;bottom:10px;width:${18+i*7}px;height:${h}px;transform-origin:bottom;animation:agGrow 2.6s ${i*.25}s var(--ease) infinite"></i>`).join("")}<em style="left:10px;top:8px">-er / -est</em>`,
 steps:[
  {w:"big",c:"Tính từ mô tả một đối tượng. Đây là Milo, một chú mèo <b>big</b> (to).",e:"Milo is a big cat.",
   s:()=>floor()+pop(200,bob(cat(170,220,96,"happy"),2400))+rise(700,pill(170,60,90,"big",{c:"main",t:"l"}))+rise(1000,T(170,244,"Milo","s"))},
  {w:"bigger than",c:"So sánh <b>hai</b> đối tượng: tính từ ngắn thêm <b>-er</b> + <b>than</b>. (big → bi<b>gg</b>er: gấp đôi phụ âm cuối)",e:"Coco is bigger than Milo.",
   s:()=>floor()+cat(86,220,90,"happy")+g([{transform:"scale(.6)"},{transform:"scale(1)"}],300,1500,cat(236,222,138,"proud"),{org:"center bottom",e:SP})+rise(1200,pill(170,42,190,"bigg<tspan class='acc'>er</tspan> than",{t:"l"}))+T(86,246,"Milo","s")+T(236,248,"Coco","s")},
  {w:"the biggest",c:"So sánh <b>từ ba</b> trở lên, chọn ra con đứng đầu: <b>the</b> + tính từ + <b>-est</b>.",e:"Bear is the biggest cat of all.",
   s:()=>floor()+pop(100,cat(48,220,66,"happy"))+pop(350,cat(128,221,96,"smile"))+g([{transform:"scale(.4)"},{transform:"scale(1)"}],700,1600,cat(252,224,160,"cheer"),{org:"center bottom",e:SP})+from(0,-50,2100,700,`<g transform="translate(252,64)">${bob(`<text class="xl">👑</text>`)}</g>`)+[["big",48,140],["bigger",128,112],["the biggest",150,38]].map(([t,x,y],i)=>pop(500+i*600,pill(x,y,i===2?140:80,t,{c:i===2?"main":"card"}))).join("")+T(48,246,"Milo","s")+T(128,247,"Coco","s")+T(252,250,"Bear","s")},
  {w:"more · the most",c:"Tính từ <b>dài</b> (từ 2 âm tiết trở lên, trừ nhiều từ đuôi -y) không thêm đuôi mà đặt <b>more / the most</b> phía trước.",e:"Coco is more careful than Milo.",
   s:()=>`<path d="M20 190h300" class="line" style="stroke:#94603D;stroke-width:8"/>`+along("M20 186L40 182L60 186L86 182",300,2200,cat(0,0,88,"wow"))+along("M190 186L200 186L212 186L250 186",300,3200,cat(0,0,88,"think"))+pop(1800,pill(170,40,240,"<tspan class='acc'>more</tspan> careful than",{t:"l"}))+rise(2400,pill(170,226,230,"the most careful"))},
  {w:"bất quy tắc",c:"Vài tính từ đổi hẳn dạng, phải học thuộc: <b>good → better → the best</b>, <b>bad → worse → the worst</b>.",e:"Fish is better than rice, but tuna is the best.",
   s:()=>[["good","better","the best"],["bad","worse","the worst"],["far","farther","the farthest"]].map((r,j)=>r.map((t,i)=>pop(200+j*600+i*220,pill([46,143,268][i],46+j*48,i===2?124:80,t,{c:i===2?"main":"card"}))).join("")+rise(350+j*600,T(94,51+j*48,"›","l dim")+T(195,51+j*48,"›","l dim"))).join("")+pop(2200,cat(170,252,76,"love"))+from(-90,0,2400,900,fish(76,216))},
  {w:"-y → -ier",c:"Tính từ tận cùng <b>-y</b>: đổi y thành <b>i</b> rồi thêm -er / -est (happy → happier → the happiest).",e:"Cacao is the happiest cat in the house.",
   s:()=>floor()+rise(100,`<path d="M70 120l100-80 100 80v98H70Z" class="card"/>`)+pop(500,cat(170,216,110,"love"))+[["happ<tspan class='acc'>y</tspan>",56,56],["happ<tspan class='acc'>ier</tspan>",284,56],["the happ<tspan class='acc'>iest</tspan>",170,24]].map(([t,x,y],i)=>pop(900+i*500,bob(pill(x,y,i===2?140:92,t),2400,i*300))).join("")}
 ],
 quiz:[["An elephant is ___ than a horse.","bigger","more big","biggest"],["This is ___ film I have ever seen.","the most interesting","more interesting","the interestingest"],["Today the weather is ___ than yesterday.","better","gooder","more good"]]},

{id:"countable", icon:"🍎", c:"#A87422", title:"Đếm được & không đếm được", sub:"many apples, much water",
 th:`${[0,1,2].map(i=>`<i style="left:${14+i*24}px;top:44px;width:19px;height:19px;border-radius:50%;background:#C9503F;animation:agBob 1.4s ${i*.22}s ease-in-out infinite"></i>`).join("")}<i style="right:18px;bottom:12px;width:34px;height:52px;background:#6FB3D9;transform-origin:bottom;animation:agGrow 2.8s var(--ease) infinite"></i><em style="left:10px;top:12px">many / much</em>`,
 steps:[
  {w:"1, 2, 3…",c:"<b>Đếm được</b>: đếm từng cái được, có số nhiều (an apple, two apples).",e:"I have one apple, two apples, three apples.",
   s:()=>floor(196)+[0,1,2].map(i=>from(0,-150,300+i*700,800,apple(80+i*90,176))+pop(900+i*700,pill(80+i*90,112,44,i+1,{c:"main",t:"l"}))).join("")+rise(2600,T(170,52,"apple<tspan class='acc'>s</tspan>","xl"))},
  {w:"không đếm được",c:"<b>Không đếm được</b>: chất lỏng, bột, khái niệm (water, rice, money, time). <b>Không</b> thêm -s, không đi với a/an.",e:"Cacao is pouring some water.",
   s:()=>floor()+water(126,104,90,114,.72,500)+from(60,-40,100,700,`<g transform="translate(232,62) rotate(-52)"><path d="M-34-26h56l8 52h-70Z" class="card"/><path d="M28-14q24 6 0 30" class="line"/></g>`)+loop([{transform:"scaleX(.7)",opacity:.65},{transform:"scaleX(1.15)",opacity:.95},{transform:"scaleX(.7)",opacity:.65}],420,`<path d="M201 68Q176 70 173 140" stroke="#6FB3D9" stroke-width="8" fill="none" stroke-linecap="round"/>`)+rise(900,cat(64,222,92,"wow"))+pop(2000,pill(60,44,90,"water",{c:"main"}))},
  {w:"many · much",c:"Nhiều: <b>many</b> + đếm được số nhiều, <b>much</b> + không đếm được.",e:"There are many apples, but there is not much water.",
   s:()=>floor()+[0,1,2,3,4,5,6,7,8].map(i=>from(0,-90,150+i*110,600,apple(36+(i%4)*34+(i>7?50:0),200-Math.floor(i/4)*32))).join("")+water(228,116,76,102,.18,900)+rise(1500,pill(86,52,130,"many apples",{c:"main"}))+rise(2000,pill(266,52,130,"much water",{c:"main"}))},
  {w:"How…?",c:"Hỏi số lượng: <b>How many</b> + danh từ số nhiều? <b>How much</b> + danh từ không đếm được?",e:"How many apples do you want? How much water do you drink?",
   s:()=>floor()+rise(100,cat(170,224,96,"think"))+pop(500,bob(`<rect x="12" y="34" width="150" height="86" rx="24" class="card"/>${T(87,62,"How <tspan class='acc'>many</tspan>?","m")}${[52,87,122].map(x=>apple(x,96)).join("")}`,2600))+pop(1300,bob(`<rect x="178" y="34" width="150" height="86" rx="24" class="card"/>${T(253,62,"How <tspan class='acc'>much</tspan>?","m")}${water(235,70,36,44,.6,1600)}`,2600,500))},
  {w:"đơn vị đếm",c:"Muốn đếm thứ không đếm được thì đếm <b>vật chứa</b>: a glass of water, two bowls of rice.",e:"I would like two glasses of water, please.",
   s:()=>floor()+[0,1].map(i=>from(i?90:-90,0,300+i*400,1000,water(96+i*92,108,58,108,.7,1200+i*400))).join("")+[0,1].map(i=>pop(1800+i*500,pill(125+i*92,80,40,i+1,{c:"main",t:"l"}))).join("")+rise(2600,T(170,40,"two glass<tspan class='acc'>es</tspan> of water","m"))+cat(46,226,70,"happy")},
  {w:"a lot of · some",c:"<b>A lot of</b> và <b>some</b> dùng được cho cả hai loại. <b>Much</b> hay gặp trong câu phủ định và câu hỏi.",e:"I have a lot of books, but I do not have much time.",
   s:()=>floor()+[...Array(10)].map((_,i)=>from(0,-120,150+i*90,600,`<rect x="${32+(i%2)*5}" y="${200-i*14}" width="96" height="13" rx="3" fill="${["#B8654A","#6B7152","#5B7FA6","#C4A071","#8C6BA8"][i%5]}"/>`)).join("")+clock(250,142,52,11,55,500)+pop(1500,pill(84,40,140,"a lot of books",{c:"main"}))+pop(2000,pill(250,62,130,"not much time"))}
 ],
 quiz:[["How ___ money do you have?","much","many","a few"],["There are too ___ chairs in this room.","many","much","a little"],["Which word is uncountable?","rice","apple","chair"]]},

{id:"passive", icon:"🔄", c:"#C2566E", title:"Câu bị động", sub:"Đổi chỗ chủ ngữ và tân ngữ",
 th:`<i style="left:14px;top:22px;width:40px;height:22px;--x:58px;animation:agSlide 2.6s var(--ease) infinite alternate"></i><i style="left:72px;top:52px;width:40px;height:22px;background:var(--ink);--x:-58px;animation:agSlide 2.6s var(--ease) infinite alternate"></i><em style="right:10px;bottom:12px">be + V3</em>`,
 steps:[
  {w:"Chủ động",c:"Câu <b>chủ động</b>: chủ ngữ là người <b>làm</b> hành động. Ai làm → làm gì → làm lên cái gì.",e:"Cacao eats the fish.",
   s:()=>floor()+rise(100,cat(62,220,100,"happy"))+from(30,0,400,600,fish(268,196,1.5))+dots([108,170],[170,110],[222,178],900,10)+[["S","Cacao",62,"main"],["V","eats",170,"card"],["O","the fish",278,"card"]].map(([k,t,x,c],i)=>pop(300+i*350,pill(x,56,i===1?70:100,t,{c})+T(x,100,k,"l acc"))).join("")},
  {w:"Đổi chỗ",c:"Sang <b>bị động</b>: đưa <b>tân ngữ lên đầu</b>, chủ ngữ cũ lùi ra sau chữ <b>by</b>.",e:"The fish is eaten by Cacao.",
   s:()=>floor()+along("M62 58C90 -6 230 -6 278 58",900,1800,pill(0,0,100,"by Cacao"))+along("M278 58C250 128 100 128 62 58",900,1800,pill(0,0,100,"The fish",{c:"main"}))+pop(2500,pill(170,58,100,"<tspan class='acc'>is eaten</tspan>"))+dots([232,136],[170,176],[108,136],2200,9)+rise(200,cat(278,220,90,"smile"))+from(-30,0,300,600,fish(62,196,1.4))},
  {w:"be + V3",c:"Công thức: <b>be</b> (chia theo chủ ngữ mới) + <b>V3</b> (quá khứ phân từ). eat → ate → <b>eaten</b>.",e:"The fish is eaten by Cacao every Friday.",
   s:()=>[["S mới","The fish",52,92],["be","is",136,52],["V3","eaten",204,72],["by + O","by Cacao",288,90]].map(([k,t,x,w],i)=>from(0,-60,200+i*350,800,pill(x,82,w,t,{c:i===1||i===2?"main":"card"})+T(x,124,k,"s dim"))).join("")+pop(1800,T(170,170,"eat → ate → eaten","l"))+rise(2200,cat(170,256,70,"proud"))},
  {w:"quá khứ",c:"Đổi thì chỉ cần <b>đổi be</b>: is → <b>was</b> (quá khứ), <b>will be</b> (tương lai). V3 giữ nguyên.",e:"The fish was eaten by Cacao yesterday.",
   s:()=>floor()+[["is eaten","hiện tại",56],["was eaten","quá khứ",122],["will be eaten","tương lai",188]].map(([t,k,y],i)=>from(-80,0,200+i*450,700,pill(108,y,150,t,{c:i===1?"main":"card"})+T(222,y+5,k,"m dim"))).join("")+rise(1600,cat(292,222,74,"love"))+pop(2100,`<g transform="translate(292,120)"><path d="M-26 0h46M-26 0l-10-10M-26 0l-10 10M-16-9v18M-4-11v22M8-9v18" class="line"/><path d="M18-12q22 2 24 12q-2 10-24 12Z" class="soft"/><circle cx="30" cy="-3" r="2.5" style="fill:var(--ink)"/></g>`)},
  {w:"bỏ by",c:"Khi <b>không biết</b> hoặc <b>không cần nói</b> ai làm, người ta bỏ luôn phần <b>by…</b>. Đây là lúc bị động hữu ích nhất.",e:"Fresh fish is sold at this market.",
   s:()=>floor()+rise(100,`<path d="M62 104V206M278 104V206" class="line" style="stroke-width:6"/><rect x="48" y="182" width="244" height="38" rx="8" class="wood"/>`)+[0,1,2,3,4].map(i=>pop(500+i*200,fish(92+i*44,170,.85))).join("")+from(0,-50,200,800,`<path d="M40 106l20-46h220l20 46q-22 22-43 0q-22 22-43 0q-22 22-43 0q-22 22-43 0q-22 22-43 0q-22 22-45 0Z" class="main"/>`)+pop(1700,T(170,44,"is sold","l"))+pop(2300,pill(170,142,150,"by ??? (bỏ)"))},
  {w:"Tóm tắt",c:"Chủ động nhấn vào <b>người làm</b>. Bị động nhấn vào <b>thứ chịu tác động</b>.",e:"Somebody cleans the room. The room is cleaned every day.",
   s:()=>floor()+rise(100,`<rect x="30" y="60" width="280" height="158" rx="14" class="card"/><rect x="56" y="86" width="74" height="56" rx="6" class="soft"/><path d="M93 86v56M56 114h74" class="line"/>`)+loop([{transform:"rotate(-18deg)"},{transform:"rotate(18deg)"},{transform:"rotate(-18deg)"}],1200,`<path d="M232 92l-22 90" class="line" style="stroke:#94603D;stroke-width:7"/><path d="M196 176l30 8-6 28-42-10Z" fill="#EDB64C"/>`,{org:"right top"})+[[150,100],[280,120],[164,180],[270,196]].map(([x,y],i)=>`<g transform="translate(${x},${y})">${loop([{transform:"scale(.2)",opacity:.2},{transform:"scale(1.1)",opacity:1},{transform:"scale(.2)",opacity:.2}],1500,T(0,6,"✦","l acc"),{d:i*350})}</g>`).join("")+pop(800,pill(170,36,170,"The room is cleaned",{c:"main"}))+cat(92,218,70,"proud")}
 ],
 quiz:[["English ___ in many countries.","is spoken","speaks","is speaking"],["This house ___ in 1990.","was built","built","is building"],["Choose the passive: “Tom writes the report.”","The report is written by Tom.","The report writes Tom.","Tom is written by the report."]]},

{id:"movement", icon:"🏃", c:"#6B7152", title:"Giới từ chuyển động", sub:"into, out of, through, across, over, under",
 th:`<i style="left:42%;top:34px;width:30px;height:44px;border-radius:6px"></i><i style="left:10px;top:48px;width:18px;height:18px;border-radius:50%;background:var(--ink);--x:110px;animation:agSlide 2s var(--ease) infinite"></i><em style="left:10px;top:8px">into → over</em>`,
 steps:[
  {w:"into",c:"<b>into</b> = di chuyển <b>từ ngoài vào trong</b>.",e:"Cacao jumps into the box.",
   s:()=>floor()+BOX_BACK+pathHint("M46 190C60 40 160 30 170 176")+along("M46 218C56 40 156 20 170 188",200,2600,cat(0,0,88,"cheer"),{loop:1})+BOX_FRONT+pill(276,40,90,"into ↘",{c:"main"})},
  {w:"out of",c:"<b>out of</b> = <b>từ trong ra ngoài</b>. Ngược với into.",e:"Cacao climbs out of the box.",
   s:()=>floor()+BOX_BACK+pathHint("M170 176C196 40 290 60 292 190")+along("M170 190C186 20 290 40 292 218",200,2600,cat(0,0,88,"wow"),{loop:1})+BOX_FRONT+pill(66,40,100,"↖ out of",{c:"main"})},
  {w:"through",c:"<b>through</b> = <b>xuyên qua</b> một không gian kín hoặc có bao quanh: đường hầm, ống, khu rừng.",e:"Cacao runs through the tunnel.",
   s:()=>floor(190)+`<ellipse cx="90" cy="148" rx="22" ry="54" class="wood2"/>`+along("M26 196L314 196",200,3200,bob(cat(0,0,78,"happy"),360,0,5),{loop:1,e:"linear"})+`<rect x="90" y="94" width="160" height="108" class="main" opacity=".62"/><path d="M90 94h160M90 202h160" class="line"/><ellipse cx="250" cy="148" rx="22" ry="54" class="cline" style="stroke-width:8"/>`+pathHint("M40 226L300 226")+pill(170,48,110,"through →",{c:"main"})},
  {w:"across",c:"<b>across</b> = đi <b>ngang qua một bề mặt</b>, từ bên này sang bên kia: đường phố, cây cầu, căn phòng.",e:"Cacao walks across the street.",
   s:()=>`<rect x="0" y="92" width="340" height="128" fill="#6d635b"/>${[...Array(7)].map((_,i)=>`<rect x="${138}" y="${98+i*18}" width="64" height="10" rx="2" fill="#F5EDE1"/>`).join("")}<rect y="220" width="340" height="40" class="ground"/><rect y="62" width="340" height="30" class="ground"/>`+along("M170 250L170 80",200,3600,bob(cat(0,0,72,"happy"),420,0,4),{loop:1,e:"linear"})+from(360,0,0,3600,`<rect x="-92" y="112" width="76" height="34" rx="12" fill="#EDB64C"/><circle cx="-74" cy="148" r="9" fill="#2c211b"/><circle cx="-34" cy="148" r="9" fill="#2c211b"/>`,{loop:1,e:"linear"})+pill(70,32,110,"across ↑",{c:"main"})},
  {w:"over",c:"<b>over</b> = <b>vượt qua phía trên</b> một vật, thường thành đường vòng cung.",e:"Cacao jumps over the fence.",
   s:()=>floor()+[146,166,186].map(x=>`<path d="M${x} 218v-66l7-10 7 10v66Z" class="wood"/>`).join("")+`<path d="M140 168h66M140 194h66" class="line" style="stroke:#94603D;stroke-width:6"/>`+pathHint("M50 160Q173 0 296 160")+along("M50 218Q173 -30 296 218",200,2400,cat(0,0,80,"cheer"),{loop:1})+pill(170,36,100,"over ⌒",{c:"main"})},
  {w:"under",c:"<b>under</b> = <b>đi qua phía dưới</b> một vật.",e:"Cacao crawls under the table.",
   s:()=>floor()+along("M32 224L90 226L150 222L220 226L304 222",200,3600,loop([{transform:"scale(1,1)"},{transform:"scale(1.08,.9)"},{transform:"scale(1,1)"}],450,cat(0,0,62,"think"),{org:"center bottom"}),{loop:1,e:"linear"})+`<rect x="84" y="134" width="172" height="16" rx="7" class="wood"/><path d="M98 150v70M242 150v70" class="line" style="stroke:#94603D;stroke-width:10"/>${apple(150,117)}${apple(188,117)}`+pathHint("M40 244L300 244")+pill(170,48,100,"under →",{c:"main"})}
 ],
 quiz:[["He poured the milk ___ the glass.","into","across","through"],["The train goes ___ a long tunnel inside the mountain.","through","across","over"],["She swam ___ the river from one bank to the other.","across","through","into"]]}
];
function pathHint(d){ return `<path d="${d}" class="cline" style="stroke-dasharray:2 10;stroke-width:4;opacity:.8"/>`; }

/* ---------------- Trình phát ---------------- */
let anims=[], cleanup=null;
function killAnims(){ anims.forEach(a=>{ try{ a.cancel(); }catch(e){} }); anims=[]; }
function stopAll(){ const c=cleanup; cleanup=null; if (c) c(); killAnims(); }
addEventListener("hashchange", stopAll);
document.addEventListener("visibilitychange", ()=>{
  const hid=document.hidden;
  $$(".ag-wrap").forEach(w=>w.classList.toggle("ag-paused",hid));
  anims.forEach(a=>{ try{ if(hid){ if(a.playState==="running"){ a.pause(); a._agP=1; } } else if(a._agP){ a._agP=0; a.play(); } }catch(e){} });
});
function animate(el,kf,opt){ if (still()||!el.animate) return; const a=el.animate(kf,opt); if (document.hidden){ a.pause(); a._agP=1; } anims.push(a); return a; }
function run(svg){
  $$("[data-k]",svg).forEach(el=>{
    const o=JSON.parse(el.dataset.k); let kf=o.kf, easing=o.e||EO;
    if (el.dataset.p){
      const p=document.createElementNS("http://www.w3.org/2000/svg","path"); p.setAttribute("d",el.dataset.p); svg.appendChild(p);
      const L=p.getTotalLength(), end=p.getPointAtLength(L), N=40, hold=o.loop?.78:1;
      kf=[...Array(N+1)].map((_,i)=>{ const q=p.getPointAtLength(L*i/N); return {transform:`translate(${(q.x-end.x).toFixed(1)}px,${(q.y-end.y).toFixed(1)}px)`,offset:i/N*hold}; });
      if (hold<1) kf.push({transform:"translate(0px,0px)",offset:1});
      p.remove(); easing=o.e||(o.loop?"linear":IO);
    }
    animate(el,kf,{duration:o.t,delay:o.d||0,easing,iterations:o.loop?Infinity:1,fill:"backwards"});
  });
}

const flags=()=>A.state.flags.animg||(A.state.flags.animg={});
function list(){
  stopAll();
  const v=view(), done=A.state.flags.animg||{}, n=TOPICS.filter(t=>done[t.id]).length;
  v.innerHTML=`<div class="ag-wrap">${A.backLink("/train","Luyện tập")}<h1 class="display">Ngữ pháp hoạt hình</h1>
  <p class="sub">8 hoạt cảnh ngắn cùng Cacao. Xem, nghe rồi làm 3 câu kiểm tra. Đã xong ${n}/${TOPICS.length}.</p>
  <div class="ag-grid">${TOPICS.map((t,i)=>`<a class="ag-card" href="#/anim-grammar/${t.id}" style="--c:${t.c};animation-delay:${i*60}ms">
    ${done[t.id]?'<span class="ag-ok" aria-label="Đã hoàn thành">✓</span>':""}<span class="ag-th" aria-hidden="true">${t.th}</span><b>${esc(t.title)}</b><small>${esc(t.sub)}</small></a>`).join("")}</div></div>`;
}

const DUR=5200;
function play(id){
  stopAll();
  const t=TOPICS.find(x=>x.id===id); if (!t){ A.go("/anim-grammar"); return; }
  const v=view(), gen=A._gen, N=t.steps.length;
  let i=0, auto=false, timer=0, bar=null, word="";
  v.innerHTML=`<div class="ag-wrap" style="--c:${t.c}">${A.backLink("/anim-grammar","Hoạt hình")}<div class="ag-title">${t.icon} ${esc(t.title)}</div>
  <div id="agPlayer"><div class="ag-dots">${t.steps.map((_,k)=>`<button data-i="${k}" aria-label="Bước ${k+1}"><i></i></button>`).join("")}</div>
  <div class="ag-stage"><div class="ag-bg" aria-hidden="true"><i></i><i></i><i></i></div><div id="agSvg"></div><div class="ag-word" id="agWord" aria-hidden="true"></div></div>
  <div class="ag-ctl"><button class="btn ghost" id="agRe">↺ Lại</button><button class="btn ghost" id="agAuto" aria-pressed="false">▶ Tự chạy</button><button class="btn primary" id="agNext">Tiếp</button></div>
  <div class="ag-cap" id="agCap" aria-live="polite"></div>
  <div class="ag-en"><p id="agEn" lang="en"></p><button class="ag-say" id="agSay" aria-label="Nghe câu tiếng Anh">🔊</button></div>
</div>
  <div id="agQuiz" class="ag-quiz"></div></div>`;
  const wrap=$(".ag-wrap",v), alive=()=>gen===A._gen && wrap.isConnected;
  const stage=$(".ag-stage",v), bg=$(".ag-bg",v);
  stage.onpointermove=e=>{ if(still()) return; const r=stage.getBoundingClientRect(); bg.style.transform=`translate(${((e.clientX-r.left)/r.width-.5)*-16}px,${((e.clientY-r.top)/r.height-.5)*-12}px)`; };

  function setWord(w){
    const box=$("#agWord",v); while(box.childElementCount>1) box.firstElementChild.remove(); if (w===word) return; word=w;
    const old=box.lastElementChild, s=document.createElement("span"); s.textContent=w; box.appendChild(s);
    if (old){ const a=animate(old,[{opacity:1,transform:"none"},{opacity:0,transform:"translateY(-14px) scale(1.25)"}],{duration:300,easing:EO,fill:"forwards"}); if (a) a.onfinish=()=>old.remove(); else old.remove(); }
    animate(s,[{opacity:0,transform:"translateY(16px) scale(.6)"},{opacity:1,transform:"none"}],{duration:500,delay:old?120:0,easing:SP,fill:"backwards"});
  }
  function show(k){
    i=k; killAnims(); Speech.stop();
    const st=t.steps[i], box=$("#agSvg",v);
    box.innerHTML=`<svg class="ag-svg" viewBox="0 -44 340 304" role="img" aria-label="${esc(st.e)}">${st.s()}</svg>`;
    run(box.firstElementChild);
    setWord(st.w);
    $("#agCap",v).innerHTML=st.c;
    $("#agEn",v).innerHTML=st.e.split(" ").map((w,j)=>`<span style="animation-delay:${j*55}ms">${esc(w)}</span>`).join(" ");
    animate($("#agCap",v),[{opacity:0,transform:"translateY(10px)"},{opacity:1,transform:"none"}],{duration:420,easing:EO});
    $$(".ag-dots button",v).forEach((b,j)=>{ b.classList.toggle("past",j<i); b.classList.toggle("on",j===i); });
    $("#agNext",v).textContent=i===N-1?"Làm quiz →":"Tiếp";
    arm();
  }
  /* hẹn giờ tự chạy + thanh tiến trình */
  function disarm(){ clearTimeout(timer); timer=0; if (bar){ try{ bar.cancel(); }catch(e){} bar=null; } }
  function arm(){
    disarm(); if (!auto||document.hidden||!alive()) return;
    const fill=$(".ag-dots button.on i",v);
    if (!still()&&fill.animate) bar=fill.animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:DUR,easing:"linear"});
    timer=A.later(()=>{ if (!alive()) return; if (i<N-1) show(i+1); else setAuto(false); },DUR);
  }
  function setAuto(on){ auto=on; const b=$("#agAuto",v); b.textContent=on?"⏸ Dừng":"▶ Tự chạy"; b.setAttribute("aria-pressed",on); if(on) arm(); else disarm(); }
  const onVis=()=>{ if (!alive()) return; if (document.hidden) disarm(); else if (auto) arm(); };
  document.addEventListener("visibilitychange",onVis);
  cleanup=()=>{ disarm(); document.removeEventListener("visibilitychange",onVis); };

  $("#agNext",v).onclick=()=>{ if (i<N-1) show(i+1); else { setAuto(false); quiz(); } };
  $("#agRe",v).onclick=()=>show(i);
  $("#agAuto",v).onclick=()=>{ if (!auto && i===N-1){ auto=true; show(0); setAuto(true); } else setAuto(!auto); };
  $("#agSay",v).onclick=()=>Speech.speak(t.steps[i].e);
  $$(".ag-dots button",v).forEach(b=>b.onclick=()=>show(+b.dataset.i));

  function quiz(){
    disarm(); killAnims(); Speech.stop();
    $("#agPlayer",v).hidden=true;
    const qb=$("#agQuiz",v), qs=t.quiz.map(([q,...o])=>({q,a:o[0],o:A.shuffle(o)}));
    let k=0, score=0, locked=false;
    function ask(){
      const x=qs[k]; locked=false;
      qb.innerHTML=`<section class="glass gm-end"><p style="font-weight:800;font-size:12px;letter-spacing:.06em;color:var(--accent)">CÂU ${k+1}/3</p><div class="ag-q" lang="en">${esc(x.q)}</div></section>
      <div class="gm-opts">${x.o.map(o=>`<button class="gm-opt" data-w="${esc(o)}">${esc(o)}</button>`).join("")}</div><div id="agFb"></div>`;
      $$(".gm-opt",qb).forEach((b,j)=>{ animate(b,[{opacity:0,transform:"translateY(16px)"},{opacity:1,transform:"none"}],{duration:420,delay:j*80,easing:EO,fill:"backwards"});
        b.onclick=()=>{
          if (locked) return; locked=true; const ok=b.dataset.w===x.a; if (ok) score++;
          $$(".gm-opt",qb).forEach(o=>{ o.disabled=true; if(o.dataset.w===x.a) o.classList.add("good"); }); if (!ok) b.classList.add("bad");
          animate(b,ok?[{transform:"scale(1)"},{transform:"scale(1.05)"},{transform:"scale(1)"}]:[{transform:"translateX(0)"},{transform:"translateX(-8px)"},{transform:"translateX(8px)"},{transform:"translateX(0)"}],{duration:360});
          window.Fun&&Fun.sfx&&Fun.sfx(ok?"right":"wrong");
          $("#agFb",qb).innerHTML=`<div class="st-fb">${ok?"Chính xác!":"Đáp án đúng: <b>"+esc(x.a)+"</b>"}</div><div class="gm-row"><button class="btn primary" id="agQn">${k<2?"Câu tiếp":"Xem kết quả"}</button></div>`;
          $("#agQn",qb).onclick=()=>{ if (k<2){ k++; ask(); } else end(); };
        }; });
    }
    function end(){
      const f=flags(), first=!f[t.id]; f[t.id]=1;
      const xp=(first?10:3)+score*2; A.addXP(xp); A.save();
      window.Fun&&Fun.sfx&&Fun.sfx("level"); if (score===3 && A.confetti) A.confetti();
      const nx=TOPICS.find(z=>!f[z.id]) || TOPICS[(TOPICS.indexOf(t)+1)%TOPICS.length];
      qb.innerHTML=`<section class="glass gm-end">${Fun.mascot(score===3?"cheer":score===2?"happy":"think",110,"float")}
      <div class="big">${score}/3</div><p>+${xp} XP</p><div class="gm-row"><button class="btn ghost" id="agAgain">Xem lại</button><a class="btn primary" href="#/anim-grammar/${nx.id}">Bài tiếp: ${esc(nx.title)}</a></div>
      <div class="gm-row"><a class="btn ghost sm" href="#/anim-grammar">Tất cả hoạt cảnh</a></div></section>`;
      $("#agAgain",qb).onclick=()=>{ qb.innerHTML=""; $("#agPlayer",v).hidden=false; word=""; $("#agWord",v).innerHTML=""; show(0); };
    }
    ask(); window.scrollTo(0,0);
  }
  show(0);
}

route(/^\/anim-grammar$/, list);
route(/^\/anim-grammar\/([a-z]+)$/, play);
window.__animGrammar={TOPICS};
})();
