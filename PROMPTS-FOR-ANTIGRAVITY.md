# Bộ Prompt giao việc cho Google Antigravity — Web Tự Học Toán Cao Cấp

> **Chuẩn bị trước khi chạy:** Copy 3 file gốc vào thư mục `D:\Web TCC\docs\`:
> - `docs/ToanCC_2026.pdf` (giáo trình — GT)
> - `docs/ToanCaoCap_Beamer.pdf` (slide — SL)
> - `docs/y-tuong-web-toan-cao-cap.md` (đặc tả gốc)
>
> **Cách dùng:** Dán lần lượt từng prompt bên dưới vào Antigravity. Xong mỗi prompt, quay lại Gemini để review/audit trước khi chạy prompt kế tiếp.

---

## Prompt 1 — Khung web, Ngăn kéo công thức, Sổ tay & Công thức nền cấp 3
- **Model/Độ phức tạp gợi ý:** Gemini 2.5 Pro / Claude Sonnet (Trung bình)

```text
Đọc kỹ `specs/00-master-architecture.md` và `specs/01-shell-drawer-handbook-and-foundation.md` (tham chiếu thêm `docs/y-tuong-web-toan-cao-cap.md`).

Thực hiện trọn vẹn Task 1:
1. Tạo `index.html`, `css/style.css`, `js/app.js` theo đúng kiến trúc SPA hash-routing, dùng HTML/CSS/JS thuần và KaTeX CDN (chạy tĩnh trên GitHub Pages).
2. Cài đặt đầy đủ: Trang chủ (khung 5 chương), Trang bài học (đủ 5 khu vực theo thứ tự), Trang bài tập (3 nút mở dần Gợi ý / Đáp số / Lời giải mặc định đóng), Ngăn kéo công thức cạnh phải (kéo chuột + vuốt cảm ứng + nút bấm, tô sáng và cuộn tới công thức theo bước D2), Sổ tay công thức có ô tìm kiếm tức thì (D4).
3. Tạo `data/cong-thuc.json` chứa ĐẦY ĐỦ toàn bộ công thức nền cấp 3 (`N-DS`, `N-ML`, `N-LG`, `N-GH`, `N-DH`, `N-NH`, `N-HH`) và toàn bộ 38 mã công thức 5 chương (`C1-1..C1-8`, `C2-1..C2-5`, `C3-1..C3-12`, `C4-1..C4-7`, `C5-1..C5-8`).
4. Không tự thêm tính năng ngoài spec. Không viết "..." thay cho mã/dữ liệu.
5. Chạy server tĩnh kiểm thử theo mục Verification trong spec và báo cáo kết quả cùng danh sách file đã tạo.
```

---

## Prompt 2 — Trọn Chương I: Ma trận – Định thức (16 câu luyện)
- **Model/Độ phức tạp gợi ý:** Model suy luận mạnh (Cao — cần tính toán và tự kiểm tra đáp số)

```text
Đọc `specs/00-master-architecture.md`, `specs/02-chapter-1-matrices-determinants.md`, `docs/ToanCC_2026.pdf` (tr. 1–12 và tr. 83–84), `docs/ToanCaoCap_Beamer.pdf` (slide 3–26).

Tạo `data/chuong-1.json` hoàn chỉnh cho Chương I (4 bài học `1.1`–`1.4`, lý thuyết đúng số hiệu GT `Định nghĩa 1.1`–`1.6`, `Định lý 1.1`, đầy đủ ví dụ minh họa và đủ 16 câu luyện `Bài 1`–`Bài 7`).

Quy tắc bắt buộc:
- Tuyệt đối không dùng "tương tự", "dễ thấy", "đơn giản" trong lời giải; mỗi bước ghi rõ phép tính, lý do và mã công thức (`dung`).
- Tự kiểm tra toàn bộ 16 đáp số (bằng Python/SymPy hoặc tính ngược). Nếu câu nào khác đáp số GT, giữ nguyên cả hai trong báo cáo và hỏi lại, KHÔNG sửa âm thầm.
- Không cắt bớt dữ liệu bằng "...". Chạy lệnh kiểm tra JSON và khớp mã công thức với `data/cong-thuc.json`.
```

---

## Prompt 3 — Trọn Chương II: Hệ phương trình tuyến tính (10 câu luyện)
- **Model/Độ phức tạp gợi ý:** Model suy luận mạnh (Cao — có bài giải và biện luận tham số)

```text
Đọc `specs/00-master-architecture.md`, `specs/03-chapter-2-linear-systems.md`, `docs/ToanCC_2026.pdf` (tr. 13–20 và tr. 84–85), `docs/ToanCaoCap_Beamer.pdf` (slide 27–40).

