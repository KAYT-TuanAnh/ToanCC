# Đặc tả web học Toán cao cấp

Nguồn: `ToanCC_2026.pdf` (giáo trình, gọi là GT) và `ToanCaoCap_Beamer.pdf` (slide, gọi là SL).

## 1. Mục tiêu và yêu cầu
| Mã | Yêu cầu |
|---|---|
| Y1 | Đầy đủ lý thuyết theo GT và SL |
| Y2 | Đầy đủ công thức |
| Y3 | Có bài tập ví dụ minh họa |
| Y4 | Có bài tập để luyện |
| Y5 | Bài luyện có đáp án |
| Y6 | Có giải thích chi tiết |
| Y7 | Đầy đủ công thức giải tích cấp 3 và kiến thức nền |
| Y8 | Mỗi phần chú thích cần kiến thức nền gì để làm được bài |
| Y9 | Bấm vào bài tập thì có sẵn chỗ kéo qua xem công thức của bài |

Ý tưởng bổ sung đã duyệt:
| Mã | Ý tưởng |
|---|---|
| D1 | Đáp án mở dần 3 mức: gợi ý, đáp số, lời giải từng bước |
| D2 | Khi xem lời giải, ngăn công thức tô sáng công thức đang dùng ở bước đó |
| D3 | Bấm nhãn kiến thức nền (ví dụ "đạo hàm") thì mở công thức phần đó |
| D4 | Sổ tay công thức có ô tìm kiếm |
| D5 | Soạn thêm bài cho tích phân suy rộng, Bernoulli, phương trình khuyết; gắn nhãn "bổ sung" |
| D6 | HTML, CSS, JavaScript; công thức bằng KaTeX; đăng trên GitHub Pages |

## 2. Quy tắc nội dung
- GT là nguồn chính cho định nghĩa, định lý, chứng minh. SL dùng cho tóm tắt, ví dụ nhanh và tổng kết chương.
- Giữ nguyên ký hiệu của GT: AᵀA, det A, Mij, Aij, ρ(A), (A|B), dz, fx′.
- Mỗi định nghĩa, định lý giữ số hiệu theo GT (ví dụ Định lý 3.9).
- Công thức có mã riêng để liên kết với bước giải: nền là N…, chương là C1… đến C5….

## 3. Các màn hình
### 3.1 Trang chủ
- Danh sách 5 chương, mỗi chương ghi tên các bài học và kiến thức nền cần có.
- Đường vào Sổ tay công thức.

### 3.2 Trang bài học
Thứ tự trên trang:
1. Nhãn "Cần biết trước" (Y8), bấm vào mở công thức nền (D3).
2. Lý thuyết (Y1).
3. Công thức của bài (Y2).
4. Ví dụ minh họa, giải từng bước (Y3, Y6).
5. Danh sách bài luyện (Y4).

### 3.3 Trang bài tập
- Phần chính: mã bài, đề, nhãn kiến thức nền, ba nút "Gợi ý", "Đáp số", "Lời giải" (D1). Ban đầu cả ba đều đóng.
- Lời giải chia bước, mỗi bước có phép tính và lý do.
- Ngăn công thức (Y9): kéo từ cạnh phải bằng chuột hoặc ngón tay, cũng mở được bằng nút "Công thức". Kéo ngược lại để đóng.
- Trong ngăn: nhóm "Công thức của bài" ở trên, nhóm "Kiến thức nền" ở dưới.
- Bấm vào bước nào thì công thức của bước đó được tô sáng và cuộn tới (D2).

### 3.4 Sổ tay công thức
- Nhóm theo kiến thức nền và theo chương.
- Ô tìm kiếm theo tên hoặc từ khóa (D4), ví dụ "Sarrus", "từng phần".

## 4. Nội dung từng chương
Số trong ngoặc là số câu nhỏ của bài.

### Chương I. Ma trận, định thức
Nền: số học với số âm và phân số, hằng đẳng thức, phân tích nhân tử, sin²x + cos²x = 1.

