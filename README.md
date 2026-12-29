# Aura KeyChain

Trang giới thiệu móc khóa vải nỉ, chia theo nhóm sản phẩm. Chỉ dùng HTML, CSS và JavaScript thuần, không cần bước build.

**Xem trang:** https://aura-keychain.vercel.app (đẩy mã lên nhánh `main` là GitHub Actions tự deploy, xem mục Triển khai).

## Các nhóm sản phẩm

Cà Chua mèo · Pudding mèo · Ngôi sao mèo · Peanuts · Cỏ may mắn & Ếch ộp · Giáng sinh · Hộp quà

## Cấu trúc

| File | Vai trò |
|---|---|
| `index.html`, `style.css` | Trang sản phẩm và giao diện chung |
| `gioi-thieu.html` | Giới thiệu thương hiệu (theo tài liệu "Giới thiệu thương hiệu" trên Drive). Đầu trang và chân trang lặp lại ở mọi tệp HTML: đổi thì sửa đủ |
| `chinh-sach.html` | Chính sách giao hàng và đổi trả (theo tài liệu "Chính sách và thông tin liên hệ" trên Drive) |
| `lien-he.html` | Thông tin liên hệ. Số điện thoại và email còn nằm ở chân trang của mọi tệp HTML và trong `chinh-sach.html` (đường dẫn Zalo): đổi thì sửa đủ. Đường dẫn Facebook cũng nằm ở chân trang, `lien-he.html` và `chinh-sach.html` |
| `blog.html`, `blog-*.html` | Trang danh sách và từng bài viết (theo tài liệu "Blog" trên Drive). Giá và chính sách ghi thẳng trong bài |
| `products.js` | **Danh sách sản phẩm**: `slug`, tên, giá, tồn kho (nếu có), ảnh. Sửa tệp này khi đổi giá hay thêm mẫu |
| `danh-muc-*.html`, `sp-*.html` | 7 trang danh mục và 23 trang chi tiết sản phẩm tĩnh (sinh bằng `node scripts/tao-trang-chi-muc.mjs`) |
| `san-pham-hanh-dong.js` | Gắn nút giỏ hàng và đổi ảnh thumbnail cho các trang `danh-muc-*.html` và `sp-*.html` |
| `script.js` | Dựng danh sách theo nhóm và hộp xem ảnh lớn |
| `shopee.js` | **Đường dẫn Shopee** (gian hàng và từng sản phẩm). Để trống thì mọi nút "Mua trên Shopee" ẩn |
| `analytics.js` | Google Analytics (dự án Firebase `aura-keychain`), tự nạp khi khách vào trang |
| `sitemap.xml`, `robots.txt` | Cho Google Search Console. Thêm trang mới thì thêm vào `sitemap.xml` |
| `google*.html` | Tệp xác minh Google Search Console: không xóa, không sửa |
| `anh/` | Ảnh sản phẩm (mỗi ảnh hai cỡ: `-480.webp` và `-960.webp`), hình Hero Banner (`hero-khau.svg`), logo và biểu tượng tab |

## Triển khai tự động

Đẩy lên nhánh `main` thì `.github/workflows/deploy.yml` deploy bản production sang Vercel. Cần làm một lần:

1. Người giữ dự án Vercel tạo token tại https://vercel.com/account/tokens (chọn đúng phạm vi chứa dự án, có hạn dùng).
2. Trong thư mục đã deploy của người đó, mở `.vercel/project.json` để lấy `orgId` và `projectId`.
3. Chủ repo vào **Settings → Secrets and variables → Actions → New repository secret**, tạo ba secret:
   `VERCEL_TOKEN`, `VERCEL_ORG_ID` (giá trị `orgId`), `VERCEL_PROJECT_ID` (giá trị `projectId`).
4. Vào tab **Actions → Deploy → Run workflow** để chạy thử.

Token là bí mật: chỉ dán vào ô secret của GitHub, không ghi vào tệp, không gửi qua chat công khai.
Ai có quyền đẩy mã đều có thể sửa workflow để dùng token, nên chỉ mời người tin cậy. Token hết hạn thì tạo lại.

## Chạy thử trên máy

```powershell
npx serve .
```
