/* Tài khoản Aura KeyChain: đăng ký / đăng nhập bằng Google (Gmail) qua Firebase Authentication.
   Không lưu mật khẩu trên web, không dùng innerHTML với dữ liệu người dùng.
   Cấu hình Firebase Web SDK bên dưới là khóa công khai theo thiết kế của dự án aura-keychain (gói Spark).
   Bảo mật quyền truy cập phải đặt ở Firebase Console (Authorized domains, bật/tắt provider). */
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  deleteUser,
  reauthenticateWithPopup
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyC1cOS5kEX8WzeKF4EuzwpOcElsZXphu4A",
  authDomain: "aura-keychain.firebaseapp.com",
  projectId: "aura-keychain",
  storageBucket: "aura-keychain.firebasestorage.app",
  messagingSenderId: "1049977748878",
  appId: "1:1049977748878:web:934d4080b773cbf871b8df",
  measurementId: "G-ZBXBHNKF3T"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
auth.languageCode = "vi";

const provider = new GoogleAuthProvider();
provider.setCustomParameters({ prompt: "select_account" });

function el(tag, props, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function safeAvatarUrl(url) {
  if (typeof url !== "string") return "";
  try {
    const parsed = new URL(url);
    return parsed.protocol === "https:" ? parsed.href : "";
  } catch (e) {
    return "";
  }
}

function googleIcon() {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", "18");
  svg.setAttribute("height", "18");
  svg.setAttribute("aria-hidden", "true");
  svg.classList.add("g-icon");

  const paths = [
    ["#4285F4", "M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"],
    ["#34A853", "M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"],
    ["#FBBC05", "M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"],
    ["#EA4335", "M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"]
  ];
  paths.forEach(([fill, d]) => {
    const p = document.createElementNS(ns, "path");
    p.setAttribute("fill", fill);
    p.setAttribute("d", d);
    svg.append(p);
  });
  return svg;
}

function messageForError(err) {
  const code = err && err.code ? err.code : "";
  switch (code) {
    case "auth/popup-closed-by-user":
    case "auth/cancelled-popup-request":
      return "Bạn đã đóng cửa sổ đăng nhập Google.";
    case "auth/popup-blocked":
      return "Trình duyệt đã chặn cửa sổ bật lên. Vui lòng cho phép popup rồi thử lại.";
    case "auth/unauthorized-domain":
      return "Tên miền này chưa được cho phép trong Firebase Authentication (Authorized domains).";
    case "auth/operation-not-allowed":
      return "Đăng nhập Google chưa được bật trong Firebase Console.";
    case "auth/network-request-failed":
      return "Lỗi mạng. Vui lòng kiểm tra kết nối và thử lại.";
    case "auth/user-disabled":
      return "Tài khoản này đã bị vô hiệu hóa.";
    case "auth/requires-recent-login":
      return "Vui lòng xác nhận đăng nhập lại bằng Google để xóa tài khoản.";
    default:
      return "Không thể thực hiện thao tác lúc này. Vui lòng thử lại sau.";
  }
}

/* ---------- Nút trên thanh menu ---------- */
const topWrap = document.querySelector("header.top .wrap");
const authBtn = el("button", {
  type: "button",
  className: "auth-btn"
});
authBtn.setAttribute("aria-haspopup", "dialog");
authBtn.setAttribute("aria-label", "Đăng ký hoặc đăng nhập bằng Gmail");
const authAvatar = el("img", {
  className: "auth-avatar",
  alt: "",
  width: 24,
  height: 24,
  hidden: true,
  referrerPolicy: "no-referrer"
});
const authLabel = el("span", { className: "auth-label", textContent: "Đăng nhập" });
authBtn.append(authAvatar, authLabel);

if (topWrap) {
  topWrap.append(authBtn);
}

/* ---------- Hộp thoại tài khoản ---------- */
const dlgClose = el("button", { type: "button", className: "close", textContent: "×" });
dlgClose.setAttribute("aria-label", "Đóng hộp thoại tài khoản");

const dlgTitle = el("h2", { id: "accountTitle", textContent: "Tài khoản Aura KeyChain" });
const dlgStatus = el("p", { className: "account-status", role: "status" });

// Giao diện khi chưa đăng nhập
const signedOutNote = el("p", {
  className: "account-note",
  textContent: "Đăng ký hoặc đăng nhập bằng tài khoản Google (Gmail). Shop chỉ dùng tên, ảnh đại diện và email để hiển thị tài khoản và tự điền khi đặt hàng — không lưu mật khẩu trên website."
});
const btnGoogle = el("button", { type: "button", className: "google-btn" },
  googleIcon(),
  el("span", { textContent: "Tiếp tục với Google (Gmail)" })
);
const privacyLink = el("p", { className: "account-foot" },
  el("span", { textContent: "Xem thêm tại " }),
  el("a", { href: "chinh-sach.html#rieng-tu", textContent: "Chính sách riêng tư" }),
  el("span", { textContent: "." })
);
const signedOutBox = el("div", { className: "account-body" }, signedOutNote, btnGoogle, privacyLink);

// Giao diện khi đã đăng nhập
const profileAvatar = el("img", {
  className: "account-avatar-lg",
  alt: "Ảnh đại diện Google",
  width: 64,
  height: 64,
  hidden: true,
  referrerPolicy: "no-referrer"
});
const profileName = el("strong", { className: "account-name" });
const profileEmail = el("span", { className: "account-email" });
const profileBadge = el("span", { className: "account-badge", textContent: "Đã xác thực Gmail qua Google" });
const profileCard = el("div", { className: "account-profile" },
  profileAvatar,
  el("div", { className: "account-meta" }, profileName, profileEmail, profileBadge)
);
const profileHint = el("p", {
  className: "account-note",
  textContent: "Khi bạn mở giỏ hàng trên trang chủ, họ tên và email sẽ được tự động điền sẵn."
});
const btnLogout = el("button", { type: "button", className: "buy account-logout", textContent: "Đăng xuất" });
const btnDelete = el("button", { type: "button", className: "cart-clear account-delete", textContent: "Xóa tài khoản" });
const signedInBox = el("div", { className: "account-body", hidden: true },
  profileCard, profileHint, btnLogout, btnDelete
);

const dlg = el("dialog", { id: "account" },
  dlgClose, dlgTitle, signedOutBox, signedInBox, dlgStatus
);
dlg.setAttribute("aria-labelledby", "accountTitle");
dlg.setAttribute("closedby", "any");
document.body.append(dlg);

if (!("closedBy" in HTMLDialogElement.prototype)) {
  dlg.addEventListener("click", (e) => {
    if (e.target !== dlg) return;
    const r = dlg.getBoundingClientRect();
    const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!inside) dlg.close();
  });
}