Bài học:
- 1.1 Ma trận: định nghĩa; ma trận vuông, đơn vị, tam giác; bằng nhau; chuyển vị; cộng, nhân với số, nhân hai ma trận; tính chất.
- 1.2 Định thức: cấp 2, cấp 3, quy tắc Sarrus; định thức con, phần bù đại số; định lý Laplace; tính chất.
- 1.3 Ma trận nghịch đảo: định nghĩa, tính chất; phương pháp phụ hợp; Gauss–Jordan.
- 1.4 Hạng: định nghĩa; phương pháp bổ sung; biến đổi sơ cấp.

Công thức:
- C1-1: (AB)ij = Σk aik·bkj (số cột A bằng số hàng B)
- C1-2: det cấp 2 = a11·a22 − a12·a21
- C1-3: Sarrus cho cấp 3
- C1-4: Aij = (−1)^(i+j)·Mij
- C1-5: det A = Σj aij·Aij (khai triển theo hàng i)
- C1-6: A⁻¹ = (1/det A)·(Aij)ᵀ, khi det A ≠ 0
- C1-7: ρ(A) = số hàng khác 0 sau khi đưa về bậc thang
- C1-8: Đổi chỗ hai hàng thì định thức đổi dấu; cộng vào một hàng bội của hàng khác thì không đổi; hai hàng tỉ lệ thì bằng 0

| Bài luyện | Nội dung | Đáp án trong GT | Công thức |
|---|---|---|---|
| 1 (2) | Cộng, nhân ma trận | Có | C1-1 |
| 2 (4) | Định thức cấp 4 | Có | C1-4, C1-5 |
| 3 (1) | Chứng minh định thức Vandermonde | Hướng dẫn | C1-5 |
| 4 (2) | Tính không khai triển | Hướng dẫn | C1-8, N-LG |
| 5 (1) | Chứng minh hai định thức bằng nhau | Có | C1-3 |
| 6 (3) | Tìm hạng | Có | C1-7 |
| 7 (3) | Hạng theo tham số | Có | C1-7 |

### Chương II. Hệ phương trình tuyến tính
Nền: phương pháp thế và cộng đại số, giải phương trình chứa tham số. Cần học Chương I trước.

Bài học:
- 2.1 Khái niệm, hệ thuần nhất, hệ Cramer.
- 2.2 Định lý Kronecker–Capelli.
- 2.3 Giải bằng Cramer, ma trận nghịch đảo, Gauss.
- 2.4 Giải và biện luận.

Công thức:
- C2-1: Hệ có nghiệm khi và chỉ khi ρ(A) = ρ(A|B)
- C2-2: Hạng bằng n: nghiệm duy nhất; hạng r < n: vô số nghiệm, n − r tham số
- C2-3: xj = Dj / D, khi D ≠ 0
- C2-4: X = A⁻¹·B
- C2-5: Ba phép biến đổi sơ cấp trên hàng

| Bài luyện | Nội dung | Đáp án trong GT | Công thức |
|---|---|---|---|
| 1 (3) | Hệ 3 ẩn | Có | C2-3, C2-5 |
| 2 (3) | Giải bằng Gauss | Có | C2-1, C2-5 |
| 3 (2) | Giải và biện luận | Hướng dẫn, cần soạn lời giải | C2-1, C2-3 |
| 4 (2) | Hệ nhiều ẩn | Có | C2-2, C2-5 |

### Chương III. Hàm số và phép tính vi phân
Nền: tập xác định, đồ thị, giới hạn, đạo hàm cấp 3, xét dấu, đường tròn và parabol.

Bài học:
- 3.1 Hàm một biến: định nghĩa, phép toán, hàm hợp, hàm ngược; chẵn lẻ, đơn điệu, tuần hoàn, bị chặn; hàm sơ cấp, lượng giác ngược, hyperbolic.
- 3.2 Hàm hai biến: không gian R², tập xác định, đồ thị.
- 3.3 Giới hạn và liên tục của hàm hai biến.
- 3.4 Đạo hàm và vi phân hàm một biến, cấp cao.
- 3.5 Đạo hàm riêng, vi phân toàn phần, hàm hợp, hàm ẩn, định lý Schwarz.
- 3.6 Tính gần đúng, công thức Taylor.
- 3.7 Cực trị, cực trị có điều kiện (Lagrange), giá trị lớn nhất và nhỏ nhất.

