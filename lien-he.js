/* Biểu mẫu tư vấn trên trang Liên hệ (lien-he.html):
   Kiểm tra đầu vào chặt chẽ, chỉ dùng textContent/.value (không dùng innerHTML).
   Không gửi dữ liệu về máy chủ: nội dung được soạn sẵn, sao chép vào bộ nhớ tạm
   để khách chủ động gửi qua Messenger, Zalo hoặc Email cho Aura KeyChain. */
(function () {
  "use strict";

  const MESSENGER_URL = "https://m.me/aurakeychain.25";
  const ZALO_URL = "https://zalo.me/0399030659";
  const EMAIL_TO = "AuraKeychain.vn@gmail.com";
  const MAX_URL_LEN = 1900;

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
  const counter = document.getElementById("cfCount");
  const statusEl = document.getElementById("cfStatus");
  const previewWrap = document.getElementById("cfPreviewWrap");
  const previewEl = document.getElementById("cfPreview");
  const btnCopy = document.getElementById("cfCopy");
  const btnZalo = document.getElementById("cfZalo");
  const btnEmail = document.getElementById("cfEmailBtn");

  function setStatus(msg, isError) {
    statusEl.textContent = msg;
    statusEl.classList.toggle("is-error", !!isError);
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

    const rawPhone = inPhone.value.trim();
    const cleanPhone = rawPhone.replace(/[\s.\-()]/g, "");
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

    const msg = inMsg.value.trim();
    if (msg.length < 5 || msg.length > 600) {
      inMsg.focus();
      return { error: "Vui lòng nhập nội dung cần tư vấn (từ 5 đến 600 ký tự)." };
    }

    return { data: { name, phone: rawPhone, email, topic, qty, msg } };
  }

  function buildMessage(d) {
    const lines = [
      "YÊU CẦU TƯ VẤN TỪ WEBSITE AURA KEYCHAIN",
      "Chủ đề: " + d.topic,
      "Họ tên: " + d.name,
      "Số điện thoại / Zalo: " + d.phone
    ];
    if (d.email) lines.push("Email: " + d.email);
    if (d.qty) lines.push("Số lượng dự kiến: " + d.qty);
    lines.push("", "Nội dung cần tư vấn:", d.msg);
    return lines.join("\n");
  }

  async function copyText(text) {
    if (!navigator.clipboard || typeof navigator.clipboard.writeText !== "function") {
      return false;
    }
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      return false;
    }
  }

  async function sendVia(channel) {
    setStatus("", false);
    const res = validate();
    if (res.error) {
      setStatus(res.error, true);
      return;
    }

    const text = buildMessage(res.data);
    const copied = await copyText(text);

    previewEl.value = text;
    previewWrap.hidden = false;

    if (channel === "messenger") {
      const target = MESSENGER_URL + "?text=" + encodeURIComponent(text);
      window.open(target.length <= MAX_URL_LEN ? target : MESSENGER_URL, "_blank", "noopener");
      setStatus(
        copied
          ? "Đã sao chép nội dung và mở Messenger. Nếu ô tin nhắn chưa tự điền, bạn chỉ cần dán (Ctrl+V) rồi bấm Gửi."
          : "Đã mở Messenger. Bạn có thể sao chép nội dung bên dưới và dán vào khung chat nếu cần.",
        false
      );
    } else if (channel === "zalo") {
      window.open(ZALO_URL, "_blank", "noopener");
      setStatus(
        copied
          ? "Đã sao chép nội dung và mở Zalo của shop. Bạn chỉ cần dán vào khung chat Zalo rồi bấm Gửi."
          : "Đã mở Zalo của shop. Hãy bấm \"Sao chép nội dung\" bên dưới rồi dán vào khung chat Zalo.",
        false
      );
    } else if (channel === "email") {
      const subject = "[Aura KeyChain] " + res.data.topic + " - " + res.data.name;
      const mailto = "mailto:" + EMAIL_TO +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(text);
      if (mailto.length <= MAX_URL_LEN) {
        window.location.href = mailto;
      } else {
        window.location.href = "mailto:" + EMAIL_TO + "?subject=" + encodeURIComponent(subject);
      }
      setStatus(
        copied
          ? "Đã mở ứng dụng Email với nội dung soạn sẵn (đồng thời sao chép dự phòng vào bộ nhớ tạm)."
          : "Đã mở ứng dụng Email. Nếu nội dung chưa tự điền, bạn có thể sao chép bên dưới.",
        false
      );
    }
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    sendVia("messenger");
  });

  if (btnZalo) {
    btnZalo.addEventListener("click", () => sendVia("zalo"));
  }

  if (btnEmail) {
    btnEmail.addEventListener("click", () => sendVia("email"));
  }

  if (btnCopy) {
    btnCopy.addEventListener("click", async () => {
      if (!previewEl.value) return;
      const ok = await copyText(previewEl.value);
      if (ok) {
        setStatus("Đã sao chép nội dung tư vấn vào bộ nhớ tạm.", false);
      } else {
        previewEl.focus();
        previewEl.select();
        setStatus("Trình duyệt không cho tự sao chép — nội dung đã được bôi đen, bạn bấm Ctrl+C để sao chép.", false);
      }
    });
  }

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
