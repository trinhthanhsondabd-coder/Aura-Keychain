/* Dựng danh sách sản phẩm theo nhóm từ products.js và hộp xem ảnh lớn. Chỉ dùng textContent, không dùng innerHTML. */
(function () {
  "use strict";

  const $ = (s) => document.querySelector(s);

  function el(tag, props, ...children) {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children);
    return node;
  }

  /* 28000 -> "28.000đ"; combo: "100.000đ / 4 cái" */
  function price(p) {
    const money = String(p.gia).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + "đ";
    return p.soLuong ? money + " / " + p.soLuong + " cái" : money;
  }

  function stockText(p) {
    if (!Number.isInteger(p.ton) || p.ton < 0) return "";
    return p.ton === 0 ? "Tạm hết hàng" : "Còn " + p.ton + " sản phẩm";
  }

  const src = (f, w) => "anh/" + f + "-" + w + ".webp";

  /* ---------- Danh sách theo nhóm ---------- */
  function card(p) {
    const first = p.anh[0];
    const img = el("img", {
      alt: p.ten, width: 480, height: 600, decoding: "async",
      sizes: "(max-width: 619px) 47vw, (max-width: 959px) 31vw, (max-width: 1279px) 23vw, (max-width: 1599px) 18vw, 15vw"
    });
    // Ảnh sản phẩm nằm dưới Hero Banner nên đều tải trễ. Đặt loading TRƯỚC src để trình duyệt áp dụng đúng.
    img.loading = "lazy";
    img.srcset = src(first.f, 480) + " 480w, " + src(first.f, 960) + " 960w";
    img.src = src(first.f, 480);

    const photo = el("button", { type: "button", className: "photo" }, img);
    photo.setAttribute("aria-label", "Xem ảnh lớn: " + p.ten);
    if (p.anh.length > 1) photo.append(el("span", { className: "count", textContent: p.anh.length + " ảnh" }));
    if (p.ten.startsWith("Combo")) photo.append(el("span", { className: "combo", textContent: "Combo" }));
    photo.addEventListener("click", () => openViewer(p));

    const item = el("li", { className: "card" },
      photo,
      el("h3", {}, el("a", { className: "card-link", href: "sp-" + p.slug + ".html", textContent: p.ten })),
      el("p", { className: "price", textContent: price(p) }));
    const stock = stockText(p);
    if (stock) item.append(el("p", { className: "stock", textContent: stock }));
    const buy = el("a", { className: "buy", textContent: "Mua trên Shopee" });
    const acts = el("div", { className: "acts" });
    if (window.GioHang) acts.append(GioHang.nut(p));
    if (ganShopee(buy, p.ten)) acts.append(buy);   // chưa có đường dẫn thì không hiện nút
    if (acts.children.length) item.append(acts);
    return item;
  }

  GROUPS.forEach((g) => {
    const title = el("h2", { id: g.id + "-ten" },
      el("a", { className: "group-link", href: "danh-muc-" + g.id + ".html", textContent: g.ten }));
    const total = el("span", { className: "total", textContent: g.sanPham.length + " mẫu" });
    const section = el("section", { id: g.id },
      el("div", { className: "group-head" }, title, total),
      el("ul", { className: "grid" }, ...g.sanPham.map(card)));
    section.setAttribute("aria-labelledby", g.id + "-ten");
    $("#catalog").append(section);
  });

  // Khi nhảy tới một nhóm, dựng đủ mọi nhóm trước để vị trí nhảy chính xác (không bị thanh nhóm che tiêu đề)
  const showAll = () => $("#catalog").classList.add("all");
  if (location.hash) showAll();
  $("#menu").addEventListener("click", showAll);
  addEventListener("hashchange", showAll);

  /* ---------- Hộp xem ảnh lớn ---------- */
  const viewer = $("#viewer");
  let current = null, pos = 0;

  function show() {
    const photo = current.anh[pos], many = current.anh.length > 1;
    const img = $("#vImg");
    img.width = 960;
    img.height = photo.cao;
    img.alt = current.ten + (many ? " – ảnh " + (pos + 1) + " / " + current.anh.length : "");
    img.src = src(photo.f, 960);
    $("#vTitle").textContent = current.ten;
    $("#vPrice").textContent = price(current);
    $("#vDesc").textContent = current.moTa || "";
    $("#vDesc").hidden = !current.moTa;
    $("#vCount").textContent = many ? "· ảnh " + (pos + 1) + "/" + current.anh.length : "";
    const stock = stockText(current);
    $("#vStock").textContent = stock;
    $("#vStock").hidden = !stock;
    $("#vBuy").hidden = !ganShopee($("#vBuy"), current.ten);
    const vDetail = $("#vDetail");
    if (vDetail && current.slug) {
      vDetail.href = "sp-" + current.slug + ".html";
      vDetail.hidden = false;
    }
    if (window.GioHang) GioHang.gan($("#vCart"), current);
    $("#vPrev").hidden = $("#vNext").hidden = !many;
  }

  function openViewer(p) {
    current = p;
    pos = 0;
    show();
    viewer.showModal();
  }

  function step(d) {
    if (!current || current.anh.length < 2) return;
    pos = (pos + d + current.anh.length) % current.anh.length;
    show();
  }

  $("#vClose").addEventListener("click", () => viewer.close());
  $("#vPrev").addEventListener("click", () => step(-1));
  $("#vNext").addEventListener("click", () => step(1));
  viewer.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  // Trình duyệt chưa hỗ trợ closedby (như Safari): bấm vùng tối bên ngoài để đóng.
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    viewer.addEventListener("click", (e) => {
      if (e.target !== viewer) return;
      const r = viewer.getBoundingClientRect();
      const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      if (!inside) viewer.close();
    });
  }
})();
