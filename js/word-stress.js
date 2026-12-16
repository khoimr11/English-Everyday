/* Cacao English: "Trọng âm từ" word-stress drill, route /stress */
(function(){
const A=window.App, {route,view,$,$$,esc}=A;
const N=15;
const R={
 suf:"Đuôi -tion/-sion/-ic/-ical/-ity/-ian: trọng âm rơi vào âm tiết ngay trước đuôi.",
 end:"Đuôi -ee/-eer/-ese/-oo/-oon/-ique: trọng âm rơi vào chính đuôi đó.",
 n2:"Danh từ và tính từ 2 âm tiết: thường nhấn âm 1.",
 ex2:"Một số danh từ/tính từ 2 âm tiết vẫn nhấn âm 2. Đây là nhóm ngoại lệ, cần học thuộc.",
 v2:"Động từ 2 âm tiết: thường nhấn âm 2.",
 v2x:"Động từ 2 âm tiết có âm 2 yếu (/ər/, /ən/, /oʊ/, /ɪt/): vẫn nhấn âm 1.",
 gr:"Đuôi -graphy/-logy/-cracy: trọng âm rơi vào âm thứ 3 tính từ cuối.",
 ate:"Đuôi -ate/-ize/-yze/-fy: trọng âm rơi vào âm thứ 3 tính từ cuối.",
 pre:"Từ có tiền tố (de-, re-, ex-, com-, a-, im-...): thường nhấn âm ngay sau tiền tố.",
 keep:"Thêm đuôi -er/-ment/-ing/-al/-y không làm đổi trọng âm của từ gốc.",
 ex:"Ngoại lệ không theo quy tắc, nên nghe và học thuộc."
};
// word|syllables|stressed index|IPA (US)|nghĩa|rule
const D=`develop|de-vel-op|1|dɪˈveləp|phát triển|pre
comfortable|com-for-ta-ble|0|ˈkʌmftərbəl|thoải mái|ex
photograph|pho-to-graph|0|ˈfoʊtəɡræf|bức ảnh|ex
photographer|pho-tog-ra-pher|1|fəˈtɑːɡrəfər|nhiếp ảnh gia|gr
photographic|pho-to-graph-ic|2|ˌfoʊtəˈɡræfɪk|thuộc về nhiếp ảnh|suf
photography|pho-tog-ra-phy|1|fəˈtɑːɡrəfi|nghề chụp ảnh|gr
hotel|ho-tel|1|hoʊˈtel|khách sạn|ex2
event|e-vent|1|ɪˈvent|sự kiện|ex2
career|ca-reer|1|kəˈrɪr|sự nghiệp|end
Japanese|Jap-a-nese|2|ˌdʒæpəˈniːz|người/tiếng Nhật|end
Chinese|Chi-nese|1|ˌtʃaɪˈniːz|người/tiếng Trung|end
Vietnamese|Viet-nam-ese|2|ˌviːetnɑːˈmiːz|người/tiếng Việt|end
Portuguese|Por-tu-guese|2|ˌpɔːrtʃəˈɡiːz|người/tiếng Bồ Đào Nha|end
Vietnam|Viet-nam|1|ˌviːetˈnɑːm|Việt Nam|ex2
Japan|Ja-pan|1|dʒəˈpæn|Nhật Bản|ex2
technology|tech-nol-o-gy|1|tekˈnɑːlədʒi|công nghệ|gr
biology|bi-ol-o-gy|1|baɪˈɑːlədʒi|sinh học|gr
psychology|psy-chol-o-gy|1|saɪˈkɑːlədʒi|tâm lý học|gr
geography|ge-og-ra-phy|1|dʒiˈɑːɡrəfi|địa lý|gr
democracy|de-moc-ra-cy|1|dɪˈmɑːkrəsi|nền dân chủ|gr
economy|e-con-o-my|1|ɪˈkɑːnəmi|nền kinh tế|gr
economic|ec-o-nom-ic|2|ˌekəˈnɑːmɪk|thuộc kinh tế|suf
vegetable|veg-e-ta-ble|0|ˈvedʒtəbəl|rau củ|ex
interesting|in-ter-est-ing|0|ˈɪntrəstɪŋ|thú vị|keep
chocolate|choc-o-late|0|ˈtʃɑːklət|sô-cô-la|ex
determine|de-ter-mine|1|dɪˈtɜːrmɪn|xác định, quyết định|pre
success|suc-cess|1|səkˈses|sự thành công|pre
percent|per-cent|1|pərˈsent|phần trăm|ex2
guitar|gui-tar|1|ɡɪˈtɑːr|đàn ghi-ta|ex2
address|ad-dress|0|ˈædres|địa chỉ (danh từ)|n2
engineer|en-gi-neer|2|ˌendʒɪˈnɪr|kỹ sư|end
engineering|en-gi-neer-ing|2|ˌendʒɪˈnɪrɪŋ|ngành kỹ thuật|keep
volunteer|vol-un-teer|2|ˌvɑːlənˈtɪr|tình nguyện viên|end
pioneer|pi-o-neer|2|ˌpaɪəˈnɪr|người tiên phong|end
employee|em-ploy-ee|1|ɪmˈplɔɪi|nhân viên|ex
refugee|ref-u-gee|2|ˌrefjuˈdʒiː|người tị nạn|end
referee|ref-er-ee|2|ˌrefəˈriː|trọng tài|end
bamboo|bam-boo|1|bæmˈbuː|cây tre|end
tattoo|tat-too|1|tæˈtuː|hình xăm|end
shampoo|sham-poo|1|ʃæmˈpuː|dầu gội|end
kangaroo|kan-ga-roo|2|ˌkæŋɡəˈruː|chuột túi|end
afternoon|af-ter-noon|2|ˌæftərˈnuːn|buổi chiều|end
technique|tech-nique|1|tekˈniːk|kỹ thuật, kỹ năng|end
unique|u-nique|1|juˈniːk|độc nhất|end
information|in-for-ma-tion|2|ˌɪnfərˈmeɪʃn|thông tin|suf
education|ed-u-ca-tion|2|ˌedʒuˈkeɪʃn|giáo dục|suf
communication|com-mu-ni-ca-tion|3|kəˌmjuːnɪˈkeɪʃn|sự giao tiếp|suf
application|ap-pli-ca-tion|2|ˌæplɪˈkeɪʃn|đơn xin; ứng dụng|suf
competition|com-pe-ti-tion|2|ˌkɑːmpəˈtɪʃn|cuộc thi, sự cạnh tranh|suf
organization|or-ga-ni-za-tion|3|ˌɔːrɡənəˈzeɪʃn|tổ chức|suf
reservation|res-er-va-tion|2|ˌrezərˈveɪʃn|việc đặt chỗ|suf
conversation|con-ver-sa-tion|2|ˌkɑːnvərˈseɪʃn|cuộc trò chuyện|suf
attention|at-ten-tion|1|əˈtenʃn|sự chú ý|suf
decision|de-ci-sion|1|dɪˈsɪʒn|quyết định|suf
electric|e-lec-tric|1|ɪˈlektrɪk|thuộc điện|suf
electronic|e-lec-tron-ic|2|ɪˌlekˈtrɑːnɪk|điện tử|suf
electrician|e-lec-tri-cian|2|ɪˌlekˈtrɪʃn|thợ điện|suf
musician|mu-si-cian|1|mjuˈzɪʃn|nhạc sĩ|suf
politician|pol-i-ti-cian|2|ˌpɑːləˈtɪʃn|chính trị gia|suf
fantastic|fan-tas-tic|1|fænˈtæstɪk|tuyệt vời|suf
dramatic|dra-mat-ic|1|drəˈmætɪk|ấn tượng, kịch tính|suf
specific|spe-cif-ic|1|spəˈsɪfɪk|cụ thể|suf
political|po-lit-i-cal|1|pəˈlɪtɪkl|thuộc chính trị|suf
historical|his-tor-i-cal|1|hɪˈstɔːrɪkl|thuộc lịch sử|suf
physical|phys-i-cal|0|ˈfɪzɪkl|thuộc thể chất|suf
medical|med-i-cal|0|ˈmedɪkl|thuộc y tế|suf
typical|typ-i-cal|0|ˈtɪpɪkl|điển hình|suf
ability|a-bil-i-ty|1|əˈbɪləti|khả năng|suf
quality|qual-i-ty|0|ˈkwɑːləti|chất lượng|suf
community|com-mu-ni-ty|1|kəˈmjuːnəti|cộng đồng|suf
possibility|pos-si-bil-i-ty|2|ˌpɑːsəˈbɪləti|khả năng xảy ra|suf
opportunity|op-por-tu-ni-ty|2|ˌɑːpərˈtuːnəti|cơ hội|suf
personality|per-son-al-i-ty|2|ˌpɜːrsəˈnæləti|tính cách|suf
electricity|e-lec-tric-i-ty|2|ɪˌlekˈtrɪsəti|điện|suf
responsibility|re-spon-si-bil-i-ty|3|rɪˌspɑːnsəˈbɪləti|trách nhiệm|suf
creativity|cre-a-tiv-i-ty|2|ˌkriːeɪˈtɪvəti|sự sáng tạo|suf
communicate|com-mu-ni-cate|1|kəˈmjuːnɪkeɪt|giao tiếp|ate
appreciate|ap-pre-ci-ate|1|əˈpriːʃieɪt|trân trọng, cảm kích|ate
demonstrate|dem-on-strate|0|ˈdemənstreɪt|trình diễn, chứng minh|ate
estimate|es-ti-mate|0|ˈestɪmeɪt|ước tính|ate
organize|or-gan-ize|0|ˈɔːrɡənaɪz|tổ chức|ate
recognize|rec-og-nize|0|ˈrekəɡnaɪz|nhận ra|ate
realize|re-al-ize|0|ˈriːəlaɪz|nhận ra, hiểu ra|ate
apologize|a-pol-o-gize|1|əˈpɑːlədʒaɪz|xin lỗi|ate
analyze|an-a-lyze|0|ˈænəlaɪz|phân tích|ate
identify|i-den-ti-fy|1|aɪˈdentɪfaɪ|nhận dạng, xác định|ate
satisfy|sat-is-fy|0|ˈsætɪsfaɪ|làm hài lòng|ate
modify|mod-i-fy|0|ˈmɑːdɪfaɪ|chỉnh sửa|ate
decorate|dec-o-rate|0|ˈdekəreɪt|trang trí|ate
necessary|nec-es-sar-y|0|ˈnesəseri|cần thiết|ex
available|a-vail-a-ble|1|əˈveɪləbəl|có sẵn|pre
analysis|a-nal-y-sis|1|əˈnæləsɪs|sự phân tích|ex
appointment|ap-point-ment|1|əˈpɔɪntmənt|cuộc hẹn|keep
delivery|de-liv-er-y|1|dɪˈlɪvəri|việc giao hàng|keep
customer|cus-tom-er|0|ˈkʌstəmər|khách hàng|keep
inventory|in-ven-to-ry|0|ˈɪnvəntɔːri|hàng tồn kho|ex
campaign|cam-paign|1|kæmˈpeɪn|chiến dịch|ex2
receipt|re-ceipt|1|rɪˈsiːt|biên lai|ex2
schedule|sched-ule|0|ˈskedʒuːl|lịch trình|n2
manager|man-ag-er|0|ˈmænɪdʒər|quản lý|keep
management|man-age-ment|0|ˈmænɪdʒmənt|sự quản lý|keep
development|de-vel-op-ment|1|dɪˈveləpmənt|sự phát triển|keep
government|gov-ern-ment|0|ˈɡʌvərnmənt|chính phủ|keep
environment|en-vi-ron-ment|1|ɪnˈvaɪrənmənt|môi trường|ex
performance|per-for-mance|1|pərˈfɔːrməns|hiệu suất; buổi biểu diễn|pre
professional|pro-fes-sion-al|1|prəˈfeʃənl|chuyên nghiệp|keep
experience|ex-pe-ri-ence|1|ɪkˈspɪriəns|kinh nghiệm|pre
convenient|con-ve-nient|1|kənˈviːniənt|thuận tiện|pre
important|im-por-tant|1|ɪmˈpɔːrtnt|quan trọng|pre
particular|par-tic-u-lar|1|pərˈtɪkjələr|cụ thể, đặc biệt|ex
computer|com-pu-ter|1|kəmˈpjuːtər|máy tính|pre
remember|re-mem-ber|1|rɪˈmembər|nhớ|pre
tomorrow|to-mor-row|1|təˈmɔːroʊ|ngày mai|pre
together|to-geth-er|1|təˈɡeðər|cùng nhau|pre
potato|po-ta-to|1|pəˈteɪtoʊ|khoai tây|ex
tomato|to-ma-to|1|təˈmeɪtoʊ|cà chua|ex
banana|ba-na-na|1|bəˈnænə|chuối|ex
umbrella|um-brel-la|1|ʌmˈbrelə|cái ô|ex
museum|mu-se-um|1|mjuˈziːəm|bảo tàng|ex
idea|i-de-a|1|aɪˈdiːə|ý tưởng|ex
hospital|hos-pi-tal|0|ˈhɑːspɪtl|bệnh viện|ex
restaurant|res-tau-rant|0|ˈrestərɑːnt|nhà hàng|ex
temperature|tem-per-a-ture|0|ˈtemprətʃər|nhiệt độ|ex
vocabulary|vo-cab-u-lar-y|1|voʊˈkæbjəleri|từ vựng|ex
laboratory|lab-o-ra-to-ry|0|ˈlæbrətɔːri|phòng thí nghiệm|ex
category|cat-e-go-ry|0|ˈkætəɡɔːri|danh mục|ex
difficult|dif-fi-cult|0|ˈdɪfɪkəlt|khó|ex
different|dif-fer-ent|0|ˈdɪfrənt|khác nhau|ex
family|fam-i-ly|0|ˈfæməli|gia đình|ex
favorite|fa-vor-ite|0|ˈfeɪvərɪt|yêu thích|ex
beautiful|beau-ti-ful|0|ˈbjuːtɪfl|đẹp|keep
interview|in-ter-view|0|ˈɪntərvjuː|buổi phỏng vấn|ex
literature|lit-er-a-ture|0|ˈlɪtərətʃər|văn học|ex
salary|sal-a-ry|0|ˈsæləri|tiền lương|ex
police|po-lice|1|pəˈliːs|cảnh sát|ex2
machine|ma-chine|1|məˈʃiːn|máy móc|ex2
dessert|des-sert|1|dɪˈzɜːrt|món tráng miệng|ex2
design|de-sign|1|dɪˈzaɪn|thiết kế|pre
result|re-sult|1|rɪˈzʌlt|kết quả|pre
report|re-port|1|rɪˈpɔːrt|báo cáo|pre
advice|ad-vice|1|ædˈvaɪs|lời khuyên|ex2
belief|be-lief|1|bɪˈliːf|niềm tin|ex2
mistake|mis-take|1|mɪˈsteɪk|lỗi|pre
relax|re-lax|1|rɪˈlæks|thư giãn|v2
decide|de-cide|1|dɪˈsaɪd|quyết định|v2
prefer|pre-fer|1|prɪˈfɜːr|thích hơn|v2
explain|ex-plain|1|ɪkˈspleɪn|giải thích|v2
enjoy|en-joy|1|ɪnˈdʒɔɪ|thích thú|v2
offer|of-fer|0|ˈɔːfər|đề nghị|v2x
answer|an-swer|0|ˈænsər|trả lời|v2x
listen|lis-ten|0|ˈlɪsən|lắng nghe|v2x
visit|vis-it|0|ˈvɪzɪt|thăm|v2x
happen|hap-pen|0|ˈhæpən|xảy ra|v2x
borrow|bor-row|0|ˈbɑːroʊ|mượn|v2x
follow|fol-low|0|ˈfɑːloʊ|đi theo|v2x
travel|trav-el|0|ˈtrævəl|du lịch|v2x
enter|en-ter|0|ˈentər|đi vào|v2x
office|of-fice|0|ˈɔːfɪs|văn phòng|n2
problem|prob-lem|0|ˈprɑːbləm|vấn đề|n2
market|mar-ket|0|ˈmɑːrkɪt|chợ, thị trường|n2
service|ser-vice|0|ˈsɜːrvɪs|dịch vụ|n2
budget|bud-get|0|ˈbʌdʒɪt|ngân sách|n2
common|com-mon|0|ˈkɑːmən|phổ biến|n2
famous|fa-mous|0|ˈfeɪməs|nổi tiếng|n2
central|cen-tral|0|ˈsentrəl|trung tâm|n2`;
const ITEMS=D.split("\n").map(l=>{ const [w,s,i,p,m,r]=l.split("|"); return {w,s:s.split("-"),i:+i,p,m,r}; });
window.__stressWords=ITEMS.map(x=>x.w);
function css(){
  if(document.getElementById("ws-style")) return;
  const s=document.createElement("style"); s.id="ws-style";
  s.textContent=`.ws-chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:14px 0 4px}
.ws-chip{min-width:56px;min-height:56px;max-width:100%;padding:8px 12px;font:inherit;font-size:clamp(18px,5.4vw,24px);font-weight:700;border-radius:var(--r-lg);border:1px solid var(--stroke);background:var(--surface-hi);color:var(--ink);cursor:pointer;overflow-wrap:anywhere}
.ws-chip:active{transform:scale(.96)}
.ws-chip.good{background:color-mix(in oklab,var(--good) 35%,var(--surface-hi))}
.ws-chip.bad{background:color-mix(in oklab,var(--bad) 30%,var(--surface-hi))}
.ws-chip:disabled{cursor:default;color:var(--ink)}
.ws-miss{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 0;border-top:1px solid var(--stroke);text-align:left}
.ws-miss span{min-width:0;overflow-wrap:anywhere}
.ws-miss small{display:block;color:var(--ink3)}`;
  document.head.appendChild(s);
}
const fmt=(it,up)=>it.s.map((x,k)=>k===it.i&&up?x.toUpperCase():x).join("-");
route(/^\/stress$/, ()=>{
  css(); const v=view(), best=A.state.flags.stressBest||0;
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<section class="glass gm-end">${Fun.mascot("happy",110,"float")}
  <h1 class="display">Trọng âm từ</h1><p>Mỗi từ có một âm tiết được nhấn mạnh hơn. Chạm vào âm tiết bạn nghĩ là được nhấn. ${N} từ mỗi lượt, có thể bấm 🔊 để nghe trước.</p>
  <p>Kỷ lục: ${best}/${N}</p><div class="gm-row"><button class="btn primary" id="wsGo">Bắt đầu</button></div></section>`;
  $("#wsGo",v).onclick=()=>play(v);
});
function play(v){
  css();
  const list=A.shuffle(ITEMS.slice()).slice(0,N); let r=0, score=0, locked=false; const missed=[];
  function round(){
    const it=list[r]; locked=false;
    v.innerHTML=`${A.backLink("/stress","Thoát")}<div class="gm-top"><div class="gm-stat"><small>Từ</small><span>${r+1}/${N}</span></div>
    <div class="gm-stat" style="text-align:right"><small>Điểm</small><span>${score}</span></div></div>
    <div class="gm-bar"><i style="transform:scaleX(${1-r/N})"></i></div>
    <section class="glass gm-end" style="margin-top:12px">${Fun.mascot("think",90,"float")}<p>Âm tiết nào được nhấn mạnh nhất?</p>
    <div class="ws-chips">${it.s.map((x,k)=>`<button class="ws-chip" data-k="${k}">${esc(x)}</button>`).join("")}</div>
    <div class="gm-row"><button class="btn ghost" id="wsHear">🔊 Nghe trước</button></div></section><div id="wsFb"></div>`;
    $("#wsHear",v).onclick=()=>Speech.speak(it.w);
    $$(".ws-chip",v).forEach(b=>b.onclick=()=>{
      if(locked) return; locked=true;
      const k=+b.dataset.k, ok=k===it.i;
      if(ok){ score++; Fun.sfx&&Fun.sfx("right"); } else { missed.push(it); Fun.sfx&&Fun.sfx("wrong"); }
      $$(".ws-chip",v).forEach(x=>{ const j=+x.dataset.k; x.disabled=true; if(j===it.i){ x.classList.add("good"); x.textContent=it.s[j].toUpperCase(); } else if(j===k) x.classList.add("bad"); });
      $("#wsFb",v).innerHTML=`<div class="st-fb"><b>${ok?"Đúng rồi!":"Chưa đúng."}</b> ${esc(fmt(it,true))} ${esc("/"+it.p+"/")}<br>${esc(it.w)}: ${esc(it.m)}<br>${esc(R[it.r])}</div>
      <div class="gm-row"><button class="btn primary" id="wsNext">${r+1<N?"Tiếp":"Xem kết quả"}</button></div>`;
      $("#wsNext",v).onclick=()=>{ r++; r<N?round():end(); };
      A.later(()=>Speech.speak(it.w),250);
    });
    A.later(()=>Speech.speak(it.w),350);
  }
  function end(){
    const f=A.state.flags, prev=f.stressBest||0, nb=score>prev; if(nb) f.stressBest=score;
    const xp=5+score; A.addXP(xp); A.save(); Fun.sfx&&Fun.sfx("level"); if(nb&&score>0) A.confetti&&A.confetti();
    v.innerHTML=`${A.backLink("/stress","Chọn lại")}<section class="glass gm-end">${Fun.mascot(score>=12?"cheer":score>=7?"happy":"think",110,"float")}
    <div class="big">${score}/${N}</div><p>${nb&&score>0?"Kỷ lục mới!":"Kỷ lục: "+Math.max(prev,score)+"/"+N}</p><p>+${xp} XP</p>
    ${missed.length?`<div style="margin-top:10px"><p><b>Từ cần ôn</b></p>${missed.map((m,k)=>`<div class="ws-miss"><span><b>${esc(fmt(m,true))}</b> /${esc(m.p)}/<small>${esc(m.m)}</small></span><button class="btn ghost" data-k="${k}" aria-label="Nghe ${esc(m.w)}">🔊</button></div>`).join("")}</div>`:`<p>Không sai từ nào!</p>`}
    <div class="gm-row"><button class="btn primary" id="gmAgain">Chơi lại</button><a class="btn ghost" href="#/train">Xong</a></div></section>`;
    $$(".ws-miss button",v).forEach(b=>b.onclick=()=>Speech.speak(missed[+b.dataset.k].w));
    $("#gmAgain").onclick=()=>play(v);
  }
  round();
}
})();
