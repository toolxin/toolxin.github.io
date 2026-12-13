/* Trợ lý Bíp: khung hỏi đáp nhanh, chạy hoàn toàn trên trình duyệt (không gửi dữ liệu đi đâu). */
(function () {
  "use strict";
  var MESS = "https://m.me/61597143993713";
  var MESS_MUA = MESS + "?text=" + encodeURIComponent("Mình muốn mua Máy Làm Video Tiếng Việt Pro");
  var FORM = "https://forms.gle/rYPbqzEQsvvgnYaa7";

  var css = [
    ".tl-nut{position:fixed;right:18px;bottom:18px;z-index:60;display:flex;align-items:center;gap:10px;border:0;cursor:pointer;background:none;padding:0;font:inherit}",
    ".tl-nhan{background:#fff;color:#0b1b4d;font-size:14px;font-weight:600;padding:9px 14px;border-radius:12px;box-shadow:0 4px 18px rgba(10,40,120,.18)}",
    ".tl-tron{width:62px;height:62px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 30% 30%,#9d86ff,#5b3df0);box-shadow:0 0 0 3px #fff,0 8px 24px rgba(91,61,240,.45);animation:tl-nhun 3s ease-in-out infinite}",
    ".tl-tron img{width:44px;height:auto}",
    "@keyframes tl-nhun{0%,100%{transform:translateY(0)}50%{transform:translateY(-4px)}}",
    ".tl-khung{box-sizing:border-box;padding:0;position:fixed;right:18px;bottom:92px;z-index:61;width:min(370px,calc(100vw - 24px));height:min(540px,calc(100vh - 120px));display:flex;flex-direction:column;background:#fff;color:#0b1b4d;border-radius:20px;overflow:hidden;box-shadow:0 18px 60px rgba(10,30,90,.35);border:1px solid rgba(10,108,255,.25)}",
    ".tl-khung[hidden]{display:none}",
    ".tl-dau{display:flex;align-items:center;gap:10px;padding:12px 14px;background:linear-gradient(135deg,#0a6cff,#7b5cff);color:#fff}",
    ".tl-dau img{width:34px;height:auto}",
    ".tl-dau b{display:block;font-size:15px}.tl-dau small{font-size:12px;opacity:.9}",
    ".tl-dong{margin-left:auto;background:rgba(255,255,255,.2);border:0;color:#fff;width:32px;height:32px;border-radius:50%;font-size:18px;cursor:pointer}",
    ".tl-ds{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:8px;background:#f3f7ff}",
    ".tl-tn{max-width:85%;padding:9px 12px;border-radius:14px;font-size:14px;line-height:1.45;white-space:pre-line}",
    ".tl-bip{align-self:flex-start;background:#fff;border:1px solid #dbe6ff;border-bottom-left-radius:4px}",
    ".tl-ban{align-self:flex-end;background:#0a6cff;color:#fff;border-bottom-right-radius:4px}",
    ".tl-tn a.tl-lk{display:inline-block;margin-top:8px;margin-right:6px;padding:7px 12px;border-radius:10px;background:#0a6cff;color:#fff;font-weight:600;font-size:13px;text-decoration:none}",
    ".tl-goi{display:flex;flex-wrap:wrap;gap:6px;padding:8px 12px;background:#f3f7ff;border-top:1px solid #e3ebff}",
    ".tl-goi button{border:1px solid #b9cdfb;background:#fff;color:#0a4fd1;border-radius:999px;padding:6px 11px;font:inherit;font-size:13px;cursor:pointer}",
    ".tl-nhap{display:flex;gap:8px;padding:10px;border-top:1px solid #e3ebff;background:#fff}",
    ".tl-nhap input{flex:1;border:1px solid #cfdcff;border-radius:12px;padding:10px 12px;font:inherit;font-size:14px;color:#0b1b4d;background:#fff}",
    ".tl-nhap button{border:0;border-radius:12px;background:#0a6cff;color:#fff;font-weight:700;padding:0 14px;cursor:pointer}",
    "html.toi .tl-khung{background:#0f1233;color:#eef0ff;border-color:rgba(46,230,214,.35)}",
    "html.toi .tl-ds,html.toi .tl-goi{background:#141845;border-color:rgba(255,255,255,.08)}",
    "html.toi .tl-bip{background:#1c2160;border-color:rgba(255,255,255,.1);color:#eef0ff}",
    "html.toi .tl-goi button{background:#1c2160;color:#9fd8ff;border-color:rgba(46,230,214,.35)}",
    "html.toi .tl-nhap{background:#0f1233;border-color:rgba(255,255,255,.08)}",
    "html.toi .tl-nhap input{background:#141845;color:#eef0ff;border-color:rgba(255,255,255,.15)}",
    "html.toi .tl-nhan{background:#1c2160;color:#eef0ff}",
    "@media(max-width:640px){.tl-nhan{display:none}.tl-nut{right:12px;bottom:12px}.tl-khung{right:12px;bottom:84px}}",
    "@media(prefers-reduced-motion:reduce){.tl-tron{animation:none}}"
  ].join("\n");
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  function khongDau(s) {
    return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d");
  }

  // Mỗi mục: từ khóa (không dấu), câu trả lời, các nút link.
  var Y = [
    { k: ["mua", "gia", "bao nhieu", "tien", "phi", "dat hang", "order"],
      t: "Giá và cách mua Máy Làm Video Tiếng Việt Pro, Bíp gửi riêng qua Messenger của Tool Xịn. Bấm nút dưới đây, tin nhắn đã soạn sẵn, bạn chỉ cần gửi.",
      l: [["Nhắn để mua", MESS_MUA]] },
    { k: ["may lam video", "pro", "goi", "gom gi", "co gi", "tinh nang", "san pham"],
      t: "Máy Làm Video Tiếng Việt Pro giúp bạn làm video dọc 9:16 ngay trên máy tính:\n• Cài một lần là chạy, có video hướng dẫn\n• Giọng đọc tiếng Việt đã chỉnh sẵn\n• 40 phong cách video, phụ đề chạy theo giọng\n• Mẫu kịch bản có câu mở đầu giữ chân\n• Cập nhật và nhóm hỗ trợ 6 tháng",
      l: [["Xem chi tiết", "#sap-ra-mat"], ["Nhắn để mua", MESS_MUA]] },
    { k: ["windows", "mac", "cau hinh", "may tinh", "laptop", "dien thoai", "yeu cau", "ram", "card"],
      t: "Bản đầu tiên chạy trên máy tính Windows. Bản cho Mac và điện thoại chưa có. Bạn muốn biết máy mình có chạy được không thì nhắn Tool Xịn cấu hình máy, Bíp kiểm tra giúp.",
      l: [["Hỏi qua Messenger", MESS]] },
    { k: ["khi nao", "mo ban", "ra mat", "bao gio", "dang ky", "nhan tin"],
      t: "Sản phẩm đang nhận đăng ký sớm. Bạn để lại thông tin, khi mở bán Tool Xịn sẽ báo cho bạn trước.",
      l: [["Đăng ký nhận tin", FORM]] },
    { k: ["thanh toan", "chuyen khoan", "momo", "the", "ngan hang"],
      t: "Cách thanh toán Bíp sẽ gửi qua Messenger khi bạn đặt mua.",
      l: [["Nhắn để mua", MESS_MUA]] },
    { k: ["ho tro", "loi", "khong chay", "cai dat", "huong dan"],
      t: "Người mua được vào nhóm hỗ trợ 6 tháng. Còn câu hỏi khác thì bạn cứ nhắn Tool Xịn trên Messenger.",
      l: [["Nhắn Messenger", MESS]] },
    { k: ["cong cu", "tool", "thu vien", "skill", "github", "review"],
      t: "Các công cụ Tool Xịn đã dùng thử nằm ở mục Thư viện, lọc được theo nhóm, có link GitHub và video.",
      l: [["Mở Thư viện", "#thu-vien"]] },
    { k: ["ai nao", "chatgpt", "claude", "gemini", "grok", "deepseek", "chon ai", "ai tot"],
      t: "Mục AI hiện nay tóm tắt các AI lớn, mỗi AI mạnh ở việc gì và giá bao nhiêu, để bạn chọn đúng.",
      l: [["Xem AI hiện nay", "#ai-hien-nay"]] },
    { k: ["kenh", "youtube", "tiktok", "facebook", "theo doi", "video"],
      t: "Tool Xịn có YouTube @toolxinvn (video hướng dẫn dài), TikTok, Facebook và Tool Xịn News. Tất cả nằm ở mục Kênh.",
      l: [["Xem các kênh", "#kenh"]] },
    { k: ["chao", "hello", "hi", "alo", "xin chao"],
      t: "Chào bạn! Bạn muốn hỏi gì? Chọn một nút bên dưới hoặc gõ câu hỏi nhé.",
      l: [] }
  ];
  var GOI = ["Máy Làm Video có gì?", "Giá bao nhiêu?", "Máy Mac dùng được không?", "Khi nào mở bán?", "Xem công cụ đã review"];

  function traLoi(cau) {
    var c = khongDau(cau);
    for (var i = 0; i < Y.length; i++) {
      for (var j = 0; j < Y[i].k.length; j++) {
        if (c.indexOf(Y[i].k[j]) !== -1) return Y[i];
      }
    }
    return { t: "Câu này Bíp chưa trả lời được. Bạn nhắn Tool Xịn trên Messenger, người thật sẽ trả lời bạn.", l: [["Nhắn Messenger", MESS]] };
  }

  var nut = document.createElement("button");
  nut.type = "button";
  nut.className = "tl-nut";
  nut.setAttribute("aria-label", "Mở trợ lý Bíp");
  nut.innerHTML = '<span class="tl-nhan">Hỏi Bíp</span><span class="tl-tron"><img src="bip-vui.webp" alt=""></span>';

  var khung = document.createElement("div");
  khung.className = "tl-khung";
  khung.hidden = true;
  khung.setAttribute("role", "dialog");
  khung.setAttribute("aria-label", "Trợ lý Bíp");
  khung.innerHTML =
    '<div class="tl-dau"><img src="bip-vui.webp" alt=""><div><b>Trợ lý Bíp</b><small>Trả lời nhanh về Tool Xịn</small></div>' +
    '<button type="button" class="tl-dong" aria-label="Đóng">×</button></div>' +
    '<div class="tl-ds" aria-live="polite"></div><div class="tl-goi"></div>' +
    '<form class="tl-nhap"><input type="text" maxlength="200" placeholder="Gõ câu hỏi…" aria-label="Câu hỏi"><button type="submit">Gửi</button></form>';

  document.body.appendChild(khung);
  document.body.appendChild(nut);

  var ds = khung.querySelector(".tl-ds");
  var goi = khung.querySelector(".tl-goi");
  var form = khung.querySelector("form");
  var o = form.querySelector("input");

  function them(chu, ai, links) {
    var d = document.createElement("div");
    d.className = "tl-tn " + (ai === "ban" ? "tl-ban" : "tl-bip");
    d.textContent = chu;
    (links || []).forEach(function (l) {
      var a = document.createElement("a");
      a.className = "tl-lk";
      a.textContent = l[0];
      a.href = l[1];
      if (l[1].charAt(0) === "#") {
        a.addEventListener("click", function () { if (window.innerWidth < 640) dong(); });
      } else {
        a.target = "_blank";
        a.rel = "noopener";
      }
      d.appendChild(document.createElement("br"));
      d.appendChild(a);
    });
    ds.appendChild(d);
    ds.scrollTop = ds.scrollHeight;
  }

  function hoi(cau) {
    cau = cau.trim();
    if (!cau) return;
    them(cau, "ban");
    var r = traLoi(cau);
    setTimeout(function () { them(r.t, "bip", r.l); }, 350);
  }

  GOI.forEach(function (g) {
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = g;
    b.addEventListener("click", function () { hoi(g); });
    goi.appendChild(b);
  });

  var daMo = false;
  function mo() {
    khung.hidden = false;
    nut.setAttribute("aria-expanded", "true");
    if (!daMo) {
      daMo = true;
      them("Chào bạn, mình là Bíp của Tool Xịn! Mình trả lời nhanh về sản phẩm, công cụ AI và các kênh. Bạn muốn hỏi gì?", "bip");
    }
    if (window.innerWidth >= 640) o.focus();
  }
  function dong() {
    khung.hidden = true;
    nut.setAttribute("aria-expanded", "false");
  }
  nut.addEventListener("click", function () { khung.hidden ? mo() : dong(); });
  khung.querySelector(".tl-dong").addEventListener("click", dong);
  form.addEventListener("submit", function (e) { e.preventDefault(); hoi(o.value); o.value = ""; });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !khung.hidden) dong(); });
})();
