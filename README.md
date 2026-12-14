# Cacao English

Web app học tiếng Anh giao tiếp theo lộ trình 12 tháng, đủ 4 kỹ năng, kèm từ vựng chuyên ngành bạn tự chọn.

**Mở app:** https://khoimr11.github.io/English-Everyday/

## Tính năng
| Nhóm | Nội dung |
| --- | --- |
| Lộ trình | 24 bài (A1 → B1+), mỗi bài 7 phần: từ vựng, ngữ pháp, bài tập 3 cấp độ, đọc, nghe, nói, viết, thêm bài kiểm tra cuối bài. Tháng 7–12: Fluency Lab 24 chủ đề nói tự do |
| Từ vựng | Flashcard ôn ngắt quãng; 13 ngành chọn được (TMĐT, Marketing, Agency, Sales, Tài chính, Ngân hàng & Đầu tư, Nhân sự, IT, Sản xuất, Nhà hàng–Khách sạn, Thiết kế, Bất động sản, Y tế, Giáo dục); 16 chủ đề đời sống; từ điển tra Anh–Việt; tự thêm từ của mình |
| Đọc & nghe | Thư viện 18 bài viết riêng cho app: truyện ngắn, bản tin, tạp chí (A2–B2). Chạm từ để tra, đọc to theo từng câu, chế độ “nghe trước, ẩn chữ” |
| Nói | Chấm phát âm từng từ, chẩn đoán lỗi người Việt hay mắc, bảng 44 âm IPA, 20 cặp âm, 8 hội thoại nhập vai, nghe lại giọng mình |
| Ôn tập | Sổ lỗi sai (câu sai tự quay lại cho đến khi đúng 2 lần), luyện trộn từ các bài đã học, kiểm tra trình độ định kỳ |
| Trò chuyện | Phòng trò chuyện với linh vật Cacao và coach Cacao: nói qua lại bằng giọng nói, gợi ý câu trả lời, dịch, sửa phát âm từng từ ngay lập tức (nghe chậm → nói lại đến khi đúng), sửa lỗi ngữ pháp; 8 tình huống offline và chế độ AI tự do (tùy chọn) |
| Động lực | Lời chào theo ngữ cảnh (chào theo tên, vượt chỉ tiêu, lâu ngày không học, sắp mất chuỗi), linh vật có 9 cảm xúc, combo, âm thanh và rung phản hồi, sao và XP sau mỗi bài, cấp độ và danh hiệu, 21 huy hiệu, khiên chuỗi, chỉ tiêu XP hằng ngày, chế độ “Học nhanh 3 phút” cho lúc rảnh |
| Tài khoản | Đăng ký bằng tên và email, đồng bộ tiến độ trên nhiều thiết bị (xem [SETUP-SYNC.md](SETUP-SYNC.md)) |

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
supabase/functions/coach  máy chủ AI cho trò chuyện tự do (tùy chọn)
sw.js                 dùng offline (PWA)
```
Không cần build: chỉ có HTML, CSS và JavaScript thuần. Muốn chạy thử trên máy: `python3 -m http.server`, rồi mở `http://localhost:8000`.

## Lưu ý
- Chấm phát âm chạy tốt nhất trên Chrome (máy tính, Android) và Safari trên iPhone đã bật Siri.
- Bài đọc dạng bản tin và tạp chí được viết theo văn phong báo chí về các xu hướng chung, không phải tin thật.
