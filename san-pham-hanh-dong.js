/* Tương tác trên các trang tĩnh danh-muc-*.html và sp-*.html (không inline JS, không innerHTML). */
(function () {
  "use strict";

  const byName = new Map();
  if (typeof GROUPS !== "undefined") {
    GROUPS.forEach((g) => g.sanPham.forEach((p) => byName.set(p.ten, p)));
  }

  // Gắn nút "Thêm vào giỏ" từ gio-hang.js
  if (window.GioHang && typeof window.GioHang.gan === "function") {
    document.querySelectorAll("button.addcart[data-cart-ten]").forEach((btn) => {
      const p = byName.get(btn.dataset.cartTen);
      if (p) window.GioHang.gan(btn, p);
    });
  }

  // Đổi ảnh chính khi bấm thumbnail trên trang chi tiết sp-*.html
  const mainImg = document.getElementById("pMainImg");
  const thumbs = document.querySelectorAll(".thumb[data-src]");
  if (mainImg && thumbs.length > 1) {
    thumbs.forEach((btn) => {
      btn.addEventListener("click", () => {
        const src = btn.dataset.src;
        const srcset = btn.dataset.srcset;
        const height = Number(btn.dataset.height) || 1280;
        const alt = btn.dataset.alt || mainImg.alt;
        if (src) mainImg.src = src;
        if (srcset) mainImg.srcset = srcset;
        mainImg.height = height;
        mainImg.alt = alt;
        thumbs.forEach((b) => {
          if (b === btn) b.setAttribute("aria-current", "true");
          else b.removeAttribute("aria-current");
        });
      });
    });
  }
})();
