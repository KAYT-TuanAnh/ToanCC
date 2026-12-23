# Spec 07 — Kiểm thử tổng thể (QA) & Đăng GitHub Pages

## 1. Mục tiêu
Rà soát toàn bộ dự án theo mục 8 **"Tiêu chí hoàn thành"** của `docs/y-tuong-web-toan-cao-cap.md`, đảm bảo không còn lỗi dữ liệu, lỗi KaTeX, lỗi điều hướng hay vi phạm quy tắc lời giải, sau đó chuẩn bị sẵn sàng để đăng lên GitHub Pages.

## 2. Phạm vi file
- Tạo mới: `scripts/verify_data.py` (script kiểm tra tự động dữ liệu)
- Tạo mới: `README.md` (hướng dẫn chạy cục bộ và các bước bật GitHub Pages)
- Sửa lỗi (nếu script phát hiện) trong `data/*.json`, `js/app.js`, `css/style.css`, `index.html`.

## 3. Danh mục kiểm tra bắt buộc trong `scripts/verify_data.py`
1. **Đủ số lượng bài học & bài tập:**
   - Tổng số bài học = 24 (`1.1..1.4`, `2.1..2.4`, `3.1..3.7`, `4.1..4.5`, `5.1..5.4`).
   - Tổng số câu `nguon == "giáo trình"` = đúng **173 câu** (C1: 16, C2: 10, C3: 70, C4: 46, C5: 31).
   - Có đủ 3 nhóm `nguon == "bổ sung"` theo D5: Tích phân suy rộng (`4.5`), Bernoulli (`5.2`), Phương trình cấp 2 khuyết (`5.3`).
2. **Toàn vẹn liên kết:**
   - Mọi `baiTap` đều có `goiY`, `dapSo`, `loiGiai` không rỗng.
   - Mọi mã trong `nen`, `congThuc`, `loiGiai[].dung` của cả bài học lẫn bài tập đều tồn tại trong `data/cong-thuc.json` (khớp theo `ma` công thức hoặc `ma` nhóm).
   - Không có `ma` bài tập trùng lặp.
3. **Quy tắc nội dung:**
   - Quét toàn bộ trường `loiGiai[].buoc` và `loiGiai[].lyDo`: báo lỗi nếu chứa `"tương tự"`, `"dễ thấy"`, `"đơn giản"`, `"..."`, `"làm tiếp"`.
   - Kiểm tra cân bằng cặp dấu `$` và ngoặc `{ }` trong các chuỗi LaTeX.

## 4. Kiểm tra giao diện trên trình duyệt (Desktop 1280px & Mobile 390px)
- [ ] Trang chủ hiện đủ 5 chương, nhãn kiến thức nền bấm được, vào được Sổ tay công thức.
- [ ] Mở thử ngẫu nhiên ít nhất 1 bài học và 1 bài tập ở mỗi chương: KaTeX render sạch, không có lỗi console.
- [ ] 3 nút `"Gợi ý"`, `"Đáp số"`, `"Lời giải"` mặc định đóng khi vào bài tập mới.
- [ ] Kéo ngăn công thức từ cạnh phải (chuột & cảm ứng) mở/đóng mượt; bấm vào từng bước giải tô sáng và cuộn tới đúng công thức.
- [ ] Tìm kiếm trong Sổ tay công thức hoạt động với cả từ có dấu và không dấu.

## 5. Hướng dẫn GitHub Pages trong `README.md`
Ghi rõ từng bước ngắn gọn:
1. Tạo repo GitHub (public), push các file `index.html`, `css/`, `js/`, `data/` (không bắt buộc push `docs/` PDF nếu muốn giữ nhẹ repo, thêm `docs/*.pdf` vào `.gitignore` nếu cần).
2. Vào **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `/ (root)` → Save**.
3. Chờ 1–2 phút và mở URL `https://<username>.github.io/<repo>/` kiểm tra lại công thức KaTeX và nạp file JSON qua đường dẫn tương đối (`./data/...`).

## 6. Lệnh kiểm thử
```powershell
python scripts/verify_data.py
python -m http.server 8000
```
