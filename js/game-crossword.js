/* Cacao English: "Ô chữ Cacao" mini crossword, route #/game/crossword */
(function(){
const A=window.App; if(!A||!A.route) return;
const {route,view,$,$$,esc}=A;
/* mỗi ô chữ: id|chủ đề|TỪ,hàng,cột,hướng(a ngang, d dọc),gợi ý; … */
const RAW={
A2:`office=PAPER,0,0,d,giấy;CLOCK,0,2,d,đồng hồ treo tường;CHAIR,0,2,a,cái ghế;PHONE,2,0,a,điện thoại;EMAIL,2,4,d,thư điện tử;PEN,4,6,d,cây bút mực;FILE,5,3,a,hồ sơ, tập tin
travel=TRIP,0,1,d,chuyến đi;TAXI,0,1,a,xe tắc xi;TICKET,2,0,a,vé;TRAIN,2,5,d,tàu hỏa;MAP,4,2,d,bản đồ;BAG,4,4,a,cái túi;PLANE,6,2,a,máy bay
food=CAKE,0,2,a,bánh ngọt;APPLE,0,3,d,quả táo;EGG,0,5,d,quả trứng;SOUP,2,0,a,món canh, súp;SUGAR,2,0,d,đường (để nêm);LEMON,4,2,a,quả chanh vàng;RICE,6,0,a,cơm, gạo
feelings=HAPPY,0,2,d,vui vẻ;GLAD,0,6,d,mừng;SAD,1,1,a,buồn;BORED,2,4,d,chán;PROUD,3,2,a,tự hào;SHY,4,0,a,nhút nhát;TIRED,6,0,a,mệt
tech=CLICK,0,0,d,nhấp chuột;GAME,0,4,d,trò chơi;WEB,1,2,d,mạng toàn cầu;APP,1,4,a,ứng dụng trên điện thoại;PHOTO,1,6,d,bức ảnh;CABLE,3,0,a,dây cáp;VIDEO,5,2,a,đoạn phim
shopping=PRICE,0,3,d,giá tiền;PAY,0,3,a,trả tiền;CHEAP,1,1,d,rẻ;CASH,3,3,a,tiền mặt;SIZE,3,5,d,kích cỡ;SALE,4,0,a,đợt giảm giá;MONEY,6,2,a,tiền
home=ROOF,0,2,d,mái nhà;SOFA,1,1,a,ghế sô pha;DOOR,2,0,d,cửa ra vào;HOUSE,2,5,d,ngôi nhà;FLOOR,3,2,a,sàn nhà;LAMP,3,3,d,cái đèn bàn;ROOM,5,0,a,căn phòng
nature=MOON,0,3,d,mặt trăng;FLOWER,1,1,a,bông hoa;RIVER,1,6,d,con sông;GRASS,2,0,d,cỏ;RAIN,3,0,a,mưa;STAR,5,3,a,ngôi sao;SUN,6,0,a,mặt trời`,
B1:`office=TEAM,0,0,d,đội, nhóm;PRINTER,0,5,d,máy in;HIRE,1,3,a,tuyển dụng;LEAVE,2,2,d,nghỉ phép, rời đi;MEETING,3,0,a,cuộc họp;REPORT,6,1,a,bản báo cáo
travel=LUGGAGE,0,0,a,hành lý;GUIDE,0,5,d,hướng dẫn viên;CAMP,2,0,d,cắm trại;ROUTE,2,3,d,tuyến đường;ABROAD,3,0,a,ở nước ngoài;DELAY,6,2,a,sự trì hoãn, chậm trễ
food=SALTY,0,4,d,mặn;MEAL,1,2,a,bữa ăn;ORDER,2,6,d,gọi món;BOIL,3,1,d,luộc, đun sôi;BITTER,3,1,a,đắng;FLAVOUR,6,0,a,hương vị (viết kiểu Anh)
feelings=JEALOUS,0,0,a,ghen tị;ENJOY,0,1,d,thích thú, tận hưởng;UPSET,0,5,d,buồn bực;PRIDE,2,3,d,niềm tự hào;WORRIED,3,0,a,lo lắng;HOPE,6,0,a,hy vọng
tech=DEVICE,0,6,d,thiết bị;UPLOAD,1,0,d,tải lên;SIGNAL,1,2,d,tín hiệu;SHARE,1,2,a,chia sẻ;LOGIN,3,0,a,đăng nhập;DELETE,6,0,a,xóa
shopping=STOCK,0,2,a,hàng trong kho;SELLER,0,2,d,người bán;BRAND,2,6,d,thương hiệu;DELIVER,3,0,a,giao hàng;BARGAIN,5,0,a,món hời
home=MIRROR,0,5,d,cái gương;CURTAIN,1,0,a,rèm cửa;CARPET,1,0,d,tấm thảm;REPAIR,3,0,a,sửa chữa;TIDY,6,0,a,gọn gàng
nature=WAVE,0,2,d,con sóng;PLANT,0,4,d,thực vật;VALLEY,1,1,a,thung lũng;OCEAN,3,0,a,đại dương;CAVE,3,1,d,hang động;DESERT,6,0,a,sa mạc`,
B2:`office=CLIENT,0,6,d,khách hàng (dùng dịch vụ);AUDIT,1,0,a,kiểm toán;AGENDA,1,0,d,chương trình cuộc họp;TARGET,1,4,d,chỉ tiêu;MERGE,3,2,a,sáp nhập;DUTY,6,2,a,bổn phận, trách nhiệm
travel=EXPLORE,0,2,d,khám phá;CRUISE,1,4,d,chuyến du lịch bằng tàu biển;DEPART,2,0,a,khởi hành;BOOKING,4,0,a,việc đặt chỗ;SCENERY,6,0,a,phong cảnh
food=CUISINE,0,0,d,nền ẩm thực;RIPE,0,4,d,chín (trái cây);STARVE,1,2,d,chết đói, đói lả;GRAIN,1,6,d,ngũ cốc, hạt;STALE,3,0,a,để lâu nên khô hoặc ỉu (bánh);VEGAN,5,2,a,người ăn thuần chay
feelings=EAGER,0,1,a,háo hức, nóng lòng;RELIEF,0,5,d,sự nhẹ nhõm;GUILT,2,2,a,cảm giác tội lỗi;ASHAMED,4,0,a,xấu hổ;AWE,4,0,d,sự kinh ngạc, thán phục;ENVY,6,0,a,sự đố kỵ
tech=VIRUS,0,0,d,vi rút;INSTALL,1,0,a,cài đặt;ACCESS,1,4,d,quyền truy cập;SERVER,4,0,a,máy chủ;BROWSER,6,0,a,trình duyệt
shopping=DEMAND,0,0,d,nhu cầu;DEPOSIT,0,3,d,tiền đặt cọc;EXPENSE,1,0,a,khoản chi phí;AFFORD,3,0,a,đủ khả năng chi trả;RETAIL,6,1,a,bán lẻ
home=HALLWAY,0,2,d,hành lang trong nhà;TENANT,0,4,d,người thuê nhà;LEASE,1,0,a,hợp đồng thuê;CELLAR,3,0,a,hầm chứa dưới nhà;ATTIC,5,2,a,gác mái
nature=HABITAT,0,0,d,môi trường sống;SPECIES,0,5,d,loài sinh vật;MEADOW,1,2,d,đồng cỏ;BREEZE,2,0,a,làn gió nhẹ;TIDE,4,0,a,thủy triều;DEW,5,4,a,sương đọng buổi sớm`
};
const THEMES={office:"Công sở",travel:"Du lịch",food:"Ẩm thực",feelings:"Cảm xúc",tech:"Công nghệ",shopping:"Mua sắm",home:"Nhà cửa",nature:"Thiên nhiên"};
function parse(line,lv){
  const i=line.indexOf("="), theme=line.slice(0,i);
  const words=line.slice(i+1).split(";").map(s=>{ const p=s.split(",");
    return {w:p[0],r:+p[1],c:+p[2],d:p[3],clue:p.slice(4).join(",")}; });
  words.forEach(x=>x.cells=Array.from(x.w,(_,k)=>(x.r+(x.d==="d"?k:0))+","+(x.c+(x.d==="a"?k:0))));
  /* đánh số ô bắt đầu theo thứ tự đọc */
  let no=0; const at={};
  words.slice().sort((a,b)=>a.r-b.r||a.c-b.c).forEach(x=>{ const k=x.cells[0]; x.no=at[k]||(at[k]=++no); });
  words.sort((a,b)=>a.no-b.no);
  const sol={}; words.forEach(x=>x.cells.forEach((k,j)=>sol[k]=x.w[j]));
  return {id:lv+"-"+theme,lv,theme,words,sol,at,
    rows:1+Math.max(...words.map(x=>x.r+(x.d==="d"?x.w.length-1:0))),
    cols:1+Math.max(...words.map(x=>x.c+(x.d==="a"?x.w.length-1:0)))};
}
const DATA={}; Object.keys(RAW).forEach(lv=>DATA[lv]=RAW[lv].split("\n").map(l=>parse(l,lv)));
const LEVELS=Object.keys(DATA);
const KEYS=["QWERTYUIOP","ASDFGHJKL","ZXCVBNM"];
const HINT_COST=10, PER_WORD=20;

const mascot=(n,s,c)=>window.Fun&&Fun.mascot?Fun.mascot(n,s,c):"";
const sfx=n=>{ try{ window.Fun&&Fun.sfx&&Fun.sfx(n); }catch(e){} };
const buzz=p=>{ try{ window.Fun&&Fun.buzz&&Fun.buzz(p); }catch(e){} };
const speak=t=>{ try{ window.Speech&&Speech.speak&&Speech.speak(t.toLowerCase()); }catch(e){} };
const flags=()=>(A.state&&A.state.flags)||{};
const best=()=>+flags().crosswordBest||0;
const solved=()=>flags().crosswordDone||{};
const myLevel=()=>{ const l=String((A.state&&A.state.profile&&A.state.profile.level)||""); return /^(B2|C)/.test(l)?"B2":/^B1/.test(l)?"B1":"A2"; };
const clock=s=>Math.floor(s/60)+":"+String(s%60).padStart(2,"0");

function css(){
  if(document.getElementById("cwCss")) return;
  const s=document.createElement("style"); s.id="cwCss"; s.textContent=`
.cw-wrap{max-width:560px;margin:0 auto;--cw-cacao:#6E412E;--cw-cream:#FFF6EA;--cw-caramel:#C98A55;--cw-sel:#F6CF8F}
.cw-wrap .btn{min-height:44px}
.cw-wrap .gm-stat{white-space:nowrap}
.cw-wrap .gm-stat small{letter-spacing:0}
.cw-lvs{display:flex;gap:8px;justify-content:center;margin:12px 0}
.cw-lv{min-width:72px;min-height:48px;border-radius:999px;border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font:800 15px var(--font);cursor:pointer}
.cw-lv[aria-pressed="true"]{background:var(--cw-cacao);color:var(--cw-cream);border-color:transparent}
.cw-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:14px 0 4px}
.cw-pz{min-height:62px;padding:10px;border-radius:16px;border:1px solid var(--stroke);border-bottom:3px solid var(--cw-caramel);background:var(--surface-hi);color:var(--ink);font:800 15px var(--font);cursor:pointer}
.cw-pz small{display:block;font-weight:600;font-size:12px;color:var(--ink2)}
.cw-clue{display:flex;align-items:center;gap:8px;scroll-margin-top:84px;padding:8px 10px;border-radius:16px;background:var(--cw-cacao);color:var(--cw-cream);min-height:62px;box-sizing:border-box}
.cw-clue div{flex:1;font-weight:700;font-size:15.5px;line-height:1.35;overflow-wrap:anywhere}
.cw-clue small{display:block;font-size:11px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;opacity:.8}
.cw-ear{min-height:44px;padding:0 12px;flex-shrink:0;border-radius:999px;border:1px solid rgba(255,246,234,.45);background:transparent;color:inherit;font:700 13px var(--font);cursor:pointer}
.cw-grid{display:grid;gap:3px;justify-content:center;margin:10px 0}
.cw-cell{position:relative;width:100%;aspect-ratio:1;min-width:36px;min-height:36px;padding:0;border-radius:8px;border:2px solid var(--cw-caramel);background:#FFF9F0;color:#3A241A;font:800 20px var(--font);cursor:pointer;touch-action:manipulation;scroll-margin:84px 0 260px}
.cw-cell i{position:absolute;left:2px;top:0;font:700 9.5px var(--font);font-style:normal;color:#7A5540}
.cw-cell.word{background:#FCE9C9}
.cw-cell.ok{background:#D5E5BC;border-color:#7C9455}
.cw-cell.no{background:#F6CFC4;border-color:#B8503C}
.cw-cell.sel{background:var(--cw-sel);border-color:var(--cw-cacao);box-shadow:0 0 0 2px var(--cw-cacao)}
.cw-kbwrap{position:sticky;bottom:calc(env(safe-area-inset-bottom) + 84px);z-index:4;padding:6px 4px;border-radius:16px;background:color-mix(in oklab,var(--surface-hi) 94%,transparent);border:1px solid var(--stroke)}
.cw-kr{display:flex;gap:4px;justify-content:center;margin:4px 0}
.cw-key{flex:1;max-width:44px;min-width:0;height:44px;padding:0;border-radius:9px;border:1px solid var(--stroke);border-bottom:3px solid var(--cw-caramel);background:var(--surface-hi);color:var(--ink);font:800 17px var(--font);cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none}
.cw-key:active{transform:scale(.92)}
.cw-key.del{flex:1.6;max-width:66px}
.cw-clues{display:grid;gap:5px;margin-top:12px}
.cw-clues h2{font-size:14px;margin:8px 0 2px;color:var(--ink)}
.cw-c{text-align:left;min-height:40px;padding:8px 12px;border-radius:12px;border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font:600 14px var(--font);cursor:pointer}
.cw-c.on{border-color:var(--cw-caramel);box-shadow:0 0 0 2px var(--cw-caramel)}
.cw-c.ok{opacity:.6;text-decoration:line-through}
.cw-res{display:flex;align-items:center;gap:10px;text-align:left;padding:6px 8px 6px 12px;border-radius:12px;border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);font-size:14px}
.cw-res span{flex:1;color:var(--ink2);text-align:right}
@media (max-height:700px){.cw-wrap{--cw-max:36px}.cw-grid{margin:6px 0}.cw-clue{min-height:54px;padding:5px 10px;scroll-margin-top:74px}.cw-kbwrap{padding:2px 4px;bottom:calc(env(safe-area-inset-bottom) + 80px)}.cw-kr{margin:3px 0}.cw-key{height:40px}}`;
  document.head.appendChild(s);
}

let stop=null;  // dọn đồng hồ + phím của ván đang chơi
route(/^\/game\/crossword$/, ()=>{ css(); menu(view(),myLevel()); });

function menu(v,lv){
  if(stop) stop();
  v.innerHTML=`<div class="cw-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot("think",100,"float")}
  <h1 class="display">Ô chữ Cacao</h1><p>Đọc gợi ý tiếng Việt, điền từ tiếng Anh vào ô. Bí quá thì xin một chữ (trừ ${HINT_COST} điểm).</p>
  <div class="cw-lvs" role="group" aria-label="Chọn trình độ">${LEVELS.map(l=>`<button class="cw-lv" data-l="${l}" aria-pressed="${l===lv}">${l}</button>`).join("")}</div>
  <div class="cw-list">${DATA[lv].map((p,i)=>`<button class="cw-pz" data-i="${i}">${esc(THEMES[p.theme])}<small>${p.words.length} từ${solved()[p.id]?" · ✓ đã giải":""}</small></button>`).join("")}</div>
  <p>Kỷ lục: <b>${best()}</b></p></section></div>`;
  $$(".cw-lv",v).forEach(b=>b.onclick=()=>{ sfx("tap"); menu(v,b.dataset.l); });
  $$(".cw-pz",v).forEach(b=>b.onclick=()=>play(v,DATA[lv][+b.dataset.i]));
}

function play(v,P){
  if(stop) stop();
  const gen=A._gen, t0=Date.now(), fill={}, locked=new Set();
  let cur=P.words[0], sel=cur.cells[0], hints=0, over=false, tick=0;
  const keys=[]; for(let r=0;r<P.rows;r++) for(let c=0;c<P.cols;c++) keys.push(r+","+c);
  v.innerHTML=`<div class="cw-wrap">${A.backLink("/train","Thoát")}<div class="gm-top"><div class="gm-stat"><small>Thời gian</small><span id="cwT">0:00</span></div>
  <div class="gm-stat" style="text-align:center"><small>${esc(THEMES[P.theme])} · ${P.lv}</small><span id="cwN">0/${P.words.length}</span></div>
  <button class="btn sm" id="cwHint">Gợi ý 1 chữ (−${HINT_COST})</button></div>
  <div class="cw-clue" aria-live="polite"><div id="cwClue"></div><button class="cw-ear" id="cwEar">🔊 Nghe từ</button></div>
  <div class="cw-grid" style="grid-template-columns:repeat(${P.cols},minmax(36px,var(--cw-max,46px)))">${keys.map(k=>P.sol[k]?`<button class="cw-cell" data-k="${k}"></button>`:"<span></span>").join("")}</div>
  <div class="cw-kbwrap">${KEYS.map((row,i)=>`<div class="cw-kr">${Array.from(row,ch=>`<button class="cw-key" data-c="${ch}">${ch}</button>`).join("")}${i===2?`<button class="cw-key del" data-c="del" aria-label="Xóa">⌫</button>`:""}</div>`).join("")}</div>
  <div class="cw-clues">${[["a","Hàng ngang"],["d","Hàng dọc"]].map(([d,n])=>`<h2>${n}</h2>${P.words.map((x,i)=>x.d===d?`<button class="cw-c" data-i="${i}">${x.no}. ${esc(x.clue)} (${x.w.length} chữ)</button>`:"").join("")}`).join("")}</div></div>`;
  const cells={}; $$(".cw-cell",v).forEach(b=>cells[b.dataset.k]=b);

  const full=x=>x.cells.every(k=>fill[k]);
  const right=x=>x.cells.every((k,j)=>fill[k]===x.w[j]);
  function paint(){
    const good=new Set(), bad=new Set(); let n=0;
    P.words.forEach(x=>{ if(right(x)){ n++; x.cells.forEach(k=>good.add(k)); } else if(full(x)) x.cells.forEach(k=>bad.add(k)); });
    Object.keys(cells).forEach(k=>{
      const b=cells[k], ch=fill[k]||"", no=P.at[k];
      b.innerHTML=(no?`<i>${no}</i>`:"")+ch;
      b.className="cw-cell"+(cur.cells.includes(k)?" word":"")+(good.has(k)?" ok":bad.has(k)?" no":"")+(k===sel?" sel":"");
      b.setAttribute("aria-label",`Hàng ${+k.split(",")[0]+1}, cột ${+k.split(",")[1]+1}${ch?", chữ "+ch:", trống"}`);
    });
    $$(".cw-c",v).forEach(b=>{ const x=P.words[+b.dataset.i]; b.classList.toggle("on",x===cur); b.classList.toggle("ok",right(x)); });
    $("#cwClue",v).innerHTML=`<small>${cur.no} ${cur.d==="a"?"ngang":"dọc"} · ${cur.w.length} chữ</small>${esc(cur.clue)}`;
    $("#cwN",v).textContent=n+"/"+P.words.length;
    return n;
  }
  /* màn hình thấp: bàn phím dính đáy che ô → cuộn cho gợi ý lên đầu, rồi bảo đảm ô đang chọn còn thấy được */
  function show(){
    const b=cells[sel], kb=$(".cw-kbwrap",v); if(!b||!kb) return;
    if($(".cw-grid",v).getBoundingClientRect().bottom>kb.getBoundingClientRect().top) $(".cw-clue",v).scrollIntoView({block:"start"});
    if(b.getBoundingClientRect().bottom>kb.getBoundingClientRect().top) b.scrollIntoView({block:"nearest"});
  }
  function tapCell(k){
    if(over) return;
    const here=P.words.filter(x=>x.cells.includes(k));
    if(k===sel&&here.length>1) cur=here.find(x=>x!==cur)||cur;
    else if(!here.includes(cur)) cur=here.find(x=>!right(x))||here[0];
    sel=k; sfx("tap"); paint(); show();
  }
  function pickWord(x){
    if(over) return;
    cur=x; sel=x.cells.find(k=>!fill[k])||x.cells.find((k,j)=>fill[k]!==x.w[j])||x.cells[0];
    sfx("tap"); paint(); show();
  }
  /* sau khi điền: báo đúng/sai, nhảy sang ô hoặc từ tiếp theo, kết thúc nếu đã đủ */
  function after(touched){
    const words=P.words.filter(x=>x.cells.includes(touched)&&full(x));
    words.forEach(x=>{ if(right(x)) x.cells.forEach(k=>locked.add(k)); });
    if(words.some(right)){ sfx("right"); buzz(12); }
    else if(words.length){ sfx("wrong"); buzz([40,30,40]); }
    if(P.words.every(right)){ paint(); over=true; A.later(end,700); return; }
    if(right(cur)){ const i=P.words.indexOf(cur); const nx=P.words.slice(i+1).concat(P.words.slice(0,i)).find(x=>!right(x)); if(nx){ pickWord(nx); return; } }
    paint(); show();
  }
  function type(ch){
    if(over) return;
    let i=cur.cells.indexOf(sel);
    if(ch==="del"){
      if(!fill[sel]||locked.has(sel)){ for(let j=i-1;j>=0;j--) if(!locked.has(cur.cells[j])){ sel=cur.cells[j]; delete fill[sel]; break; } }
      else delete fill[sel];
      paint(); return;
    }
    while(i<cur.cells.length&&locked.has(cur.cells[i])) i++;   // chữ đã đúng thì giữ nguyên
    if(i>=cur.cells.length) return;
    const k=cur.cells[i]; fill[k]=ch;
    const nx=cur.cells.slice(i+1).find(c=>!locked.has(c)); sel=nx||k;
    after(k);
  }
  function hint(){
    if(over) return;
    const wrong=j=>fill[cur.cells[j]]!==cur.w[j];
    let i=cur.cells.indexOf(sel); if(!wrong(i)) i=cur.cells.findIndex((_,j)=>wrong(j));
    if(i<0){ const x=P.words.find(x=>!right(x)); if(x){ pickWord(x); hint(); } return; }
    const k=cur.cells[i]; hints++; fill[k]=cur.w[i]; locked.add(k);
    sel=cur.cells.slice(i+1).find(c=>!locked.has(c))||k;
    after(k);
  }
  const gone=()=>A._gen!==gen||!v.querySelector(".cw-grid");
  function cleanup(){ clearInterval(tick); removeEventListener("keydown",onKey); removeEventListener("hashchange",cleanup); if(stop===cleanup) stop=null; }
  function onKey(e){
    if(gone()){ cleanup(); return; }
    if(e.ctrlKey||e.metaKey||e.altKey) return;
    if(/^[a-z]$/i.test(e.key)) type(e.key.toUpperCase());
    else if(e.key==="Backspace"){ e.preventDefault(); type("del"); }
  }
  function end(){
    cleanup();
    const secs=Math.round((Date.now()-t0)/1000);
    const score=Math.max(10,P.words.length*PER_WORD-hints*HINT_COST+Math.max(0,60-Math.floor(secs/10)));
    const prev=best(), nb=score>prev, f=A.state&&A.state.flags;
    if(f){ if(nb) f.crosswordBest=score; f.crosswordDone=Object.assign({},f.crosswordDone,{[P.id]:1}); }
    const xp=5+Math.max(0,P.words.length-hints); A.addXP&&A.addXP(xp); A.save&&A.save(); sfx("level"); if(!hints&&A.confetti) A.confetti();
    v.innerHTML=`<div class="cw-wrap">${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${mascot(hints===0?"cheer":"happy",110,"float")}
    <div class="big">${score}</div><p>${nb?"Kỷ lục mới!":"Kỷ lục: "+prev}</p><p>Thời gian ${clock(secs)} · Gợi ý ${hints} chữ · +${xp} XP</p>
    <div style="display:grid;gap:6px;margin-top:14px">${P.words.map(x=>`<div class="cw-res"><b>${x.w.toLowerCase()}</b><span>${esc(x.clue)}</span><button class="btn icon sm" data-say="${x.w.toLowerCase()}" aria-label="Nghe ${x.w.toLowerCase()}">🔊</button></div>`).join("")}</div>
    <div class="gm-row"><button class="btn primary" id="cwMore">Ô chữ khác</button><a class="btn ghost" href="#/train">Xong</a></div></section></div>`;
    $("#cwMore",v).onclick=()=>menu(v,P.lv);
    window.scrollTo(0,0);
  }

  $$(".cw-cell",v).forEach(b=>b.onclick=()=>tapCell(b.dataset.k));
  $$(".cw-c",v).forEach(b=>b.onclick=()=>pickWord(P.words[+b.dataset.i]));
  $$(".cw-key",v).forEach(b=>b.onclick=()=>type(b.dataset.c));
  $("#cwHint",v).onclick=hint;
  $("#cwEar",v).onclick=()=>speak(cur.w);
  tick=setInterval(()=>{ if(gone()){ cleanup(); return; } const e=$("#cwT",v); if(e&&!over) e.textContent=clock(Math.floor((Date.now()-t0)/1000)); },500);
  stop=cleanup; addEventListener("keydown",onKey); addEventListener("hashchange",cleanup);
  paint(); window.scrollTo(0,0); show();
}
window.__crosswordData={DATA,THEMES};
})();
