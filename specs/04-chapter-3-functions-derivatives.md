# Spec 04 — Chương III: Hàm số và phép tính vi phân

> **Chia 2 phiên giao việc (Prompt 4A & Prompt 4B)** vì Chương III dài (7 bài học, 70 câu luyện, phần lớn GT không in đáp số nên cần giải chi tiết và kiểm chứng SymPy).

## 1. Phạm vi file
- Tạo mới (4A) và cập nhật bổ sung (4B): `data/chuong-3.json`
- Nguồn: GT (`docs/ToanCC_2026.pdf`, tr. 21–53 & tr. 85–88), SL (`docs/ToanCaoCap_Beamer.pdf`, slide 41–86).

---

## 2. Phần A (Prompt 4A): Bài học `3.1`–`3.4` & 50 câu luyện (`Bài 1`–`Bài 10`)

### 2.1 Bốn bài học đầu
1. **`3.1` Hàm số một biến số** (`nen`: `["N-DS", "N-ML", "N-LG"]`):
   - Lý thuyết: 3 cách cho hàm số, `Định nghĩa 3.1` (hàm một biến, $D_f$, miền giá trị, đồ thị), phép toán số học, `Định nghĩa 3.2` (hàm hợp $f \circ g$), `Định nghĩa 3.3` (hàm ngược $f^{-1}$), `Định nghĩa 3.4` (chẵn/lẻ), `Định nghĩa 3.5` (đơn điệu), `Định nghĩa 3.6` (tuần hoàn), `Định nghĩa 3.7` (bị chặn/giới nội), hàm lượng giác ngược ($\arcsin, \arccos, \arctan, \operatorname{arccot}$), hàm hyperbolic ($\sinh, \cosh, \tanh, \coth$ + tính chất), `Định nghĩa 3.8` (hàm sơ cấp).
   - Ví dụ: `Ví dụ 3.1`–`3.7`.
2. **`3.2` Hàm số hai biến số** (`nen`: `["N-DS", "N-HH"]`):
   - Lý thuyết: Không gian Euclid $\mathbb{R}^2$, khoảng cách $d(A,B)$ và tính chất, các tập con của $\mathbb{R}^2$ (hình tròn mở/đóng, điểm trong, điểm biên, điểm tụ, tập mở, bị chặn, liên thông đường, miền), `Định nghĩa 3.9` (hàm hai biến), đồ thị trong $\mathbb{R}^3$, phép toán và hàm hợp hai biến.
   - Ví dụ: `Ví dụ 3.8`, `Ví dụ 3.9`.
3. **`3.3` Giới hạn và sự liên tục của hàm hai biến** (`nen`: `["N-GH", "N-DS"]`):
   - Lý thuyết: `Định nghĩa 3.10` (giới hạn dãy điểm), `Định nghĩa 3.11`, `Định nghĩa 3.12` (giới hạn hàm hai biến + cách chứng minh không tồn tại giới hạn bằng 2 dãy), phép toán giới hạn, `Định nghĩa 3.13` (tính liên tục), `Định lý 3.1` (hàm liên tục trên tập đóng, bị chặn).
   - Ví dụ: `Ví dụ 3.10`–`3.12` và ví dụ liên tục mục 2.2 (GT tr. 33).
