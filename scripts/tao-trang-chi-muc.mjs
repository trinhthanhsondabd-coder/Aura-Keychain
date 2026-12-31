import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://aura-keychain.vercel.app";
const TODAY = "2026-12-29";
const GTM_ID = "GTM-PQPDG8BB";
const GA_ID = "G-ZBXBHNKF3T";

const SHIPPING_DETAILS = {
  "@type": "OfferShippingDetails",
  shippingRate: { "@type": "MonetaryAmount", value: 25000, currency: "VND" },
  shippingDestination: { "@type": "DefinedRegion", addressCountry: "VN" },
  deliveryTime: {
    "@type": "ShippingDeliveryTime",
    handlingTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: 1, unitCode: "DAY" },
    transitTime: { "@type": "QuantitativeValue", minValue: 1, maxValue: 5, unitCode: "DAY" }
  }
};

const RETURN_POLICY = {
  "@type": "MerchantReturnPolicy",
  applicableCountry: "VN",
  returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
  merchantReturnDays: 7,
  returnMethod: "https://schema.org/ReturnByMail",
  returnFees: "https://schema.org/FreeReturn"
};

const ctx = { document: { querySelectorAll: () => [], addEventListener: () => {} }, window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, "products.js"), "utf8").replace("const GROUPS", "var GROUPS"), ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, "shopee.js"), "utf8").replace("const SHOPEE", "var SHOPEE"), ctx);

const GROUPS = ctx.GROUPS;
const SHOPEE = ctx.SHOPEE;

const BLOG_MAP = {
  "combo-ca-chua-meo": "blog-ca-chua-meo.html",
  "ca-chua-meo-tam-the": "blog-ca-chua-meo.html",
  "ca-chua-meo-vang": "blog-ca-chua-meo.html",
  "ca-chua-meo-den": "blog-ca-chua-meo.html",
  "ca-chua-meo-cam": "blog-ca-chua-meo.html",
  "combo-pudding-meo": "blog-pudding-meo.html",
  "pudding-meo-tam-the": "blog-pudding-meo.html",
  "pudding-meo-vang": "blog-pudding-meo.html",
  "ngoi-sao-meo-hello-kitty": "blog-sao-hello-kitty.html",
  "ngoi-sao-meo-cam-trang": "blog-sao-cam-trang.html",
  "ngoi-sao-meo-den": "blog-sao-den.html",
  "combo-peanuts": "blog-snoopy.html",
  "snoopy": "blog-snoopy.html",
  "woodstock": "blog-snoopy.html",
  "co-xoay-may-man": "blog-loc-xoay-co-bon-la.html",
  "meo-co-bon-la": "blog-meo-co-bon-la.html",
  "ech-op": "blog-ech-op.html",
  "gau-co-bon-la": "blog-gau-co-bon-la.html",
  "bong-hoa": "blog-bong-hoa.html",
  "banh-quy-gau": "blog-banh-quy-gau.html",
  "ngoi-sao-hy-vong": "blog-ngoi-sao-hy-vong.html",
  "cay-thong-gau": "blog-cay-thong-gau.html",
  "hop-qua-bling-bling": "blog-hop-qua-bling-bling.html"
};

const GROUP_INTRO = {
  "ca-chua-meo": "Bộ sưu tập móc khóa vải nỉ hình quả cà chua kết hợp gương mặt mèo đáng yêu, gồm 4 mẫu lẻ và 1 combo tiết kiệm.",
  "pudding-meo": "Những chiếc móc khóa vải nỉ lấy cảm hứng từ bánh pudding phủ caramel ngọt ngào, tông màu pastel nhẹ nhàng.",
  "ngoi-sao-meo": "Bộ sưu tập móc khóa ngôi sao mèo mềm mại, dễ phối cùng balo, túi tote và túi đeo chéo hằng ngày.",
  "peanuts": "Dòng móc khóa vải nỉ lấy cảm hứng từ nhân vật Snoopy và Woodstock kinh điển của truyện tranh Peanuts.",
  "may-man-ech": "Các mẫu móc khóa mang ý nghĩa bình an, may mắn gồm cỏ bốn lá, ếch ộp xanh và bông hoa đỏ tươi.",
  "giang-sinh": "Bộ sưu tập móc khóa vải nỉ chủ đề Giáng sinh ấm áp, thích hợp làm quà trao tay dịp cuối năm.",
  "hop-qua": "Phụ kiện hộp giấy kraft cứng cáp kèm nơ đính đá giúp món quà móc khóa vải nỉ thêm chỉn chu."
};

