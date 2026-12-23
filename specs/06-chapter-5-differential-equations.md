# Spec 06 — Chương V: Phương trình vi phân

## 1. Mục tiêu
Hoàn thiện trọn bộ dữ liệu Chương V trong `data/chuong-5.json` đúng theo GT (`docs/ToanCC_2026.pdf`, tr. 72–82 & tr. 90–93), SL (`docs/ToanCaoCap_Beamer.pdf`, slide 115–131) và yêu cầu bài bổ sung D5.

## 2. Phạm vi file
- Tạo mới: `data/chuong-5.json`

## 3. Nội dung bắt buộc

### 3.1 Bốn bài học (`5.1` – `5.4`)
1. **`5.1` Khái niệm chung & Điều kiện tồn tại nghiệm** (`nen`: `["N-DH", "N-NH"]`):
   - Lý thuyết: Phương trình vi phân cấp 1 $F(x,y,y')=0$, `Định nghĩa 5.1` (nghiệm riêng, đường cong tích phân), `Định nghĩa 5.2` (nghiệm tổng quát, nghiệm kỳ dị), nghiệm dạng ẩn (tích phân tổng quát/riêng), `Định lý 5.1` (tồn tại và duy nhất nghiệm cấp 1).
2. **`5.2` Phương trình vi phân cấp 1** (`nen`: `["N-DH", "N-NH", "N-ML", "N-LG"]`, `congThuc`: `["C5-1", "C5-2", "C5-3", "C5-4"]`):
   - Lý thuyết: Phương trình tách biến `C5-1` (kèm chú ý nghiệm kỳ dị khi chia), `Định nghĩa 5.3` & `Định nghĩa 5.4` (phương trình thuần nhất/đẳng cấp `C5-2`), `Định nghĩa 5.5` (tuyến tính cấp 1 — biến thiên hằng số `C5-3`), `Định nghĩa 5.6` (Bernoulli `C5-4`, đặt $z = y^{1-\alpha}$).
   - Ví dụ: `Ví dụ 5.1`–`5.5`.
3. **`5.3` Phương trình vi phân cấp 2 — Khái niệm & Phương trình khuyết** (`nen`: `["N-DH", "N-NH", "N-ML"]`):
   - Lý thuyết: `Định nghĩa 5.7` (PTVP cấp 2), `Định lý 5.2` (bài toán Cauchy), nghiệm tổng quát & nghiệm riêng; 3 dạng phương trình khuyết: khuyết $x$ (đặt $u=y', y'' = u\frac{\mathrm{d}u}{\mathrm{d}y}$), khuyết $y$ (đặt $u=y'$), khuyết $y, y'$ (tích phân hai lần).
   - Ví dụ: `Ví dụ 5.6`–`5.8`.
4. **`5.4` Phương trình vi phân tuyến tính cấp 2 hệ số hằng** (`nen`: `["N-DS", "N-ML", "N-LG", "N-DH", "N-NH"]`, `congThuc`: `["C5-5", "C5-6", "C5-7", "C5-8"]`):
   - Lý thuyết: Dạng $y'' + py' + qy = f(x)$, phương trình thuần nhất liên kết & phương trình đặc trưng `C5-5` + 3 trường hợp nghiệm `C5-6`; không thuần nhất: `Định lý 5.3` (biến thiên hằng số), phương pháp hệ số bất định Trường hợp 1 (`C5-7`), Trường hợp 2 (`C5-8`) và Trường hợp 3 (nguyên lý chồng chất nghiệm).
   - Ví dụ: `Ví dụ 5.9`–`5.14`.

### 3.2 Đủ 31 câu luyện GT (tr. 90–93) + Bài bổ sung (D5)
- `V-1.a` đến `V-1.h` (Bài 1 — 8 câu: tách biến, lưu ý kiểm tra nghiệm kỳ dị & điều kiện đầu) → `baiHoc: "5.2"`
- `V-2.a` đến `V-2.g` (Bài 2 — 7 câu: đẳng cấp) → `baiHoc: "5.2"`
- `V-3.a` đến `V-3.d` (Bài 3 — 4 câu: đẳng cấp) → `baiHoc: "5.2"`
- `V-4.a` đến `V-4.d` (Bài 4 — 4 câu: tuyến tính cấp 1) → `baiHoc: "5.2"`
- `V-5.a` đến `V-5.h` (Bài 5 — 8 câu: tuyến tính cấp 2 hệ số hằng) → `baiHoc: "5.4"`
- **Bài bổ sung (`nguon: "bổ sung"`):** Soạn tối thiểu **5 câu**:
  - `V-BS.1`, `V-BS.2` (`baiHoc: "5.2"`): 2 câu **Phương trình Bernoulli** (`C5-4`, ví dụ $\alpha = 2$ và $\alpha = -1$ hoặc $\alpha = 1/2$, nhớ xét nghiệm $y = 0$).
  - `V-BS.3`, `V-BS.4`, `V-BS.5` (`baiHoc: "5.3"`): 3 câu **Phương trình cấp 2 khuyết** phủ đủ cả 3 dạng: khuyết $x$, khuyết $y$, và khuyết $y, y'$ (có điều kiện đầu Cauchy).

## 4. Tiêu chí nghiệm thu & Kiểm tra toán học
- [ ] Tổng `data/chuong-5.json` có **4 bài học** (`5.1`–`5.4`), đúng **31 câu GT** (`nguon: "giáo trình"`) + **>= 5 câu bổ sung** (`nguon: "bổ sung"`).
- [ ] Kiểm tra 100% nghiệm bằng cách thế ngược vào phương trình vi phân gốc trong Python/SymPy (kể cả điều kiện đầu). Nếu câu nào khác đáp số GT thì ghi nhận rõ cả 2 kết quả và hỏi lại, không sửa âm thầm.
- [ ] Không có từ cấm, không viết tắt `"..."`, 100% mã công thức hợp lệ.
