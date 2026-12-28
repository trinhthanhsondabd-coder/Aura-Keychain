/* Biểu mẫu tư vấn trên trang Liên hệ (lien-he.html):
   Kiểm tra đầu vào ở trình duyệt để phản hồi nhanh, sau đó gửi POST JSON tới /api/lien-he
   để máy chủ xác thực lại, chống spam và chuyển email tới hộp thư của shop.
   Chỉ dùng textContent/.value (không ghép HTML). */
(function () {
  "use strict";

  // Giữ khớp với danh sách TOPICS trong api/lien-he.js
  const TOPICS = new Set([
    "Tư vấn chọn mẫu & quà tặng",
    "Đặt làm theo yêu cầu (màu sắc, mẫu riêng)",
    "Đặt sỉ / Quà tặng sự kiện & doanh nghiệp",
    "Hỗ trợ đơn hàng & đổi trả 7 ngày",
    "Khác"
  ]);

  const form = document.getElementById("consultForm");
  if (!form) return;

  const inName = document.getElementById("cfName");
  const inPhone = document.getElementById("cfPhone");
  const inEmail = document.getElementById("cfEmail");
  const inTopic = document.getElementById("cfTopic");
  const inQty = document.getElementById("cfQty");
  const inMsg = document.getElementById("cfMsg");
  const inSite = document.getElementById("cfSite");
  const btnSubmit = document.getElementById("cfSubmit");
  const counter = document.getElementById("cfCount");
  const statusEl = document.getElementById("cfStatus");

  let busy = false;

  function setStatus(msg, isError) {
    statusEl.textContent = msg;
    statusEl.classList.toggle("is-error", !!isError);
  }

  function setBusy(state) {
    busy = state;
    if (btnSubmit) {
      btnSubmit.disabled = state;
      btnSubmit.textContent = state ? "Đang gửi yêu cầu..." : "Gửi yêu cầu tư vấn";
    }
  }

  function updateCount() {
    if (!counter) return;
    counter.textContent = inMsg.value.length + " / " + inMsg.maxLength;
  }
  inMsg.addEventListener("input", updateCount);
  updateCount();

  function validate() {
    const name = inName.value.trim();
    if (!name || name.length > 80) {
      inName.focus();
      return { error: "Vui lòng nhập họ và tên (tối đa 80 ký tự)." };
    }

    const phone = inPhone.value.trim();
    const cleanPhone = phone.replace(/[\s.\-()]/g, "");
    if (!/^(0|\+84)\d{9,10}$/.test(cleanPhone)) {
      inPhone.focus();
      return { error: "Số điện thoại chưa đúng định dạng Việt Nam (ví dụ: 0399030659)." };
    }

    const email = inEmail.value.trim();
    if (email && (email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
      inEmail.focus();
      return { error: "Địa chỉ email chưa hợp lệ." };
    }

    const topic = TOPICS.has(inTopic.value) ? inTopic.value : "Khác";

    const qtyRaw = inQty.value.trim();
    let qty = "";
    if (qtyRaw) {
      const num = Number(qtyRaw);
      if (!Number.isInteger(num) || num < 1 || num > 10000) {
        inQty.focus();
        return { error: "Số lượng dự kiến cần là số nguyên từ 1 đến 10.000." };
      }
      qty = String(num);
    }

    const message = inMsg.value.trim();
    if (message.length < 5 || message.length > 600) {
      inMsg.focus();
      return { error: "Vui lòng nhập nội dung cần tư vấn (từ 5 đến 600 ký tự)." };
    }

    return {
      payload: {
        name,
        phone,
        email,
        topic,
        qty,
        message,
        website: inSite ? inSite.value : ""
      }
    };
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (busy) return;

    setStatus("", false);
    const res = validate();
    if (res.error) {
      setStatus(res.error, true);
      return;
    }

    setBusy(true);
    try {
      const resp = await fetch("/api/lien-he", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(res.payload)
      });

      let data = {};
      try { data = await resp.json(); } catch (err) { data = {}; }

      if (!resp.ok) {
        setStatus(data.error || "Không thể gửi yêu cầu lúc này. Bạn vui lòng thử lại sau.", true);
        return;
      }

      setStatus("Đã gửi yêu cầu tư vấn thành công! Aura KeyChain sẽ sớm liên hệ lại với bạn.", false);
      inQty.value = "";
      inMsg.value = "";
      updateCount();
    } catch (err) {
      setStatus("Lỗi kết nối mạng. Bạn vui lòng kiểm tra lại mạng hoặc gọi 0399 030 659.", true);
    } finally {
      setBusy(false);
    }
  });

  // Tự động điền họ tên & email nếu khách đã đăng nhập Google (Gmail) qua tai-khoan.js
  function syncAccount(info) {
    if (!info) return;
    if (!inName.value.trim() && info.displayName) inName.value = info.displayName;
    if (!inEmail.value.trim() && info.email) inEmail.value = info.email;
  }

  window.addEventListener("aura-auth-change", (e) => syncAccount(e.detail));
  if (window.TaiKhoan && typeof window.TaiKhoan.getUser === "function") {
    syncAccount(window.TaiKhoan.getUser());
  }
})();
