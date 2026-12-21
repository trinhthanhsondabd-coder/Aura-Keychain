---
name: aura-blog
description: >-
  AURA BLOG — Quy chuẩn viết, tái cấu trúc và kiểm duyệt bài blog cho Aura KeyChain
  đạt chuẩn SEO, AEO (Answer Engine Optimization) và GEO (Generative Engine Optimization).
  Sử dụng skill này khi người dùng yêu cầu viết bài blog mới, tối ưu hoặc làm dày bài
  blog hiện có, lên kế hoạch nội dung/Topic Cluster, cấu trúc lại blog.html, hoặc kiểm tra
  chất lượng SEO/AEO/GEO cho các bài viết về móc khóa vải nỉ thủ công và phụ kiện quà tặng
  của Aura KeyChain.
---

# AURA BLOG — Quy chuẩn Viết & Tối ưu Blog Aura KeyChain (SEO · AEO · GEO)

Skill này chuẩn hóa toàn bộ quy trình biên tập, cấu trúc HTML/Schema và kiểm duyệt bài blog cho **Aura KeyChain** (HTML/CSS/JS thuần, không build step, bán hàng qua Shopee / Zalo / Facebook).

## 1. Nguồn sự thật bắt buộc đọc trước khi viết

Trước khi soạn hoặc sửa bất kỳ bài blog nào, luôn đối chiếu số liệu từ 3 tệp gốc (tuyệt đối không tự bịa giá, kích thước hay chính sách):
1. `products.js` — danh sách 7 nhóm / 23 sản phẩm, giá bán, combo, tên tệp ảnh WebP.
2. `shopee.js` — đường dẫn gian hàng và link từng sản phẩm trên Shopee.
3. `chinh-sach.html` & `llms.txt` — chính sách giao hàng (đồng giá 25.000đ, freeship đơn từ 199.000đ, xử lý 24h, nội thành TP.HCM 1–2 ngày, hỏa tốc 2–4h, tỉnh khác 3–5 ngày) và đổi trả (đổi mới 1-1 miễn phí ship 2 chiều trong 7 ngày nếu lỗi sản xuất/vận chuyển).

## 2. Kiến trúc 4 Trụ cột Nội dung (Topic Cluster)

Mọi bài viết mới hoặc tái cấu trúc phải thuộc đúng 1 trong 4 trụ cột và tránh ăn thịt từ khóa (*keyword cannibalization*):

| Trụ cột (Pillar) | Ý định tìm kiếm | Ví dụ chủ đề | Độ dài khuyến nghị |
| :--- | :--- | :--- | :--- |
| **1. Gợi ý Quà tặng (Gift Guide)** | Tìm quà theo dịp & ngân sách 30k–150k | Quà dưới 50k/100k, quà chúc thi tốt, quà Noel / Secret Santa | 1.000 – 1.500 từ |
| **2. Bộ sưu tập & Đánh giá (Collection Hub)** | Tìm hiểu & mua từng nhóm sản phẩm | 7 bài Hub cho 7 nhóm trong `products.js`; bài đơn lẻ chỉ giữ khi có ý định tìm kiếm riêng và trỏ ngược về Hub | 800 – 1.200 từ |
| **3. Phối phụ kiện & Phong cách (Styling)** | Cách phối móc khóa với balo/túi | Phối theo màu túi tote/balo, chọn size 4,5×5,5 cm vs 7×8 cm | 800 – 1.100 từ |
| **4. Chất liệu & Bảo quản (Evergreen / So sánh)** | Vệ sinh, độ bền, so sánh chất liệu | Bảo quản vải nỉ nhồi bông; so sánh vải nỉ vs len móc vs mica/acrylic | 800 – 1.200 từ |

## 3. Cấu trúc chuẩn 11 Khối của 1 Bài Blog

Áp dụng tuần tự từ trên xuống dưới, tái sử dụng các class có sẵn trong `style.css`:

