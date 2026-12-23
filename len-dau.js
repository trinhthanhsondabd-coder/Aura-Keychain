/* Nút "Lên đầu trang": hiện khi khách đã cuộn xuống khá xa, bấm để cuộn mượt về đầu trang.
   Tôn trọng cài đặt giảm chuyển động của hệ thống. Chỉ dùng textContent, không dùng innerHTML. */
(function () {
  "use strict";

  const HIEN_SAU = 600;   // px đã cuộn thì mới hiện nút

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "to-top";
  btn.hidden = true;
  btn.textContent = "↑";
  btn.setAttribute("aria-label", "Lên đầu trang");
  btn.title = "Lên đầu trang";

  btn.addEventListener("click", () => {
    const giam = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: giam ? "auto" : "smooth" });
  });

  let cho = false;
  function capNhat() {
    cho = false;
    btn.hidden = window.scrollY < HIEN_SAU;
  }
  addEventListener("scroll", () => {
    if (cho) return;
    cho = true;
    requestAnimationFrame(capNhat);
  }, { passive: true });

  document.body.append(btn);
  capNhat();
})();
