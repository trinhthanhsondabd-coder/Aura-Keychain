"use strict";

/* Vercel Serverless Function: POST /api/lien-he
   Nhận yêu cầu tư vấn từ lien-he.html, kiểm tra chặt chẽ ở máy chủ,
   chống spam (Origin, honeypot, giới hạn tần suất theo IP) và gửi email plain-text
   tới aurahandmade95@gmail.com qua Gmail SMTP (App Password). */

const nodemailer = require("nodemailer");

const ALLOWED_ORIGINS = new Set([
  "https://aura-keychain.vercel.app"
]);

// Giữ khớp với danh sách <option> trong lien-he.html
const TOPICS = new Set([
  "Tư vấn chọn mẫu & quà tặng",
  "Đặt làm theo yêu cầu (màu sắc, mẫu riêng)",
  "Đặt sỉ / Quà tặng sự kiện & doanh nghiệp",
  "Hỗ trợ đơn hàng & đổi trả 7 ngày",
  "Khác"
]);

const MAX_BODY_BYTES = 8192;
const RATE_WINDOW_MS = 15 * 60 * 1000; // 15 phút
const RATE_MAX_REQ = 5;
const RATE_MAP_LIMIT = 500;
const rateBuckets = new Map();

function isAllowedOrigin(req) {
  const origin = req.headers.origin || "";
  if (ALLOWED_ORIGINS.has(origin)) return true;
  if (process.env.VERCEL_ENV !== "production" && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
    return true;
  }
  return false;
}

function getClientIp(req) {
  const xff = req.headers["x-forwarded-for"];
  if (typeof xff === "string" && xff.trim()) {
    return xff.split(",")[0].trim();
  }
  return (req.socket && req.socket.remoteAddress) || "unknown";
}

function isRateLimited(ip) {
  const now = Date.now();
  if (rateBuckets.size > RATE_MAP_LIMIT) {
    for (const [key, entry] of rateBuckets) {
      if (now >= entry.resetAt) rateBuckets.delete(key);
    }
    if (rateBuckets.size > RATE_MAP_LIMIT) rateBuckets.clear();
  }
  const entry = rateBuckets.get(ip);
  if (!entry || now >= entry.resetAt) {
    rateBuckets.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_MAX_REQ;
}

function cleanSingleLine(val) {
  return typeof val === "string" ? val.replace(/[\r\n]+/g, " ").trim() : "";
}

function validatePayload(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { error: "Dữ liệu gửi lên không hợp lệ." };
  }

  // Bẫy bot (honeypot): nếu bị điền thì âm thầm bỏ qua
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return { bot: true };
  }

  const name = cleanSingleLine(body.name);
  if (!name || name.length > 80) {
    return { error: "Vui lòng nhập họ và tên (tối đa 80 ký tự)." };
  }

  const rawPhone = cleanSingleLine(body.phone);
  const cleanPhone = rawPhone.replace(/[\s.\-()]/g, "");
  if (!/^(0|\+84)\d{9,10}$/.test(cleanPhone)) {
    return { error: "Số điện thoại chưa đúng định dạng Việt Nam (ví dụ: 0399030659)." };
  }

  const email = cleanSingleLine(body.email);
  if (email && (email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
    return { error: "Địa chỉ email chưa hợp lệ." };
  }

  const topic = cleanSingleLine(body.topic);
  if (!TOPICS.has(topic)) {
    return { error: "Chủ đề tư vấn không hợp lệ." };
  }

  let qty = "";
  if (body.qty !== undefined && body.qty !== null && String(body.qty).trim() !== "") {
    const num = Number(String(body.qty).trim());
    if (!Number.isInteger(num) || num < 1 || num > 10000) {
      return { error: "Số lượng dự kiến cần là số nguyên từ 1 đến 10.000." };
    }
    qty = String(num);
  }

  const message = typeof body.message === "string" ? body.message.trim() : "";
  if (message.length < 5 || message.length > 600) {
    return { error: "Vui lòng nhập nội dung cần tư vấn (từ 5 đến 600 ký tự)." };
  }

  return { data: { name, phone: rawPhone, email, topic, qty, message } };
}

