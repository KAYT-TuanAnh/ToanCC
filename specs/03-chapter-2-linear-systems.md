# Spec 03 — Chương II: Hệ phương trình tuyến tính

## 1. Mục tiêu
Hoàn thiện trọn bộ dữ liệu Chương II trong `data/chuong-2.json` đúng theo GT (`docs/ToanCC_2026.pdf`, tr. 13–20 & tr. 84–85) và SL (`docs/ToanCaoCap_Beamer.pdf`, slide 27–40).

## 2. Phạm vi file
- Tạo mới: `data/chuong-2.json`

## 3. Nội dung bắt buộc

### 3.1 Metadata chương
- `ma`: `"C2"`, `ten`: `"Chương II. Hệ phương trình tuyến tính"`
- `nen`: `["N-DS", "C1"]` (nhắc cần học Chương I trước)
- `tongKet`: Tóm tắt 4 ý chính từ SL slide 40/134.

### 3.2 Bốn bài học (`2.1` – `2.4`)
1. **`2.1` Khái niệm, hệ thuần nhất, hệ Cramer** (`nen`: `["N-DS"]`, `congThuc`: `["C2-1"]`):
   - Lý thuyết: Dạng tổng quát $(I)$ gồm $m$ phương trình $n$ ẩn, dạng ma trận $AX = B$, ma trận mở rộng $(A \mid B)$, hệ thuần nhất ($b_i = 0$), hệ Cramer ($m = n, D = \det A \ne 0$).
2. **`2.2` Định lý Kronecker – Capelli** (`nen`: `["N-DS"]`, `congThuc`: `["C2-1", "C2-2"]`):
   - Lý thuyết: Khái niệm nghiệm của hệ, `Định lý 2.1 (Kronecker – Capelli)` với đủ 3 trường hợp (i, ii, iii), Chú ý hệ thuần nhất luôn có nghiệm.
3. **`2.3` Giải bằng Cramer, ma trận nghịch đảo, Gauss** (`nen`: `["N-DS"]`, `congThuc`: `["C2-3", "C2-4", "C2-5"]`):
   - Lý thuyết: `Định lý 2.2 (Cramer)` ($x_k = D_k/D$ + tóm tắt ý chứng minh), phương pháp Gauss (các bước + Chú ý 3 phép biến đổi tương đương), phương pháp ma trận nghịch đảo ($X = A^{-1}B$), cách giải hệ tổng quát $AX = B$.
   - Ví dụ minh họa: `Ví dụ 2.1` (Cramer), `Ví dụ 2.2` (Gauss), `Ví dụ 2.3` (Cramer chứa tham số $a$), `Ví dụ 2.4` (ma trận nghịch đảo), `Ví dụ 2.5` (vô số nghiệm 3 ẩn), `Ví dụ 2.6` (vô số nghiệm 4 ẩn).
4. **`2.4` Giải và biện luận** (`nen`: `["N-DS"]`, `congThuc`: `["C2-1", "C2-2", "C2-3", "C2-5"]`):
   - Lý thuyết: Nguyên tắc biện luận số nghiệm theo tham số bằng hạng hoặc định thức $D$.
   - Ví dụ minh họa: `Ví dụ 2.7` (biện luận theo $m$ bằng Gauss) và `Ví dụ 2.8` (biện luận theo $a$ bằng định thức $D = (a-1)^2(a+2)$).

### 3.3 Đủ 10 câu luyện (`Bài 1` – `Bài 4`, GT tr. 84–85)
- `II-1.a`, `II-1.b`, `II-1.c` (Bài 1 — 3 câu: hệ 3 ẩn Cramer/Gauss) → `baiHoc: "2.3"`
- `II-2.a`, `II-2.b`, `II-2.c` (Bài 2 — 3 câu: giải bằng Gauss — 1 nghiệm duy nhất, 1 vô nghiệm, 1 vô số nghiệm) → `baiHoc: "2.3"`
- `II-3.a`, `II-3.b` (Bài 3 — 2 câu: giải và biện luận hệ Vandermonde theo $a, b, c$ và $a, b, c, d$ — **GT chỉ có hướng dẫn, bắt buộc soạn đầy đủ lời giải xét mọi trường hợp trùng nhau/khác nhau của tham số**) → `baiHoc: "2.4"`
- `II-4.a`, `II-4.b` (Bài 4 — 2 câu: hệ 5 ẩn và hệ 6 ẩn giải bằng Gauss) → `baiHoc: "2.3"`

## 4. Tiêu chí nghiệm thu & Kiểm tra toán học
- [ ] Đủ 4 bài học, đủ 10 câu luyện (`nguon: "giáo trình"`).
- [ ] Kiểm chứng nghiệm tất cả 10 hệ bằng Python/SymPy (thế ngược vào hệ phương trình gốc). Báo cáo ngay nếu phát hiện sai khác với đáp số GT.
- [ ] `Bài 3a, 3b` xét đủ mọi trường hợp ($a, b, c$ đôi một khác nhau; đúng hai số bằng nhau; cả ba số bằng nhau; và điều kiện theo $d$ ở 3b).
- [ ] Không dùng từ cấm trong lời giải; 100% mã công thức hợp lệ.
