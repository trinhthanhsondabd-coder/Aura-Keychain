/* Đường dẫn bán hàng trên Shopee. Điền vào đây là các nút "Mua trên Shopee" tự hiện; để trống thì nút ẩn.
   - shop: đường dẫn gian hàng.
   - sanPham: đường dẫn riêng của từng sản phẩm (tên viết đúng như trong products.js).
     Sản phẩm chưa có đường dẫn riêng thì nút dẫn về gian hàng.
   Chỉ nhận địa chỉ https của shopee.vn hoặc shp.ee. */
const SHOPEE = {
  shop: "https://shopee.vn/aurahakeychain",
  sanPham: {
    "Combo Cà Chua mèo": "https://shopee.vn/product/1661078832/45722765752/",
    "Cà chua mèo tam thể": "https://shopee.vn/product/1661078832/45722765752/",
    "Cà chua mèo vàng": "https://shopee.vn/product/1661078832/45722765752/",
    "Cà chua mèo đen": "https://shopee.vn/product/1661078832/45722765752/",
    "Cà chua mèo cam": "https://shopee.vn/product/1661078832/45722765752/",
    "Combo Pudding mèo": "",
    "Pudding mèo tam thể": "",
    "Pudding mèo vàng": "",
    "Ngôi sao mèo Hello Kitty": "",
    "Ngôi sao mèo cam trắng": "",
    "Ngôi sao mèo đen": "",
    "Combo Peanuts": "",
    "Snoopy": "",
    "Woodstock": "",
    "Cỏ xoáy may mắn": "",
    "Mèo cỏ bốn lá": "",
    "Ếch ộp": "",
    "Gấu cỏ bốn lá": "",
    "Bông hoa": "",
    "Bánh quy gấu": "",
    "Ngôi sao hy vọng": "",
    "Cây thông gấu": "",
    "Hộp quà bling bling": ""
  }
};

/* Gắn đường dẫn Shopee cho thẻ <a>; có tên sản phẩm thì ưu tiên đường dẫn riêng.
   Trả về false (và không đổi gì thấy được) khi chưa có đường dẫn hợp lệ. */
function ganShopee(a, ten) {
  "use strict";
  const hopLe = (u) => /^https:\/\/([a-z0-9-]+\.)*(shopee\.vn|shp\.ee)\//i.test(u || "");
  const rieng = ten ? SHOPEE.sanPham[ten] : "";
  const url = hopLe(rieng) ? rieng : SHOPEE.shop;
  if (!hopLe(url)) return false;
  a.href = url;
  a.rel = "noopener";
  a.dataset.shopee = ten || "";
  // Nhiều nút cùng chữ nhưng dẫn tới sản phẩm khác nhau thì trình đọc màn hình cần tên để phân biệt.
  if (url === rieng) a.setAttribute("aria-label", "Mua trên Shopee: " + ten);
  else a.removeAttribute("aria-label");
  return true;
}

(function () {
  "use strict";

  // Nút đặt sẵn trong HTML đang ẩn: có đường dẫn mới cho hiện
  document.querySelectorAll("a[data-shopee]").forEach((a) => {
    if (!ganShopee(a)) return;
    (a.closest("[data-shopee-box]") || a).hidden = false;
    document.querySelectorAll("[data-shopee-cho]").forEach((n) => { n.hidden = true; });
  });

  // Đếm lượt bấm sang Shopee trong Google Analytics (trên máy chạy thử thì gtag không có)
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[data-shopee][href]");
    if (a && window.gtag) window.gtag("event", "shopee_click", { san_pham: a.dataset.shopee || "gian hàng" });
  });
})();
