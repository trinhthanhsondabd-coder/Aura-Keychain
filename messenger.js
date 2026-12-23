/* Nút tròn Messenger: mở cuộc trò chuyện Messenger với trang Facebook của shop (facebook.com/aurakeychain.25).
   Xếp ngay trên nút Zalo ở góc phải dưới (và trên nút Giỏ hàng khi có). Biểu tượng: anh/messenger-icon.svg.
   Chỉ dùng textContent, không dùng innerHTML. */
(function () {
  "use strict";

  const TRANG = "aurakeychain.25";
  const a = document.createElement("a");
  a.className = "mess-btn";
  a.href = "https://m.me/" + TRANG;
  a.target = "_blank";
  a.rel = "noopener";
  const img = document.createElement("img");
  img.src = "anh/messenger-icon.svg";
  img.alt = "";
  img.width = 56;
  img.height = 56;
  img.decoding = "async";
  a.append(img);
  a.setAttribute("aria-label", "Nhắn tin Messenger với Aura KeyChain trên Facebook");
  a.title = "Nhắn tin qua Messenger";
  document.body.append(a);
})();
