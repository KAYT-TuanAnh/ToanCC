# Spec 01 — Khung web, Ngăn kéo công thức, Sổ tay & Công thức nền cấp 3

## 1. Mục tiêu
Xây dựng hoàn chỉnh bộ khung giao diện tĩnh (`index.html`, `css/style.css`, `js/app.js`) và toàn bộ kho công thức (`data/cong-thuc.json`) gồm đủ kiến thức nền cấp 3 và 38 công thức 5 chương.

## 2. Phạm vi file
- Tạo mới: `index.html`
- Tạo mới: `css/style.css`
- Tạo mới: `js/app.js`
- Tạo mới: `data/cong-thuc.json`

## 3. Yêu cầu kỹ thuật & Giao diện

### 3.1 Điều hướng (Hash Routing — tương thích GitHub Pages)
- `#/` → **Trang chủ**
- `#/bai-hoc/<ma>` (vd `#/bai-hoc/1.1`) → **Trang bài học**
- `#/bai-tap/<ma>` (vd `#/bai-tap/I-1.a`) → **Trang bài tập**
- `#/so-tay` và `#/so-tay?q=<tuKhoa>` hoặc `#/so-tay?nhom=<maNhom>` → **Sổ tay công thức**
- Nếu một file `data/chuong-X.json` chưa tồn tại (khi mới làm xong Task 1), hiển thị trạng thái gọn gàng *"Nội dung chương này đang được cập nhật"* mà không văng lỗi console.

### 3.2 Thiết kế UI (Text-only spec)
- **Tông màu học thuật sạch sẽ:** Nền chính `#f8fafc`, bề mặt thẻ `#ffffff`, chữ chính `#0f172a`, chữ phụ `#475569`, màu nhấn xanh đại học `#0b4f8a` (đồng bộ tông xanh Beamer của GT/SL).
- **Khung lý thuyết phân màu viền trái 4px:**
  - `dinhNghia`: xanh dương `#0b4f8a`, nền `#eff6ff`
  - `dinhLy` / `menhDe`: đỏ đô `#991b1b`, nền `#fef2f2`
  - `heQua` / `chuY`: cam nâu `#b45309`, nền `#fffbeb`
  - `viDu`: xanh lá `#166534`, nền `#f0fdf4`
- **Responsive:**
  - Desktop (`>= 1024px`): Nội dung chính max-width `880px` căn giữa; ngăn kéo công thức rộng `380px` trượt từ cạnh phải.
  - Mobile (`< 768px`): Không tràn ngang (`overflow-x: hidden`), công thức khối `$$...$$` tự cuộn ngang riêng (`overflow-x: auto`), ngăn kéo rộng `88vw` (tối đa `380px`).

### 3.3 Bốn màn hình bắt buộc
1. **Trang chủ (`#/`):**
   - Header cố định gọn 1 dòng: Logo/tên **Toán Cao Cấp**, 2 link **Trang chủ** và **Sổ tay công thức**.
   - Thanh lối vào nhanh **Sổ tay công thức** + 7 chip kiến thức nền (`N-DS`..`N-HH`) bấm vào mở thẳng nhóm tương ứng.
   - Danh sách 5 chương (metadata cứng tên 5 chương + danh sách tên các bài học `1.1`..`5.4` + nhãn kiến thức nền của chương từ đặc tả, tự nâng cấp khi nạp được `chuong-X.json`).
2. **Trang bài học (`#/bai-hoc/<ma>`):** Đúng thứ tự 5 khối (mục 3.2 đặc tả):
   - (1) Nhãn **"Cần biết trước"** (Y8) — bấm nhãn mở Ngăn kéo công thức và lọc/cuộn tới nhóm nền tương ứng (D3).
   - (2) **Lý thuyết** (Y1) — giữ nguyên `soHieu` GT.
   - (3) **Công thức của bài** (Y2) — tra từ `cong-thuc.json`.
   - (4) **Ví dụ minh họa** (Y3, Y6) — từng bước có phép tính, lý do, mã công thức (bấm bước cũng tô sáng công thức trong ngăn kéo).
   - (5) **Danh sách bài luyện** (Y4) — có huy hiệu `Bổ sung` nếu `nguon === "bổ sung"`, bấm mở Trang bài tập.