let currentUser = null;

function publicUserInfo(user) {
  if (!user) return null;
  return {
    displayName: typeof user.displayName === "string" ? user.displayName : "",
    email: typeof user.email === "string" ? user.email : "",
    photoURL: safeAvatarUrl(user.photoURL)
  };
}

function render(user) {
  currentUser = user;
  const info = publicUserInfo(user);

  if (info) {
    const shortName = info.displayName
      ? info.displayName.split(/\s+/).slice(-2).join(" ")
      : (info.email ? info.email.split("@")[0] : "Tài khoản");
    authLabel.textContent = shortName;
    authBtn.classList.add("is-signed-in");
    authBtn.setAttribute("aria-label", "Tài khoản: " + (info.displayName || info.email));
    if (info.photoURL) {
      authAvatar.src = info.photoURL;
      authAvatar.hidden = false;
      profileAvatar.src = info.photoURL;
      profileAvatar.hidden = false;
    } else {
      authAvatar.hidden = true;
      authAvatar.removeAttribute("src");
      profileAvatar.hidden = true;
      profileAvatar.removeAttribute("src");
    }
    profileName.textContent = info.displayName || "Người dùng Google";
    profileEmail.textContent = info.email;
    dlgTitle.textContent = "Tài khoản của bạn";
    signedOutBox.hidden = true;
    signedInBox.hidden = false;
  } else {
    authLabel.textContent = "Đăng nhập";
    authBtn.classList.remove("is-signed-in");
    authBtn.setAttribute("aria-label", "Đăng ký hoặc đăng nhập bằng Gmail");
    authAvatar.hidden = true;
    authAvatar.removeAttribute("src");
    profileAvatar.hidden = true;
    profileAvatar.removeAttribute("src");
    dlgTitle.textContent = "Tài khoản Aura KeyChain";
    signedOutBox.hidden = false;
    signedInBox.hidden = true;
  }

  window.TaiKhoan = { getUser: () => publicUserInfo(currentUser) };
  window.dispatchEvent(new CustomEvent("aura-auth-change", { detail: info }));
}

function setBusy(busy) {
  btnGoogle.disabled = busy;
  btnLogout.disabled = busy;
  btnDelete.disabled = busy;
}

authBtn.addEventListener("click", () => {
  dlgStatus.textContent = "";
  dlgStatus.classList.remove("is-error");
  dlg.showModal();
});

dlgClose.addEventListener("click", () => dlg.close());

btnGoogle.addEventListener("click", async () => {
  dlgStatus.textContent = "";
  dlgStatus.classList.remove("is-error");
  setBusy(true);
  try {
    await signInWithPopup(auth, provider);
    dlgStatus.textContent = "Đăng nhập thành công!";
  } catch (err) {
    dlgStatus.textContent = messageForError(err);
    dlgStatus.classList.add("is-error");
  } finally {
    setBusy(false);
  }
});

btnLogout.addEventListener("click", async () => {
  dlgStatus.textContent = "";
  dlgStatus.classList.remove("is-error");
  setBusy(true);
  try {
    await signOut(auth);
    dlgStatus.textContent = "Bạn đã đăng xuất.";
  } catch (err) {
    dlgStatus.textContent = messageForError(err);
    dlgStatus.classList.add("is-error");
  } finally {
    setBusy(false);
  }
});

btnDelete.addEventListener("click", async () => {
  const user = auth.currentUser;
  if (!user) return;
  if (!confirm("Bạn chắc chắn muốn xóa tài khoản này khỏi Aura KeyChain? (Tài khoản Google gốc của bạn không bị ảnh hưởng.)")) {
    return;
  }
  dlgStatus.textContent = "";
  dlgStatus.classList.remove("is-error");
  setBusy(true);
  try {
    await deleteUser(user);
    dlgStatus.textContent = "Đã xóa tài khoản khỏi Aura KeyChain.";
  } catch (err) {
    if (err && err.code === "auth/requires-recent-login") {
      try {
        await reauthenticateWithPopup(user, provider);
        await deleteUser(user);
        dlgStatus.textContent = "Đã xóa tài khoản khỏi Aura KeyChain.";
      } catch (retryErr) {
        dlgStatus.textContent = messageForError(retryErr);
        dlgStatus.classList.add("is-error");
      }
    } else {
      dlgStatus.textContent = messageForError(err);
      dlgStatus.classList.add("is-error");
    }
  } finally {
    setBusy(false);
  }
});

onAuthStateChanged(auth, render);
