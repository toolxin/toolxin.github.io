/* Trợ lý Bíp: khung hỏi đáp nhanh, chạy hoàn toàn trên trình duyệt (không gửi dữ liệu đi đâu). */
(function () {
  "use strict";
  var FORM = "https://forms.gle/rYPbqzEQsvvgnYaa7";
  // Google Form nhận đơn (đơn về Google Sheet của Tool Xịn)
  var GF = "https://docs.google.com/forms/d/e/1FAIpQLSetPvWeKQoFEhDoKk-JoV-VYKuK9faqzkMk97zCiH_yTLcGHw/formResponse";
  var O_TEN = "entry.1369197650", O_LH = "entry.402997904", O_MAY = "entry.504550208";
  // Chuyển khoản VietQR (Techcombank). Giá chỉ hiện trong khung chat.
  var NH = { bin: "970407", ten_nh: "Techcombank", stk: "446599999999", chu: "TA ANH QUAN" };
  var GIA = 249000, GIA_GOC = 399000;
  var SP = "Bộ Skill Video Tiếng Việt";
  // Máy bán hàng tự động (Cloudflare Worker + payOS). Để trống = chuyển khoản tay như cũ.
  var MAY = "";

  var css = [
    ".tl-nut{position:fixed;right:18px;bottom:18px;z-index:60;display:flex;align-items:center;gap:10px;border:0;cursor:pointer;background:none;padding:0;font:inherit}",
    ".tl-nhan{background:#fff;color:#0b1b4d;font-size:14px;font-weight:600;padding:9px 14px;border-radius:12px;box-shadow:0 4px 18px rgba(10,40,120,.18)}",
    ".tl-tron{display:block;width:100px;height:124px;filter:drop-shadow(0 8px 14px rgba(60,30,160,.3))}",
    ".tl-tron canvas{display:block;width:100%;height:100%}",
    ".tl-dau .tl-tron{width:50px;height:62px;margin:-8px 0 -6px;filter:none}",
    ".tl-khung{box-sizing:border-box;padding:0;position:fixed;right:18px;bottom:150px;z-index:61;width:min(370px,calc(100vw - 24px));height:min(540px,calc(100vh - 120px));display:flex;flex-direction:column;background:#fff;color:#0b1b4d;border-radius:20px;overflow:hidden;box-shadow:0 18px 60px rgba(10,30,90,.35);border:1px solid rgba(10,108,255,.25)}",
    ".tl-khung[hidden]{display:none}",
    ".tl-dau{display:flex;align-items:center;gap:10px;padding:12px 14px;background:linear-gradient(135deg,#0a6cff,#7b5cff);color:#fff}",
    ".tl-dau b{display:block;font-size:15px}.tl-dau small{font-size:12px;opacity:.9}",
    ".tl-dong{margin-left:auto;background:rgba(255,255,255,.2);border:0;color:#fff;width:32px;height:32px;border-radius:50%;font-size:18px;cursor:pointer}",
    ".tl-ds{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:8px;background:#f3f7ff}",
    ".tl-tn{max-width:85%;padding:9px 12px;border-radius:14px;font-size:14px;line-height:1.45;white-space:pre-line}",
    ".tl-bip{align-self:flex-start;background:#fff;border:1px solid #dbe6ff;border-bottom-left-radius:4px}",
    ".tl-ban{align-self:flex-end;background:#0a6cff;color:#fff;border-bottom-right-radius:4px}",
    ".tl-qr img{display:block;width:100%;max-width:260px;height:auto;margin:8px 0;border-radius:10px;background:#fff}",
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
    "@media(max-width:640px){.tl-nhan{display:none}.tl-nut{right:12px;bottom:12px}.tl-khung{right:12px;bottom:138px;height:min(520px,calc(100vh - 160px))}}",
    "@media(prefers-reduced-motion:reduce){.tl-tron{filter:none}}"
  ].join("\n");
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  function khongDau(s) {
    return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d");
  }

  // Mỗi mục: từ khóa (không dấu), câu trả lời, các nút link.
  var Y = [
    { k: ["mua", "gia", "bao nhieu", "tien", "phi", "dat hang", "order", "dat truoc"],
      t: "Bộ Skill Video Tiếng Việt cho Claude Code:\n• Giá mở bán: 249.000đ (giá gốc 399.000đ)\n• Mua một lần, dùng lâu dài, cập nhật và hỗ trợ 6 tháng\nBấm Mua ngay, Bíp tạo mã QR chuyển khoản cho bạn ngay ở đây.",
      dat: true },
    { k: ["skill", "gom gi", "co gi", "tinh nang", "san pham", "lam duoc gi"],
      t: "Bộ Skill Video Tiếng Việt có 5 skill cho Claude Code:\n• Video bán hàng affiliate từ ảnh sản phẩm thật\n• Video review công cụ AI có ảnh chụp màn hình thật\n• 25 giọng đọc tiếng Việt chạy offline\n• 40 phong cách video\n• Tự kiểm tra máy và cài phần còn thiếu",
      l: [["Xem chi tiết", "#san-pham"]], dat: true },
    { k: ["nhan hang", "giao hang", "cai dat", "cai the nao", "tai ve", "github"],
      t: "Sau khi tiền về, Tool Xịn mời bạn vào repo riêng trên GitHub (hoặc gửi file zip nếu bạn không dùng GitHub). Bạn cài bằng 2 lệnh /plugin trong Claude Code, rồi nói \"bắt đầu bộ skill video\", Claude tự lo phần còn lại." },
    { k: ["claude", "can may", "can gi", "yeu cau", "windows", "mac", "cau hinh", "may tinh", "laptop", "ram", "dien thoai"],
      t: "Bạn cần Claude Code (gói Claude Pro trở lên) trên máy Windows, macOS hoặc Linux, nên có RAM 8 GB và trống khoảng 3 GB. Điện thoại thì không chạy được." },
    { k: ["thanh toan", "chuyen khoan", "momo", "the", "ngan hang", "qr"],
      t: "Bạn chuyển khoản bằng mã QR ngân hàng (VietQR), Bíp tạo mã có sẵn số tiền và mã đơn. Tool Xịn kiểm tra và gửi hàng trong vòng 24 giờ.",
      dat: true },
    { k: ["ho tro", "loi", "khong chay"],
      t: "Người mua được hỗ trợ 6 tháng và nhận bản cập nhật. Skill bat-dau trong bộ tự kiểm tra máy và chỉ cách sửa lỗi thường gặp." },
    { k: ["cong cu", "tool", "thu vien", "review"],
      t: "Các công cụ Tool Xịn đã dùng thử nằm ở mục Thư viện, lọc được theo nhóm, có link GitHub và video.",
      l: [["Mở Thư viện", "#thu-vien"]] },
    { k: ["ai nao", "chatgpt", "gemini", "grok", "deepseek", "chon ai", "ai tot"],
      t: "Mục AI hiện nay tóm tắt các AI lớn, mỗi AI mạnh ở việc gì và giá bao nhiêu, để bạn chọn đúng.",
      l: [["Xem AI hiện nay", "#ai-hien-nay"]] },
    { k: ["kenh", "youtube", "tiktok", "facebook", "theo doi", "video"],
      t: "Tool Xịn có YouTube @toolxinvn (video hướng dẫn dài), TikTok, Facebook và Tool Xịn News. Tất cả nằm ở mục Kênh.",
      l: [["Xem các kênh", "#kenh"]] },
    { k: ["chao", "hello", "hi", "alo", "xin chao"],
      t: "Chào bạn! Bạn muốn hỏi gì? Chọn một nút bên dưới hoặc gõ câu hỏi nhé." }
  ];
  var GOI = ["Giá bao nhiêu?", "Mua ngay", "Bộ skill có gì?", "Cần máy gì?", "Mua xong nhận hàng thế nào?"];

  function traLoi(cau) {
    var c = khongDau(cau);
    for (var i = 0; i < Y.length; i++) {
      for (var j = 0; j < Y[i].k.length; j++) {
        if (c.indexOf(Y[i].k[j]) !== -1) return Y[i];
      }
    }
    return { t: "Câu này Bíp chưa trả lời được. Bạn để lại Zalo hoặc email, Tool Xịn sẽ trả lời bạn.", hoiLai: true };
  }

  // Bíp sống: vẽ bằng canvas với đúng bộ vẽ Bíp của xưởng video (bip-song.js).
  // Lắc lư, thở, chớp mắt, đảo mắt, vẫy tay và đổi biểu cảm theo thời gian và theo hội thoại.
  function bipSVG() { return '<canvas class="tl-bipcv" aria-hidden="true"></canvas>'; }
  var tinh = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var BC = { mat: "mo", tuThe: "dung", den: 0 }, giuMat = 0;
  var LICH = [["mo", "dung"], ["vui", "dung"], ["mo", "vay"], ["nhay", "dung"], ["tu-hao", "dung"], ["mo", "dung"]];
  function datMat(m, ms) {
    var map = { nghe: ["nghe-lenh", "nghe-lenh"], cuoi: ["vui", "dung"], vay: ["vui", "vay"], boiroi: ["boi-roi", "boi-roi"] };
    var v = map[m] || [m, "dung"];
    BC.mat = v[0]; BC.tuThe = v[1]; BC.den = performance.now() / 1000;
    giuMat = Date.now() + (ms || 2500);
  }
  function veHet(now) {
    var t = now / 1000;
    if (!giuMat || Date.now() > giuMat) {
      if (t - BC.den > 3.2) { var c = LICH[Math.floor(Math.random() * LICH.length)]; BC.mat = c[0]; BC.tuThe = c[1]; BC.den = t; }
    }
    var ds = document.querySelectorAll(".tl-bipcv");
    for (var i = 0; i < ds.length; i++) {
      var cv = ds[i];
      if (!cv.offsetParent) continue;
      var w = cv.clientWidth, h = cv.clientHeight, dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (cv.width !== Math.round(w * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
      var ctx = cv.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      var tile = h / 600, x = w / 2, y = h - 16 * tile;
      var lac = tinh ? 0 : Math.sin(t * 2.1) * 0.07, nhun = tinh ? 0 : Math.abs(Math.sin(t * 2.1)) * -3;
      ctx.save(); ctx.translate(x, y + nhun); ctx.rotate(lac); ctx.translate(-x, -(y + nhun));
      window.BipSong.ve({ ctx: ctx }, x, y + nhun, tile, { bieuCam: BC.mat, tuThe: BC.tuThe, tl: t - BC.den, t: tinh ? 0 : t });
      ctx.restore();
    }
    if (!tinh) requestAnimationFrame(veHet);
  }
  (function napBip() {
    var me = document.currentScript || document.querySelector('script[src*="tro-ly.js"]');
    var sc = document.createElement("script");
    sc.src = (me && me.src ? me.src.replace(/tro-ly\.js.*$/, "") : "") + "bip-song.js?v=3";
    sc.onload = function () { requestAnimationFrame(veHet); };
    document.head.appendChild(sc);
  })();

  var nut = document.createElement("button");
  nut.type = "button";
  nut.className = "tl-nut";
  nut.setAttribute("aria-label", "Mở trợ lý Bíp");
  nut.innerHTML = '<span class="tl-nhan">Hỏi Bíp</span><span class="tl-tron">' + bipSVG() + '</span>';

  var khung = document.createElement("div");
  khung.className = "tl-khung";
  khung.hidden = true;
  khung.setAttribute("role", "dialog");
  khung.setAttribute("aria-label", "Trợ lý Bíp");
  khung.innerHTML =
    '<div class="tl-dau"><span class="tl-tron">' + bipSVG() + '</span><div><b>Trợ lý Bíp</b><small>Trả lời nhanh về Tool Xịn</small></div>' +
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
    datMat(ai === "ban" ? "nghe" : "cuoi", ai === "ban" ? 1500 : 2200);
    d.textContent = chu;
    (links || []).forEach(function (l) {
      var a = document.createElement("a");
      a.className = "tl-lk";
      a.textContent = l[0];
      if (typeof l[1] === "function") {
        a.href = "#";
        a.addEventListener("click", function (e) { e.preventDefault(); l[1](); });
        d.appendChild(document.createElement("br"));
        d.appendChild(a);
        return;
      }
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

  // Luồng mua: Zalo/email → GitHub → mã QR VietQR → lưu đơn vào Google Form.
  var buoc = null, don = {};
  function batDauDat(cauHoi) {
    don = { hoi: cauHoi || "" };
    buoc = "lh";
    them(cauHoi
      ? "Bạn để lại số Zalo hoặc email, Tool Xịn sẽ trả lời bạn."
      : "Bíp tạo đơn cho bạn nhé. Đầu tiên, bạn cho Bíp số Zalo hoặc email để nhận hàng.", "bip");
    if (window.innerWidth >= 640) o.focus();
  }
  function hopLe(lh) {
    return /@[^\s]+\.[^\s]+/.test(lh) || lh.replace(/\D/g, "").length >= 9;
  }
  function maDon() {
    return "TX" + String(Date.now()).slice(-4) + Math.floor(Math.random() * 10);
  }
  function luuDon(ghiChu) {
    var fd = new URLSearchParams();
    fd.append(O_TEN, ghiChu);
    fd.append(O_LH, don.lh);
    fd.append(O_MAY, don.gh || "-");
    return fetch(GF, { method: "POST", mode: "no-cors", body: fd });
  }
  function hienQR() {
    var ma = don.ma;
    var url = "https://img.vietqr.io/image/" + NH.bin + "-" + NH.stk + "-compact2.png?amount=" + GIA +
      "&addInfo=" + encodeURIComponent(ma) + "&accountName=" + encodeURIComponent(NH.chu);
    var d = document.createElement("div");
    d.className = "tl-tn tl-bip tl-qr";
    var t = document.createElement("div");
    t.textContent = "Quét mã bằng app ngân hàng để thanh toán đơn " + ma + ":";
    var img = document.createElement("img");
    img.src = url;
    img.alt = "Mã QR chuyển khoản " + GIA.toLocaleString("vi-VN") + "đ, nội dung " + ma;
    img.width = 260;
    var tt = document.createElement("div");
    tt.textContent = "Ngân hàng: " + NH.ten_nh + " (Tool Xịn)\nSố tài khoản: " + NH.stk + "\nChủ tài khoản: " + NH.chu +
      "\nSố tiền: " + GIA.toLocaleString("vi-VN") + "đ\nNội dung: " + ma;
    d.appendChild(t); d.appendChild(img); d.appendChild(tt);
    ds.appendChild(d);
    img.addEventListener("load", function () { ds.scrollTop = ds.scrollHeight; });
    ds.scrollTop = ds.scrollHeight;
    setTimeout(function () {
      them("Nhớ ghi đúng nội dung " + ma + " nhé. Tool Xịn kiểm tra tiền về rồi gửi lời mời GitHub (hoặc file zip) qua " + don.lh + " trong vòng 24 giờ. Cần gì cứ hỏi Bíp ở đây.", "bip");
    }, 600);
  }
  function xongGithub(gh) {
    don.gh = gh;
    buoc = null;
    if (MAY) { datTuDong(); return; }
    don.ma = maDon();
    luuDon("ĐƠN " + don.ma + " | " + SP + " | " + GIA + "đ").catch(function () {});
    them("Đơn của bạn: " + SP + "\nGiá: " + GIA.toLocaleString("vi-VN") + "đ (giá gốc " + GIA_GOC.toLocaleString("vi-VN") + "đ)\nMã đơn: " + don.ma, "bip");
    setTimeout(hienQR, 400);
  }
  // Tự động: payOS tạo mã QR riêng, tiền về là repo tự mời GitHub của khách.
  function datTuDong() {
    var gh = /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i.test(don.gh) ? don.gh : "";
    them("Bíp đang tạo mã thanh toán…", "bip");
    fetch(MAY + "/tao-don", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ lh: don.lh, gh: gh }) })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw j; return j; }); })
      .then(function (d) {
        don.ma = d.ma;
        them("Đơn của bạn: " + SP + "\nGiá: " + GIA.toLocaleString("vi-VN") + "đ (giá gốc " + GIA_GOC.toLocaleString("vi-VN") + "đ)\nMã đơn: " + d.ma, "bip");
        var dv = document.createElement("div");
        dv.className = "tl-tn tl-bip tl-qr";
        var t = document.createElement("div");
        t.textContent = "Quét mã bằng app ngân hàng, tiền về là Bíp tự gửi hàng:";
        var img = document.createElement("img");
        img.src = "https://img.vietqr.io/image/" + d.bin + "-" + d.accountNumber + "-compact2.png?amount=" + d.amount +
          "&addInfo=" + encodeURIComponent(d.description) + "&accountName=" + encodeURIComponent(d.accountName);
        img.alt = "Mã QR thanh toán " + d.amount.toLocaleString("vi-VN") + "đ, nội dung " + d.description;
        img.width = 260;
        var tt = document.createElement("div");
        tt.textContent = "Chủ tài khoản: " + d.accountName + "\nSố tiền: " + d.amount.toLocaleString("vi-VN") + "đ\nNội dung: " + d.description;
        var a = document.createElement("a");
        a.className = "tl-lk"; a.href = d.checkoutUrl; a.target = "_blank"; a.rel = "noopener";
        a.textContent = "Mở trang thanh toán";
        dv.appendChild(t); dv.appendChild(img); dv.appendChild(tt); dv.appendChild(a);
        ds.appendChild(dv);
        img.addEventListener("load", function () { ds.scrollTop = ds.scrollHeight; });
        ds.scrollTop = ds.scrollHeight;
        theoDoi(d.orderCode, 0);
      })
      .catch(function (e) {
        them((e && e.loi ? e.loi + " " : "") + "Bíp chuyển sang cách chuyển khoản thường nhé.", "bip");
        don.ma = maDon();
        luuDon("ĐƠN " + don.ma + " | " + SP + " | " + GIA + "đ | máy tự động lỗi").catch(function () {});
        setTimeout(hienQR, 400);
      });
  }
  // Hỏi máy bán hàng mỗi 5 giây (tối đa 20 phút) xem tiền đã về chưa.
  function theoDoi(orderCode, lan) {
    if (lan > 240) return;
    setTimeout(function () {
      fetch(MAY + "/don/" + orderCode).then(function (r) { return r.json(); }).then(function (d) {
        if (d.tt === "KHONG_CO") return;
        if (d.tt !== "DA_TRA") { theoDoi(orderCode, lan + 1); return; }
        them(d.github === "ok"
          ? "Đã nhận tiền đơn " + d.ma + ". Cảm ơn bạn! GitHub đã gửi lời mời vào repo toolxin/bo-skill-video, bạn mở email GitHub hoặc github.com/notifications để chấp nhận. Sau đó trong Claude Code gõ:\n/plugin marketplace add toolxin/bo-skill-video\n/plugin install video-tieng-viet@tool-xin"
          : "Đã nhận tiền đơn " + d.ma + ". Cảm ơn bạn! Tool Xịn sẽ gửi bộ skill qua liên hệ bạn để lại trong vòng 24 giờ.", "bip");
      }).catch(function () { theoDoi(orderCode, lan + 1); });
    }, 5000);
  }
  function hoi(cau) {
    cau = cau.trim();
    if (!cau) return;
    them(cau, "ban");
    if (buoc === "lh") {
      if (!hopLe(cau)) {
        setTimeout(function () { them("Bíp chưa nhận ra số Zalo hay email. Bạn gõ lại giúp Bíp nhé (ví dụ 0912345678 hoặc ten@gmail.com).", "bip"); }, 300);
        return;
      }
      don.lh = cau.slice(0, 120);
      if (don.hoi) {
        buoc = null;
        luuDon("HỎI | " + don.hoi).then(function () { them("Xong! Tool Xịn sẽ trả lời bạn qua " + don.lh + " sớm nhất.", "bip"); })
          .catch(function () { them("Mạng đang lỗi, bạn thử gửi lại giúp Bíp nhé.", "bip"); });
        return;
      }
      buoc = "gh";
      setTimeout(function () {
        them("Tên tài khoản GitHub của bạn là gì? Tool Xịn mời tài khoản này vào repo để bạn cài và nhận cập nhật.", "bip",
          [["Mình không dùng GitHub", function () { if (buoc === "gh") { them("Mình không dùng GitHub", "ban"); xongGithub("không dùng GitHub (gửi zip)"); } }]]);
      }, 300);
      return;
    }
    if (buoc === "gh") { xongGithub(cau.replace(/^@/, "").slice(0, 60)); return; }
    var c = khongDau(cau);
    if (c === "mua ngay" || c.indexOf("mua ngay") === 0 || c === "dat mua") { setTimeout(function () { batDauDat(); }, 300); return; }
    var r = traLoi(cau);
    setTimeout(function () {
      var l = (r.l || []).slice();
      if (r.dat) l.push(["Mua ngay", function () { batDauDat(); }]);
      if (r.hoiLai) l.push(["Để lại liên hệ", function () { batDauDat(cau.slice(0, 200)); }]);
      them(r.t, "bip", l);
    }, 350);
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
      them("Chào bạn, mình là Bíp của Tool Xịn! Mình trả lời nhanh về bộ skill, giá, cách mua và các kênh của Tool Xịn. Bạn muốn hỏi gì?", "bip");
    }
    if (window.innerWidth >= 640) o.focus();
  }
  function dong() {
    khung.hidden = true;
    nut.setAttribute("aria-expanded", "false");
  }
  nut.addEventListener("click", function () { khung.hidden ? mo() : dong(); });
  khung.querySelector(".tl-dong").addEventListener("click", dong);
  window.ToolXinBip = { mo: mo, dat: function () { mo(); batDauDat(); } };
  var nutMua = document.getElementById("mua");
  if (nutMua) nutMua.addEventListener("click", function (e) { e.preventDefault(); mo(); hoi("Giá bao nhiêu?"); });
  if (location.hash === "#mua") mo();
  var donCu = null;
  try { donCu = new URLSearchParams(location.search).get("don"); } catch (e) {}
  if (MAY && donCu && /^\d{1,16}$/.test(donCu)) { mo(); them("Bíp đang kiểm tra đơn của bạn…", "bip"); theoDoi(donCu, 0); }
  form.addEventListener("submit", function (e) { e.preventDefault(); hoi(o.value); o.value = ""; });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !khung.hidden) dong(); });
})();