const GROUP_BLOGS = {
  "ca-chua-meo": [{ href: "blog-ca-chua-meo.html", title: "Câu chuyện ra đời bộ sưu tập Cà Chua mèo" }],
  "pudding-meo": [{ href: "blog-pudding-meo.html", title: "Pudding mèo: khi tiệm bánh pastel hóa thành móc khóa" }],
  "ngoi-sao-meo": [
    { href: "blog-ngoi-sao-meo.html", title: "Ngôi sao mèo – Mang theo hào quang nhỏ xinh" },
    { href: "blog-sao-hello-kitty.html", title: "Ngôi sao mèo Hello Kitty phối túi màu gì?" },
    { href: "blog-sao-cam-trang.html", title: "Ngôi sao mèo cam trắng cho túi tông sáng" },
    { href: "blog-sao-den.html", title: "Ngôi sao mèo đen cho túi đeo chéo nhỏ" }
  ],
  "peanuts": [{ href: "blog-snoopy.html", title: "Móc khóa Snoopy vải nỉ: ý tưởng ra đời và ưu đãi" }],
  "may-man-ech": [
    { href: "blog-co-may-man-ech-op.html", title: "Cỏ may mắn & Ếch ộp: gửi trao lời chúc bình an" },
    { href: "blog-loc-xoay-co-bon-la.html", title: "Lốc xoáy cỏ bốn lá cho ngày thi" },
    { href: "blog-meo-co-bon-la.html", title: "Mèo cỏ bốn lá cho khởi đầu mới" },
    { href: "blog-ech-op.html", title: "Ếch ộp: điểm xanh vui mắt cho balo" },
    { href: "blog-gau-co-bon-la.html", title: "Gấu cỏ bốn lá cho balo đi học" },
    { href: "blog-bong-hoa.html", title: "Bông hoa: thêm sắc đỏ cho túi vải trơn" }
  ],
  "giang-sinh": [
    { href: "blog-banh-quy-gau.html", title: "Bánh quy gấu cho quà Noel nhỏ" },
    { href: "blog-ngoi-sao-hy-vong.html", title: "Ngôi sao hy vọng cho lời chúc cuối năm" },
    { href: "blog-cay-thong-gau.html", title: "Cây thông gấu cho balo mùa Giáng sinh" }
  ],
  "hop-qua": [{ href: "blog-hop-qua-bling-bling.html", title: "Hộp quà bling bling: gói móc khóa thêm chỉn chu" }]
};

