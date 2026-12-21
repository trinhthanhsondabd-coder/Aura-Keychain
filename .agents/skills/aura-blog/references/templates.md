# AURA BLOG — Mẫu HTML, JSON-LD & Ví dụ Viết Chuẩn GEO

Tài liệu tham khảo cho skill `aura-blog`. Chỉ đọc khi cần sao chép khung HTML, cấu trúc JSON-LD `@graph` hoặc kiểm tra văn phong trích dẫn GEO.

---

## 1. Ví dụ Viết Câu Chuẩn GEO (Citation-ready)

- **Tránh (mơ hồ, AI khó trích dẫn độc lập):**
  > "Mẫu này của tụi mình rất dễ thương, kích thước vừa tay, giá cũng mềm lắm, mua nhiều còn được freeship nữa."
- **Chuẩn GEO + AEO (đủ thực thể, số liệu kiểm chứng được):**
  > "Móc khóa **Cà Chua mèo** của **Aura KeyChain** được khâu tay từ vải nỉ nhồi bông, kích thước **4,5 × 5,5 cm**, giá lẻ **30.000đ/cái** và **Combo 4 mẫu giá 110.000đ** (tiết kiệm 10.000đ). Đơn hàng từ **199.000đ** được miễn phí vận chuyển toàn quốc và đổi mới 1-1 trong **7 ngày** nếu có lỗi thủ công."

---

## 2. Mẫu JSON-LD `@graph` cho Bài Bộ sưu tập / Sản phẩm (Mẫu A, B, D)

```html
<script type="application/ld+json">{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://aura-keychain.vercel.app/#organization",
      "name": "Aura KeyChain",
      "url": "https://aura-keychain.vercel.app/",
      "logo": {
        "@type": "ImageObject",
        "url": "https://aura-keychain.vercel.app/anh/logo-256.webp"
      },
      "sameAs": [
        "https://www.facebook.com/aurakeychain.25",
        "https://shopee.vn/aurahakeychain"
      ]
    },
    {
      "@type": "BlogPosting",
      "@id": "https://aura-keychain.vercel.app/blog-SLUG.html#article",
      "headline": "TIÊU ĐỀ H1 CỦA BÀI VIẾT",
      "description": "MÔ TẢ META 140–155 KÝ TỰ",
      "image": "https://aura-keychain.vercel.app/anh/ANH-960.webp",
      "datePublished": "YYYY-MM-DD",
      "dateModified": "YYYY-MM-DD",
      "inLanguage": "vi",
      "articleSection": "TÊN TRỤ CỘT",
      "mainEntityOfPage": "https://aura-keychain.vercel.app/blog-SLUG.html",
      "author": { "@id": "https://aura-keychain.vercel.app/#organization" },
      "publisher": { "@id": "https://aura-keychain.vercel.app/#organization" },
      "speakable": {
        "@type": "SpeakableSpecification",
        "cssSelector": [".tldr", "article h1"]
      },
      "about": {
        "@type": "Product",
        "name": "TÊN SẢN PHẨM – Aura KeyChain",
        "image": "https://aura-keychain.vercel.app/anh/ANH-960.webp",
        "material": "Vải nỉ thủ công, bông gòn, khoen hợp kim chống gỉ",
        "brand": { "@id": "https://aura-keychain.vercel.app/#organization" },
        "offers": {
          "@type": "Offer",
          "price": "35000",
          "priceCurrency": "VND",
          "availability": "https://schema.org/InStock",
          "url": "https://shopee.vn/aurahakeychain"
        }
      }
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Trang chủ", "item": "https://aura-keychain.vercel.app/" },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://aura-keychain.vercel.app/blog.html" },
        { "@type": "ListItem", "position": 3, "name": "TÊN NGẮN BÀI VIẾT", "item": "https://aura-keychain.vercel.app/blog-SLUG.html" }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "CÂU HỎI 1?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "CÂU TRẢ LỜI 1 KHỚP 100% VỚI NỘI DUNG TRONG BÀI."
          }
        }
      ]
    }
  ]
}</script>
```

---

## 3. Node `HowTo` Bổ sung cho Bài Hướng dẫn (Mẫu C)

Với bài hướng dẫn bảo quản hoặc phối đồ theo bước, thêm node `HowTo` vào mảng `@graph` (thay cho `about: Product` hoặc đặt song song):

```json
{
  "@type": "HowTo",
  "name": "Cách bảo quản móc khóa vải nỉ để giữ phom và màu lâu bền",
  "description": "Hướng dẫn các bước vệ sinh, làm khô và cất giữ móc khóa vải nỉ nhồi bông không bị xù lông hay xẹp phom.",
  "step": [
    {
      "@type": "HowToStep",
      "position": 1,
      "name": "Kiểm tra ngay khi nhận hàng",
      "text": "Quay video khui hàng rõ mã vận đơn và 6 mặt hộp, kiểm tra đường chỉ và khoen móc trong 7 ngày đầu."
    },
    {
      "@type": "HowToStep",
      "position": 2,
      "name": "Làm sạch nhẹ, không giặt máy",
      "text": "Phủi bụi bằng bàn chải mềm hoặc chấm băng dính; lau vết bẩn nhỏ bằng khăn ẩm vắt thật kỹ theo một chiều."
    }
  ]
}
```