4. **`3.4` Đạo hàm và vi phân hàm một biến, cấp cao** (`nen`: `["N-GH", "N-DH", "N-DS"]`, `congThuc`: `["C3-1", "C3-2", "C3-4"]`):
   - Lý thuyết: `Định nghĩa 3.14` (đạo hàm tại một điểm, đạo hàm trái/phải), quy tắc tính đạo hàm (tổng/hiệu/tích/thương, hàm hợp, hàm ngược, hàm $u(x)^{v(x)}$), bảng 14 đạo hàm cơ bản, ký hiệu $o, O$, `Định nghĩa 3.15` (vi phân $\mathrm{d}f = f'(x)\mathrm{d}x$), tính bất biến vi phân cấp 1 + áp dụng đạo hàm hàm tham số, đạo hàm cấp cao + công thức Leibniz, `Định nghĩa 3.16` (vi phân cấp cao + Chú ý không bất biến).
   - Ví dụ: `Ví dụ 3.13`–`3.20`.

### 2.2 Đủ 50 câu luyện Phần A (GT tr. 85–87)
- `III-1.1` đến `III-1.6` (Bài 1 — 6 câu: tập xác định hàm 1 biến, GT có đáp số) → `baiHoc: "3.1"`
- `III-2.1` đến `III-2.4` (Bài 2 — 4 câu: tìm $f(x)$, GT không có đáp số) → `baiHoc: "3.1"`
- `III-3.1` đến `III-3.6` (Bài 3 — 6 câu: tập xác định hàm 2 biến & mô tả hình học miền trên $Oxy$, GT không có đáp số) → `baiHoc: "3.2"`
- `III-4.a` đến `III-4.d` (Bài 4 — 4 câu: đạo hàm bằng định nghĩa `C3-1`) → `baiHoc: "3.4"`
- `III-5.a` đến `III-5.g` (Bài 5 — 7 câu: tính đạo hàm) → `baiHoc: "3.4"`
- `III-6.a` đến `III-6.f` (Bài 6 — 6 câu: tính đạo hàm hàm hợp/ngược) → `baiHoc: "3.4"`
- `III-7.a` đến `III-7.f` (Bài 7 — 6 câu: tìm vi phân `C3-2`) → `baiHoc: "3.4"`
- `III-8.a`, `III-8.b` (Bài 8 — 2 câu: tìm $\Delta y, \mathrm{d}y$ và tính gần đúng $\sqrt[3]{1,02}, \sin 29^\circ$ bằng `C3-3`) → `baiHoc: "3.6"` (hoặc `3.4` cho 8a, `3.6` cho 8b — ghi rõ ánh xạ)
- `III-9.a` đến `III-9.c` (Bài 9 — 3 câu: tìm $y', y''$ và đạo hàm cấp cao nhất nếu có) → `baiHoc: "3.4"`
- `III-10.a` đến `III-10.f` (Bài 10 — 6 câu: đạo hàm cấp cao, dùng `C3-4`) → `baiHoc: "3.4"`

---

## 3. Phần B (Prompt 4B): Bài học `3.5`–`3.7` & 20 câu luyện (`Bài 11`–`Bài 15`)

### 3.1 Ba bài học cuối
5. **`3.5` Đạo hàm và vi phân hàm hai biến** (`nen`: `["N-DH", "N-DS"]`, `congThuc`: `["C3-5", "C3-6", "C3-7"]`):
   - Lý thuyết: `Định nghĩa 3.17` (đạo hàm riêng $f'_x, f'_y$), vi phân riêng, `Định nghĩa 3.18` (vi phân toàn phần $\mathrm{d}z$), `Định lý 3.2` (điều kiện đủ khả vi), `Định lý 3.3` (đạo hàm hàm hợp + ma trận Jacobi + tính bất biến $\mathrm{d}z$), `Định lý 3.4` & `Định lý 3.5` (hàm ẩn 1 biến & 2 biến), đạo hàm riêng cấp cao, `Định lý 3.6 (Schwarz)`, vi phân cấp cao hàm 2 biến (không bất biến).
   - Ví dụ: Ví dụ mục I.2 (tr. 40), `Ví dụ 3.21`–`3.26`.
6. **`3.6` Tính gần đúng, công thức Taylor** (`nen`: `["N-DH", "N-DS"]`, `congThuc`: `["C3-3", "C3-8"]`):
   - Lý thuyết: Tính gần đúng cấp 1 (hàm 1 biến và 2 biến), `Định lý 3.7 (Taylor)`, công thức Maclaurin, phần dư Lagrange $R_n(x)$ và đánh giá sai số.
   - Ví dụ: `Ví dụ 3.27`, `Ví dụ 3.28`.
7. **`3.7` Cực trị, cực trị có điều kiện, GTLN và GTNN** (`nen`: `["N-DH", "N-DS", "N-HH"]`, `congThuc`: `["C3-9", "C3-10", "C3-11", "C3-12"]`):
   - Lý thuyết: Định nghĩa cực trị địa phương & điểm dừng, `Định lý 3.8` (điều kiện cần), `Định lý 3.9` (điều kiện đủ bằng ma trận Hesse $D_1, D_2$, có ghi chú tương đương $A, B, C, \Delta$), cực trị có điều kiện (phương pháp khử & `Định lý 3.10` nhân tử Lagrange), quy trình tìm GTLN/GTNN trên miền đóng, bị chặn.
   - Ví dụ: `Ví dụ 3.29`–`3.35`.

### 3.2 Đủ 20 câu luyện Phần B (GT tr. 87–88)
- `III-11.1` đến `III-11.4` (Bài 11 — 4 câu: đạo hàm riêng cấp 1) → `baiHoc: "3.5"`
- `III-12.1` đến `III-12.4` (Bài 12 — 4 câu: vi phân toàn phần `C3-5`) → `baiHoc: "3.5"`
- `III-13.1` đến `III-13.4` (Bài 13 — 4 câu: đạo hàm riêng cấp 2) → `baiHoc: "3.5"`
- `III-14.1` đến `III-14.5` (Bài 14 — 5 câu: cực trị tự do; GT chỉ có đáp số câu 1–3, giải đủ cả 5 câu) → `baiHoc: "3.7"`
- `III-15.1` đến `III-15.3` (Bài 15 — 3 câu: GTLN, GTNN trên miền đóng) → `baiHoc: "3.7"`

## 4. Tiêu chí nghiệm thu
- [ ] Tổng `data/chuong-3.json` có đúng **7 bài học** (`3.1`–`3.7`) và đủ **70 câu luyện** (`nguon: "giáo trình"`).
- [ ] Mọi đạo hàm, đạo hàm riêng, điểm dừng, $D_1, D_2$, GTLN/GTNN đã được kiểm chứng bằng Python/SymPy.
- [ ] Không có từ cấm, không viết tắt `"..."`, 100% mã công thức hợp lệ.
