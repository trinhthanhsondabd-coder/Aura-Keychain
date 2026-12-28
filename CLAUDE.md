# Aura KeyChain – ghi chú cho Claude

Tên hiển thị là **Aura KeyChain**; thư mục trên máy vẫn tên `AuraHandmade`.

Trang giới thiệu móc khóa vải nỉ. Mọi chữ hiển thị cho khách và mọi giải thích cho người dùng bằng **tiếng Việt**.
Cấu trúc tệp: xem `README.md`.

## Kiểm tra trạng thái trước khi sửa (nhiều người cùng làm)
- Chạy `git fetch`, `git status -sb`, `git log --oneline HEAD..origin/main`; có commit mới thì `git pull --ff-only`
  rồi mới sửa. Không `push --force`, không ghi đè thay đổi của người khác.
- So trang thật với mã nguồn trước khi deploy, vì người khác có thể đã deploy bản khác.
- Nếu có `GHI-CHU-TIEN-DO.md` (chỉ trên máy của chủ dự án) thì đọc trước.

## Ràng buộc
- HTML, CSS, JavaScript thuần. Không framework, không bước build.
- Thêm dịch vụ bên thứ ba thì phải cập nhật `Content-Security-Policy` trong `vercel.json`.

## Nơi triển khai
- Trang: https://aura-keychain.vercel.app. Repo công khai: `trinhthanhsondabd-coder/Aura-Keychain`
  (ngày 11/12/2026 người dùng chuyển từ `2311554146-maker`; địa chỉ cũ tự chuyển hướng).
- Ngày 14/12/2026 chủ dự án **đã xóa dự án Vercel** cũ để cộng tác viên deploy bằng tài khoản Vercel của mình.
  Deploy: `vercel deploy --prod` trong thư mục mã, đặt tên dự án `aura-keychain` để giữ địa chỉ trên.
  Nếu địa chỉ khác đi thì sửa `canonical`, `sitemap.xml`, `robots.txt`, Google Analytics và Search Console.
- Push lên `main` thì GitHub Actions (`.github/workflows/deploy.yml`) deploy sang Vercel của cộng tác viên; cần 3 secret
  (xem `README.md`). Sau khi push, kiểm tra lần chạy trong tab Actions và trang thật. Chỉ đẩy hay deploy khi người phụ trách đồng ý.
- Firebase `aura-keychain` thuộc tài khoản cá nhân của chủ dự án.

## Bán hàng
- Ngày 28/11/2026 nhóm quyết định **chỉ bán trên Shopee** (hàng bán thật). Web này vẫn làm tiếp nhưng **chỉ để nộp bài** môn e-marketing.
- Ngày 23/12/2026 người dùng yêu cầu thêm lại giỏ hàng (`gio-hang.js`): nút "Thêm vào giỏ" cạnh "Mua trên Shopee" ở thẻ sản phẩm và hộp xem ảnh. Giỏ lưu trong localStorage, khách bấm "Gửi đơn qua Facebook" (Messenger `m.me/aurakeychain.25`) để soạn đơn, shop xác nhận và nhận tiền thủ công (COD hoặc chuyển khoản). Web không có máy chủ và không thu thông tin thẻ; không có cổng thanh toán trực tuyến. Phí giao và mức miễn phí đặt ở đầu `gio-hang.js`: đổi chính sách thì sửa cả đó và `chinh-sach.html`. Mã giảm giá: thêm vào mảng `VOUCHERS` ở đầu `gio-hang.js` (cách điền ghi ngay tại đó); mảng rỗng thì ô nhập mã vẫn hiện và báo shop chưa có mã nào đang áp dụng. Mã nằm trong mã nguồn nên ai cũng đọc được, shop kiểm tra lại khi xác nhận đơn.
  Mã giỏ hàng cũ nằm ở commit `913a6be`.
- Nút "Mua trên Shopee" (làm ngày 30/11/2026): đường dẫn chỉ điền ở `shopee.js` (`shop` và `sanPham`, tên khớp `products.js`);
  đã điền gian hàng `https://shopee.vn/aurahakeychain` và 5 mẫu Cà Chua mèo (`https://shopee.vn/product/1661078832/45722765752/`). Các mẫu chưa có link riêng tự dẫn về gian hàng. Đổi tên hay thêm sản phẩm thì sửa cả `shopee.js`.
  Trang mới phải nạp `shopee.js` (trước `script.js` nếu có).
  Shop không phải Mall hay Yêu Thích nên không dùng được Shopee Open Platform.
- Không thêm lại dòng "Website thực hành – không bán hàng thật" (yêu cầu này trong tài liệu Drive "Chỉnh sửa" là sơ suất).
- Tồn kho (`ton` trong `products.js`): chỉ điền cho mẫu đã có số thật từ Shopee (hiện là 5 mẫu Cà Chua mèo); bỏ trống thì ẩn.
- Phí giao 25.000đ toàn quốc, miễn phí từ 199.000đ: ghi ở `chinh-sach.html` và Hero Banner.
- Đầu trang và chân trang lặp ở mọi tệp HTML (4 trang chính, `blog.html` và các tệp `blog-*.html`).
- Bài blog là HTML tĩnh, ghi sẵn giá, phí giao và ưu đãi: đổi giá hay chính sách thì sửa cả trong bài.

## Đo lường và tìm kiếm
- Firebase: dự án `aura-keychain` (gói Spark, không bật dịch vụ trả phí). Chỉ dùng Google Analytics, không dùng Firebase SDK.
- Mã Google Tag Manager `GTM-PQPDG8BB` và mã đo GA4 `G-ZBXBHNKF3T` nạp trực tiếp trong `<head>` (khởi tạo qua `analytics.js`, không trễ 1,5 giây) để Google Ads / Tag Assistant phát hiện ngay; mục "Cookie và quyền riêng tư" trong `chinh-sach.html` phải mô tả đúng cách hoạt động này.
- Trang mới phải có `<link rel="canonical">`, thêm vào `sitemap.xml`, và nạp `analytics.js`.

## An toàn
- Không bao giờ commit `.env*`, `.vercel/`, token hay khóa riêng. Quét bí mật trước mỗi commit.
- `tai-lieu/` chứa tài liệu gốc của người dùng: **không đưa lên GitHub hay Vercel**.
- Sau khi push, kiểm tra bản thật; `README.md`, `CLAUDE.md`, `vercel.json`, `tai-lieu/` phải trả về 404.

## Nguồn nội dung
Google Drive, thư mục "Góp ý e marketing": tài liệu "sản phẩm" (tên, giá, ảnh) và
"Chính sách và thông tin liên hệ", "Giới thiệu thương hiệu".
