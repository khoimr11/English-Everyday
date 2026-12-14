# Bật tài khoản & đồng bộ nhiều thiết bị (khoảng 10 phút, miễn phí)

App dùng **Supabase** (gói miễn phí) để đăng ký bằng email và lưu tiến độ trên đám mây. Chưa cấu hình thì app vẫn chạy bình thường, tiến độ chỉ lưu trong trình duyệt.

## 1. Tạo project Supabase
1. Vào https://supabase.com → **Start your project** → đăng nhập bằng GitHub.
2. **New project**: đặt tên `english-everyday`, chọn region **Southeast Asia (Singapore)**, đặt mật khẩu database (lưu lại), bấm **Create**.

## 2. Tạo bảng lưu tiến độ
Vào **SQL Editor → New query**, dán đoạn dưới rồi bấm **Run**:

```sql
create table if not exists public.progress (
  user_id uuid primary key references auth.users on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.progress enable row level security;
create policy "read own progress"   on public.progress for select using (auth.uid() = user_id);
create policy "insert own progress" on public.progress for insert with check (auth.uid() = user_id);
create policy "update own progress" on public.progress for update using (auth.uid() = user_id);
```

Row Level Security đảm bảo mỗi người chỉ đọc và ghi được tiến độ của chính mình.

## 3. Cấu hình đăng nhập bằng email
- **Authentication → Providers → Email**: bật Email (mặc định đã bật). Muốn đăng ký xong dùng được ngay thì tắt **Confirm email**. Muốn chống email giả thì giữ bật.
- **Authentication → URL Configuration**: ở **Site URL** điền `https://khoimr11.github.io/English-Everyday/`, và thêm chính địa chỉ này vào **Redirect URLs**. Link xác nhận email và link đặt lại mật khẩu sẽ quay về app.

## 4. Dán khóa vào app
Vào **Project Settings → API**, sao chép **Project URL** và khóa **anon public**, rồi điền vào `js/config.js`:

```js
window.EE_CONFIG = {
  supabaseUrl: "https://xxxx.supabase.co",
  supabaseAnonKey: "eyJhbGciOi..."
};
```

Khóa `anon` được thiết kế để nằm trong mã nguồn web; dữ liệu đã được bảo vệ bởi các policy ở bước 2. **Không** dán khóa `service_role` vào app.

Commit và push lên GitHub. Khoảng 1 phút sau, app sẽ hiện nút **Đăng nhập / Tạo tài khoản**.

## Cách đồng bộ hoạt động
- Học offline vẫn được. Tiến độ lưu ngay trên máy, rồi tự đẩy lên đám mây sau vài giây, hoặc khi bạn đóng app.
- Khi đăng nhập trên thiết bị mới, app **gộp** tiến độ hai bên thay vì ghi đè: lấy điểm cao hơn, lần ôn thẻ mới hơn, và hợp nhất lịch sử học. Không mất bài nào đã học.

## 5. (Không bắt buộc) Bật trò chuyện tự do với AI
Phòng trò chuyện có sẵn 8 tình huống chạy offline, không cần AI. Nếu muốn nói chuyện tự do về bất cứ chủ đề gì, Cacao sẽ trả lời và sửa câu theo thời gian thực bằng Claude:

1. Lấy API key tại https://console.anthropic.com (có tính phí theo lượng dùng).
2. Cài Supabase CLI rồi chạy trong thư mục repo:
   ```bash
   supabase login
   supabase link --project-ref <mã-project>
   supabase secrets set ANTHROPIC_API_KEY=sk-ant-...
   supabase functions deploy coach
   ```
3. Điền vào `js/config.js`: `aiEndpoint: "https://<mã-project>.supabase.co/functions/v1/coach"`.

Chỉ người đã đăng nhập mới gọi được AI, vì Supabase kiểm tra token đăng nhập trước khi chạy function. API key nằm trên máy chủ, không lộ ra trình duyệt. Muốn đổi model thì đặt thêm secret `COACH_MODEL`.
