/* Google Tag Manager (GTM-PQPDG8BB) & Google Analytics 4 (G-ZBXBHNKF3T).
   Chạy ngay trong <head> (không trễ 1,5s và không dùng inline script để giữ CSP chặt).
   gtm.js và gtag/js được đặt trực tiếp bằng <script async> trong <head> để Google Ads / Tag Assistant phát hiện ngay.
   Chạy thử trên máy (localhost) vẫn khởi tạo dataLayer nhưng không gửi cấu hình GA4. */
(function () {
  "use strict";
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  if (["localhost", "127.0.0.1"].includes(location.hostname)) return;
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", "G-ZBXBHNKF3T");
})();