Tạo `data/chuong-2.json` hoàn chỉnh cho Chương II (4 bài học `2.1`–`2.4`, giữ nguyên số hiệu `Định lý 2.1`, `Định lý 2.2`, đầy đủ ví dụ minh họa và đủ 10 câu luyện `Bài 1`–`Bài 4`, đặc biệt soạn đầy đủ lời giải biện luận từng trường hợp cho `Bài 3a, 3b`).

Bắt buộc:
- Tự kiểm tra nghiệm bằng thế ngược vào hệ gốc (dùng Python/SymPy). Nếu khác GT thì báo cả hai, không sửa âm thầm.
- Không dùng "tương tự", "dễ thấy", "đơn giản". Mọi mã công thức trong `dung` phải tồn tại trong `data/cong-thuc.json`.
```

---

## Prompt 4A — Chương III (Phần 1): Bài học 3.1–3.4 & Bài luyện 1–10 (50 câu)
- **Model/Độ phức tạp gợi ý:** Model suy luận mạnh + context lớn (Rất cao)

```text
Đọc `specs/00-master-architecture.md`, `specs/04-chapter-3-functions-derivatives.md` (Phần A), `docs/ToanCC_2026.pdf` (tr. 21–39 và tr. 85–87), `docs/ToanCaoCap_Beamer.pdf` (slide 41–67).

Tạo `data/chuong-3.json` cho Phần 1 của Chương III:
- Đầy đủ 4 bài học `3.1`, `3.2`, `3.3`, `3.4` (đúng số hiệu `Định nghĩa 3.1`–`3.16`, `Định lý 3.1`).
- Đầy đủ 50 câu luyện của `Bài 1` đến `Bài 10` (phần lớn GT không có đáp số nên phải giải tay chi tiết từng bước và kiểm tra bằng Python/SymPy).
- Không dùng "tương tự", "dễ thấy", "đơn giản", không viết "...". Kiểm tra JSON hợp lệ sau khi ghi.
```

---

## Prompt 4B — Chương III (Phần 2): Bài học 3.5–3.7 & Bài luyện 11–15 (20 câu)
- **Model/Độ phức tạp gợi ý:** Model suy luận mạnh (Cao)

```text
Đọc `specs/00-master-architecture.md`, `specs/04-chapter-3-functions-derivatives.md` (Phần B), `docs/ToanCC_2026.pdf` (tr. 40–53 và tr. 87–88), `docs/ToanCaoCap_Beamer.pdf` (slide 68–86).

Bổ sung vào `data/chuong-3.json` Phần 2 của Chương III:
- Đầy đủ 3 bài học `3.5`, `3.6`, `3.7` (đúng số hiệu `Định nghĩa 3.17`–`3.18`, `Định lý 3.2`–`3.10`; giữ ký hiệu Hesse $D_1, D_2$ của GT và chú thích tương đương $A, B, C, \Delta$).
- Đầy đủ 20 câu luyện của `Bài 11` đến `Bài 15` (cực trị tự do, cực trị có điều kiện, GTLN/GTNN trên miền đóng).
- Tự kiểm tra toàn bộ đạo hàm riêng, điểm dừng, $D_1, D_2$ và GTLN/GTNN bằng Python/SymPy. Báo cáo nếu có điểm khác GT.
- Xác nhận tổng `chuong-3.json` đủ 7 bài học và đúng 70 câu luyện.
```

---

## Prompt 5A — Chương IV (Phần 1): Bài học 4.1–4.3 & Bài luyện 1–2 (34 câu)
- **Model/Độ phức tạp gợi ý:** Model suy luận mạnh (Rất cao — tích phân bất định nhiều câu)

```text
Đọc `specs/00-master-architecture.md`, `specs/05-chapter-4-integrals.md` (Phần A), `docs/ToanCC_2026.pdf` (tr. 54–62 và tr. 88–89), `docs/ToanCaoCap_Beamer.pdf` (slide 87–102).

