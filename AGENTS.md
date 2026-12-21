# Aura KeyChain – Quy tắc làm việc cho agent

## Tự động đồng bộ lên GitHub và Vercel sau khi sửa code
- Với mọi thay đổi code/nội dung đã hoàn tất và kiểm tra cục bộ trong `d:\aurakeychain`, **chủ động đồng bộ lên GitHub (`main`) và Vercel ngay** mà không cần dừng lại hỏi xác nhận push/deploy trước (người dùng đã cấp quyền thường trực).
- Quy trình bắt buộc mỗi lần đồng bộ:
  1. Kiểm tra đồng bộ trước khi sửa/push: `git fetch`, `git status -sb`, `git log --oneline HEAD..origin/main` (nếu có commit mới thì `git pull --ff-only`, không `push --force`).
  2. Kiểm tra cục bộ phù hợp với thay đổi (cú pháp JS, đối chiếu khóa `products.js` ↔ `shopee.js`, liên kết nội bộ/SEO).
  3. Quét bí mật trên `git diff --cached` trước khi commit; tuyệt đối không commit `.env*`, `.vercel/`, token hay `tai-lieu/`.
  4. `git commit` (mô tả tiếng Việt ngắn gọn) và `git push origin main` để GitHub Actions (`.github/workflows/deploy.yml`) tự động deploy sang Vercel.
  5. Chờ GitHub Actions hoàn tất (`gh run watch`), sau đó kiểm tra trang thật https://aura-keychain.vercel.app (các trang vừa sửa trả về `200 OK` với nội dung mới; các tệp nội bộ `README.md`, `CLAUDE.md`, `AGENTS.md`, `vercel.json`, `tai-lieu/`, `.github/workflows/deploy.yml` trả về `404`).
- Ngoại lệ: Nếu phát hiện xung đột với commit mới từ người khác, thao tác phá hủy (`push --force`, xóa tệp diện rộng) hoặc lỗi secret/auth thì dừng lại báo người dùng.
