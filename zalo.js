/* Nút tròn Zalo: mở cuộc trò chuyện Zalo với shop bằng số điện thoại ghi trên web (0399030659).
   Xếp ngay trên nút Lên đầu trang ở góc phải dưới (và trên nút Giỏ hàng khi có). Chỉ dùng textContent. */
(function () {
  "use strict";

  const SDT = "0399030659";
  const a = document.createElement("a");
  a.className = "zalo-btn";
  a.href = "https://zalo.me/" + SDT;
  a.target = "_blank";
  a.rel = "noopener";
  a.textContent = "Zalo";
  a.setAttribute("aria-label", "Nhắn tin Zalo với Aura KeyChain, số " + SDT);
  a.title = "Nhắn tin Zalo: " + SDT;
  document.body.append(a);
})();