const esc = (s) =>
  String(s || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const fmtPrice = (p) => {
  const money = String(p.gia).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "đ";
  return p.soLuong ? `${money} / ${p.soLuong} cái` : money;
};

const stockText = (p) => {
  if (!Number.isInteger(p.ton) || p.ton < 0) return "";
  return p.ton === 0 ? "Tạm hết hàng" : `Còn ${p.ton} sản phẩm`;
};

const shopeeUrl = (p) => {
  const rieng = SHOPEE.sanPham[p.ten] || "";
  return rieng || SHOPEE.shop;
};

function headHtml({ title, desc, canonical, ogType = "website", ogImage, jsonLd }) {
  return `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${esc(canonical)}">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" media="(prefers-color-scheme: light)" content="#fff4f6">
<meta name="theme-color" media="(prefers-color-scheme: dark)" content="#1f1416">
<link rel="icon" type="image/png" href="anh/favicon-64.png">
<link rel="stylesheet" href="style.css">
<meta property="og:type" content="${esc(ogType)}">
<meta property="og:site_name" content="Aura KeyChain">
<meta property="og:locale" content="vi_VN">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:image" content="${esc(ogImage)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${esc(ogImage)}">
<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
<script src="analytics.js"></script>
<script async src="https://www.googletagmanager.com/gtm.js?id=${GTM_ID}"></script>
<script async src="https://www.googletagmanager.com/gtag/js?id=${GA_ID}"></script>
</head>
<body>
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${GTM_ID}" height="0" width="0" class="gtm-ns" title="Google Tag Manager"></iframe></noscript>

<a class="skip" href="#noi-dung">Bỏ qua tới nội dung</a>

<header class="top">
  <div class="wrap">
    <a class="brand" href="./">
      <img src="anh/logo-256.webp" alt="" width="64" height="64">
      <span>Aura KeyChain</span>
    </a>
    <nav aria-label="Trang">
      <ul class="pages">
        <li><a href="./">Trang chủ</a></li>
        <li><a href="gioi-thieu.html">Giới thiệu</a></li>
        <li><a href="./#noi-dung" aria-current="true">Sản phẩm</a></li>
        <li><a href="chinh-sach.html">Chính sách</a></li>
        <li><a href="blog.html">Blog</a></li>
        <li><a href="lien-he.html">Liên hệ</a></li>
      </ul>
    </nav>
  </div>
</header>`;
}

const FOOTER_HTML = `<footer>
  <div class="wrap foot">
    <div>
      <a class="brand" href="./">
        <img src="anh/logo-256.webp" alt="" width="52" height="52" loading="lazy">
        <span>Aura KeyChain</span>
      </a>
      <p>Móc khóa thủ công &amp; phụ kiện quà tặng sáng tạo — nhỏ xinh bên mình, lung linh cá tính theo cách riêng của bạn.</p>
    </div>
    <nav aria-label="Khám phá">
      <h2>Khám phá</h2>
      <ul>
        <li><a href="./">Trang chủ</a></li>
        <li><a href="./#noi-dung">Tất cả sản phẩm</a></li>
        <li><a href="gioi-thieu.html">Về chúng mình</a></li>
        <li><a href="blog.html">Blog</a></li>
        <li><a href="chinh-sach.html">Chính sách giao hàng &amp; đổi trả</a></li>
        <li><a href="lien-he.html">Liên hệ cửa hàng</a></li>
      </ul>
    </nav>
    <div>
      <h2>Hỗ trợ &amp; liên hệ</h2>
      <ul>
        <li>TP. Hồ Chí Minh</li>
        <li>Hotline / Zalo: <a href="tel:0399030659">0399030659</a></li>
        <li>Email: <a href="mailto:AuraKeychain.vn@gmail.com">AuraKeychain.vn@gmail.com</a></li>
        <li>Facebook: <a href="https://www.facebook.com/aurakeychain.25" rel="noopener">aurakeychain.25</a></li>
        <li data-shopee-box hidden>Shopee: <a data-shopee>gian hàng Aura KeyChain</a></li>
        <li>Giờ làm việc: 08:30 – 21:00 (Thứ 2 – Chủ Nhật)</li>
      </ul>
    </div>
  </div>
  <p class="wrap foot-copy">© 2026 Aura KeyChain</p>
</footer>

<script defer src="products.js"></script>
<script defer src="shopee.js"></script>
<script defer src="gio-hang.js"></script>
<script defer src="san-pham-hanh-dong.js"></script>
<script defer src="len-dau.js"></script>
<script defer src="zalo.js"></script>
<script defer src="messenger.js"></script>
<script type="module" src="tai-khoan.js"></script>
</body>
</html>
`;

function renderCard(p, loading = "lazy") {
  const first = p.anh[0];
  const st = stockText(p);
  const url = `sp-${p.slug}.html`;
  const badges = [
    p.anh.length > 1 ? `<span class="count">${p.anh.length} ảnh</span>` : "",
    p.ten.startsWith("Combo") ? `<span class="combo">Combo</span>` : ""
  ].join("");
  return `<li class="card">
  <a class="photo" href="${url}" aria-label="Xem chi tiết: ${esc(p.ten)}">
    <img src="anh/${first.f}-480.webp" srcset="anh/${first.f}-480.webp 480w, anh/${first.f}-960.webp 960w" sizes="(max-width: 619px) 47vw, (max-width: 959px) 31vw, 260px" alt="${esc(p.ten)}" width="480" height="600" loading="${loading}" decoding="async">
    ${badges}
  </a>
  <h3><a class="card-link" href="${url}">${esc(p.ten)}</a></h3>
  <p class="price">${esc(fmtPrice(p))}</p>
  ${st ? `<p class="stock">${esc(st)}</p>` : ""}
  <div class="acts">
    <button type="button" class="addcart" data-cart-ten="${esc(p.ten)}">Thêm vào giỏ</button>
    <a class="buy" href="${esc(shopeeUrl(p))}" rel="noopener" data-shopee="${esc(p.ten)}">Mua trên Shopee</a>
  </div>
</li>`;
}

// 1. Sinh 7 trang danh mục: danh-muc-<id>.html
for (const g of GROUPS) {
  const file = `danh-muc-${g.id}.html`;
  const canonical = `${SITE}/${file}`;
  const desc = GROUP_INTRO[g.id] || `Khám phá ${g.sanPham.length} mẫu thuộc nhóm ${g.ten} tại Aura KeyChain.`;
  const ogImage = `${SITE}/anh/${g.sanPham[0].anh[0].f}-960.webp`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Trang chủ", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: g.ten, item: canonical }
        ]
      },
      {
        "@type": "CollectionPage",
        name: `${g.ten} – Aura KeyChain`,
        description: desc,
        url: canonical,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: g.sanPham.length,
          itemListElement: g.sanPham.map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            url: `${SITE}/sp-${p.slug}.html`,
            name: p.ten
          }))
        }
      }
    ]
  };

  const navItems = GROUPS.map(
    (other) =>
      `<li><a href="danh-muc-${other.id}.html"${other.id === g.id ? ' aria-current="page"' : ""}>${esc(other.ten)}</a></li>`
  ).join("");

  const cards = g.sanPham.map((p, i) => renderCard(p, i < 4 ? "eager" : "lazy")).join("\n");
  const blogs = GROUP_BLOGS[g.id] || [];
  const blogSection = blogs.length
    ? `<section class="related" aria-labelledby="cat-blog">
    <h2 id="cat-blog">Bài viết liên quan</h2>
    <ul>
      ${blogs.map((b) => `<li><a href="${esc(b.href)}">${esc(b.title)}</a></li>`).join("\n      ")}
    </ul>
  </section>`
    : "";

  const html = `${headHtml({
    title: `${g.ten} – Aura KeyChain`,
    desc,
    canonical,
    ogType: "website",
    ogImage,
    jsonLd
  })}

<nav class="groups" aria-label="Nhóm sản phẩm">
  <ul class="wrap">${navItems}</ul>
</nav>

<main id="noi-dung" class="wrap product-page">
  <nav class="crumb" aria-label="Đường dẫn">
    <ol>
      <li><a href="./">Trang chủ</a></li>
      <li><a href="./#noi-dung">Sản phẩm</a></li>
      <li aria-current="page">${esc(g.ten)}</li>
    </ol>
  </nav>

  <div class="cat-intro">
    <h1>${esc(g.ten)}</h1>
    <p>${esc(desc)} (${g.sanPham.length} mẫu)</p>
  </div>

  <ul class="grid">
${cards}
  </ul>

  ${blogSection}
</main>

${FOOTER_HTML}`;
  fs.writeFileSync(path.join(ROOT, file), html, "utf8");
}