Công thức:
- C3-1: f′(x0) = lim [f(x0+Δx) − f(x0)]/Δx khi Δx → 0
- C3-2: dy = f′(x)dx
- C3-3: f(x0+Δx) ≈ f(x0) + f′(x0)Δx
- C3-4: (uv)⁽ⁿ⁾ = Σ C(n,k)·u⁽ᵏ⁾·v⁽ⁿ⁻ᵏ⁾
- C3-5: dz = fx′dx + fy′dy
- C3-6: dz/dt = fx′·x′(t) + fy′·y′(t)
- C3-7: Hàm ẩn F(x,y) = 0: y′ = −Fx′/Fy′, khi Fy′ ≠ 0
- C3-8: f(x) = Σ f⁽ᵏ⁾(x0)(x−x0)ᵏ/k! (k = 0..n) + phần dư
- C3-9: Điểm dừng: fx′ = 0 và fy′ = 0
- C3-10: A = fxx″, B = fxy″, C = fyy″, Δ = AC − B²
- C3-11: Δ > 0, A > 0: cực tiểu; Δ > 0, A < 0: cực đại; Δ < 0: không cực trị; Δ = 0: xét thêm
- C3-12: L = f(x,y) + λ·φ(x,y), với ràng buộc φ = 0

| Bài luyện | Nội dung | Đáp án trong GT | Công thức |
|---|---|---|---|
| 1 (6) | Tập xác định hàm một biến | Có | N-DS, N-ML, N-LG |
| 2 (4) | Tìm f(x) | Không | Hàm hợp |
| 3 (6) | Tập xác định hàm hai biến, vẽ miền | Không | N-DS, N-HH |
| 4 (4) | Đạo hàm bằng định nghĩa | Không | C3-1 |
| 5 (7), 6 (6) | Tính đạo hàm | Không | N-DH |
| 7 (6), 8 (2) | Vi phân, tính gần đúng | Không | C3-2, C3-3 |
| 9 (3), 10 (6) | Đạo hàm cấp cao | Không | C3-4 |
| 11 (4), 12 (4), 13 (4) | Đạo hàm riêng, vi phân toàn phần | Không | C3-5 |
| 14 (5) | Cực trị | Câu 1–3 | C3-9 đến C3-11 |
| 15 (3) | Lớn nhất, nhỏ nhất trên miền | Không | C3-9, biên miền |

### Chương IV. Phép tính tích phân
Nền: đạo hàm, bảng nguyên hàm cấp 3, lượng giác, phân tích phân thức, giới hạn.

Bài học:
- 4.1 Nguyên hàm, tích phân bất định, tính chất.
- 4.2 Đổi biến số, từng phần.
- 4.3 Hàm hữu tỉ, vô tỉ (phép thế Euler, lượng giác), lượng giác.
- 4.4 Tích phân xác định, Newton–Leibniz.
- 4.5 Tích phân suy rộng loại 1, loại 2 và liên hệ.

Công thức:
- C4-1: ∫u dv = uv − ∫v du
- C4-2: ∫ từ a đến b f(x)dx = F(b) − F(a)
- C4-3: ∫f(φ(x))·φ′(x)dx = ∫f(t)dt, t = φ(x)
- C4-4: t = tan(x/2): sin x = 2t/(1+t²), cos x = (1−t²)/(1+t²), dx = 2dt/(1+t²)
- C4-5: √(a²−x²): x = a·sin t; √(a²+x²): x = a·tan t; √(x²−a²): x = a/cos t
- C4-6: ∫ từ 1 đến +∞ dx/x^α hội tụ khi α > 1
- C4-7: ∫ từ 0 đến 1 dx/x^α hội tụ khi α < 1

| Bài luyện | Nội dung | Đáp án trong GT | Công thức |
|---|---|---|---|
| 1 (23) | Tích phân bất định | 11 câu; 12 câu chỉ ghi "đơn giản" | N-NH, C4-3 |
| 2 (11) | Từng phần, hữu tỉ, vô tỉ, lượng giác | Có | C4-1, C4-4, C4-5 |
| 3 (4) | Tổng hợp | Có | C4-1, C4-3 |
| 4 (8) | Tích phân xác định | Có | C4-2 |
| Bổ sung | Tích phân suy rộng (D5) | Soạn mới | C4-6, C4-7 |

### Chương V. Phương trình vi phân
Nền: đạo hàm, nguyên hàm, logarit, mũ, phương trình bậc hai, số phức cơ bản.

