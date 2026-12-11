# Trạm Hỗ Trợ Công Nghệ Số — Website V1.0

> **Bạn cứ nói điều mình cần. Phần công nghệ, để Trạm lo.**  
> Sứ mệnh: *Mang công nghệ đến gần hơn với mọi người.*

Website giới thiệu thương hiệu và tiếp nhận yêu cầu hỗ trợ công nghệ theo yêu cầu (*On-demand Digital Support*) phiên bản **V1.0 (Frontend-first MVP)** — thiết kế theo triết lý **Healing Technology — Human-centered Digital Experience**, tối ưu chi phí vận hành bằng `0đ` hạ tầng máy chủ và sẵn sàng triển khai tĩnh trên **Vercel**.

---

## 1. Công nghệ sử dụng (Tech Stack)

- **React 19 + Vite 6 + TypeScript 5.7** — Khởi tạo tức thì, mã nguồn chặt chẽ, gói tải siêu nhẹ.
- **Tailwind CSS v4** — Hệ thống token màu thương hiệu tập trung tại `src/index.css` đúng tỷ lệ `60% Light Neutral / 25% Healing Blue / 15% Deep Tech Blue`.
- **Lucide React + Motion** — Hệ biểu tượng đồng bộ nét và chuyển động tinh tế, tự động tắt hiệu ứng khi thiết bị bật chế độ *Reduced Motion*.
- **Formspree (Hosted Form Submission)** — Nhận yêu cầu trực tiếp về Email mà không cần máy chủ riêng hay lộ khóa bí mật ở phía trình duyệt.

---

## 2. Cấu trúc thư mục

```text
├── public/
│   ├── brand/                 # Biểu trưng WebP/PNG & ảnh Open Graph đã tối ưu từ bộ nhận diện gốc
│   ├── apple-touch-icon.png
│   └── favicon.png
├── src/
│   ├── components/
│   │   ├── brand/             # BrandLogo, SparkleRays, StationHeroArt, PortfolioVisuals (Before/After Slider)
│   │   ├── layout/            # Header (Navigation + Mobile Drawer), Footer
│   │   └── sections/          # 8 phân khu nội dung từ Hero đến Final CTA & Request Form
│   ├── config/
│   │   └── siteConfig.ts      # Trung tâm cấu hình thông điệp, liên kết liên hệ & cổng Formspree
│   ├── data/                  # Dữ liệu 10 nhóm dịch vụ, 7 mẫu Portfolio minh họa, 6 câu hỏi FAQ & 5 giá trị cốt lõi
│   ├── App.tsx
│   ├── index.css              # Design tokens & quy chuẩn trợ năng (Accessibility)
│   └── main.tsx
├── .env.example               # Mẫu biến môi trường an toàn
├── vercel.json                # Cấu hình triển khai tĩnh trên Vercel
└── package.json
```

---

## 3. Cài đặt & Chạy thử trên máy cá nhân

Yêu cầu: **Node.js >= 20** và **npm**.

```bash
# 1. Cài đặt gói phụ thuộc
npm install

# 2. Sao chép tệp cấu hình môi trường
cp .env.example .env

# 3. Khởi chạy máy chủ phát triển (Development Server)
npm run dev
```

Các lệnh kiểm tra chất lượng trước khi đưa lên môi trường thật:

```bash
npm run typecheck   # Kiểm tra kiểu dữ liệu TypeScript
npm run lint        # Kiểm tra quy chuẩn mã nguồn ESLint
npm run build       # Đóng gói bản Production vào thư mục dist/
npm run preview     # Xem thử bản Production ngay trên máy
```

---

## 4. Hướng dẫn kết nối Email nhận yêu cầu (Formspree — Miễn phí)

1. Truy cập [https://formspree.io](https://formspree.io) và đăng ký tài khoản bằng Email chính thức của **Trạm**.
2. Bấm **+ New Form**, đặt tên (ví dụ: `Yêu cầu từ Website Trạm`) và chọn Email nhận thông báo.
3. Sao chép đường dẫn Endpoint có dạng: `https://formspree.io/f/xxxxxxxx`.
4. Mở tệp `.env` (hoặc mục **Environment Variables** trên Vercel) và điền:

```env
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/xxxxxxxx
```

> **Cơ chế minh bạch an toàn:** Khi `VITE_FORMSPREE_ENDPOINT` đang để trống, trang web sẽ hiển thị rõ thông báo *"Cổng nhận biểu mẫu Email đang chờ kết nối"* và **không bao giờ giả lập gửi thành công** để tránh làm thất lạc yêu cầu của khách hàng thật.

---

## 5. Cấu hình các kênh liên hệ chính thức

Mở tệp `.env` (hoặc cấu hình trên Vercel) và điền các kênh đã sẵn sàng hoạt động:

```env
VITE_CONTACT_FACEBOOK_URL=https://www.facebook.com/...
VITE_CONTACT_MESSENGER_URL=https://m.me/...
VITE_CONTACT_ZALO_URL=https://zalo.me/...
VITE_CONTACT_EMAIL=lienhe@ten-mien-cua-tram.vn
```

- Kênh nào đã điền sẽ tự động chuyển sang trạng thái **"Sẵn sàng kết nối"** và mở liên kết trực tiếp.
- Kênh nào để trống sẽ hiển thị trạng thái **"Đang cập nhật kênh"** và điều hướng mềm về biểu mẫu trên trang — tuyệt đối không hiển thị thông tin giả hay nút bấm lỗi.

---

## 6. Triển khai lên Vercel (Miễn phí 100%)

1. Đẩy mã nguồn dự án lên kho lưu trữ **GitHub** (chế độ Private hoặc Public).
2. Đăng nhập [https://vercel.com](https://vercel.com) bằng tài khoản GitHub → bấm **Add New... → Project** → chọn repository của Trạm.
3. Vercel tự động nhận diện `Framework Preset: Vite` thông qua `vercel.json` (`Build Command: npm run build`, `Output Directory: dist`).
4. Mở mục **Environment Variables**, thêm các biến `VITE_FORMSPREE_ENDPOINT` và `VITE_CONTACT_*` tương ứng.
5. Bấm **Deploy** — website sẽ có ngay chứng chỉ bảo mật HTTPS và mạng phân phối toàn cầu CDN.
