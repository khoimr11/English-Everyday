/* Cacao English — Từ vựng theo ngành: 4 bộ (thương mại điện tử, Amazon, máy ảnh, nội thất) */
(function(){
const A = window.App; if (!A) return;
const {route,view,$,$$,esc} = A;
const shuffle = A.shuffle || (a=>{ a=a.slice(); for (let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; });
if (!document.querySelector('link[href*="css/drill.css"]')){ const l=document.createElement("link"); l.rel="stylesheet"; l.href="css/drill.css"; document.head.appendChild(l); }
if (!document.getElementById("vi-style")){
  const s=document.createElement("style"); s.id="vi-style";
  s.textContent=`
.vi-top{display:grid;grid-template-columns:1fr;gap:8px;margin:14px 0}
.vi-top .btn{width:100%}
.vi-row{border:1px solid var(--stroke);background:var(--surface-hi);border-radius:var(--r-md);padding:10px 12px;margin-bottom:8px;cursor:pointer;min-width:0}
.vi-main{display:flex;align-items:center;gap:10px}
.vi-t{flex:1;min-width:0}
.vi-t b{display:block;font-size:16px;overflow-wrap:anywhere}
.vi-t i{font-style:normal;font-size:12.5px;color:var(--ink3)}
.vi-t span{display:block;font-size:14px;color:var(--ink2);overflow-wrap:anywhere}
.vi-ex{display:none;align-items:center;gap:10px;margin-top:10px;padding-top:10px;border-top:1px dashed var(--stroke);font-size:14px;line-height:1.4;color:var(--ink)}
.vi-ex span{flex:1;min-width:0;overflow-wrap:anywhere}
.vi-row.open .vi-ex{display:flex}
.vi-row.open{border-color:var(--accent)}
.vi-say{flex:0 0 auto;width:40px;height:40px;border-radius:50%;border:1px solid var(--stroke);background:var(--surface);color:var(--ink);cursor:pointer;font-size:16px;line-height:1}
[data-theme="dark"] .vi-row{background:rgba(255,255,255,.05)}
[data-theme="dark"] .vi-say{background:rgba(255,255,255,.08)}
.vi-q .dr-word,.vi-q .dr-vi{overflow-wrap:anywhere}
.vi-ans{font-size:13.5px;margin-top:10px;color:var(--ink2)}
.vi-pad{padding-bottom:110px}
`;
  document.head.appendChild(s);
}
const N=10, TITLE="Từ vựng theo ngành";
const parse=t=>t.trim().split("\n").map(l=>l.split("|")).map(x=>({en:x[0],ipa:x[1],vi:x[2],ex:x[3]}));
const PACKS={
ecom:{e:"🛍️",name:"Thương mại điện tử",sub:"Shopee, TikTok Shop",d:parse(`
flash sale|/ˈflæʃ seɪl/|đợt giảm giá chớp nhoáng|Our flash sale starts at noon and ends in two hours.
voucher|/ˈvaʊtʃər/|mã giảm giá|Customers can apply this voucher at checkout to save ten percent.
conversion rate|/kənˈvɝːʒən reɪt/|tỷ lệ chuyển đổi|Better photos raised our conversion rate from two to three percent.
add to cart|/æd tu kɑːrt/|thêm vào giỏ hàng|Many shoppers add to cart but leave before they pay.
checkout|/ˈtʃekaʊt/|thanh toán|A simpler checkout means fewer customers abandon their orders at the last step.
out of stock|/aʊt əv stɑːk/|hết hàng|The black camera bag is out of stock until next month.
restock|/riːˈstɑːk/|nhập thêm hàng|We will restock the best sellers before the holiday season begins.
bundle|/ˈbʌndl/|combo, gói sản phẩm|We sell the camera and the memory card as a bundle.
livestream|/ˈlaɪvstriːm/|phát trực tiếp|Our livestream last night brought in more than two hundred new orders.
affiliate|/əˈfɪliət/|đối tác tiếp thị liên kết|Each affiliate earns a commission when a buyer uses their link.
return rate|/rɪˈtɝːn reɪt/|tỷ lệ hoàn trả|Our return rate dropped after we added clearer size charts.
SKU|/ˌes keɪ ˈjuː/|mã hàng tồn kho|Every product variant needs its own SKU so we can track stock.
listing|/ˈlɪstɪŋ/|trang sản phẩm đăng bán|Please update the listing with new photos and a better title.
campaign|/kæmˈpeɪn/|chiến dịch|The campaign runs for seven days and targets first-time buyers.
GMV|/ˌdʒiː em ˈviː/|tổng giá trị hàng hóa bán ra|Our monthly GMV grew twenty percent compared with last month.
traffic|/ˈtræfɪk/|lượng truy cập|Most of our traffic comes from short videos and live sessions.
CTR|/ˌsiː tiː ˈɑːr/|tỷ lệ nhấp chuột|A bright main image helped us increase the CTR this week.
shipping fee|/ˈʃɪpɪŋ fiː/|phí vận chuyển|Orders above fifty dollars qualify for a reduced shipping fee.
COD|/ˌsiː oʊ ˈdiː/|thanh toán khi nhận hàng|Many customers prefer COD because they want to inspect the parcel first.
seller center|/ˈselər ˈsentər/|trang quản lý người bán|Log in to the seller center to check your new orders.
discount|/ˈdɪskaʊnt/|giảm giá|We offer a small discount to customers who buy two items.
free shipping|/friː ˈʃɪpɪŋ/|miễn phí vận chuyển|Free shipping applies to every order over five hundred thousand dong.
product description|/ˈprɑːdʌkt dɪˈskrɪpʃn/|mô tả sản phẩm|A clear product description answers questions before buyers have to ask.
customer review|/ˈkʌstəmər rɪˈvjuː/|đánh giá của khách hàng|Every customer review helps new buyers decide whether to trust us.
best seller|/ˌbest ˈselər/|sản phẩm bán chạy|This lens is our best seller in the camera category.
order|/ˈɔːrdər/|đơn hàng|Please confirm each order before the courier arrives this afternoon.
refund|/ˈriːfʌnd/|hoàn tiền|We issued a full refund after the buyer returned the damaged item.
courier|/ˈkɝːiər/|đơn vị giao hàng|The courier picks up all parcels from our warehouse at four.
tracking number|/ˈtrækɪŋ ˈnʌmbər/|mã vận đơn|Send the tracking number to the buyer as soon as possible.
fulfillment|/fʊlˈfɪlmənt/|xử lý và giao đơn hàng|Fast fulfillment keeps our shop rating high during busy sales.
inventory|/ˈɪnvəntɔːri/|hàng tồn kho|We count our inventory every Friday to avoid selling missing items.
pre-order|/priː ˈɔːrdər/|đặt hàng trước|Customers can place a pre-order now and receive the camera next month.
promotion|/prəˈmoʊʃn/|chương trình khuyến mãi|The promotion gives buyers a free gift when they spend enough.
shop rating|/ʃɑːp ˈreɪtɪŋ/|điểm đánh giá gian hàng|Late shipping can quickly lower your shop rating on the platform.
chat response rate|/tʃæt rɪˈspɑːns reɪt/|tỷ lệ phản hồi tin nhắn|Replying within minutes improves our chat response rate and builds trust.
cancellation|/ˌkænsəˈleɪʃn/|hủy đơn|A high cancellation rate can hurt our visibility in search results.
product video|/ˈprɑːdʌkt ˈvɪdioʊ/|video sản phẩm|A short product video shows buyers how the item really works.
influencer|/ˈɪnfluənsər/|người có sức ảnh hưởng|We invited an influencer to review the new camera on her channel.
ad budget|/æd ˈbʌdʒɪt/|ngân sách quảng cáo|Please do not exceed the daily ad budget during the campaign.
`)},
amazon:{e:"📦",name:"Bán hàng Amazon",sub:"Thị trường Mỹ",d:parse(`
ASIN|/ˈeɪsɪn/|mã định danh sản phẩm Amazon|Each product page on Amazon has a unique ten-character ASIN.
FBA|/ˌef biː ˈeɪ/|Amazon xử lý kho và giao hàng|We use FBA so Amazon can store, pack, and ship our orders.
FBM|/ˌef biː ˈem/|người bán tự giao hàng|With FBM, our own warehouse packs and ships every customer order.
Buy Box|/ˈbaɪ bɑːks/|ô mua hàng chính|Winning the Buy Box usually leads to most of a product's sales.
PPC|/ˌpiː piː ˈsiː/|quảng cáo trả tiền theo lượt nhấp|We pay for PPC only when a shopper clicks on our ad.
ACoS|/ˈeɪkɑːs/|tỷ lệ chi phí quảng cáo trên doanh thu|Our ACoS fell to twenty percent after we removed weak keywords.
sponsored ads|/ˈspɑːnsərd ædz/|quảng cáo được tài trợ|Sponsored ads place our product at the top of search results.
A+ content|/eɪ plʌs ˈkɑːntent/|nội dung nâng cao|We added A+ content with comparison charts and lifestyle images.
listing optimization|/ˈlɪstɪŋ ˌɑːptəməˈzeɪʃn/|tối ưu trang sản phẩm|Listing optimization helped our vanity rank higher for important search terms.
keyword|/ˈkiːwɝːd/|từ khóa|Put the most important keyword near the beginning of the title.
best seller rank|/ˌbest ˈselər ræŋk/|thứ hạng bán chạy|Our best seller rank improved after the weekend promotion.
review|/rɪˈvjuː/|đánh giá|One negative review mentioned that the packaging was damaged on arrival.
rating|/ˈreɪtɪŋ/|điểm đánh giá sao|Our product rating is 4.6 stars from over three hundred buyers.
inventory|/ˈɪnvəntɔːri/|hàng tồn kho|Check your inventory levels before Amazon charges extra storage fees.
fulfillment center|/fʊlˈfɪlmənt ˈsentər/|trung tâm xử lý đơn hàng|Our shipment arrived at the fulfillment center in Nevada on Monday.
chargeback|/ˈtʃɑːrdʒbæk/|yêu cầu hoàn tiền qua ngân hàng|The buyer filed a chargeback because the item never arrived.
account health|/əˈkaʊnt helθ/|tình trạng tài khoản|Please check your account health every day to avoid sudden suspensions.
brand registry|/brænd ˈredʒɪstri/|đăng ký thương hiệu|Brand registry gives us more control over our product pages.
variation|/ˌveriˈeɪʃn/|biến thể sản phẩm|Each color of the vanity is a separate variation under one listing.
bullet points|/ˈbʊlɪt pɔɪnts/|các gạch đầu dòng nổi bật|Use the bullet points to highlight size, material, and easy installation.
seller central|/ˈselər ˈsentrəl/|trang quản lý người bán Amazon|You can download the monthly sales report from Seller Central.
storage fee|/ˈstɔːrɪdʒ fiː/|phí lưu kho|Old stock triggers a higher storage fee in the fourth quarter.
referral fee|/rɪˈfɝːəl fiː/|phí hoa hồng bán hàng|Amazon takes a referral fee of fifteen percent on each sale.
stranded inventory|/ˈstrændɪd ˈɪnvəntɔːri/|hàng bị kẹt, không thể bán|We fixed the listing error to release our stranded inventory.
suppressed listing|/səˈprest ˈlɪstɪŋ/|trang sản phẩm bị ẩn|A missing image caused the suppressed listing to disappear from search.
product detail page|/ˈprɑːdʌkt ˈdiːteɪl peɪdʒ/|trang chi tiết sản phẩm|Shoppers decide quickly on the product detail page, so images matter.
Prime|/praɪm/|chương trình hội viên Prime|Prime members expect fast delivery and free shipping on eligible items.
Lightning Deal|/ˈlaɪtnɪŋ diːl/|ưu đãi chớp nhoáng|Our Lightning Deal sold out of the stock in three hours.
coupon|/ˈkuːpɑːn/|phiếu giảm giá|Adding a coupon badge makes our listing stand out in search.
return policy|/rɪˈtɝːn ˈpɑːləsi/|chính sách đổi trả|Amazon's return policy allows buyers to send items back within thirty days.
order defect rate|/ˈɔːrdər ˈdiːfekt reɪt/|tỷ lệ đơn hàng lỗi|Keep your order defect rate under one percent to stay safe.
late shipment rate|/leɪt ˈʃɪpmənt reɪt/|tỷ lệ giao hàng trễ|A high late shipment rate can put your account at risk.
inbound shipment|/ˈɪnbaʊnd ˈʃɪpmənt/|lô hàng nhập kho Amazon|Please create the inbound shipment before booking the truck for pickup.
barcode|/ˈbɑːrkoʊd/|mã vạch|Every unit needs a scannable barcode before it ships to Amazon.
dimensions|/dɪˈmenʃnz/|kích thước|Wrong dimensions in the listing can cause higher fulfillment fees later.
main image|/meɪn ˈɪmɪdʒ/|ảnh chính|The main image must have a plain white background to follow the rules.
search term|/sɝːtʃ tɝːm/|cụm từ khách tìm kiếm|We found a useful search term in the advertising report.
impressions|/ɪmˈpreʃnz/|lượt hiển thị|The ad received many impressions but only a few clicks last week.
sales rank|/seɪlz ræŋk/|thứ hạng doanh số|Our sales rank moves up quickly whenever we run a coupon.
seller feedback|/ˈselər ˈfiːdbæk/|phản hồi về người bán|Please answer every buyer message to protect your seller feedback score.
`)},
camera:{e:"📷",name:"Máy ảnh và nhiếp ảnh",sub:"Nikon, ống kính, phụ kiện",d:parse(`
mirrorless|/ˈmɪrərləs/|máy ảnh không gương lật|This mirrorless camera is lighter than my old DSLR.
lens|/lenz/|ống kính|This lens is sharp, light, and perfect for everyday portraits.
aperture|/ˈæpɚtʃɚ/|khẩu độ|A wide aperture blurs the background and lets in more light.
shutter speed|/ˈʃʌtɚ spiːd/|tốc độ màn trập|Use a fast shutter speed to freeze the runner's movement.
ISO|/ˈaɪsoʊ/|độ nhạy sáng ISO|Raise the ISO when you shoot indoors without a flash.
focal length|/ˈfoʊkl leŋθ/|tiêu cự|A longer focal length brings distant birds much closer to you.
autofocus|/ˈɔːtoʊˌfoʊkəs/|lấy nét tự động|The autofocus tracks moving faces quickly, even in low light.
sensor|/ˈsensɚ/|cảm biến|A bigger sensor usually gives cleaner images in dark places.
full-frame|/ˌfʊl ˈfreɪm/|cảm biến full-frame|Many professionals choose a full-frame camera for its excellent image quality.
image stabilization|/ˈɪmɪdʒ ˌsteɪbələˈzeɪʃn/|chống rung|Image stabilization helps you take sharp photos without a tripod.
tripod|/ˈtraɪpɑːd/|chân máy|Please set up the tripod before the sunrise photo session.
exposure|/ɪkˈspoʊʒɚ/|độ phơi sáng|The photo has too much exposure, so the sky looks white.
white balance|/ˈwaɪt ˈbæləns/|cân bằng trắng|Adjust the white balance so the skin tones look natural.
warranty|/ˈwɔːrənti/|bảo hành|The camera comes with a two-year warranty from the official distributor.
firmware|/ˈfɝːmwer/|phần mềm nội bộ của máy|Update the firmware to fix the autofocus problem in video mode.
battery grip|/ˈbætəri ɡrɪp/|tay cầm pin|A battery grip doubles the battery life during long events.
viewfinder|/ˈvjuːfaɪndɚ/|kính ngắm|I prefer the electronic viewfinder when the sun is very bright.
memory card|/ˈmeməri kɑːrd/|thẻ nhớ|Please format the memory card before you start shooting tomorrow.
flash|/flæʃ/|đèn flash|Turn on the flash if the room is too dark.
zoom lens|/zuːm lenz/|ống kính zoom|A zoom lens lets you change framing without moving your feet.
prime lens|/praɪm lenz/|ống kính tiêu cự cố định|A prime lens is usually sharper and lighter than a zoom lens.
depth of field|/depθ əv fiːld/|độ sâu trường ảnh|A shallow depth of field makes the subject stand out clearly.
resolution|/ˌrezəˈluːʃn/|độ phân giải|Higher resolution lets you crop the photo without losing much detail.
megapixel|/ˈmeɡəˌpɪksl/|megapixel, triệu điểm ảnh|This camera has forty-five megapixels, which is great for large prints.
burst mode|/bɝːst moʊd/|chế độ chụp liên tiếp|Use burst mode to capture the exact moment the bird takes off.
frame rate|/freɪm reɪt/|tốc độ khung hình|Choose a higher frame rate if you want smooth slow-motion video.
4K video|/ˌfɔːr ˈkeɪ ˈvɪdioʊ/|video 4K|This camera records 4K video for up to an hour.
RAW|/rɔː/|định dạng ảnh RAW|Shoot in RAW if you plan to edit the colors later.
JPEG|/ˈdʒeɪpeɡ/|định dạng ảnh JPEG|JPEG files are smaller, so they are easier to share online.
lens hood|/lenz hʊd/|loa che nắng|A lens hood reduces glare when you shoot toward the sun.
filter|/ˈfɪltɚ/|kính lọc|A polarizing filter makes the sky look deeper and bluer.
camera strap|/ˈkæmərə stræp/|dây đeo máy ảnh|Check the camera strap before you carry the body on a hike.
camera bag|/ˈkæmərə bæɡ/|túi máy ảnh|My camera bag holds two lenses, a flash, and spare batteries.
lens mount|/lenz maʊnt/|ngàm ống kính|You need an adapter to fit this old lens on that mount.
dynamic range|/daɪˈnæmɪk reɪndʒ/|dải tương phản động|Good dynamic range keeps details in both the shadows and bright areas.
bokeh|/ˈboʊkeɪ/|hiệu ứng mờ hậu cảnh|This portrait lens creates a smooth, creamy bokeh behind the subject.
manual mode|/ˈmænjuəl moʊd/|chế độ chỉnh tay|Switch to manual mode if you want full control of exposure.
metering|/ˈmiːtɚɪŋ/|đo sáng|Spot metering works well when your subject is much darker than the background.
histogram|/ˈhɪstəɡræm/|biểu đồ histogram|Check the histogram to see whether the photo is too dark.
tele converter|/ˈteli kənˈvɝːtɚ/|bộ nhân tiêu cự|A tele converter extends the reach of your long lens.
cleaning kit|/ˈkliːnɪŋ kɪt/|bộ vệ sinh máy ảnh|Use a cleaning kit to remove dust from the lens safely.
`)},
furniture:{e:"🛁",name:"Nội thất và gia đình",sub:"Tủ lavabo, phụ kiện, lắp ráp",d:parse(`
vanity|/ˈvænəti/|tủ lavabo|The white vanity gives our small bathroom plenty of storage space.
assembly|/əˈsembli/|lắp ráp|Assembly takes about thirty minutes and needs only a screwdriver.
hardware|/ˈhɑːrdwer/|phụ kiện kim loại, ốc vít|All the hardware is packed in a small bag inside.
veneer|/vəˈnɪr/|lớp gỗ dán mặt|The oak veneer gives the cabinet a warm, natural look.
solid wood|/ˌsɑːləd ˈwʊd/|gỗ nguyên khối|This table is made of solid wood, so it is very durable.
finish|/ˈfɪnɪʃ/|lớp hoàn thiện bề mặt|We offer a matte finish that hides fingerprints and small scratches.
drawer|/drɔːr/|ngăn kéo|The soft-close drawer opens smoothly and holds a lot of towels.
cabinet|/ˈkæbɪnət/|tủ|Install the cabinet against the wall before you set the countertop.
dimensions|/dɪˈmenʃnz/|kích thước|Please check the dimensions before you order the vanity for your bathroom.
weight capacity|/weɪt kəˈpæsəti/|tải trọng tối đa|The shelf has a weight capacity of fifty pounds.
flat-pack|/ˈflæt pæk/|đóng gói phẳng|Flat-pack furniture is cheaper to ship and easy to carry upstairs.
upholstery|/ʌpˈhoʊlstəri/|lớp bọc nệm|The upholstery is soft, stain resistant, and easy to clean.
countertop|/ˈkaʊntɚtɑːp/|mặt bàn, mặt đá|The marble countertop looks elegant but needs regular sealing.
sink|/sɪŋk/|bồn rửa|The ceramic sink is easy to clean and resists stains.
faucet|/ˈfɔːsət/|vòi nước|Choose a faucet that matches the color of your cabinet handles.
mirror|/ˈmɪrɚ/|gương|A large mirror makes a small bathroom feel brighter and more open.
handle|/ˈhændl/|tay nắm|The brass handle adds a classic touch to the plain white door.
hinge|/hɪndʒ/|bản lề|The soft-close hinge prevents the door from slamming shut.
shelf|/ʃelf/|kệ, tầng kệ|The middle shelf can be moved to fit taller bottles.
plywood|/ˈplaɪwʊd/|gỗ dán|We use waterproof plywood for the back panel of every cabinet.
MDF|/ˌem diː ˈef/|ván sợi mật độ trung bình|MDF is smooth and stable, so it is great for painted doors.
moisture resistant|/ˈmɔɪstʃɚ rɪˈzɪstənt/|chống ẩm|Bathroom furniture must be moisture resistant to last for many years.
waterproof|/ˈwɔːtɚpruːf/|chống nước|The waterproof coating protects the wood from splashes and steam.
scratch resistant|/skrætʃ rɪˈzɪstənt/|chống trầy xước|This scratch resistant surface still looks new after a year of use.
wall-mounted|/ˈwɔːl ˌmaʊntɪd/|treo tường|A wall-mounted vanity leaves more floor space for cleaning.
freestanding|/ˈfriːˌstændɪŋ/|đứng độc lập|The freestanding cabinet can be placed anywhere in the room.
double sink|/ˈdʌbl sɪŋk/|bồn rửa đôi|A double sink is ideal for couples who share one bathroom.
single sink|/ˈsɪŋɡl sɪŋk/|bồn rửa đơn|A single sink fits comfortably in a narrow powder room.
backsplash|/ˈbæksplæʃ/|tấm chắn nước phía sau|The backsplash protects the wall from water behind the sink.
soft-close|/ˌsɔːft ˈkloʊz/|đóng êm|The soft-close hinges make the doors close quietly every time.
cushion|/ˈkʊʃn/|đệm ngồi|Replace the cushion if it feels flat or uncomfortable.
frame|/freɪm/|khung|The steel frame keeps the sofa strong and stable for years.
leg|/leɡ/|chân bàn, chân ghế|Screw each leg into the base until it feels tight.
bracket|/ˈbrækɪt/|giá đỡ, ke góc|Use the metal bracket to attach the cabinet securely to the wall.
anchor|/ˈæŋkɚ/|chốt cố định vào tường|Always use a wall anchor to keep tall furniture from tipping over.
installation|/ˌɪnstəˈleɪʃn/|lắp đặt|Professional installation is available for an extra fee in most cities.
user manual|/ˈjuːzɚ ˈmænjuəl/|hướng dẫn sử dụng|Follow the user manual carefully before you tighten the final screws.
packaging|/ˈpækɪdʒɪŋ/|bao bì đóng gói|Strong packaging protects the glass mirror during long-distance shipping.
damaged|/ˈdæmɪdʒd/|bị hư hỏng|Please send a photo if your item arrives damaged.
replacement part|/rɪˈpleɪsmənt pɑːrt/|phụ tùng thay thế|We will send a replacement part free of charge within a week.
`)}
};
const KEYS=Object.keys(PACKS);
const canHear=()=>true;
const best=k=>((A.state.flags.industry||{})[k]);
const say=t=>{ try{ Speech.speak(t); }catch(e){} };

route(/^\/industry$/, ()=>{
  const v=view();
  v.innerHTML=`${A.backLink("/train","Luyện tập")}<div class="eyebrow">Từ vựng chuyên ngành</div><h1 class="display">${TITLE}</h1><p class="sub">Bốn bộ từ dùng thật trong công việc: bán hàng online, Amazon, máy ảnh và nội thất. Chạm vào một bộ để học và luyện.</p>
    <div class="dr-list vi-pad">${KEYS.map(k=>{ const p=PACKS[k],b=best(k); return `<a class="dr-row" href="#/industry/${k}"><span class="e">${p.e}</span><span class="t"><b>${esc(p.name)}</b><span>${esc(p.sub)} · ${p.d.length} từ</span></span><span class="dr-best ${b==null?"none":""}">${b==null?"Chưa làm":"Tốt nhất "+b+"/"+N}</span></a>`; }).join("")}</div>`;
});

route(/^\/industry\/(ecom|amazon|camera|furniture)$/, k=>{
  const v=view(), p=PACKS[k];
  v.innerHTML=`${A.backLink("/industry",TITLE)}<div class="eyebrow">${p.e} ${esc(p.sub)}</div><h1 class="display">${esc(p.name)}</h1><p class="sub">${p.d.length} từ. Chạm vào từng dòng để xem câu ví dụ.</p>
    <div class="vi-top"><button class="btn primary" id="viQuiz">Luyện 10 câu</button><button class="btn" id="viAdd">Thêm cả bộ vào ôn tập</button></div>
    <div class="vi-list vi-pad">${p.d.map((x,i)=>`<div class="vi-row" data-i="${i}"><div class="vi-main"><div class="vi-t"><b>${esc(x.en)}</b><i>${esc(x.ipa)}</i><span>${esc(x.vi)}</span></div><button class="vi-say" data-say="${esc(x.en)}" aria-label="Nghe từ">🔊</button></div><div class="vi-ex"><span>${esc(x.ex)}</span><button class="vi-say" data-say="${esc(x.ex)}" aria-label="Nghe câu">🔊</button></div></div>`).join("")}</div>`;
  $$(".vi-row",v).forEach(r=>r.onclick=e=>{ if(e.target.closest("[data-say]")) return; r.classList.toggle("open"); });
  $("#viQuiz",v).onclick=()=>quiz(k);
  $("#viAdd",v).onclick=()=>{ let n=0; p.d.forEach(x=>{ if(A.SRS.add(x.en,"Ngành",false)) n++; }); A.save(); A.toast(n?`Đã thêm ${n} từ vào ôn tập`:"Các từ này đã có sẵn trong ôn tập"); };
});

function build(d){
  const pool=shuffle(d).slice(0,N);
  return pool.map((x,i)=>{
    const m=i%2?"vi2en":"en2vi";
    const others=shuffle(d.filter(o=>o.en!==x.en&&o.vi!==x.vi&&o.en.toLowerCase()!==x.en.toLowerCase()));
    const opts=shuffle([x,...others.slice(0,3)]).map(o=>m==="en2vi"?o.vi:o.en);
    return {x,m,opts,ans:m==="en2vi"?x.vi:x.en};
  });
}
function quiz(k){
  const v=view(), p=PACKS[k], back=()=>A.backLink("/industry/"+k,p.name);
  const qs=shuffle(build(p.d)); let i=0, score=0; const missed=[];
  const q=()=>{
    const c=qs[i];
    const head=c.m==="en2vi"?`<div class="dr-mode">Từ sang nghĩa</div><div class="dr-word">${esc(c.x.en)}</div>`:`<div class="dr-mode">Nghĩa sang từ</div><div class="dr-vi">${esc(c.x.vi)}</div>`;
    v.innerHTML=`${back()}<div class="dr-top"><div class="dr-bar"><i style="width:${i/N*100}%"></i></div><div class="dr-n">${i+1}/${qs.length}</div></div>
      <div class="dr-q vi-q">${head}<div class="vi-ans" id="viAns"></div></div><div class="dr-opts">${c.opts.map(o=>`<button class="opt" data-o="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
    requestAnimationFrame(()=>{ const b=$(".dr-bar i",v); if(b) b.style.width=(i/N*100)+"%"; });
    $$(".opt",v).forEach(b=>b.onclick=()=>{
      const ok=b.dataset.o===c.ans; $$(".opt",v).forEach(o=>{ o.disabled=true; if(o.dataset.o===c.ans) o.classList.add("right"); });
      if(ok) score++; else { b.classList.add("wrong"); missed.push(c.x); $("#viAns",v).innerHTML=`Đáp án: <b>${esc(c.ans)}</b>`; }
      try{ Fun.sfx(ok?"right":"wrong"); }catch(e){}
      say(c.x.en);
      A.later(()=>{ i++; i<qs.length?q():end(); }, ok?900:1700);
    });
  };
  const end=()=>{
    const f=A.state.flags; f.industry=f.industry||{}; const prev=f.industry[k]; const isBest=prev==null||score>prev; if(isBest) f.industry[k]=score;
    A.addXP(5+score); A.save();
    if(score>=8){ try{ A.confetti(); Fun.sfx("level"); }catch(e){} }
    const msg=score===qs.length?"Trọn điểm, quá đỉnh!":score>=8?"Rất tốt!":score>=5?"Khá ổn, thêm một lượt nữa nhé.":"Chưa chắc lắm, ôn lại các từ bên dưới nhé.";
    v.innerHTML=`${back()}<div class="dr-end"><div class="dr-big">${score>=8?"🎉":score>=5?"👍":"💪"}</div><div class="dr-score">${score}/${qs.length}</div><p class="sub">${msg}${isBest&&prev!=null?" Kỷ lục mới của bộ này.":""}</p><p class="muted small">+${5+score} XP</p>
      ${missed.length?`<h3 style="text-align:left;margin:18px 0 0">Từ cần ôn (${missed.length})</h3><div class="dr-miss">${missed.map(m=>`<div><b>${esc(m.en)}</b><span>${esc(m.vi)}</span></div>`).join("")}</div>`:`<p class="muted">Không sai từ nào.</p>`}
      <div class="dr-acts">${missed.length?`<button class="btn primary" id="viMiss">Thêm từ sai vào ôn tập</button>`:""}<button class="btn" id="viAgain">Làm lại bộ này</button><a class="btn" href="#/industry">Chọn bộ khác</a></div></div>`;
    const add=$("#viMiss",v); if(add) add.onclick=()=>{ let n=0; missed.forEach(m=>{ if(A.SRS.add(m.en,"Ngành",false)) n++; }); A.save(); add.disabled=true; add.textContent=n?`Đã thêm ${n} từ`:"Các từ này đã có trong ôn tập"; A.toast(n?`Đã thêm ${n} từ vào ôn tập`:"Các từ này đã có sẵn"); };
    $("#viAgain",v).onclick=()=>quiz(k);
  };
  q();
}
window.VocabIndustry={packs:PACKS};
})();
