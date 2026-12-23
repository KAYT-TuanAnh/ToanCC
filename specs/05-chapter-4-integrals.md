# Spec 05 — Chương IV: Phép tính tích phân

> **Chia 2 phiên giao việc (Prompt 5A & Prompt 5B)** để giải kỹ từng bước toàn bộ 46 câu GT (gồm cả 12 câu GT ghi "đơn giản") + bài bổ sung tích phân suy rộng (D5).

## 1. Phạm vi file
- Tạo mới (5A) và cập nhật bổ sung (5B): `data/chuong-4.json`
- Nguồn: GT (`docs/ToanCC_2026.pdf`, tr. 54–71 & tr. 88–90), SL (`docs/ToanCaoCap_Beamer.pdf`, slide 87–114).

---

## 2. Phần A (Prompt 5A): Bài học `4.1`–`4.3` & 34 câu luyện (`Bài 1`–`Bài 2`)

### 2.1 Ba bài học đầu
1. **`4.1` Nguyên hàm và tích phân bất định** (`nen`: `["N-DH", "N-NH"]`):
   - Lý thuyết: `Định nghĩa 4.1` (nguyên hàm), `Định lý 4.1` ($F(x)+C$), `Định nghĩa 4.2` (tích phân bất định), bảng 12 tích phân cơ bản (GT tr. 55), 3 tính chất cơ bản.
   - Ví dụ: `Ví dụ 4.1` (a, b, c).
2. **`4.2` Đổi biến số và tích phân từng phần** (`nen`: `["N-DH", "N-NH"]`, `congThuc`: `["C4-1", "C4-3"]`):
   - Lý thuyết: Công thức đổi biến số `C4-3`, công thức tích phân từng phần `C4-1`.
   - Ví dụ: `Ví dụ 4.2` (a, b), `Ví dụ 4.3` (a, b, c).
3. **`4.3` Tích phân hàm hữu tỉ, vô tỉ, lượng giác** (`nen`: `["N-DS", "N-LG", "N-NH"]`, `congThuc`: `["C4-4", "C4-5"]`):
   - Lý thuyết: 4 dạng phân thức hữu tỉ cơ bản ($I_1, I_2, I_3, I_k$ và công thức truy hồi $J_{k+1}$), quy trình trường hợp tổng quát; hàm vô tỉ (phép thế Euler 1 & 2, đổi biến lượng giác `C4-5`, tích phân nhị thức Chebyshev 3 trường hợp); hàm lượng giác (phép thế tổng quát $t = \tan(x/2)$ `C4-4`, 3 trường hợp chẵn lẻ, dạng $\int \sin^m x \cos^n x\,\mathrm{d}x$); bảng 7 tích phân cần nhớ (GT tr. 62).
   - Ví dụ: `Ví dụ 4.4`–`4.10`.

### 2.2 Đủ 34 câu luyện Phần A (GT tr. 88–89)
- `IV-1.1` đến `IV-1.23` (Bài 1 — **23 câu**; **bắt buộc giải đầy đủ cả 12 câu GT chỉ ghi "đơn giản"**: 1, 2, 3, 4, 5, 6, 9, 10, 11, 13, 19, 20) → phân bổ về `4.1`, `4.2`, `4.3` theo phương pháp chính của từng câu.
- `IV-2.1` đến `IV-2.11` (Bài 2 — **11 câu**: từng phần, hữu tỉ, vô tỉ, lượng giác) → `baiHoc: "4.3"` (hoặc `"4.2"` cho câu 1).

---

## 3. Phần B (Prompt 5B): Bài học `4.4`–`4.5`, 12 câu GT (`Bài 3`–`Bài 4`) & Bài bổ sung TPSR

### 3.1 Hai bài học cuối
4. **`4.4` Tích phân xác định và Newton – Leibniz** (`nen`: `["N-NH", "N-LG"]`, `congThuc`: `["C4-2", "C4-3", "C4-1"]`):
   - Lý thuyết: Phân hoạch $\pi$, tổng tích phân $\sigma_\pi$, `Định nghĩa 4.3`, `Định nghĩa 4.4` (khả tích Riemann), `Mệnh đề 4.2` (điều kiện đủ khả tích), Tính chất 1–5 + `Hệ quả 4.3` + phản ví dụ Dirichlet (`Ví dụ 4.12`), `Định lý 4.4 (Newton – Leibniz)`, `Định lý 4.5` (đổi biến $x = \varphi(t)$ và chú ý $t = \varphi(x)$ phải đơn điệu ngặt), tích phân từng phần xác định.
   - Ví dụ: `Ví dụ 4.11`–`4.16`.
5. **`4.5` Tích phân suy rộng** (`nen`: `["N-GH", "N-NH"]`, `congThuc`: `["C4-6", "C4-7", "C4-2"]`):
   - Lý thuyết: `Định nghĩa 4.5`, `Định nghĩa 4.6` (loại 1 — cận vô hạn) & tính chất, `Định nghĩa 4.7`, `Định nghĩa 4.8` (loại 2 — hàm không giới nội, điểm kỳ dị), cách tính (từng phần, đổi biến theo giới hạn), mối liên hệ giữa loại 1 và loại 2 ($x = a + 1/y$), tiêu chuẩn mẫu `C4-6` và `C4-7`.
   - Ví dụ: `Ví dụ 4.17`–`4.20`.

### 3.2 Đủ 12 câu luyện GT (tr. 89–90) + Bài bổ sung (D5)
- `IV-3.1` đến `IV-3.4` (Bài 3 — 4 câu tích phân bất định tổng hợp) → `baiHoc: "4.3"`
- `IV-4.1` đến `IV-4.8` (Bài 4 — 8 câu tích phân xác định) → `baiHoc: "4.4"`
- **Bài bổ sung (`nguon: "bổ sung"`, `baiHoc: "4.5"`):** Soạn tối thiểu **4 câu** (`IV-BS.1` đến `IV-BS.4`) phủ đủ:
  1. Tích phân suy rộng loại 1 hội tụ (tính bằng giới hạn + đối chiếu `C4-6`).
  2. Tích phân suy rộng loại 1 phân kỳ (tính giới hạn ra $+\infty$).
  3. Tích phân suy rộng loại 2 có điểm kỳ dị ở cận (áp dụng `C4-7`).
  4. Tích phân suy rộng loại 2 có điểm kỳ dị nằm bên trong đoạn lấy tích phân (tách tại điểm kỳ dị theo `Định nghĩa 4.8`).

## 4. Tiêu chí nghiệm thu & Kiểm tra toán học
- [ ] Tổng `data/chuong-4.json` có **5 bài học** (`4.1`–`4.5`), đúng **46 câu GT** (`nguon: "giáo trình"`) + **>= 4 câu bổ sung** (`nguon: "bổ sung"`).
- [ ] Kiểm tra 100% nguyên hàm bằng đạo hàm ngược $F'(x) - f(x) = 0$ trong SymPy, và kiểm tra mọi tích phân xác định/suy rộng bằng tính giá trị số/tượng trưng. Báo cáo nếu câu nào khác đáp số in trong GT (không sửa âm thầm).
- [ ] Không có từ cấm, không viết tắt `"..."`, 100% mã công thức hợp lệ.
