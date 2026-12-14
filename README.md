# Cacao English

Web app học tiếng Anh giao tiếp theo lộ trình 12 tháng, đủ 4 kỹ năng, kèm từ vựng chuyên ngành bạn tự chọn.

**Mở app:** https://khoimr11.github.io/English-Everyday/

## Tính năng
| Nhóm | Nội dung |
| --- | --- |
| Hành trình "Cacao đi London" | 16 điểm đến qua 6 quốc gia (Việt Nam, Nhật Bản 7 điểm, Singapore, Úc, Mỹ, Anh). Mỗi điểm có bưu thiếp lịch sử, săn từ, bạn mèo địa phương, cảnh gặp gỡ lồng tiếng và 3 thử thách phụ (nghe và chọn, ghép câu, đọc to); ải cuối mỗi chương là hội thoại nói thật |
| Trailer hành trình | Video giới thiệu 40 giây trong trang Hành trình (có nhạc), kèm bản MP4 khổ dọc để đăng mạng xã hội |
| Nhà Cacao | Cho ăn món đặc sản, trang phục hiện trên linh vật, trang trí phòng, nâng cấp nhà 5 cấp, hộp quà, nhật ký tiếng Anh, mèo lạ ghé thăm hỏi câu đố |
| Kiểm tra 4 kỹ năng | Nghe, Đọc, Viết (trắc nghiệm + tự luận chấm tự động), Nói (đọc to + nói tự do); câu hỏi tự điều chỉnh độ khó; ra CEFR từng kỹ năng, biểu đồ radar, nhắc đo lại sau 14 ngày |
| Từ vựng sơ đồ tư duy | Lộ trình 12 chủ đề A1 → B2, 474 từ, mỗi chủ đề 5 nhánh; mỗi từ có loại từ (n, v, adj, adv), họ từ, phát âm, thêm vào flashcard, bài kiểm tra 10 câu |
| Kế hoạch hôm nay | Số việc theo thời gian bạn chọn (10 phút 3 việc, 20 phút 4, 30 phút 5); nội dung theo mục tiêu: công việc, du lịch, thi chứng chỉ, giao tiếp |
| Luyện tập | Gom theo kỹ năng, mỗi kỹ năng một màu: Từ vựng, Nghe (chép chính tả), Nói (19 tình huống trò chuyện với Cacao theo ngành và du lịch, 44 âm IPA, nhập vai, nói tự do), Đọc (thư viện 23 bài, bưu thiếp), Viết (9 đề có chấm điểm), Ngữ pháp (24 bài A1 → B1+) |
| Kết quả | Trang kết quả học tập, báo cáo tuần, thẻ khoe thành tích, album thẻ từ lên hạng khi nhớ lâu |
| Động lực | Lời nhắn của Cacao mỗi sáng (một câu tiếng Anh, có dịch và nghe, thưởng 5 cá), 3 nhiệm vụ mỗi ngày + rương, chuỗi ngày học có khiên, cấp độ, 32 huy hiệu, bảng xếp hạng tuần với bạn bè |
| Tài khoản | Email + mật khẩu + @username không trùng; đồng bộ nhiều thiết bị; dùng thử không cần tài khoản |

Miễn phí hoàn toàn: chấm phát âm và đọc mẫu dùng giọng nói có sẵn của trình duyệt, tài khoản dùng gói miễn phí của Supabase.

## Gửi cho bạn bè
1. Gửi link https://khoimr11.github.io/English-Everyday/ (hoặc trong app: Tôi → Mời bạn bè).
2. Nên mở bằng Chrome (Android, máy tính) hoặc Safari (iPhone) để dùng được micro.
3. Cài lên màn hình chính: Android/Chrome bấm "Cài đặt" trên thẻ ở trang Hôm nay; iPhone bấm Chia sẻ → Thêm vào MH chính.
4. Lần đầu: chọn mục tiêu và số phút mỗi ngày → tạo tài khoản (hoặc dùng thử) → làm bài kiểm tra 4 kỹ năng → bắt đầu hành trình.
5. Mỗi người tự đặt @username riêng nên trùng tên hiển thị cũng không sao; tiến độ lưu theo tài khoản, đổi máy vẫn học tiếp được.
6. Muốn giới thiệu nhanh: mở Hành trình → "Xem trailer hành trình" cho bạn xem 40 giây.

## Cấu trúc mã
```
index.html            khung trang, thanh điều hướng
css/app.css           giao diện (phông chữ hệ thống Apple, bảng màu đất, khối vữa có gradient)
js/data-units.js      24 bài học
js/data-extra.js      âm IPA, hội thoại, Fluency Lab, từ vựng TMĐT, bài kiểm tra
js/data-vocab.js      từ vựng theo ngành và chủ đề đời sống
js/data-library.js    thư viện bài đọc
js/speech.js          đọc mẫu, nhận dạng giọng nói, chấm phát âm
js/cloud.js           tài khoản và đồng bộ (Supabase)
js/config.js          khóa Supabase (để trống = chỉ lưu trên máy)
js/fun.js             linh vật, âm thanh, cấp độ, huy hiệu, lời chào, màn kết quả
js/app.js             điều hướng, trạng thái, lịch ôn tập, các màn hình
js/data-chat.js       kịch bản phòng trò chuyện
js/chat.js            phòng trò chuyện bằng giọng nói
js/data-world.js      16 điểm đến của hành trình
js/journey.js         bản đồ, điểm đến, nhà Cacao, cửa hàng
js/assess.js          bài kiểm tra 4 kỹ năng
js/hub.js, skills.js  trang Luyện tập, chép chính tả, viết, kết quả
js/data-mindmap.js    12 chủ đề từ vựng sơ đồ tư duy
js/mindmap.js         lộ trình và sơ đồ tư duy
js/extras.js          báo cáo tuần, album thẻ, lời nhắn hằng ngày
js/trailer.js         trailer hành trình
assets/               nhạc trailer
supabase/functions/coach  máy chủ AI cho trò chuyện tự do (tùy chọn)
sw.js                 dùng offline (PWA)
```
Không cần build: chỉ có HTML, CSS và JavaScript thuần. Muốn chạy thử trên máy: `python3 -m http.server`, rồi mở `http://localhost:8000`.

## Lưu ý
- Chấm phát âm chạy tốt nhất trên Chrome (máy tính, Android) và Safari trên iPhone đã bật Siri.
- Bài đọc dạng bản tin và tạp chí được viết theo văn phong báo chí về các xu hướng chung, không phải tin thật.