Bài học:
- 5.1 Khái niệm, nghiệm riêng, nghiệm tổng quát, định lý tồn tại.
- 5.2 Cấp 1: tách biến, đẳng cấp, tuyến tính, Bernoulli.
- 5.3 Cấp 2 khuyết x, khuyết y, khuyết y và y′.
- 5.4 Cấp 2 tuyến tính hệ số hằng: thuần nhất, biến thiên hằng số, tìm nghiệm riêng.

Công thức:
- C5-1: M(x)dx + N(y)dy = 0 ⇒ ∫M dx + ∫N dy = C
- C5-2: Đẳng cấp: đặt y = ux, y′ = u + x·u′
- C5-3: y′ + p(x)y = q(x) ⇒ y = e^(−∫p dx)·[∫q·e^(∫p dx) dx + C]
- C5-4: Bernoulli y′ + p·y = q·y^α: đặt z = y^(1−α)
- C5-5: k² + pk + q = 0
- C5-6: k1 ≠ k2: y = C1·e^(k1x) + C2·e^(k2x); nghiệm kép: y = (C1 + C2x)e^(kx); k = a ± bi: y = e^(ax)(C1 cos bx + C2 sin bx)
- C5-7: Vế phải e^(ax)Pn(x): Y = x^s·e^(ax)·Qn(x), s là số lần a làm nghiệm đặc trưng
- C5-8: Vế phải e^(ax)[Pm cos bx + Pn sin bx]: Y = x^s·e^(ax)[Qk cos bx + Rk sin bx], k = max(m,n)

| Bài luyện | Nội dung | Đáp án trong GT | Công thức |
|---|---|---|---|
| 1 (8) | Tách biến | Có | C5-1 |
| 2 (7), 3 (4) | Đẳng cấp | Có | C5-2 |
| 4 (4) | Tuyến tính cấp 1 | Có | C5-3 |
| 5 (8) | Tuyến tính cấp 2 | Có | C5-5 đến C5-8 |
| Bổ sung | Bernoulli, phương trình khuyết (D5) | Soạn mới | C5-4 |

## 5. Công thức nền cấp 3
### N-DS. Đại số
- (a ± b)² = a² ± 2ab + b²; a² − b² = (a−b)(a+b)
- (a ± b)³ = a³ ± 3a²b + 3ab² ± b³; a³ ± b³ = (a ± b)(a² ∓ ab + b²)
- ax² + bx + c = 0: Δ = b² − 4ac, x = (−b ± √Δ)/2a
- Vi-ét: x1 + x2 = −b/a, x1·x2 = c/a
- Tam thức: Δ < 0 thì cùng dấu a; Δ > 0 thì trái dấu a giữa hai nghiệm
- C(n,k) = n!/(k!(n−k)!)
- Điều kiện xác định: √A cần A ≥ 0; 1/A cần A ≠ 0; ln A cần A > 0; arcsin A cần −1 ≤ A ≤ 1

### N-ML. Mũ, logarit
- a^m·a^n = a^(m+n); a^m/a^n = a^(m−n); (a^m)^n = a^(mn)
- ln(ab) = ln a + ln b; ln(a/b) = ln a − ln b; ln a^n = n·ln a (a, b > 0)
- log_a b = ln b / ln a; e^(ln x) = x (x > 0)

### N-LG. Lượng giác
- sin² + cos² = 1; 1 + tan² = 1/cos²; 1 + cot² = 1/sin²
- sin(a±b) = sin a cos b ± cos a sin b; cos(a±b) = cos a cos b ∓ sin a sin b
- sin 2a = 2 sin a cos a; cos 2a = cos²a − sin²a = 2cos²a − 1 = 1 − 2sin²a
- sin²a = (1 − cos 2a)/2; cos²a = (1 + cos 2a)/2
- sin a cos b = ½[sin(a+b) + sin(a−b)]
- cos a cos b = ½[cos(a−b) + cos(a+b)]; sin a sin b = ½[cos(a−b) − cos(a+b)]
- sin a + sin b = 2 sin((a+b)/2)·cos((a−b)/2); cos a + cos b = 2 cos((a+b)/2)·cos((a−b)/2)
- sin x = sin α ⇔ x = α + k2π hoặc π − α + k2π; cos x = cos α ⇔ x = ±α + k2π; tan x = tan α ⇔ x = α + kπ
- Góc 0, π/6, π/4, π/3, π/2: sin = 0, 1/2, √2/2, √3/2, 1; cos đảo ngược thứ tự