1. **`<head>` chuẩn SEO + JSON-LD `@graph`**: Title 50–60 ký tự (chứa từ khóa chính + lợi ích/giá); Meta Description 140–155 ký tự; `<link rel="canonical">`; OG/Twitter; JSON-LD liên kết `@id` tới `https://aura-keychain.vercel.app/#organization` kèm `BlogPosting`, `BreadcrumbList`, `FAQPage`, `speakable` và `Product`/`HowTo` tương ứng.
2. **Breadcrumb + Header bài viết**: `.crumb` 3 cấp (`Trang chủ › Blog › [Tên bài]`), `.kicker` đúng trụ cột, duy nhất 1 `<h1>`, `.meta-date` ghi rõ `<time datetime="YYYY-MM-DD">` + `Tác giả: Aura KeyChain`.
3. **Ảnh bìa thực tế (`.cover`)**: ảnh `.webp` (`480w`/`960w`), `fetchpriority="high"`, đủ `width`/`height`, `alt` mô tả tự nhiên sản phẩm + màu sắc + chất liệu.
4. **Khối Trả lời Trực diện (`.tldr` — AEO/GEO)**: đặt ngay dưới ảnh bìa, dài **40–60 từ**, viết theo công thức **BLUF** (trả lời thẳng câu hỏi chính, đủ thực thể: Aura KeyChain + tên sản phẩm + kích thước/giá/kết luận).
5. **Mục lục nhanh (`.toc`)**: `<nav class="toc" aria-label="Mục lục">` liên kết tới `id` của từng `<h2>`.
6. **Mở bài ngắn (80–120 từ)**: 2 đoạn nêu đúng tình huống sử dụng thực tế và phạm vi bài viết.
7. **Thân bài H2/H3 chuẩn Hỏi–Đáp**: 3–5 thẻ `<h2>` có `id`, ưu tiên dạng câu hỏi hoặc hành động khớp truy vấn người dùng. **Ngay dưới mỗi `<h2>` viết 1 đoạn 40–60 từ trả lời trực diện**, rồi mới mở rộng danh sách `<ul>`/`<ol>`, ảnh `.shots` có `<figcaption>` và chi tiết thủ công.
8. **Bảng Dữ liệu / So sánh (`.spec-wrap` + `.spec`)**: bắt buộc có ít nhất 1 bảng HTML (`<thead>`/`<tbody>`) trình bày thông số, giá lẻ vs combo, gợi ý phối màu hoặc so sánh chất liệu.
9. **Bằng chứng Thực tế & Chính sách (E-E-A-T)**: mô tả cảm giác thật (vải nỉ, bông gòn, khoen hợp kim chống gỉ, nêu trung thực cả lưu ý/nhược điểm như không giặt máy) và nhắc chính sách ship/đổi trả kèm link `chinh-sach.html`.
10. **Câu hỏi Thường gặp (FAQ)**: 3–5 câu `<h3>` + `<p>` trả lời 2–3 câu súc tích; **khớp 100% nội dung với `FAQPage` trong JSON-LD**.
11. **CTA (`.post-cta`) & Bài liên quan (`.more`)**: nút xem nhóm sản phẩm (`./#<group-id>`), nút `data-shopee`, Zalo/Facebook; khối `.more` dẫn 3–5 bài cùng Topic Cluster + link `blog.html`.

## 4. Chọn 1 trong 4 Mẫu Khung Bài

- **Mẫu A (Bộ sưu tập / Sản phẩm):** Thành phần & bảng giá → Khác biệt thủ công → So sánh mua lẻ vs Combo → Cách phối túi & hộp quà → FAQ.
- **Mẫu B (Gợi ý Quà tặng / Listicle):** Tiêu chí chọn quà → Bảng tổng hợp nhanh → Chi tiết từng mẫu & gợi ý ghép `Hộp quà bling bling (10.000đ)` → Mẹo ghép đơn đạt Freeship 199.000đ & hỏa tốc TP.HCM → FAQ.
- **Mẫu C (Hướng dẫn / Bảo quản / Phối đồ):** Bảng nên làm – cần tránh (hoặc bảng phối màu) → Các bước đánh số (khớp `HowTo` Schema) → Lỗi thường gặp & FAQ.
- **Mẫu D (So sánh Chất liệu / Lựa chọn):** Bảng so sánh 6 tiêu chí → Ưu & nhược điểm trung thực của vải nỉ thủ công → Khuyến nghị theo tình huống sử dụng → FAQ.

Xem khung HTML, JSON-LD `@graph` mẫu và ví dụ viết câu chuẩn trích dẫn GEO tại [references/templates.md](./references/templates.md).

## 5. Quy tắc Viết Chuẩn SEO – AEO – GEO

- **Ngôn ngữ**: 100% tiếng Việt tự nhiên, gần gũi nhưng minh bạch số liệu; không nhồi từ khóa, không giật tít.
- **Citation-ready (GEO)**: Trong các câu chốt thông số/giá/chính sách, luôn viết câu độc lập đầy đủ `[Aura KeyChain] + [Sản phẩm] + [Thuộc tính/Giá/Chính sách]`, tránh đại từ mơ hồ (*"tụi mình"*, *"mẫu này"*, *"ở đây"*).
- **Kỹ thuật bắt buộc của Aura KeyChain**:
  - Giữ nguyên cấu trúc `<header class="top">` và `<footer>` đồng bộ với các trang khác.
  - Nạp đủ `<script defer src="shopee.js"></script>` và `<script defer src="analytics.js"></script>` cuối `<body>`.
  - Không thêm giỏ hàng, form đặt hàng, hay thư viện/script bên thứ ba ngoài CSP của `vercel.json`.

## 6. Checklist Kiểm duyệt & Đồng bộ Sau khi Viết

Trước khi hoàn tất, kiểm tra đủ 8 mục sau:
1. Giá bán, kích thước, tên sản phẩm khớp 100% `products.js` và `shopee.js`.
2. Chính sách giao hàng & đổi trả khớp `chinh-sach.html`.
3. Title (50–60 ký tự), Description (140–155 ký tự), Canonical, OG/Twitter đầy đủ và đúng URL.
4. Có `.tldr` (40–60 từ), mục lục `.toc` khớp `id` của các `<h2>`, và ít nhất 1 bảng `.spec`.
5. Nội dung FAQ trên trang khớp nguyên văn với `FAQPage` trong JSON-LD; JSON-LD hợp lệ (parse JSON không lỗi).
6. Có ít nhất 3–5 liên kết nội bộ (`./#<group-id>`, `chinh-sach.html`, 2–3 bài blog cùng cụm).
7. Đã cập nhật thẻ bài viết vào `blog.html`, thêm URL vào `sitemap.xml` và bổ sung vào danh mục bài viết của `llms.txt`.
8. Nếu thêm class mới (như `.toc`), chỉ chỉnh gọn trong `style.css`, đảm bảo tương thích cả chế độ sáng/tối (`light dark`) và di động.