---

## 4. Khung Thân bài `<main>` Chuẩn 11 Khối

```html
<main id="noi-dung" class="wrap post">
  <nav class="crumb" aria-label="Đường dẫn">
    <ol>
      <li><a href="./">Trang chủ</a></li>
      <li><a href="blog.html">Blog</a></li>
      <li aria-current="page">Tên ngắn bài viết</li>
    </ol>
  </nav>

  <article>
    <header>
      <p class="kicker">Tên trụ cột / Bộ sưu tập</p>
      <h1>Tiêu đề H1 chứa từ khóa chính</h1>
      <p class="meta-date">Cập nhật: <time datetime="YYYY-MM-DD">DD/MM/YYYY</time> · Tác giả: Aura KeyChain</p>
    </header>

    <img class="cover" src="anh/TEN-480.webp"
      srcset="anh/TEN-480.webp 480w, anh/TEN-960.webp 960w"
      sizes="(max-width: 508px) calc(100vw - 28px), 480px"
      width="960" height="1280" fetchpriority="high"
      alt="Mô tả tự nhiên ảnh sản phẩm thật">

    <div class="tldr">
      <p><strong>Tóm tắt nhanh:</strong> Đoạn BLUF 40–60 từ đủ thực thể Aura KeyChain + sản phẩm + thông số/giá/kết luận chính.</p>
    </div>

    <nav class="toc" aria-label="Mục lục">
      <p><strong>Nội dung chính</strong></p>
      <ol>
        <li><a href="#muc-1">Tiêu đề H2 thứ nhất</a></li>
        <li><a href="#muc-2">Tiêu đề H2 thứ hai</a></li>
        <li><a href="#bang-thong-so">Bảng thông số &amp; giá bán</a></li>
        <li><a href="#cau-hoi-thuong-gap">Câu hỏi thường gặp</a></li>
      </ol>
    </nav>

    <p>Mở bài ngắn 2 đoạn nêu đúng nhu cầu thực tế của khách hàng...</p>

    <h2 id="muc-1">Câu hỏi hoặc chủ đề trọng tâm 1?</h2>
    <p>Đoạn trả lời trực diện 40–60 từ ngay dưới H2...</p>
    <ul>
      <li><strong>Điểm nổi bật 1:</strong> Chi tiết cụ thể...</li>
      <li><strong>Điểm nổi bật 2:</strong> Chi tiết cụ thể...</li>
    </ul>

    <h2 id="bang-thong-so">Bảng thông số &amp; giá bán</h2>
    <div class="spec-wrap">
      <table class="spec">
        <thead>
          <tr><th>Tên mẫu</th><th>Kích thước</th><th>Chất liệu</th><th>Giá bán</th></tr>
        </thead>
        <tbody>
          <tr><td>...</td><td>...</td><td>Vải nỉ khâu tay, nhồi bông, khoen hợp kim</td><td><strong>...đ</strong></td></tr>
        </tbody>
      </table>
    </div>

    <h2 id="cau-hoi-thuong-gap">Câu hỏi thường gặp</h2>
    <h3>Câu hỏi 1?</h3>
    <p>Câu trả lời súc tích 2–3 câu, khớp 100% với FAQPage JSON-LD.</p>

    <div class="post-cta">
      <p><strong>Chọn mẫu tại Aura KeyChain:</strong> Zalo <a href="https://zalo.me/0399030659" rel="noopener">0399030659</a> / Facebook <a href="https://www.facebook.com/aurakeychain.25" rel="noopener">aurakeychain.25</a>. Freeship toàn quốc đơn từ 199.000đ, đổi mới 1-1 trong 7 ngày.</p>
      <div class="cta-row">
        <a class="cta" href="./#GROUP-ID">Xem mẫu và giá <span aria-hidden="true">→</span></a>
        <a class="cta alt" data-shopee hidden>Mua trên Shopee</a>
      </div>
    </div>
  </article>

  <nav class="more" aria-labelledby="bai-khac">
    <h2 id="bai-khac">Bài viết liên quan</h2>
    <ul>
      <li><a href="blog-LIEN-QUAN-1.html">Bài liên quan 1</a></li>
      <li><a href="blog-bao-quan-moc-khoa.html">Cách bảo quản móc khóa vải nỉ</a></li>
    </ul>
    <p><a href="blog.html">Tất cả bài viết</a></p>
  </nav>
</main>
```
