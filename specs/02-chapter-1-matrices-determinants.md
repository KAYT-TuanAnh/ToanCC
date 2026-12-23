# Spec 02 — Chương I: Ma trận – Định thức

## 1. Mục tiêu
Hoàn thiện trọn bộ dữ liệu Chương I trong `data/chuong-1.json` đúng theo GT (`docs/ToanCC_2026.pdf`, tr. 1–12 & tr. 83–84) và SL (`docs/ToanCaoCap_Beamer.pdf`, slide 3–26).

## 2. Phạm vi file
- Tạo mới: `data/chuong-1.json`
- (Chỉ cập nhật `data/cong-thuc.json` nếu cần thêm từ khóa tìm kiếm, không đổi mã `C1-1..C1-8`.)

## 3. Nội dung bắt buộc

### 3.1 Metadata chương
- `ma`: `"C1"`, `ten`: `"Chương I. Ma trận – Định thức"`
- `nen`: `["N-DS", "N-LG"]`
- `tongKet`: Tóm tắt 4 ý chính từ SL slide 26/134.

### 3.2 Bốn bài học (`1.1` – `1.4`)
1. **`1.1` Ma trận** (`nen`: `["N-DS"]`, `congThuc`: `["C1-1"]`):
   - Lý thuyết: `Định nghĩa 1.1` (ma trận cấp $m \times n$), các dạng đặc biệt (vuông, đơn vị $I$, tam giác trên/dưới), ma trận bằng nhau, ma trận chuyển vị $A^\mathsf{T}$, phép cộng, nhân với số thực, `Định nghĩa 1.2` (nhân hai ma trận), Chú ý điều kiện nhân và không giao hoán, tính chất.
   - Ví dụ minh họa: `Ví dụ 1.1` đến `Ví dụ 1.4` (a, b, c) từ GT tr. 1–4.
2. **`1.2` Định thức** (`nen`: `["N-DS", "N-LG"]`, `congThuc`: `["C1-2", "C1-3", "C1-4", "C1-5", "C1-8"]`):
   - Lý thuyết: `Định nghĩa 1.3` (cấp 2), `Định nghĩa 1.4` (cấp 3 + quy tắc Sarrus), định thức con cấp $p$, định thức bù $M_{ij}$, phần bù đại số $A_{ij}$, `Định lý 1.1` (Laplace), Chú ý định thức ma trận tam giác, 5 tính chất biến đổi sơ cấp.
   - Ví dụ minh họa: `Ví dụ 1.5` đến `Ví dụ 1.11` từ GT tr. 4–8.
3. **`1.3` Ma trận nghịch đảo** (`nen`: `["N-DS"]`, `congThuc`: `["C1-6"]`):
   - Lý thuyết: `Định nghĩa 1.5`, Chú ý điều kiện khả nghịch ($\det A \ne 0$, không suy biến), 4 tính chất, 2 phương pháp tìm $A^{-1}$ (dùng phần bù đại số và Gauss–Jordan $(A \mid I) \to (I \mid A^{-1})$).
   - Ví dụ minh họa: `Ví dụ 1.12` (cả 2 cách) và `Ví dụ 1.13` từ GT tr. 9–10.
4. **`1.4` Hạng của ma trận** (`nen`: `["N-DS"]`, `congThuc`: `["C1-7"]`):
   - Lý thuyết: `Định nghĩa 1.6` ($\rho(A)$ hay $R(A)$), phương pháp bổ sung (định thức bao quanh), phương pháp biến đổi sơ cấp đưa về ma trận bậc thang, Chú ý $\rho(A) = \rho(A^\mathsf{T})$.
   - Ví dụ minh họa: `Ví dụ 1.14`, `Ví dụ 1.15` (a, b) từ GT tr. 10–12.

### 3.3 Đủ 16 câu luyện (`Bài 1` – `Bài 7`, GT tr. 83–84)
- `I-1.a`, `I-1.b` (Bài 1 — 2 câu: cộng, nhân ma trận $C = A+3B$, $D = A\cdot B^\mathsf{T}$) → gắn `baiHoc: "1.1"`
- `I-2.a`, `I-2.b`, `I-2.c`, `I-2.d` (Bài 2 — 4 câu: định thức cấp 4) → `baiHoc: "1.2"`
- `I-3` (Bài 3 — 1 câu: chứng minh định thức Vandermonde cấp 3) → `baiHoc: "1.2"`
- `I-4.a`, `I-4.b` (Bài 4 — 2 câu: tính không khai triển, dùng `C1-8`, `N-LG`) → `baiHoc: "1.2"`
- `I-5` (Bài 5 — 1 câu: chứng minh hai định thức cấp 3 bằng nhau) → `baiHoc: "1.2"`
- `I-6.a`, `I-6.b`, `I-6.c` (Bài 6 — 3 câu: tìm hạng $A, B, C$) → `baiHoc: "1.4"`
- `I-7.a`, `I-7.b`, `I-7.c` (Bài 7 — 3 câu: tìm hạng theo tham số $a, m$) → `baiHoc: "1.4"`

## 4. Tiêu chí nghiệm thu & Kiểm tra toán học
- [ ] Đủ 4 bài học, đủ 16 câu luyện (`nguon: "giáo trình"`).
- [ ] Chạy script Python/SymPy kiểm chứng toàn bộ 16 đáp số (đặc biệt định thức 2a–2d, hạng 6a–6c, biện luận hạng 7a–7c). Nếu bất kỳ câu nào khác đáp số in trong GT, ghi nhận rõ cả 2 kết quả trong báo cáo để chủ dự án duyệt.
- [ ] Không có từ cấm (`"tương tự"`, `"dễ thấy"`, `"đơn giản"`, `"..."`) trong lời giải.
- [ ] 100% mã trong `nen`, `congThuc`, `dung` khớp với `data/cong-thuc.json`.
