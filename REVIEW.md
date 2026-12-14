# Rà soát English Everyday (14/12/2026)

App được rà soát từ 4 góc nhìn. Mỗi phần ghi lại điểm đang tốt và đã nâng cấp thêm, điểm còn yếu và đã sửa, và điểm chưa xử lý được.

## 1. Kỹ sư web
| Hạng mục | Trước | Đã làm |
| --- | --- | --- |
| Lưu dữ liệu | Chỉ localStorage, mất khi đổi máy | Tài khoản email và đồng bộ Supabase, gộp dữ liệu hai chiều không ghi đè; nhập file JSON cũng là gộp chứ không thay thế |
| Phiên bản dữ liệu | Không đánh số | Thêm `v:2`; trạng thái mới được bổ sung khi tải nên dữ liệu cũ vẫn mở được |
| Bộ nhớ đầy | Lỗi im lặng | Hiện cảnh báo và gợi ý xuất dữ liệu |
| Trùng lặp mã | Bài tập và bài đọc viết riêng cho từng nơi | Gộp thành `exRunner` và `readingView`, dùng chung cho bài học, kiểm tra, sổ lỗi sai và thư viện |
| Offline | Cache 7 file | Cache đủ file dữ liệu mới và thư viện đồng bộ (đã tải sẵn trong repo, không phụ thuộc CDN) |
| Hiệu năng nền | Ảnh nền vữa bị nền `body` che mất | Sửa thứ tự lớp; vân nền chỉ là SVG nhẹ dưới 1 KB, không cần tải ảnh |

**Chưa xử lý:** chưa có nhắc học bằng thông báo đẩy, vì GitHub Pages không có máy chủ gửi thông báo.

## 2. Chuyên gia giảng dạy
| Hạng mục | Trước | Đã làm |
| --- | --- | --- |
| Ôn ngữ pháp | Làm xong một bài là không gặp lại | **Sổ lỗi sai**: câu sai tự quay lại, đúng 2 lần mới rời sổ. **Luyện trộn**: lấy câu từ các bài đã học (interleaving) |
| Đánh giá | Chỉ có điểm từng phần | **Kiểm tra cuối bài** 12 câu (nghĩa từ, viết lại từ, ngữ pháp trộn); **kiểm tra trình độ** định kỳ có lưu lịch sử |
| Đầu vào (input) | 24 đoạn đọc ngắn | **Thư viện 18 bài** chia 3 thể loại × 3 trình độ, lời văn tự nhiên như văn bản thật |
| Nghe | Chép chính tả câu ngắn | Thêm chế độ **nghe trước, ẩn chữ** cho mọi bài đọc, kèm đọc to theo từng câu |
| Từ vựng | Chỉ từ TMĐT | **13 ngành** và **16 chủ đề đời sống**; mỗi ngày tự chọn 5 từ, ưu tiên ngành của người học |

**Chưa xử lý:** chấm bài viết mới chỉ bắt lỗi phổ biến. Muốn sửa chi tiết, người học dùng nút sao chép rồi gửi bài cho Claude.

## 3. Người dùng (trải nghiệm)
| Hạng mục | Trước | Đã làm |
| --- | --- | --- |
| Điều hướng | Tab “Ôn tập” chỉ có flashcard | 5 tab: Hôm nay · Lộ trình · Từ vựng · Đọc · Luyện nói; ảnh đại diện ở góc phải là lối vào trang cá nhân |
| Bắt đầu | 2 bước | 3 bước: tên và mục tiêu → ngành và chủ đề → kiểm tra trình độ; có nút “Đã có tài khoản? Đăng nhập” |
| Tìm từ | Không có | Từ điển tìm bằng tiếng Anh hoặc tiếng Việt (không cần dấu), tự thêm từ của mình |
| Thanh trên cùng | Chữ đè lên nội dung khi cuộn | Thanh trên có nền mờ khi cuộn |
| Khả năng truy cập | Thiếu nhãn | Nhãn aria, phím tắt 1–4 cho câu trắc nghiệm, Enter để kiểm tra, viền focus rõ, link “Bỏ qua tới nội dung”, công tắc có `role="switch"` |

## 4. Người học
| Hạng mục | Trước | Đã làm |
| --- | --- | --- |
| Kế hoạch hằng ngày | Ôn thẻ, bài học, âm, nói | Thêm từ ngành 5 từ/ngày, bài đọc 2 ngày một lần, luyện lỗi sai khi sổ có từ 3 câu |
| Thấy tiến bộ | Số liệu chung | Trang **Tiến độ ghi nhớ**: phân bố thẻ, lịch ôn 7 ngày tới, danh sách từ hay quên |
| Học nhiều thiết bị | Phải xuất/nhập file | Đăng nhập là tiếp tục đúng chỗ đang học |

## 5. Thiết kế động lực (đóng vai người học)
Người học bỏ app vì 3 lý do: không thấy tiến bộ, buổi học quá dài so với thời gian rảnh, và học một mình nên thấy nhàm. Bản này xử lý cả ba:

| Điều giữ chân người học | Cách app làm |
| --- | --- |
| Được nhận ra, được nhớ | Chào bằng tên ngắn (tự nhận họ Việt Nam, “Khôi Bùi” → “Khôi”); nhắc lại kết quả hôm qua; nhận biết khi lâu không học, khi sắp mất chuỗi, khi học khuya |
| Phần thưởng tức thì | Âm thanh đúng/sai, rung nhẹ, combo từ 3 câu đúng liên tiếp, XP đếm lên ở màn kết quả, 0–3 sao, linh vật đổi cảm xúc theo điểm |
| Thấy mình tiến bộ | Chỉ tiêu XP ngày (vượt chỉ tiêu có thông báo riêng), cấp độ kèm danh hiệu, 21 huy hiệu, lịch ôn 7 ngày, điểm phát âm từng lượt nói |
| Không sợ mất công sức | Khiên chuỗi: cứ 7 ngày nhận 1 khiên, lỡ vắng 1 ngày vẫn giữ chuỗi; đồng bộ nhiều máy |
| Tận dụng thời gian rảnh | “Học nhanh 3 phút”: 5 thẻ, 2 câu ngữ pháp hay sai, 1 câu nói có chấm điểm |
| Có người để nói cùng | Phòng trò chuyện với Mia: hỏi đáp tự nhiên, gợi ý câu, sửa phát âm ngay tại chỗ, tóm tắt cuối buổi |

Lời chê luôn đi kèm hướng làm tiếp (“lần hai thường tăng điểm rõ”), không bao giờ chỉ báo sai.
