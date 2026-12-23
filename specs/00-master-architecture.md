# Spec 00 — Kiến trúc tổng thể & Quy tắc bất biến

## 1. Mục tiêu
Xây dựng website tĩnh tự học **Toán cao cấp** bằng tiếng Việt (theo giáo trình Trường Đại học Đồng Nai — `docs/ToanCC_2026.pdf` và slide `docs/ToanCaoCap_Beamer.pdf`), đúng 100% đặc tả `docs/y-tuong-web-toan-cao-cap.md` (Y1–Y9, D1–D6), đăng trực tiếp lên GitHub Pages không cần backend hay bước build.

## 2. Quy tắc bất biến (áp dụng cho mọi Task)
1. **Nguồn chuẩn:** `ToanCC_2026.pdf` (GT) là nguồn chính cho định nghĩa, định lý, ký hiệu, số hiệu và bài tập. `ToanCaoCap_Beamer.pdf` (SL) chỉ dùng cho tóm tắt, ví dụ nhanh và tổng kết chương.
   - *Lưu ý lỗi in trên SL cần bỏ qua:* Slide 114/134 ghi nhầm "Phần bài tập Chương V: các bài 1–4" (đúng là Chương IV); Slide 132/134 ghi nhầm "Chương IV. Phép tính vi phân" (đúng là Phép tính tích phân).
2. **Giữ nguyên ký hiệu GT:** $A^\mathsf{T}$, $\det A$, $|A|$, $M_{ij}$, $A_{ij}$, $\rho(A)$, $(A \mid B)$, $\mathrm{d}z$, $f'_x$, $f''_{x^2}$.
   - *Lưu ý Chương III (Định lý 3.9, tr. 48 GT):* GT dùng ký hiệu ma trận Hesse $D_1 = f''_{x^2}(M_0)$, $D_2 = |Hf|$. Hiển thị theo ký hiệu GT và chú thích tương đương ($D_1 = A,\; D_2 = AC - B^2 = \Delta$).
3. **Không tự thêm tính năng ngoài đặc tả** (không thêm đăng nhập, dark mode phức tạp, bảng xếp hạng, AI chat, quiz trắc nghiệm...).
4. **Quy tắc lời giải:** Tuyệt đối KHÔNG dùng các cụm `"tương tự"`, `"dễ thấy"`, `"đơn giản"` trong lời giải. Mỗi bước phải ghi rõ **phép tính**, **lý do** và **mã công thức** áp dụng.
5. **Tự kiểm tra toán học:** Mọi đáp số phải được kiểm chứng bằng thế ngược, đạo hàm ngược hoặc tính toán bằng Python/SymPy. Nếu kết quả khác đáp số in trong GT, **không sửa âm thầm** — báo cáo rõ cả 2 kết quả để chủ dự án quyết định.
6. **Không viết tắt dữ liệu/mã:** Cấm dùng `"..."` hay `"làm tiếp tương tự"` thay cho nội dung thật.
7. **Nhãn bài soạn thêm:** Mọi bài tập soạn thêm theo D5 (Tích phân suy rộng, Bernoulli, Phương trình cấp 2 khuyết) bắt buộc có `"nguon": "bổ sung"` và hiển thị huy hiệu `Bổ sung` trên giao diện.

## 3. Cấu trúc thư mục chuẩn
```text
D:\Web TCC\
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
├── data/
│   ├── cong-thuc.json
│   ├── chuong-1.json
│   ├── chuong-2.json
│   ├── chuong-3.json
│   ├── chuong-4.json
│   └── chuong-5.json
├── docs/                  # Tài liệu gốc (không nạp trực tiếp từ web)
└── specs/                 # Tài liệu đặc tả giao việc
```

## 4. Schema JSON chuẩn

### 4.1 `data/cong-thuc.json`
```json
{
  "nhom": [
    { "ma": "N-DS", "ten": "Đại số", "loai": "nen" },
    { "ma": "C1", "ten": "Chương I. Ma trận – Định thức", "loai": "chuong" }
  ],
  "congThuc": [
    {
      "ma": "N-DS-1",
      "nhom": "N-DS",
      "ten": "Bình phương của tổng, hiệu và hiệu hai bình phương",
      "bieuThuc": "(a \\pm b)^2 = a^2 \\pm 2ab + b^2; \\quad a^2 - b^2 = (a-b)(a+b)",
      "ghiChu": "",
      "tuKhoa": ["hằng đẳng thức", "phân tích nhân tử", "đại số"]
    }
  ]
}
```
- Quy ước mã:
  - Công thức nền cấp 3: `N-DS-*`, `N-ML-*`, `N-LG-*`, `N-GH-*`, `N-DH-*`, `N-NH-*`, `N-HH-*`.
  - Công thức chương: giữ nguyên mã `C1-1`..`C1-8`, `C2-1`..`C2-5`, `C3-1`..`C3-12`, `C4-1`..`C4-7`, `C5-1`..`C5-8` theo mục 4 đặc tả gốc.
  - Khi một bước giải hoặc bài tập tham chiếu mã nhóm (vd `"N-DH"`), ngăn kéo mở/hiển thị toàn bộ công thức thuộc nhóm `N-DH`; khi tham chiếu mã cụ thể (vd `"N-DH-3"`, `"C1-5"`), tô sáng và cuộn tới đúng thẻ công thức đó.

### 4.2 `data/chuong-<1..5>.json`
```json
{
  "so": 1,
  "ma": "C1",
  "ten": "Chương I. Ma trận – Định thức",
  "moTaNen": "Số học với số âm và phân số, hằng đẳng thức, phân tích nhân tử, sin²x + cos²x = 1.",
  "nen": ["N-DS", "N-LG"],
  "tongKet": ["..."],
  "baiHoc": [
    {
      "ma": "1.1",
      "ten": "Ma trận",
      "nen": ["N-DS"],
      "lyThuyet": [
        {
          "loai": "dinhNghia | dinhLy | menhDe | heQua | chuY | vanBan",
          "soHieu": "Định nghĩa 1.1",
          "tieuDe": "Ma trận cấp m × n",
          "noiDung": "Chuỗi HTML/text có công thức $...$ hoặc $$...$$"
        }
      ],
      "congThuc": ["C1-1"],
      "viDu": [
        {
          "soHieu": "Ví dụ 1.4a",
          "de": "...",
          "loiGiai": [
            { "buoc": "...", "lyDo": "...", "dung": ["C1-1"] }
          ]
        }
      ],
      "baiTap": ["I-1.a", "I-1.b"]
    }
  ],
  "baiTap": [
    {
      "ma": "I-1.a",
      "baiHoc": "1.1",
      "de": "...",
      "nen": ["N-DS"],
      "congThuc": ["C1-1"],
      "goiY": "...",
      "dapSo": "...",
      "loiGiai": [
        { "buoc": "...", "lyDo": "...", "dung": ["C1-1"] }
      ],
      "nguon": "giáo trình"
    }
  ]
}
```

## 5. Quy ước LaTeX & KaTeX
- Công thức inline dùng `$...$`, công thức khối dùng `$$...$$`.
- Dùng KaTeX + `auto-render` qua CDN `cdn.jsdelivr.net` (phiên bản cố định `0.16.11`).
- Trong JSON, nhớ escape dấu `\` thành `\\` (ví dụ `\\frac{1}{2}`, `\\det A`).
