# Hướng dẫn chỉnh sửa Portfolio cá nhân

Trang portfolio này được thiết kế theo mô hình **tách biệt dữ liệu khỏi giao diện** (Zero-Build Static App). Bạn không cần cài `node_modules` hay chạy build tool: chỉ cần sửa một file cấu hình rồi tải lại (`F5`) trình duyệt để xem thay đổi.

---

## 1. Cấu trúc thư mục

```text
stephen-duc-portfolio/
├── index.html                    # Khung HTML chính
├── data/
│   └── portfolio.config.js       # ⭐ FILE CHỈNH SỬA CHÍNH (kinh nghiệm, chiều sâu kỹ thuật, dự án, ảnh)
├── css/
│   ├── tokens.css                # Biến màu, font chữ, hiệu ứng focus/scrollbar
│   ├── scrapbook.css             # Bố cục phong cách sổ tay Scrapbook & motion theo scroll
│   └── components.css            # Experience ledger, 4 thẻ Depth, 2 Flagship, <dialog>, form
├── js/
│   ├── icons.js                  # Thư viện SVG icon inline
│   └── app.js                    # Engine render, ScrollSpy, bộ đếm số, VI/EN, modal animation
├── assets/
│   ├── avatar.jpg                # Ảnh đại diện cá nhân
│   └── projects/                 # Ảnh chụp web thật (*-live.png), sơ đồ repo & kiến trúc
└── EDITING_GUIDE.md
```

---

## 2. Chỉnh sửa nội dung nhanh trong `data/portfolio.config.js`

Mở file `data/portfolio.config.js` bằng VS Code hoặc trình soạn thảo bất kỳ:

- **Đổi thông tin cá nhân & kinh nghiệm (`profile` và `about.experience`):**
  - Cập nhật tiểu sử (`about.paragraphs`), 3 mốc kinh nghiệm thực tế (`about.experience`) và 3 chỉ số sản phẩm (`about.stats`).
  - Muốn bật thêm nút **Zalo** hoặc **Gọi điện**, chỉ cần bỏ dấu `//` ở dòng `phone` và `zaloUrl`.
- **Chỉnh 4 thẻ Chiều sâu kỹ thuật (`engineeringDepth`):**
  - Mỗi thẻ gồm `tone` (`sb-bg-y`, `sb-bg-b`, `sb-bg-p`, `sb-bg-g`), `subtitle`, 3 điểm kinh nghiệm thực tế (`insights`), `coreTech`, và `proofProjects` (mảng ID dự án để bấm mở thẳng hộp thoại chi tiết).
- **Cập nhật 2 Hệ thống trọng tâm (`flagshipProjects`) & 6 Dự án (`projects`):**
  - Thay ảnh web thật bằng cách lưu file `.png`/`.webp` mới vào `assets/projects/` và cập nhật `image` + `mediaBadge` (ví dụ `"Ảnh web thật · Live"` hoặc `"Sơ đồ thật từ Repo"`).
- **Đổi ngôn ngữ mặc định / màu nhấn:** sửa `defaultLang` (`"vi"` / `"en"`) và `theme.accent` (mặc định `#D7261E`).

---

## 3. Cách chạy & Deploy miễn phí

- **Xem ngay trên máy:** Mở trực tiếp `index.html` hoặc dùng **Live Server** trong VS Code.
- **Deploy lên GitHub Pages / Vercel / Cloudflare Pages:** Đẩy toàn bộ thư mục `stephen-duc-portfolio/` lên GitHub và trỏ thư mục gốc chứa `index.html` (không cần lệnh build).