### N-GH. Giới hạn
- sin x / x → 1; (e^x − 1)/x → 1; ln(1+x)/x → 1 (x → 0)
- (1 + 1/x)^x → e (x → ∞)

### N-DH. Đạo hàm (u là hàm của x)
- (u±v)′ = u′±v′; (uv)′ = u′v + uv′; (u/v)′ = (u′v − uv′)/v²; hàm hợp: y′x = y′u·u′x
- (u^α)′ = αu^(α−1)u′; (√u)′ = u′/(2√u)
- (e^u)′ = u′e^u; (a^u)′ = u′a^u ln a; (ln|u|)′ = u′/u; (log_a u)′ = u′/(u ln a)
- (sin u)′ = u′cos u; (cos u)′ = −u′sin u; (tan u)′ = u′/cos²u; (cot u)′ = −u′/sin²u
- (arcsin u)′ = u′/√(1−u²); (arccos u)′ = −u′/√(1−u²); (arctan u)′ = u′/(1+u²); (arccot u)′ = −u′/(1+u²)

### N-NH. Nguyên hàm (nhớ cộng C)
- ∫x^α dx = x^(α+1)/(α+1), α ≠ −1; ∫dx/x = ln|x|
- ∫e^x dx = e^x; ∫a^x dx = a^x/ln a
- ∫sin x = −cos x; ∫cos x = sin x; ∫dx/cos²x = tan x; ∫dx/sin²x = −cot x
- ∫tan x = −ln|cos x|; ∫cot x = ln|sin x|
- ∫f(ax+b)dx = F(ax+b)/a
- Mở rộng: ∫dx/(x²+a²) = (1/a)arctan(x/a); ∫dx/(x²−a²) = (1/2a)ln|(x−a)/(x+a)|
- Mở rộng: ∫dx/√(a²−x²) = arcsin(x/a), a > 0; ∫dx/√(x²+k) = ln|x + √(x²+k)|

### N-HH. Tọa độ phẳng
- Đường thẳng: ax + by + c = 0
- Đường tròn: (x−a)² + (y−b)² = R²
- Parabol: y = ax² + bx + c, đỉnh x = −b/2a

## 6. Dữ liệu một bài tập
```json
{
  "ma": "III-14.1",
  "baiHoc": "3.7",
  "de": "Tìm cực trị của z = 4(x − y) − x² − y²",
  "nen": ["N-DH", "N-DS"],
  "congThuc": ["C3-9", "C3-10", "C3-11"],
  "goiY": "Tìm điểm dừng rồi xét dấu AC − B².",
  "dapSo": "Cực đại tại (2; −2), z = 8.",
  "loiGiai": [
    {"buoc": "z'x = 4 − 2x, z'y = −4 − 2y", "dung": ["N-DH"]},
    {"buoc": "Cho cả hai bằng 0: x = 2, y = −2", "dung": ["C3-9"]},
    {"buoc": "A = −2, B = 0, C = −2, AC − B² = 4", "dung": ["C3-10"]},
    {"buoc": "AC − B² > 0 và A < 0 nên là cực đại, z = 8", "dung": ["C3-11"]}
  ],
  "nguon": "giáo trình"
}
```

## 7. Kỹ thuật (D6)
```
index.html
css/style.css
js/app.js        điều hướng, ngăn công thức, tìm kiếm
data/cong-thuc.json
data/chuong-1.json ... chuong-5.json
```

## 8. Tiêu chí hoàn thành
- [ ] Đủ các bài học ở mục 4, đúng số hiệu định nghĩa, định lý
- [ ] Đủ 173 câu luyện trong GT, câu nào cũng có gợi ý, đáp số, lời giải
- [ ] Có bài "bổ sung" cho ba phần ở D5
- [ ] Mỗi bài học và bài tập có nhãn kiến thức nền bấm được
- [ ] Ngăn công thức kéo được và tô sáng đúng theo bước
- [ ] Tìm kiếm công thức chạy được
- [ ] Trang chạy trên GitHub Pages, công thức hiển thị đúng
