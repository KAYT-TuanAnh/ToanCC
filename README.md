# Toán Cao Cấp — Website Tự Học Tĩnh

Website tự học môn **Toán cao cấp** bằng tiếng Việt (bám sát giáo trình Trường Đại học Đồng Nai `ToanCC_2026.pdf` và slide `ToanCaoCap_Beamer.pdf`), viết bằng HTML/CSS/JavaScript thuần + KaTeX `0.16.11` (CDN), không cần backend hay bước build, đăng trực tiếp lên GitHub Pages.

## Cấu trúc dự án

```text
.
├── index.html
├── css/style.css
├── js/app.js
├── data/
│   ├── cong-thuc.json       # 12 nhóm, 76 công thức (36 nền cấp 3 + 40 công thức 5 chương)
│   ├── chuong-1.json        # 4 bài học, 16 bài tập GT
│   ├── chuong-2.json        # 4 bài học, 10 bài tập GT
│   ├── chuong-3.json        # 7 bài học, 70 bài tập GT
│   ├── chuong-4.json        # 5 bài học, 46 bài tập GT + bài bổ sung tích phân suy rộng
│   └── chuong-5.json        # 4 bài học, 31 bài tập GT + bài bổ sung Bernoulli & PT cấp 2 khuyết
├── scripts/
│   ├── verify_data.py       # Script kiểm thử dữ liệu (Python 3)
│   └── verify_data.mjs      # Script kiểm thử dữ liệu (Node.js)
├── docs/                    # Đặc tả gốc
└── specs/                   # Tài liệu đặc tả từng phần
```

## Tính năng chính

- **Trang chủ (`#/`):** Lối vào nhanh Sổ tay công thức, 7 chip kiến thức nền cấp 3, danh sách 5 chương & 24 bài học.
- **Trang bài học (`#/bai-hoc/<ma>`):** Thứ tự 5 khối — *Cần biết trước*, *Lý thuyết*, *Công thức của bài*, *Ví dụ minh họa*, *Danh sách bài luyện*.
- **Trang bài tập (`#/bai-tap/<ma>`):** 3 nút mở dần mặc định đóng (*Gợi ý*, *Đáp số*, *Lời giải*), bấm từng bước giải để tô sáng và cuộn tới công thức tương ứng trong ngăn kéo (D2), huy hiệu `Bổ sung` cho các bài soạn thêm (D5).
- **Ngăn kéo công thức cạnh phải:** Hỗ trợ bấm nút tai nắm `"Công thức"`, kéo mép phải bằng chuột hoặc cảm ứng, backdrop và phím `Escape`.
- **Sổ tay công thức (`#/so-tay`):** Tìm kiếm tức thì tiếng Việt có dấu & không dấu, lọc theo nhóm kiến thức nền cấp 3 và Chương I–V.

## Chạy cục bộ

Dùng Python:

```powershell
python -m http.server 8000
```

Hoặc dùng Node.js (nếu máy chưa cài Python):

```powershell
npx --yes serve -l 8000 .
```

Sau đó mở `http://localhost:8000` trên trình duyệt.

## Kiểm tra dữ liệu tự động

```powershell
node scripts/verify_data.mjs
# hoặc với Python 3:
python scripts/verify_data.py
```

## Đăng lên GitHub Pages (3 bước)

1. Tạo một repository GitHub (public) và push các file `index.html`, `css/`, `js/`, `data/` (có thể thêm `docs/*.pdf` vào `.gitignore` nếu muốn giữ nhẹ repo).
2. Vào **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `/ (root)` → Save**.
3. Chờ 1–2 phút và mở `https://<username>.github.io/<repo>/` để kiểm tra công thức KaTeX và việc nạp dữ liệu JSON qua đường dẫn tương đối (`./data/...`).
