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
  // Báo tin khách về Telegram của Tool Xịn (qua máy bán Cloudflare). Để trống = tắt.
  var BAO = "https://toolxin-ban.toolxin.workers.dev";
  function bao(loai, noi, lh, ma) {
    if (!BAO) return;
    try {
      fetch(BAO + "/bao", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ loai: loai, noi: noi || "", lh: lh || "", ma: ma || "" }), keepalive: true }).catch(function () {});
    } catch (e) {}
  }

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
    ".tl-to{margin-left:auto;background:rgba(255,255,255,.2);border:0;color:#fff;width:32px;height:32px;border-radius:50%;font-size:17px;cursor:pointer}.tl-to+.tl-dong{margin-left:6px}",
    ".tl-khung.tl-lon{width:min(760px,calc(100vw - 24px));height:calc(100vh - 40px);bottom:20px}.tl-khung.tl-lon .tl-tn{max-width:75%}",
    "@media(max-width:640px){.tl-khung.tl-lon{right:0;bottom:0;width:100vw;height:100vh;height:100dvh;border-radius:0}}",
    ".tl-dong{margin-left:auto;background:rgba(255,255,255,.2);border:0;color:#fff;width:32px;height:32px;border-radius:50%;font-size:18px;cursor:pointer}",
    ".tl-ds{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:8px;background:#f3f7ff}",
    ".tl-tn{max-width:85%;padding:9px 12px;border-radius:14px;font-size:14px;line-height:1.45;white-space:pre-line}",
    ".tl-bip{align-self:flex-start;background:#fff;border:1px solid #dbe6ff;border-bottom-left-radius:4px}",
    ".tl-ban{align-self:flex-end;background:#0a6cff;color:#fff;border-bottom-right-radius:4px}",
    ".tl-qr img{display:block;width:100%;max-width:260px;height:auto;margin:8px 0;border-radius:10px;background:#fff}",
    ".tl-tn a.tl-lk{display:inline-block;margin-top:8px;margin-right:6px;padding:7px 12px;border-radius:10px;background:#0a6cff;color:#fff;font-weight:600;font-size:13px;text-decoration:none}",
    ".tl-go{display:flex;gap:4px;padding:12px 14px}.tl-go i{width:7px;height:7px;border-radius:50%;background:#7b8fd6;animation:tlgo 1s infinite}.tl-go i:nth-child(2){animation-delay:.15s}.tl-go i:nth-child(3){animation-delay:.3s}",
    "@keyframes tlgo{0%,60%,100%{opacity:.3;transform:none}30%{opacity:1;transform:translateY(-3px)}}",
    ".tl-form{display:flex;flex-direction:column;gap:8px;min-width:min(300px,100%);white-space:normal}.tl-form label{display:flex;flex-direction:column;gap:4px;font-size:13px;font-weight:600}",
    ".tl-form select,.tl-form input{font:inherit;font-size:14px;font-weight:400;padding:9px 10px;border:1px solid #cfdcff;border-radius:10px;background:#fff;color:#0b1b4d}",
    ".tl-form .tl-gia{font-size:14px;padding:8px 10px;border-radius:10px;background:#eef4ff}.tl-form .tl-gia s{opacity:.6;margin-left:4px}",
    ".tl-form small{font-size:12px;opacity:.85}.tl-form small a{color:#0a6cff}.tl-loi{color:#c62828;font-size:13px;margin:0}",
    ".tl-nutf{display:flex;gap:8px}.tl-nutf button{border:0;border-radius:10px;padding:9px 14px;font:inherit;font-weight:700;cursor:pointer}.tl-dat{background:#0a6cff;color:#fff}.tl-huy{background:#e8eefc;color:#0a4fd1}.tl-nutf button:disabled{opacity:.6;cursor:default}",
    "html.toi .tl-form select,html.toi .tl-form input{background:#141845;color:#eef0ff;border-color:rgba(255,255,255,.15)}html.toi .tl-form .tl-gia{background:#141845}html.toi .tl-huy{background:#1c2160;color:#9fd8ff}",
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

  // Viết tắt hay gặp khi chat → chữ đầy đủ (đều không dấu).
  var TAT = { bn: "bao nhieu", bnhieu: "bao nhieu", k: "khong", ko: "khong", kh: "khong", hok: "khong", hong: "khong", dc: "duoc", đc: "duoc",
    sp: "san pham", mk: "minh", ad: "admin", r: "roi", ns: "noi", vs: "voi", j: "gi", z: "vay", ntn: "nhu the nao", lm: "lam", mt: "may tinh",
    pc: "may tinh", ck: "chuyen khoan", stk: "so tai khoan", tk: "tai khoan", gh: "github", cc: "claude code", tl: "tra loi", hdan: "huong dan", hd: "huong dan", oke: "ok", okela: "ok" };
  function chuan(s) {
    return khongDau(s).replace(/[^a-z0-9@.\s]/g, " ").split(/\s+/).map(function (w) { return TAT[w] || w; }).join(" ").replace(/\s+/g, " ").trim();
  }

  // Các bộ sản phẩm. Chỉ bộ "ban" mới nhận đơn; bộ "sap" là Sắp mở, chưa có giá.
  var BO = [
    { id: "video", ma: "TXV01", gia: 249000, goc: 399000, ten: "Bộ Skill Video Tiếng Việt", tt: "ban", k: ["skill video", "bo video", "video tieng viet", "bo skill video"] },
    { id: "web", ma: "TXW01", ten: "Bộ Skill Làm Web Bán Hàng", tt: "sap", k: ["lam web", "web ban hang", "bo web", "landing", "trang ban hang", "chatbot ban hang", "tro ly ban hang"],
      mo: "Bộ này giúp bạn làm trang giới thiệu, link bio và một trợ lý chat bán hàng như Bíp, đơn tự ghi vào Google Form." },
    { id: "anh", ma: "TXA01", ten: "Bộ Skill Ảnh Sản Phẩm", tt: "sap", k: ["anh san pham", "bo anh", "thumbnail", "anh bia", "lam anh"],
      mo: "Bộ này làm ảnh bìa, thumbnail, ảnh so sánh có chữ tiếng Việt chuẩn cho Shopee, TikTok Shop." },
    { id: "codex", ma: "TXC01", ten: "Bộ Skill Video cho Codex", tt: "sap", k: ["codex", "ban codex", "cho chatgpt", "ban gpt", "skill gpt", "ban chatgpt"],
      mo: "Bộ này đưa các skill video của Tool Xịn sang Codex cho người dùng ChatGPT." },
    { id: "antigravity", ma: "TXG01", ten: "Bộ Skill Video cho Antigravity", tt: "sap", k: ["antigravity", "anti gravity"],
      mo: "Bộ này đưa các skill video của Tool Xịn sang Google Antigravity." },
    { id: "combo", ma: "TXCB01", ten: "Combo Tool Xịn", tt: "sap", k: ["combo", "tron bo", "mua het", "tat ca cac bo"],
      mo: "Combo gồm bộ Video, bộ Làm Web và bộ Ảnh trong một lần mua, cập nhật miễn phí." }
  ];
  function timBo(c) {
    for (var i = BO.length - 1; i >= 0; i--) for (var j = 0; j < BO[i].k.length; j++) if (coTu(c, BO[i].k[j])) return BO[i];
    return null;
  }
  function coTu(c, tu) { return (" " + c + " ").indexOf(" " + tu + " ") !== -1; }

  // Mỗi mục: từ khóa (không dấu, so theo nguyên từ), câu trả lời, nút link, nút gợi ý tiếp theo.
  var Y = [
    { id: "gia", k: ["gia", "bao nhieu", "bao nhieu tien", "tien", "phi", "chi phi", "dat hang", "order", "dat truoc", "mua", "giam gia", "khuyen mai", "sale", "ma giam"],
      t: "Bộ Skill Video Tiếng Việt cho Claude Code:\n• Giá mở bán: 249.000đ cho 30 người mua đầu (giá gốc 399.000đ)\n• Mua một lần, dùng lâu dài, cập nhật và hỗ trợ 6 tháng\nBấm Mua ngay, Bíp tạo mã QR chuyển khoản cho bạn ngay ở đây.",
      dat: true, goi: ["Bộ skill có gì?", "Cần máy gì?", "Mua xong nhận hàng thế nào?"] },
    { id: "cacbo", k: ["co nhung bo nao", "nhung bo nao", "cac bo", "bo nao", "san pham nao", "co gi ban", "ban gi", "danh sach", "sap mo", "sap ra", "bo khac", "bo moi"],
      t: "Tool Xịn hiện có:\n• Bộ Skill Video Tiếng Việt: đang bán\n• Bộ Skill Làm Web Bán Hàng: sắp mở\n• Bộ Skill Ảnh Sản Phẩm: sắp mở\n• Bộ Skill Video cho Codex: sắp mở\n• Bộ Skill Video cho Antigravity: sắp mở\n• Combo Tool Xịn: sắp mở\nBộ sắp mở chưa nhận đơn. Bạn theo dõi kênh Tool Xịn để biết ngày mở nhé.",
      l: [["Xem các bộ", "#san-pham"]], goi: ["Bộ skill có gì?", "Giá bao nhiêu?"] },
    { id: "coGi", k: ["skill", "gom gi", "co gi", "tinh nang", "san pham", "lam duoc gi", "chuc nang", "lam gi", "dung de lam gi", "chi tiet"],
      t: "Bộ Skill Video Tiếng Việt có 5 skill cho Claude Code: video bán hàng affiliate, video review AI, 25 giọng đọc tiếng Việt, 40 phong cách video và tự cài đặt. Chi tiết từng phần nằm trong mô tả sản phẩm.",
      l: [["Xem mô tả sản phẩm", "#mo-ta-video"]],
      dat: true, goi: ["Giá bao nhiêu?", "Không biết code dùng được không?", "Có video mẫu không?"] },
    { id: "giao", k: ["nhan hang", "giao hang", "cai dat", "cai the nao", "cach cai", "de cai", "cai sao", "huong dan cai", "huong dan", "tai ve", "download", "github", "nhan duoc gi", "bao lau", "khi nao nhan", "zip"],
      t: "Sau khi tiền về, Tool Xịn mời bạn vào repo riêng trên GitHub chậm nhất trong 24 giờ. Khi đặt hàng bạn cần có tài khoản GitHub. Bạn cài bằng 2 lệnh /plugin trong Claude Code, rồi nói \"bắt đầu bộ skill video\", Claude tự lo phần còn lại.",
      goi: ["Không có GitHub thì sao?", "Cần máy gì?", "Mua ngay"] },
    { id: "kogh", k: ["khong co github", "khong dung github", "chua co github", "github la gi", "tao github"],
      t: "Tài khoản GitHub là bắt buộc khi đặt hàng, vì Tool Xịn giao bộ skill qua repo riêng trên GitHub và bạn nhận cập nhật tự động ở đó. Tạo tài khoản ở github.com miễn phí, mất khoảng 2 phút.",
      l: [["Tạo tài khoản GitHub", "https://github.com/signup"]], dat: true },
    { id: "may", k: ["claude", "can may", "can gi", "yeu cau", "windows", "mac", "macos", "linux", "cau hinh", "may tinh", "laptop", "ram", "dien thoai", "iphone", "android", "may yeu", "card", "gpu", "claude pro", "goi pro"],
      t: "Cần Claude Code (gói Claude Pro) trên Windows, macOS hoặc Linux. Cấu hình máy chi tiết có trong mô tả sản phẩm.",
      l: [["Xem mô tả sản phẩm", "#mo-ta-video"]],
      dat: true, goi: ["Không biết code dùng được không?", "Giá bao nhiêu?", "Thanh toán thế nào?"] },
    { id: "code", k: ["khong biet code", "biet code", "lap trinh", "kho khong", "de dung", "nguoi moi", "moi bat dau", "khong ranh may tinh"],
      t: "Không cần biết code, bạn nói với Claude bằng tiếng Việt. Cách dùng có trong mô tả sản phẩm.",
      l: [["Xem mô tả sản phẩm", "#mo-ta-video"]],
      dat: true, goi: ["Cần máy gì?", "Có video mẫu không?"] },
    { id: "mau", k: ["video mau", "demo", "xem thu", "dung thu", "vi du", "mau video", "trial", "free"],
      t: "Các video trên kênh Tool Xịn đều làm bằng chính bộ skill này. Bộ không có bản dùng thử miễn phí. Xem mô tả sản phẩm để biết bộ làm được gì.",
      l: [["Xem mô tả sản phẩm", "#mo-ta-video"]],
      dat: true },
    { id: "tt", k: ["thanh toan", "chuyen khoan", "momo", "the ngan hang", "quet the", "ngan hang", "qr", "vi dien tu", "zalopay", "visa", "tra gop"],
      t: "Bạn chuyển khoản bằng mã QR ngân hàng (VietQR), Bíp tạo mã có sẵn số tiền và mã đơn. App ngân hàng nào cũng quét được. Tool Xịn kiểm tra và gửi hàng trong vòng 24 giờ.",
      dat: true },
    { id: "dachuyen", k: ["da chuyen", "chuyen roi", "da thanh toan", "thanh toan roi", "chua nhan", "chua thay", "kiem tra don"],
      t: "Cảm ơn bạn! Tool Xịn đối chiếu theo mã đơn TX… trong nội dung chuyển khoản và gửi hàng trong vòng 24 giờ. Nếu quá 24 giờ chưa nhận, bạn để lại email kèm mã đơn, Tool Xịn kiểm tra ngay.",
      hoiLai: true },
    { id: "hoantien", k: ["hoan tien", "tra lai", "doi tra", "refund", "khong hai long"],
      t: "Bộ skill là sản phẩm số nên khó trả lại sau khi đã gửi. Nếu cài trên máy đáp ứng yêu cầu mà không chạy, Tool Xịn hỗ trợ tới khi chạy được. Trường hợp riêng, bạn để lại liên hệ để Tool Xịn trao đổi.",
      hoiLai: true },
    { id: "hoadon", k: ["hoa don", "vat", "xuat hoa don", "cong ty", "mua nhieu", "mua cho team", "nhieu may", "ban quyen", "bao nhieu may"],
      t: "Mỗi bộ dùng cho một người. Mua cho nhóm, cần hóa đơn hoặc giá riêng, bạn để lại email, Tool Xịn báo lại.",
      hoiLai: true },
    { id: "lienhe", k: ["lien he", "zalo", "email", "mail", "gmail", "sdt", "so dien thoai", "nhan tin", "inbox", "gap nguoi", "admin", "nguoi that", "tu van"],
      t: "Bạn để lại email ngay ở đây, Tool Xịn sẽ trả lời bạn qua email.",
      hoiLai: true },
    { id: "bip", k: ["ban la ai", "bip la ai", "may la ai", "robot", "nguoi hay may", "ai tra loi"],
      t: "Mình là Bíp, trợ lý bán hàng tự động của cửa hàng Tool Xịn. Mình tư vấn các bộ skill, giá và giúp bạn đặt mua ngay trên trang này.",
      goi: ["Có những bộ nào?", "Giá bao nhiêu?"] },
    { id: "camon", k: ["cam on", "thanks", "thank", "ok", "tot qua", "hay qua", "tuyet"],
      t: "Bíp cảm ơn bạn! Cần gì cứ hỏi Bíp nhé." },
    { id: "tambiet", k: ["tam biet", "bye", "hen gap lai"],
      t: "Tạm biệt bạn, hẹn gặp lại ở video sau của Tool Xịn!" },
    { id: "chao", k: ["chao", "hello", "hi", "alo", "xin chao", "hey", "shop oi", "ad oi", "admin oi"],
      t: "Chào bạn! Bạn đang tìm bộ skill nào? Chọn một nút bên dưới hoặc gõ câu hỏi về sản phẩm, giá, cách mua nhé." }
  ];
  var GOI = ["Có những bộ nào?", "Giá bao nhiêu?", "Mua ngay", "Bộ skill có gì?", "Cần máy gì?", "Thanh toán thế nào?"];

  // Chấm điểm: mỗi từ khóa khớp nguyên từ cộng điểm theo độ dài, mục điểm cao nhất thắng.
  function traLoi(cau) {
    var c = chuan(cau), tot = null, diem = 0;
    var bo = timBo(c);
    if (bo && bo.tt === "sap") {
      return { t: bo.ten + " đang ở trạng thái Sắp mở, chưa nhận đơn và chưa có giá. " + bo.mo + "\nHiện Tool Xịn đang bán Bộ Skill Video Tiếng Việt.",
        l: [["Xem các bộ", "#san-pham"]], goi: ["Có những bộ nào?", "Bộ skill có gì?"] };
    }
    for (var i = 0; i < Y.length; i++) {
      var d = 0;
      for (var j = 0; j < Y[i].k.length; j++) if (coTu(c, Y[i].k[j])) d += Y[i].k[j].split(" ").length * 2 + 1;
      if (d > diem) { diem = d; tot = Y[i]; }
    }
    if (tot) return tot;
    return { t: "Bíp chỉ tư vấn sản phẩm, giá và mua hàng của Tool Xịn nên câu này Bíp chưa trả lời được. Bạn chọn một nút bên dưới, hoặc để lại email để Tool Xịn trả lời bạn.", hoiLai: true, khongBiet: true,
      goi: ["Có những bộ nào?", "Giá bao nhiêu?", "Cần máy gì?"] };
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
    if (!tinh) requestAnimationFrame(veHet); else setTimeout(function () { veHet(performance.now()); }, 800);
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
  nut.innerHTML = '<span class="tl-nhan">Mua hàng · Hỏi giá</span><span class="tl-tron">' + bipSVG() + '</span>';

  var khung = document.createElement("div");
  khung.className = "tl-khung";
  khung.hidden = true;
  khung.setAttribute("role", "dialog");
  khung.setAttribute("aria-label", "Trợ lý Bíp");
  khung.innerHTML =
    '<div class="tl-dau"><span class="tl-tron">' + bipSVG() + '</span><div><b>Trợ lý Bíp</b><small>Cửa hàng Tool Xịn · sản phẩm, giá, mua hàng</small></div>' +
    '<button type="button" class="tl-to" aria-label="Phóng to khung chat" title="Phóng to">⤢</button><button type="button" class="tl-dong" aria-label="Đóng">×</button></div>' +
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

  // Luồng mua: email → GitHub → mã QR VietQR → lưu đơn vào Google Form.
  var buoc = null, don = {};
  // Khung điền đơn: chọn sản phẩm (mã + giá), email, GitHub.
  var formDang = null;
  function hienForm(emailSan) {
    buoc = "form";
    datGoi(["Hủy đặt hàng"]);
    var d = document.createElement("div");
    d.className = "tl-tn tl-bip tl-form";
    var op = BO.map(function (b) {
      return '<option value="' + b.id + '"' + (b.tt === "ban" ? "" : " disabled") + ">" + b.ma + " · " + b.ten +
        (b.tt === "ban" ? " · " + b.gia.toLocaleString("vi-VN") + "đ" : " · Sắp mở") + "</option>";
    }).join("");
    d.innerHTML = '<b>Thông tin đặt hàng</b>' +
      '<label>Sản phẩm<select name="sp">' + op + '</select></label>' +
      '<div class="tl-gia"></div>' +
      '<label>Email nhận hàng<input name="em" type="email" maxlength="120" placeholder="ten@gmail.com" autocomplete="email"></label>' +
      '<label>Tên tài khoản GitHub<input name="gh" maxlength="60" placeholder="vd: nguyenvana" autocomplete="off" autocapitalize="off" spellcheck="false"></label>' +
      '<small>Chưa có GitHub? <a href="https://github.com/signup" target="_blank" rel="noopener">Tạo miễn phí</a></small>' +
      '<p class="tl-loi" hidden></p>' +
      '<div class="tl-nutf"><button type="button" class="tl-dat">Đặt hàng</button><button type="button" class="tl-huy">Hủy</button></div>';
    var sel = d.querySelector("select"), em = d.querySelector('[name="em"]'), gh = d.querySelector('[name="gh"]');
    var giaO = d.querySelector(".tl-gia"), loi = d.querySelector(".tl-loi"), nDat = d.querySelector(".tl-dat");
    if (emailSan) em.value = emailSan;
    function veGia() {
      var b = BO.filter(function (x) { return x.id === sel.value; })[0];
      giaO.innerHTML = "Mã: <b>" + b.ma + "</b> · Giá: <b>" + b.gia.toLocaleString("vi-VN") + "đ</b>" + (b.goc ? " <s>" + b.goc.toLocaleString("vi-VN") + "đ</s>" : "");
    }
    sel.addEventListener("change", veGia); veGia();
    function baoLoi(t) { loi.textContent = t; loi.hidden = false; nDat.disabled = false; nDat.textContent = "Đặt hàng"; }
    d.querySelector(".tl-huy").addEventListener("click", function () { if (!d.classList.contains("xong")) { d.classList.add("xong"); hoi("Hủy"); } });
    nDat.addEventListener("click", function () {
      loi.hidden = true;
      var e = em.value.trim(), g = gh.value.trim().replace(/^@/, "").replace(/^https?:\/\/(www\.)?github\.com\//i, "").replace(/\/.*$/, "");
      if (!hopLe(e)) { baoLoi("Email chưa đúng, ví dụ ten@gmail.com."); em.focus(); return; }
      if (!hopLeGh(g)) { baoLoi("Tên GitHub chỉ gồm chữ, số, dấu gạch ngang, không dấu cách."); gh.focus(); return; }
      nDat.disabled = true; nDat.textContent = "Đang kiểm tra…";
      var tiep = function () {
        var b = BO.filter(function (x) { return x.id === sel.value; })[0];
        d.classList.add("xong");
        [sel, em, gh, nDat, d.querySelector(".tl-huy")].forEach(function (x) { x.disabled = true; });
        nDat.textContent = "Đã gửi";
        don = { hoi: "", lh: e, sp: b }; formDang = null; buoc = null;
        them(b.ma + " · " + b.ten + "\nEmail: " + e + "\nGitHub: " + g, "ban");
        xongGithub(g);
      };
      fetch("https://api.github.com/users/" + encodeURIComponent(g)).then(function (r) {
        if (r.status === 404) { baoLoi("Không tìm thấy tài khoản GitHub \"" + g + "\". Bạn kiểm tra lại tên nhé."); gh.focus(); return; }
        tiep();
      }).catch(tiep);
    });
    if (formDang) { formDang.classList.add("xong"); formDang.querySelectorAll("select,input,button").forEach(function (x) { x.disabled = true; }); }
    formDang = d;
    ds.appendChild(d);
    ds.scrollTop = ds.scrollHeight;
    if (window.innerWidth >= 640) (emailSan ? gh : em).focus();
  }
  function batDauDat(cauHoi) {
    if (!cauHoi) { them("Bíp tạo đơn cho bạn nhé. Bạn chọn sản phẩm và điền thông tin bên dưới:", "bip"); hienForm(); return; }
    don = { hoi: cauHoi || "" };
    buoc = "lh";
    datGoi(["Hủy đặt hàng"]);
    them(cauHoi
      ? "Bạn để lại email, Tool Xịn sẽ trả lời bạn qua email."
      : "Bíp tạo đơn cho bạn nhé. Đầu tiên, bạn cho Bíp địa chỉ email để nhận hàng.", "bip");
    if (window.innerWidth >= 640) o.focus();
  }
  var tamDung = false;
  function hopLeGh(g) { return /^[a-z\d](?:[a-z\d]|-(?=[a-z\d])){0,38}$/i.test(g); }
  function hopLe(lh) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lh.trim());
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
    var url = "https://img.vietqr.io/image/" + NH.bin + "-" + NH.stk + "-compact2.png?amount=" + (don.sp || BO[0]).gia +
      "&addInfo=" + encodeURIComponent(ma) + "&accountName=" + encodeURIComponent(NH.chu);
    var d = document.createElement("div");
    d.className = "tl-tn tl-bip tl-qr";
    var t = document.createElement("div");
    t.textContent = "Quét mã bằng app ngân hàng để thanh toán đơn " + ma + ":";
    var img = document.createElement("img");
    img.src = url;
    img.alt = "Mã QR chuyển khoản " + (don.sp || BO[0]).gia.toLocaleString("vi-VN") + "đ, nội dung " + ma;
    img.width = 260;
    var tt = document.createElement("div");
    tt.textContent = "Ngân hàng: " + NH.ten_nh + " (Tool Xịn)\nSố tài khoản: " + NH.stk + "\nChủ tài khoản: " + NH.chu +
      "\nSố tiền: " + (don.sp || BO[0]).gia.toLocaleString("vi-VN") + "đ\nNội dung: " + ma;
    d.appendChild(t); d.appendChild(img); d.appendChild(tt);
    ds.appendChild(d);
    img.addEventListener("load", function () { ds.scrollTop = ds.scrollHeight; });
    ds.scrollTop = ds.scrollHeight;
    setTimeout(function () {
      them("Nhớ ghi đúng nội dung " + ma + " nhé. Tool Xịn kiểm tra tiền về rồi gửi lời mời vào repo cho GitHub " + don.gh + " trong vòng 24 giờ, kèm hướng dẫn qua " + don.lh + ". Cần gì cứ hỏi Bíp ở đây.", "bip");
    }, 600);
  }
  function xongGithub(gh) {
    don.gh = gh;
    buoc = null;
    datGoi(["Mua xong nhận hàng thế nào?", "Đã chuyển khoản rồi", "Có những bộ nào?"]);
    if (MAY) { datTuDong(); return; }
    don.ma = maDon();
    var b = don.sp || BO[0];
    luuDon("ĐƠN " + don.ma + " | " + b.ma + " " + b.ten + " | " + b.gia + "đ").catch(function () {});
    bao("don", b.ma + " · " + b.ten + " · " + b.gia.toLocaleString("vi-VN") + "đ · chờ chuyển khoản · GitHub: " + gh, don.lh, don.ma);
    them("Đơn của bạn:\nSản phẩm: " + b.ma + " · " + b.ten + "\nGiá: " + b.gia.toLocaleString("vi-VN") + "đ" + (b.goc ? " (giá gốc " + b.goc.toLocaleString("vi-VN") + "đ)" : "") + "\nMã đơn: " + don.ma, "bip");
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
  function hoiGithub() {
    buoc = "gh";
    datGoi(["Hủy đặt hàng"]);
    setTimeout(function () {
      them("Bạn cho Bíp tên tài khoản GitHub nhé (bắt buộc). Tool Xịn mời tài khoản này vào repo riêng để bạn cài và nhận cập nhật. Chưa có thì tạo miễn phí ở github.com, mất 2 phút.", "bip",
        [["Tạo tài khoản GitHub", "https://github.com/signup"], ["Hủy đặt hàng", function () { hoi("Hủy"); }]]);
    }, 300);
  }
  function hoi(cau) {
    cau = cau.trim();
    if (!cau) return;
    if (cau === "@@gh") { hoiGithub(); return; }
    them(cau, "ban");
    var cc = chuan(cau).replace(/^huy dat hang$/, "huy");
    if (buoc && /^(huy|huy dat hang|thoi|khong mua|dung lai|cancel)$/.test(cc)) {
      buoc = null; datGoi(GOI);
      if (formDang) { formDang.classList.add("xong"); formDang.querySelectorAll("select,input,button").forEach(function (x) { x.disabled = true; }); formDang = null; }
      setTimeout(function () { them("Bíp đã hủy đơn đang tạo. Bạn cần gì cứ hỏi tiếp nhé.", "bip"); }, 300);
      return;
    }
    // Đang tạo đơn mà khách hỏi chuyện khác: dừng tạo đơn và trả lời câu hỏi.
    if (buoc === "lh" && !hopLe(cau) && (cau.indexOf("@") === -1)) {
      var rr = traLoi(cau);
      if (!rr.khongBiet || cau.indexOf(" ") !== -1) { buoc = null; tamDung = true; }
    }
    if (buoc === "gh" && cau.indexOf(" ") !== -1 && !/github/.test(cc) && !traLoi(cau).khongBiet) {
      buoc = null; tamDung = true;
    }
    if (buoc === "lh") {
      if (!hopLe(cau)) {
        setTimeout(function () { them("Bíp chưa nhận ra địa chỉ email. Bạn gõ lại giúp Bíp nhé (ví dụ ten@gmail.com).", "bip", [["Hủy đặt hàng", function () { hoi("Hủy"); }]]); }, 300);
        return;
      }
      don.lh = cau.slice(0, 120);
      if (don.hoi) {
        buoc = null;
        bao("lienhe", don.hoi, don.lh);
        luuDon("HỎI | " + don.hoi).then(function () { them("Xong! Tool Xịn sẽ trả lời bạn qua " + don.lh + " sớm nhất.", "bip"); })
          .catch(function () { them("Mạng đang lỗi, bạn thử gửi lại giúp Bíp nhé.", "bip"); });
        return;
      }
      hoiGithub();
      return;
    }
    if (buoc === "gh") {
      var ten = cau.replace(/^@/, "").replace(/^https?:\/\/(www\.)?github\.com\//i, "").replace(/\/.*$/, "").trim();
      if (!hopLeGh(ten)) {
        setTimeout(function () { them("Tên GitHub chỉ gồm chữ, số và dấu gạch ngang, không dấu cách (ví dụ: nguyenvana). Chưa có tên GitHub thì Bíp chưa tạo đơn được, bạn gõ lại giúp Bíp nhé.", "bip",
          [["Tạo tài khoản GitHub", "https://github.com/signup"], ["Hủy đặt hàng", function () { hoi("Hủy"); }]]); }, 300);
        return;
      }
      // Kiểm tra tên có thật trên GitHub. Mạng lỗi hoặc GitHub giới hạn lượt thì vẫn cho qua.
      var go2 = dangGo();
      fetch("https://api.github.com/users/" + encodeURIComponent(ten)).then(function (r) {
        go2.remove();
        if (r.status === 404) {
          them("Bíp không tìm thấy tài khoản GitHub \"" + ten + "\". Bạn kiểm tra lại tên (xem ở góc phải trên github.com) rồi gõ lại nhé.", "bip",
            [["Tạo tài khoản GitHub", "https://github.com/signup"], ["Hủy đặt hàng", function () { hoi("Hủy"); }]]);
          return;
        }
        if (buoc === "gh") xongGithub(ten);
      }).catch(function () { go2.remove(); if (buoc === "gh") xongGithub(ten); });
      return;
    }
    var c = chuan(cau);
    var boHoi = timBo(c);
    var boSap = boHoi && boHoi.tt === "sap";
    if (!boSap && (c === "mua ngay" || c.indexOf("mua ngay") === 0 || c === "dat mua")) { setTimeout(function () { batDauDat(); }, 300); return; }
    // Khách gõ email khi không ở bước nào: hỏi muốn đặt mua hay chỉ để lại liên hệ.
    if (hopLe(cau)) {
      var em = cau.trim().slice(0, 120);
      setTimeout(function () {
        them("Bíp nhận được email " + em + ". Bạn muốn làm gì với email này?", "bip", [
          ["Đặt mua với email này", function () { hienForm(em); }],
          ["Chỉ để lại liên hệ", function () { bao("lienhe", "Khách để lại email trong khung chat", em); them("Xong! Tool Xịn sẽ trả lời bạn qua " + em + " sớm nhất.", "bip"); }]
        ]);
      }, 300);
      return;
    }
    var r = traLoi(cau);
    var dung = tamDung; tamDung = false;
    var go = dangGo();
    setTimeout(function () {
      go.remove();
      var l = (r.l || []).slice();
      if (dung) l.push(["Tiếp tục đặt hàng", function () { batDauDat(); }]);
      else if (r.dat) l.push(["Mua ngay", function () { batDauDat(); }]);
      if (r.hoiLai) l.push([r.hoiLaiChu || "Để lại email", function () { batDauDat(cau.slice(0, 200)); }]);
      them(r.t, "bip", l);
      if (r.goi) datGoi(r.goi); else datGoi(GOI);
      if (r.khongBiet) bao("hoi", cau);
    }, Math.min(1400, 450 + r.t.length * 4));
  }

  // Nút gợi ý đổi theo câu vừa trả lời.
  function datGoi(dsGoi) {
    goi.innerHTML = "";
    dsGoi.forEach(function (g) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = g;
      b.addEventListener("click", function () { hoi(g); });
      goi.appendChild(b);
    });
  }
  datGoi(GOI);
  function dangGo() {
    var d = document.createElement("div");
    d.className = "tl-tn tl-bip tl-go";
    d.setAttribute("aria-label", "Bíp đang trả lời");
    d.innerHTML = "<i></i><i></i><i></i>";
    ds.appendChild(d);
    ds.scrollTop = ds.scrollHeight;
    return d;
  }

  var daMo = false;
  function mo() {
    khung.hidden = false;
    nut.setAttribute("aria-expanded", "true");
    if (!daMo) {
      daMo = true;
      them("Chào bạn, mình là Bíp, trợ lý cửa hàng Tool Xịn! Mình tư vấn các bộ skill, báo giá và tạo đơn cho bạn ngay tại đây. Bạn muốn xem bộ nào?\n(Câu Bíp chưa trả lời được sẽ được chuyển tới Tool Xịn.)", "bip");
    }
    if (window.innerWidth >= 640) o.focus();
  }
  function dong() {
    khung.hidden = true;
    nut.setAttribute("aria-expanded", "false");
  }
  nut.addEventListener("click", function () { khung.hidden ? mo() : dong(); });
  khung.querySelector(".tl-dong").addEventListener("click", dong);
  var nutTo = khung.querySelector(".tl-to");
  nutTo.addEventListener("click", function () {
    var lon = khung.classList.toggle("tl-lon");
    nutTo.textContent = lon ? "⤡" : "⤢";
    nutTo.setAttribute("aria-label", lon ? "Thu nhỏ khung chat" : "Phóng to khung chat");
    nutTo.title = lon ? "Thu nhỏ" : "Phóng to";
    ds.scrollTop = ds.scrollHeight;
  });
  window.ToolXinBip = { mo: mo, dat: function () { mo(); batDauDat(); } };
  var nutMua = document.getElementById("mua");
  if (nutMua) nutMua.addEventListener("click", function (e) { e.preventDefault(); mo(); batDauDat(); });
  if (location.hash === "#mua") mo();
  var donCu = null;
  try { donCu = new URLSearchParams(location.search).get("don"); } catch (e) {}
  if (MAY && donCu && /^\d{1,16}$/.test(donCu)) { mo(); them("Bíp đang kiểm tra đơn của bạn…", "bip"); theoDoi(donCu, 0); }
  form.addEventListener("submit", function (e) { e.preventDefault(); hoi(o.value); o.value = ""; });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !khung.hidden) dong(); });
})();