function sendJson(res, status, payload) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.status(status).end(JSON.stringify(payload));
}

async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return sendJson(res, 405, { error: "Phương thức không được hỗ trợ." });
  }

  if (!isAllowedOrigin(req)) {
    return sendJson(res, 403, { error: "Yêu cầu không hợp lệ." });
  }

  const ct = String(req.headers["content-type"] || "").toLowerCase();
  if (!ct.includes("application/json")) {
    return sendJson(res, 415, { error: "Định dạng dữ liệu không được hỗ trợ." });
  }

  const contentLength = Number(req.headers["content-length"] || 0);
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return sendJson(res, 413, { error: "Nội dung gửi lên quá lớn." });
  }

  let body = req.body;
  if (typeof body === "string") {
    if (Buffer.byteLength(body, "utf8") > MAX_BODY_BYTES) {
      return sendJson(res, 413, { error: "Nội dung gửi lên quá lớn." });
    }
    try {
      body = JSON.parse(body);
    } catch (e) {
      return sendJson(res, 400, { error: "Dữ liệu JSON không hợp lệ." });
    }
  }

  const result = validatePayload(body);
  if (result.bot) {
    return sendJson(res, 200, { ok: true });
  }
  if (result.error) {
    return sendJson(res, 400, { error: result.error });
  }

  if (isRateLimited(getClientIp(req))) {
    return sendJson(res, 429, { error: "Bạn gửi quá nhiều yêu cầu trong thời gian ngắn. Vui lòng thử lại sau ít phút." });
  }

  const gmailUser = cleanSingleLine(process.env.GMAIL_USER || "aurahandmade95@gmail.com");
  const gmailPass = String(process.env.GMAIL_APP_PASSWORD || "").replace(/\s+/g, "");
  const recipient = cleanSingleLine(process.env.CONTACT_TO || "aurahandmade95@gmail.com");

  if (!gmailUser || !gmailPass) {
    return sendJson(res, 503, { error: "Hệ thống gửi email đang được cấu hình. Bạn vui lòng gọi 0399 030 659 hoặc nhắn Zalo giúp shop nhé." });
  }

  const d = result.data;
  const lines = [
    "YÊU CẦU TƯ VẤN MỚI TỪ WEBSITE AURA KEYCHAIN",
    "-------------------------------------------",
    "Chủ đề: " + d.topic,
    "Họ tên: " + d.name,
    "Số điện thoại / Zalo: " + d.phone
  ];
  if (d.email) lines.push("Email khách: " + d.email);
  if (d.qty) lines.push("Số lượng dự kiến: " + d.qty);
  lines.push(
    "",
    "Nội dung cần tư vấn:",
    d.message,
    "",
    "---",
    "Gửi từ trang https://aura-keychain.vercel.app/lien-he.html"
  );

  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user: gmailUser, pass: gmailPass },
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 10000
    });

    const mailOptions = {
      from: '"Aura KeyChain Website" <' + gmailUser + ">",
      to: recipient,
      subject: "[Tư vấn Aura KeyChain] " + d.topic + " - " + d.name,
      text: lines.join("\n")
    };
    if (d.email) {
      mailOptions.replyTo = d.email;
    }

    await transporter.sendMail(mailOptions);
    return sendJson(res, 200, { ok: true });
  } catch (err) {
    console.error("contact-mail-error:", err && err.code ? err.code : "SEND_FAILED");
    return sendJson(res, 502, { error: "Không thể gửi email lúc này. Bạn vui lòng thử lại sau ít phút hoặc gọi 0399 030 659." });
  }
}

module.exports = handler;
module.exports._test = { validatePayload, isAllowedOrigin, isRateLimited };