3. **Trang bài tập (`#/bai-tap/<ma>`):**
   - Mã bài, huy hiệu `Bổ sung` (nếu có), nút quay lại bài học + Bài trước / Bài sau.
   - Đề bài + dãy nhãn kiến thức nền bấm được (D3).
   - **3 nút mở dần (D1):** `"Gợi ý"`, `"Đáp số"`, `"Lời giải"` — **mặc định cả 3 đều đóng** khi mở bài.
   - Trong **Lời giải**: danh sách bước đánh số `Bước 1`, `Bước 2`... Mỗi bước hiển thị phép tính, lý do và các thẻ mã công thức (`dung`). **Bấm vào bước nào** → tự mở Ngăn kéo công thức (nếu đang đóng), **tô sáng (highlight viền + nền vàng nhạt `#fef08a`) và cuộn mượt tới** công thức đầu tiên của bước đó (D2).
4. **Ngăn kéo công thức cạnh phải (Y9):**
   - **Cơ chế mở/đóng:**
     - Nút tai nắm `"Công thức"` cố định ở cạnh phải màn hình (bấm để mở/đóng).
     - Vùng bắt thao tác kéo ở mép phải (`20px` sát cạnh phải): hỗ trợ cả **chuột (`pointerdown/move/up`)** và **cảm ứng (`touchstart/move/end`)** kéo sang trái `>= 40px` để mở; khi đang mở, kéo ngăn kéo sang phải `>= 50px` để đóng.
   - **Nội dung bên trong:**
     - Nhóm trên: **"Công thức của bài"** (các mã trong `congThuc` của bài tập/bài học).
     - Nhóm dưới: **"Kiến thức nền"** (các công thức thuộc nhóm trong `nen` của bài).
5. **Sổ tay công thức (`#/so-tay`):**
   - Ô tìm kiếm tức thì (không phân biệt hoa thường, hỗ trợ tìm có dấu lẫn không dấu tiếng Việt, khớp `ma`, `ten`, `ghiChu`, `tuKhoa` — ví dụ gõ `"Sarrus"`, `"tung phan"`, `"N-DH"`).
   - Tab/bộ lọc nhóm: **Tất cả**, **Kiến thức nền cấp 3**, **Chương I–V**.

### 3.4 Dữ liệu `data/cong-thuc.json`
Điền đầy đủ 100% không thiếu mục nào từ Mục 4 và Mục 5 của `docs/y-tuong-web-toan-cao-cap.md`:
- **7 nhóm nền cấp 3:** `N-DS` (Đại số — 7 mục), `N-ML` (Mũ, logarit — 3 mục), `N-LG` (Lượng giác — 9 mục), `N-GH` (Giới hạn — 2 mục), `N-DH` (Đạo hàm — 5 mục), `N-NH` (Nguyên hàm — 7 mục), `N-HH` (Tọa độ phẳng — 3 mục).
- **5 nhóm chương:** `C1-1..C1-8`, `C2-1..C2-5`, `C3-1..C3-12` (ghi chú rõ $D_1, D_2$ theo GT tương đương $A, B, C, \Delta$), `C4-1..C4-7`, `C5-1..C5-8`.

## 4. Tiêu chí nghiệm thu (Acceptance Criteria)
- [ ] Mở `index.html` qua server tĩnh không có lỗi JS console.
- [ ] Toàn bộ công thức trong `cong-thuc.json` render sắc nét bằng KaTeX, không có thẻ lỗi màu đỏ của KaTeX.
- [ ] Ô tìm kiếm Sổ tay gõ `"Sarrus"` ra `C1-3`, gõ `"từng phần"` ra `C4-1`, gõ `"đạo hàm"` ra nhóm `N-DH`.
- [ ] Ngăn kéo công thức kéo mở/đóng được bằng cả chuột và cảm ứng, bấm nút `"Công thức"` hoạt động tốt.
- [ ] Bố cục không vỡ ở màn hình 390px và 1280px.

## 5. Lệnh kiểm thử
```powershell
python -m http.server 8000
# Mở http://localhost:8000 để kiểm tra toàn bộ 4 màn hình & ngăn kéo công thức
```