Tạo `data/chuong-4.json` cho Phần 1 của Chương IV:
- Đầy đủ 3 bài học `4.1`, `4.2`, `4.3` (đúng số hiệu `Định nghĩa 4.1`–`4.2`, `Định lý 4.1`).
- Đầy đủ 34 câu luyện của `Bài 1` (23 câu — giải đầy đủ cả 12 câu GT ghi "đơn giản") và `Bài 2` (11 câu).
- Tự kiểm tra MỌI nguyên hàm bằng cách đạo hàm ngược lại (dùng Python/SymPy). Nếu khác đáp số GT thì giữ báo cáo cả hai, không sửa âm thầm.
```

---

## Prompt 5B — Chương IV (Phần 2): Bài học 4.4–4.5, Bài luyện 3–4 (12 câu) & Bài bổ sung TPSR
- **Model/Độ phức tạp gợi ý:** Model suy luận mạnh (Cao)

```text
Đọc `specs/00-master-architecture.md`, `specs/05-chapter-4-integrals.md` (Phần B), `docs/ToanCC_2026.pdf` (tr. 62–71 và tr. 89–90), `docs/ToanCaoCap_Beamer.pdf` (slide 103–114).

Bổ sung vào `data/chuong-4.json` Phần 2 của Chương IV:
- Đầy đủ 2 bài học `4.4`, `4.5` (đúng số hiệu `Định nghĩa 4.3`–`4.8`, `Mệnh đề 4.2`, `Hệ quả 4.3`, `Định lý 4.4`–`4.5`).
- Đầy đủ 12 câu luyện của `Bài 3` (4 câu) và `Bài 4` (8 câu).
- Soạn thêm bài tập **Tích phân suy rộng** (cả loại 1 và loại 2, xét hội tụ và tính giá trị) theo D5, gắn `nguon: "bổ sung"`.
- Kiểm tra mọi tích phân xác định & suy rộng bằng Python/SymPy. Xác nhận `chuong-4.json` đủ 5 bài học, 46 câu GT + các câu bổ sung.
```

---

## Prompt 6 — Trọn Chương V: Phương trình vi phân (31 câu GT + Bài bổ sung)
- **Model/Độ phức tạp gợi ý:** Model suy luận mạnh (Cao)

```text
Đọc `specs/00-master-architecture.md`, `specs/06-chapter-5-differential-equations.md`, `docs/ToanCC_2026.pdf` (tr. 72–82 và tr. 90–93), `docs/ToanCaoCap_Beamer.pdf` (slide 115–131).

Tạo `data/chuong-5.json` hoàn chỉnh cho Chương V:
- Đầy đủ 4 bài học `5.1`–`5.4` (đúng số hiệu `Định nghĩa 5.1`–`5.7`, `Định lý 5.1`–`5.3`).
- Đầy đủ 31 câu luyện `Bài 1`–`Bài 5` trong GT.
- Soạn thêm bài tập **Phương trình Bernoulli** và **Phương trình cấp 2 khuyết** (`khuyết x`, `khuyết y`, `khuyết y, y'`) theo D5, gắn `nguon: "bổ sung"`.
- Kiểm tra từng nghiệm bằng cách thế ngược vào phương trình vi phân ban đầu (dùng Python/SymPy). Nếu khác đáp số GT thì báo cả hai và hỏi lại.
```

---

## Prompt 7 — Kiểm thử tổng thể (QA) & Hướng dẫn đăng GitHub Pages
- **Model/Độ phức tạp gợi ý:** Flash / Sonnet (Nhẹ — chạy script audit)

```text
Đọc `specs/07-qa-audit-and-github-pages.md`.

1. Viết và chạy script kiểm tra toàn bộ dự án (`scripts/verify_data.py`, không ảnh hưởng tới file web tĩnh):
   - Đếm đủ 173 câu GT + đủ 3 nhóm bài `"bổ sung"` (D5).
   - Kiểm tra 100% mã công thức trong `nen`, `congThuc`, `loiGiai[].dung` đều tồn tại trong `data/cong-thuc.json`.
   - Quét cấm các từ "tương tự", "dễ thấy", "đơn giản", "..." trong toàn bộ trường `loiGiai`.
   - Kiểm tra cú pháp LaTeX (cặp dấu `$`, ngoặc `{}`).
2. Mở thử trên trình duyệt (desktop 1280px và mobile 390px) kiểm tra: KaTeX render không lỗi, ngăn công thức kéo/đóng mượt, tô sáng đúng bước, tìm kiếm Sổ tay chạy đúng.
3. Tạo file `README.md` ngắn gọn hướng dẫn đăng lên GitHub Pages.
```
