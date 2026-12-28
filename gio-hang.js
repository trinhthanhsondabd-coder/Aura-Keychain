/* Giỏ hàng cho Aura KeyChain: lưu trên trình duyệt của khách (localStorage), không gửi dữ liệu đi đâu.
   Khách bấm "Gửi đơn qua Facebook": đơn được soạn sẵn, sao chép vào bộ nhớ tạm rồi mở cuộc trò chuyện Messenger với shop.
   Shop xác nhận đơn và nhận tiền thủ công (chuyển khoản hoặc COD). Trang không thu thông tin thẻ.
   Giá lấy từ products.js. Phí giao và mức miễn phí lấy từ hằng số bên dưới, khớp chinh-sach.html.
   Chỉ dùng textContent, không dùng innerHTML. */
(function () {
  "use strict";

  const KEY = "aura-gio-hang";
  const PHI_GIAO = 25000;      // đồng giá toàn quốc
  const MIEN_PHI_TU = 199000;  // freeship cho đơn từ mức này
  const FACEBOOK = "https://m.me/aurakeychain.25";

  /* Voucher: thêm mã mới bằng cách thêm một dòng vào danh sách. Để trống thì ô nhập vẫn hiển thị và báo "chưa có mã nào đang áp dụng".
     - ma: mã (viết HOA, không dấu cách).
     - loai: "phanTram" (giaTri là %, có thể thêm toiDa là số tiền giảm tối đa), "soTien" (giaTri là số tiền giảm) hoặc "freeship" (miễn phí giao hàng).
     - toiThieu: tạm tính tối thiểu để áp dụng (không bắt buộc).
     - hetHan: ngày hết hạn dạng "YYYY-MM-DD", dùng đến hết ngày đó (không bắt buộc).
     - moTa: câu hiển thị cho khách khi áp dụng.
     Lưu ý: trang tĩnh nên mã nằm trong mã nguồn và ai cũng đọc được; shop kiểm tra lại mã khi xác nhận đơn. */
  const VOUCHERS = [];
  const KEY_MA = "aura-gio-hang-ma";

  const SP = new Map();
  GROUPS.forEach((g) => g.sanPham.forEach((p) => SP.set(p.ten, p)));

  const toiDa = (p) => (Number.isInteger(p.ton) && p.ton >= 0 ? Math.min(99, p.ton) : 99);
  const money = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "đ";

  function el(tag, props, ...children) {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children);
    return node;
  }

  /* ---------- Trạng thái ---------- */
  let gio = {};   // { tenSanPham: soLuong }
  let maDung = "";  // mã voucher đang áp dụng

  function nap() {
    try {
      const m = localStorage.getItem(KEY_MA) || "";
      if (VOUCHERS.some((v) => v.ma === m)) maDung = m;
    } catch (e) { maDung = ""; }
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || "{}");
      Object.keys(raw).forEach((ten) => {
        const p = SP.get(ten), q = raw[ten];
        if (p && Number.isInteger(q) && q > 0 && toiDa(p) > 0) gio[ten] = Math.min(q, toiDa(p));
      });
    } catch (e) { gio = {}; }
  }

  function luu() {
    try {
      localStorage.setItem(KEY, JSON.stringify(gio));
      localStorage.setItem(KEY_MA, maDung);
    } catch (e) { /* chế độ riêng tư: bỏ qua */ }
  }

  const dong = () => Object.keys(gio).map((ten) => ({ p: SP.get(ten), q: gio[ten] }));
  const soMon = () => dong().reduce((s, d) => s + d.q, 0);
  const tamTinh = () => dong().reduce((s, d) => s + d.p.gia * d.q, 0);
  /* Trả về "" nếu voucher dùng được với tạm tính này, ngược lại là lý do. */
  function kiemTra(v, tt) {
    if (tt === 0) return "Giỏ hàng đang trống.";
    if (v.hetHan && Date.now() > new Date(v.hetHan + "T23:59:59").getTime()) return "Mã đã hết hạn.";
    if (v.toiThieu && tt < v.toiThieu) return "Mã áp dụng cho đơn từ " + money(v.toiThieu) + " (tạm tính hiện tại " + money(tt) + ").";
    return "";
  }

  function tinh() {
    const tt = tamTinh();
    const v = VOUCHERS.find((x) => x.ma === maDung);
    const dung = v && !kiemTra(v, tt) ? v : null;
    let giam = 0, freeship = false;
    if (dung) {
      if (dung.loai === "phanTram") {
        giam = Math.floor(tt * dung.giaTri / 100);
        if (dung.toiDa) giam = Math.min(giam, dung.toiDa);
      } else if (dung.loai === "soTien") giam = dung.giaTri;
      else if (dung.loai === "freeship") freeship = true;
      giam = Math.min(giam, tt);
    }
    const phi = tt === 0 || tt >= MIEN_PHI_TU || freeship ? 0 : PHI_GIAO;
    return { tt, giam, phi, tong: tt - giam + phi, v: dung };
  }

  function them(p) {
    const hienCo = gio[p.ten] || 0;
    if (toiDa(p) === 0 || hienCo >= toiDa(p)) return false;
    gio[p.ten] = hienCo + 1;
    vcMsg.textContent = "";
    luu();
    capNhat();
    return true;
  }

  function doiSoLuong(ten, d) {
    const p = SP.get(ten);
    const q = (gio[ten] || 0) + d;
    if (q <= 0) delete gio[ten];
    else gio[ten] = Math.min(q, toiDa(p));
    vcMsg.textContent = "";
    luu();
    capNhat();
  }

  /* ---------- Nút "Thêm vào giỏ" dùng chung cho thẻ sản phẩm và hộp xem ảnh ---------- */
  function gan(btn, p) {
    const het = toiDa(p) === 0;
    btn.hidden = false;
    btn.disabled = het;
    btn.textContent = het ? "Tạm hết hàng" : "Thêm vào giỏ";
    btn.setAttribute("aria-label", (het ? "Tạm hết hàng: " : "Thêm vào giỏ: ") + p.ten);
    btn.onclick = () => {
      const ok = them(p);
      btn.textContent = ok ? "Đã thêm ✓" : "Đã đủ số lượng";
      clearTimeout(btn._t);
      btn._t = setTimeout(() => { btn.textContent = "Thêm vào giỏ"; }, 1500);
    };
  }

  function nut(p) {
    const btn = el("button", { type: "button", className: "addcart" });
    gan(btn, p);
    return btn;
  }

  /* ---------- Giao diện giỏ hàng ---------- */
  const fab = el("button", { type: "button", className: "cart-fab", hidden: true });
  // Máy tính: chữ "Giỏ hàng · n". Điện thoại: biểu tượng giỏ hàng trên nút tròn kèm huy hiệu số lượng (CSS chọn cái nào hiện).
  const fabLabel = el("span", { className: "cart-label" });
  const fabIcon = el("img", { className: "cart-icon", src: "anh/cart-icon.svg", alt: "", width: 28, height: 28 });
  const fabBadge = el("span", { className: "cart-badge" });
  fab.append(fabLabel, fabIcon, fabBadge);
  const status = el("p", { className: "cart-status", role: "status" });
  const list = el("ul", { className: "cart-list" });
  const empty = el("p", { className: "cart-empty", textContent: "Giỏ hàng đang trống. Chọn mẫu bạn thích rồi bấm \"Thêm vào giỏ\"." });
  const rows = el("div", { className: "cart-sum" });
  const vcInput = el("input", { type: "text", className: "vc-input", maxLength: 30, autocomplete: "off", placeholder: "Nhập mã giảm giá" });
  vcInput.setAttribute("aria-label", "Mã giảm giá");
  vcInput.setAttribute("autocapitalize", "characters");
  const vcApply = el("button", { type: "button", className: "vc-btn", textContent: "Áp dụng" });
  const vcRemove = el("button", { type: "button", className: "vc-btn", textContent: "Bỏ mã" });
  const vcMsg = el("p", { className: "vc-msg", role: "status" });
  const vcBox = el("div", { className: "vc" }, vcInput, vcApply, vcRemove);
  const vcWrap = el("div", { className: "vc-wrap" }, vcBox, vcMsg);
  const goiY = el("p", { className: "cart-hint" });

  function field(label, input) {
    return el("label", { className: "cart-field" }, el("span", { textContent: label }), input);
  }
  const inName = el("input", { type: "text", autocomplete: "name", maxLength: 80, required: true });
  const inEmail = el("input", { type: "email", autocomplete: "email", maxLength: 120, readOnly: true });
  const emailField = field("Email tài khoản (Gmail)", inEmail);
  emailField.hidden = true;
  const inPhone = el("input", { type: "tel", autocomplete: "tel", inputMode: "tel", maxLength: 16, required: true });
  const inAddr = el("textarea", { rows: 2, autocomplete: "street-address", maxLength: 250, required: true });
  const inNote = el("textarea", { rows: 2, maxLength: 250 });
  const inPay = el("select", {},
    el("option", { value: "COD", textContent: "Thanh toán khi nhận hàng (COD)" }),
    el("option", { value: "CK", textContent: "Chuyển khoản (shop gửi thông tin tài khoản khi xác nhận đơn)" }));
  const preview = el("textarea", { className: "cart-preview", readOnly: true, rows: 8, hidden: true });
  preview.setAttribute("aria-label", "Nội dung đơn hàng để sao chép");

  const btnFb = el("button", { type: "button", className: "buy", textContent: "Gửi đơn qua Facebook" });
  const btnClear = el("button", { type: "button", className: "cart-clear", textContent: "Xóa giỏ hàng" });
  const btnClose = el("button", { type: "button", className: "close", textContent: "×" });
  btnClose.setAttribute("aria-label", "Đóng giỏ hàng");

  const form = el("form", { className: "cart-form", noValidate: true },
    field("Họ tên người nhận", inName),
    emailField,
    field("Số điện thoại", inPhone),
    field("Địa chỉ giao hàng", inAddr),
    field("Ghi chú (không bắt buộc)", inNote),
    field("Hình thức thanh toán", inPay));
  form.addEventListener("submit", (e) => e.preventDefault());

  const dlg = el("dialog", { id: "cart" },
    btnClose,
    el("h2", { id: "cartTitle", textContent: "Giỏ hàng" }),
    list, empty, rows, vcWrap, goiY, form,
    el("div", { className: "cart-actions" }, btnFb),
    btnClear, status, preview);
  dlg.setAttribute("aria-labelledby", "cartTitle");
  dlg.setAttribute("closedby", "any");

  function dongSp(d) {
    const ten = d.p.ten;
    const nut2 = (txt, label, fn) => {
      const b = el("button", { type: "button", className: "qty", textContent: txt });
      b.setAttribute("aria-label", label + ": " + ten);
      b.addEventListener("click", fn);
      return b;
    };
    const cong = nut2("+", "Tăng số lượng", () => doiSoLuong(ten, 1));
    cong.disabled = d.q >= toiDa(d.p);
    return el("li", {},
      el("div", { className: "cart-name" },
        el("strong", { textContent: ten }),
        el("span", { textContent: money(d.p.gia) + (d.p.soLuong ? " / " + d.p.soLuong + " cái" : "") })),
      el("div", { className: "cart-qty" },
        nut2("−", "Giảm số lượng", () => doiSoLuong(ten, -1)),
        el("span", { textContent: String(d.q), "aria-label": "Số lượng " + d.q }),
        cong),
      el("b", { className: "cart-line", textContent: money(d.p.gia * d.q) }));
  }

  function hang(nhan, giaTri, dam) {
    const r = el("p", { className: dam ? "total" : "" }, el("span", { textContent: nhan }), el("b", { textContent: giaTri }));
    return r;
  }

  function capNhat() {
    const n = soMon();
    fab.hidden = n === 0;
    fabLabel.textContent = "Giỏ hàng · " + n;
    fabBadge.textContent = n > 99 ? "99+" : String(n);
    fab.setAttribute("aria-label", "Mở giỏ hàng, " + n + " sản phẩm");

    list.replaceChildren(...dong().map(dongSp));
    empty.hidden = n > 0;
    list.hidden = n === 0;
    rows.hidden = form.hidden = n === 0;
    btnFb.disabled = btnClear.hidden = n === 0;
    btnClear.hidden = n === 0;
    document.querySelector(".cart-actions").hidden = n === 0;

    const t = tinh();
    if (maDung && !t.v) {
      // Mã đang áp dụng không còn hợp lệ (giỏ thay đổi hoặc hết hạn): gỡ và báo cho khách.
      const cu = VOUCHERS.find((x) => x.ma === maDung);
      vcMsg.textContent = cu ? "Mã " + cu.ma + " không còn áp dụng: " + kiemTra(cu, t.tt) : "";
      maDung = "";
      luu();
    }
    const tt = t.tt, phi = t.phi;
    vcWrap.hidden = n === 0;
    vcInput.hidden = vcApply.hidden = !!t.v;
    vcRemove.hidden = !t.v;
    if (t.v) vcMsg.textContent = "Đang áp dụng mã " + t.v.ma + (t.v.moTa ? ": " + t.v.moTa : ".");
    rows.replaceChildren(
      hang("Tạm tính", money(tt)),
      ...(t.giam > 0 ? [hang("Giảm giá (" + t.v.ma + ")", "-" + money(t.giam))] : []),
      hang("Phí giao hàng", phi === 0 ? "Miễn phí" : money(phi)),
      hang("Tổng cộng", money(t.tong), true));
    goiY.hidden = !(tt > 0 && tt < MIEN_PHI_TU) || phi === 0;
    goiY.textContent = goiY.hidden ? "" : "Mua thêm " + money(MIEN_PHI_TU - tt) + " để được miễn phí giao hàng (đơn từ " + money(MIEN_PHI_TU) + ").";
    preview.hidden = true;
  }

  /* ---------- Soạn và gửi đơn ---------- */
  function noiDung() {
    const t = tinh(), tt = t.tt, phi = t.phi;
    const dongText = dong().map((d) => "- " + d.p.ten + " x" + d.q + ": " + money(d.p.gia * d.q));
    return [
      "ĐƠN HÀNG TỪ WEBSITE AURA KEYCHAIN",
      ...dongText,
      "Tạm tính: " + money(tt),
      ...(t.v ? ["Mã giảm giá: " + t.v.ma + (t.giam > 0 ? " (-" + money(t.giam) + ")" : " (miễn phí giao hàng)")] : []),
      "Phí giao hàng: " + (phi === 0 ? "Miễn phí" : money(phi)),
      "Tổng cộng: " + money(t.tong),
      "Thanh toán: " + inPay.selectedOptions[0].textContent,
      "",
      "Người nhận: " + inName.value.trim(),
      ...(inEmail.value.trim() ? ["Email: " + inEmail.value.trim()] : []),
      "Số điện thoại: " + inPhone.value.trim(),
      "Địa chỉ: " + inAddr.value.trim(),
      "Ghi chú: " + (inNote.value.trim() || "Không có"),
      "",
      "Shop vui lòng xác nhận đơn giúp mình. Cảm ơn shop!"
    ].join("\n");
  }

  function hopLe() {
    const sdt = inPhone.value.replace(/[\s.\-]/g, "");
    if (!inName.value.trim()) { inName.focus(); return "Vui lòng nhập họ tên người nhận."; }
    if (!/^(0|\+84)\d{9,10}$/.test(sdt)) { inPhone.focus(); return "Số điện thoại chưa đúng. Ví dụ: 0399030659."; }
    if (!inAddr.value.trim()) { inAddr.focus(); return "Vui lòng nhập địa chỉ giao hàng."; }
    return "";
  }

  async function gui(kenh, url) {
    status.textContent = "";
    if (!soMon()) return;
    const loi = hopLe();
    if (loi) { status.textContent = loi; return; }
    const text = noiDung();
    let daChep = false;
    try { await navigator.clipboard.writeText(text); daChep = true; } catch (e) { /* trình duyệt chặn: hiện ô để sao chép tay */ }
    preview.value = text;
    preview.hidden = daChep;
    status.textContent = daChep
      ? "Đã sao chép đơn hàng. Messenger sẽ mở với nội dung đơn soạn sẵn trong ô tin nhắn: bạn bấm Gửi để shop nhận đơn. Nếu ô tin nhắn trống, hãy dán nội dung đã sao chép rồi gửi."
      : "Không tự sao chép được. Messenger sẽ mở với nội dung đơn soạn sẵn; nếu ô tin nhắn trống, hãy chọn toàn bộ nội dung đơn bên dưới, sao chép rồi dán vào cuộc trò chuyện " + kenh + ".";
    // m.me hỗ trợ ?text= để điền sẵn tin nhắn (khách vẫn phải bấm Gửi). Đơn quá dài thì bỏ ?text= và dùng bản đã sao chép.
    const dich = url + "?text=" + encodeURIComponent(text);
    window.open(dich.length <= 1900 ? dich : url, "_blank", "noopener");
  }

  btnFb.addEventListener("click", () => gui("Facebook", FACEBOOK));
  btnClear.addEventListener("click", () => { gio = {}; maDung = ""; vcMsg.textContent = ""; vcInput.value = ""; luu(); capNhat(); status.textContent = "Đã xóa giỏ hàng."; });

  function apDungMa() {
    const ma = vcInput.value.trim().toUpperCase().replace(/\s+/g, "");
    if (!ma) { vcMsg.textContent = "Vui lòng nhập mã giảm giá."; return; }
    const v = VOUCHERS.find((x) => x.ma === ma);
    if (!v) { vcMsg.textContent = VOUCHERS.length ? "Mã giảm giá không đúng." : "Hiện shop chưa có mã giảm giá nào đang áp dụng."; return; }
    const loi = kiemTra(v, tamTinh());
    if (loi) { vcMsg.textContent = loi; return; }
    maDung = ma;
    vcInput.value = "";
    luu();
    capNhat();
  }
  vcApply.addEventListener("click", apDungMa);
  vcInput.addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); apDungMa(); } });
  vcRemove.addEventListener("click", () => { maDung = ""; vcMsg.textContent = "Đã bỏ mã giảm giá."; luu(); capNhat(); });
  btnClose.addEventListener("click", () => dlg.close());
  fab.addEventListener("click", () => { status.textContent = ""; capNhat(); dlg.showModal(); });

  // Safari chưa hỗ trợ closedby: bấm vùng tối bên ngoài để đóng.
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    dlg.addEventListener("click", (e) => {
      if (e.target !== dlg) return;
      const r = dlg.getBoundingClientRect();
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (!inside) dlg.close();
    });
  }

  function dongBoTaiKhoan(info) {
    if (info && info.email) {
      inEmail.value = info.email;
      emailField.hidden = false;
      if (!inName.value.trim() && info.displayName) inName.value = info.displayName;
    } else {
      inEmail.value = "";
      emailField.hidden = true;
    }
  }
  window.addEventListener("aura-auth-change", (e) => dongBoTaiKhoan(e.detail));
  if (window.TaiKhoan && typeof window.TaiKhoan.getUser === "function") {
    dongBoTaiKhoan(window.TaiKhoan.getUser());
  }

  nap();
  document.body.append(fab, dlg);
  capNhat();

  window.GioHang = { nut, gan };
})();