// 2. Sinh 23 trang chi tiết sản phẩm: sp-<slug>.html
const allProducts = GROUPS.flatMap((g) => g.sanPham.map((p) => ({ group: g, product: p })));
for (const { group, product: p } of allProducts) {
  const file = `sp-${p.slug}.html`;
  const canonical = `${SITE}/${file}`;
  const first = p.anh[0];
  const ogImage = `${SITE}/anh/${first.f}-960.webp`;
  const desc = p.moTa || `${p.ten} – ${fmtPrice(p)} tại Aura KeyChain.`;
  const chatLieu =
    p.slug === "hop-qua-bling-bling"
      ? "Hộp giấy kraft cứng, nơ ruy băng đính đá lấp lánh"
      : "Vải nỉ mềm mịn, nhồi bông gòn êm ái, khoen hợp kim chống gỉ";
  const st = stockText(p);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Trang chủ", item: `${SITE}/` },
          { "@type": "ListItem", position: 2, name: group.ten, item: `${SITE}/danh-muc-${group.id}.html` },
          { "@type": "ListItem", position: 3, name: p.ten, item: canonical }
        ]
      },
      {
        "@type": "Product",
        name: p.ten,
        description: desc,
        category: group.ten,
        brand: { "@type": "Brand", name: "Aura KeyChain" },
        image: p.anh.map((a) => `${SITE}/anh/${a.f}-960.webp`),
        url: canonical,
        offers: {
          "@type": "Offer",
          priceCurrency: "VND",
          price: p.gia,
          availability: "https://schema.org/InStock",
          url: shopeeUrl(p),
          shippingDetails: SHIPPING_DETAILS,
          hasMerchantReturnPolicy: RETURN_POLICY
        }
      }
    ]
  };

  const thumbsHtml =
    p.anh.length > 1
      ? `<ul class="thumbs">
        ${p.anh
          .map(
            (a, i) =>
              `<li><button type="button" class="thumb"${i === 0 ? ' aria-current="true"' : ""} data-src="anh/${a.f}-960.webp" data-srcset="anh/${a.f}-480.webp 480w, anh/${a.f}-960.webp 960w" data-height="${a.cao}" data-alt="${esc(p.ten)} – ảnh ${i + 1} / ${p.anh.length}" aria-label="Xem ảnh ${i + 1} của ${esc(p.ten)}"><img src="anh/${a.f}-480.webp" alt="${esc(p.ten)} – góc ${i + 1}" width="480" height="${Math.round(a.cao / 2)}" loading="lazy"></button></li>`
          )
          .join("\n        ")}
      </ul>`
      : "";

  const sameGroup = group.sanPham.filter((x) => x.slug !== p.slug);
  const related = sameGroup.length
    ? sameGroup.slice(0, 4)
    : GROUPS.flatMap((g) => g.sanPham).filter((x) => x.slug !== p.slug).slice(0, 4);
  const relatedTitle = sameGroup.length ? "Sản phẩm cùng nhóm" : "Gợi ý kết hợp cùng hộp quà";
  const blogFile = BLOG_MAP[p.slug];

  const html = `${headHtml({
    title: `${p.ten} – Aura KeyChain`,
    desc,
    canonical,
    ogType: "product",
    ogImage,
    jsonLd
  })}

<main id="noi-dung" class="wrap product-page">
  <nav class="crumb" aria-label="Đường dẫn">
    <ol>
      <li><a href="./">Trang chủ</a></li>
      <li><a href="danh-muc-${group.id}.html">${esc(group.ten)}</a></li>
      <li aria-current="page">${esc(p.ten)}</li>
    </ol>
  </nav>

  <article class="product-detail">
    <div class="gallery">
      <div class="photo gallery-main">
        <img id="pMainImg" src="anh/${first.f}-960.webp" srcset="anh/${first.f}-480.webp 480w, anh/${first.f}-960.webp 960w" sizes="(max-width: 759px) 92vw, 46vw" alt="${esc(p.ten)}" width="960" height="${first.cao}" fetchpriority="high">
        ${p.ten.startsWith("Combo") ? '<span class="combo">Combo</span>' : ""}
      </div>
      ${thumbsHtml}
    </div>

    <div class="product-info">
      <p class="kicker"><a href="danh-muc-${group.id}.html">${esc(group.ten)}</a></p>
      <h1>${esc(p.ten)}</h1>
      <p class="product-price">${esc(fmtPrice(p))}</p>
      ${st ? `<p class="stock">${esc(st)}</p>` : ""}
      <p class="product-desc">${esc(desc)}</p>

      <div class="spec-wrap">
        <table class="spec">
          <tbody>
            <tr><th scope="row">Nhóm sản phẩm</th><td><a href="danh-muc-${group.id}.html">${esc(group.ten)}</a></td></tr>
            <tr><th scope="row">Chất liệu</th><td>${esc(chatLieu)}</td></tr>
            <tr><th scope="row">Giao hàng &amp; đổi trả</th><td>Phí giao 25.000đ, freeship từ 199.000đ · Đổi mới 1-1 trong 7 ngày</td></tr>
          </tbody>
        </table>
      </div>

      <div class="cta-row">
        <button type="button" class="addcart" data-cart-ten="${esc(p.ten)}">Thêm vào giỏ</button>
        <a class="cta" href="${esc(shopeeUrl(p))}" rel="noopener" data-shopee="${esc(p.ten)}">Mua trên Shopee</a>
        <a class="cta alt" href="https://zalo.me/0399030659" rel="noopener">Nhắn Zalo tư vấn</a>
      </div>

      <p class="product-extra">
        ${blogFile ? `<a href="${esc(blogFile)}">Đọc bài viết về mẫu này →</a>` : ""}
        <a href="danh-muc-${group.id}.html">← Xem tất cả ${esc(group.ten)}</a>
      </p>
    </div>
  </article>

  <section class="related" aria-labelledby="rel-title">
    <h2 id="rel-title">${esc(relatedTitle)}</h2>
    <ul class="grid">
${related.map((r) => renderCard(r, "lazy")).join("\n")}
    </ul>
  </section>
</main>

${FOOTER_HTML}`;
  fs.writeFileSync(path.join(ROOT, file), html, "utf8");
}

// 3. Cập nhật sitemap.xml (53 URL)
const blogFiles = fs
  .readdirSync(ROOT)
  .filter((f) => f.startsWith("blog-") && f.endsWith(".html"))
  .sort();

const urls = [
  `${SITE}/`,
  `${SITE}/gioi-thieu.html`,
  `${SITE}/chinh-sach.html`,
  `${SITE}/lien-he.html`,
  `${SITE}/blog.html`,
  ...GROUPS.map((g) => `${SITE}/danh-muc-${g.id}.html`),
  ...allProducts.map(({ product }) => `${SITE}/sp-${product.slug}.html`),
  ...blogFiles.map((f) => `${SITE}/${f}`)
];

const sitemap =
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls.map((u) => `  <url><loc>${u}</loc><lastmod>${TODAY}</lastmod></url>`).join("\n") +
  `\n</urlset>\n`;
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemap, "utf8");

console.log(`GENERATED: ${GROUPS.length} category pages, ${allProducts.length} product pages, ${urls.length} sitemap URLs`);
