/* Bíp sống: Bíp mặt màn hình 3D trên canvas (cùng hình với xưởng video Tool Xịn).
   Ảnh ở bip-anh/. Dùng: window.BipSong.ve(ctx, x, y, tile, opt). */
(function () {
  "use strict";
  var BIEU_CAM = ["vui", "cuoi", "nhay-mat", "ngac", "nghe-lenh", "boi-roi", "so", "buon", "tu-hao", "ngu", "loi"];
  var goc = (document.currentScript && document.currentScript.src || "").replace(/bip-song\.js.*$/, "");
  var ANH = {};
  BIEU_CAM.map(function (n) { return "bc-" + n; }).concat("p-vay").forEach(function (n) {
    var i = new Image();
    i.src = goc + "bip-anh/" + n + ".webp";
    ANH[n] = i;
  });
  // khung 400x520 đơn vị, chân ở y=494, cao 475 đơn vị
  var O = { x: -42.6, y: -30.5, w: 485.2, h: 582.3 };
  function ve(b, x, y, tile, opt) {
    opt = opt || {};
    var t = opt.t || 0, tl = opt.tl || 0;
    var bc = opt.bieuCam === "nhay" ? "nhay-mat" : opt.bieuCam;
    var ten = BIEU_CAM.indexOf(bc) >= 0 ? "bc-" + bc : "bc-vui";
    if (ten === "bc-vui" && opt.tuThe === "vay") ten = "p-vay";
    // chớp mắt
    if (ten === "bc-vui" && t % 3.4 > 3.26) ten = "bc-cuoi";
    var anh = ANH[ten];
    if (!anh.complete || !anh.naturalWidth) return;
    var ctx = b.ctx, tho = 1 + Math.sin(t * 2.4) * 0.012;
    var nhay = bc === "tu-hao" ? -Math.abs(Math.sin(tl * 2.2)) * 10 : 0;
    ctx.save();
    ctx.translate(x, y + nhay * tile);
    ctx.scale(tile, tile);
    if (opt.tuThe === "vay") ctx.rotate(Math.sin(tl * 9) * 0.018);
    ctx.scale(1 / Math.sqrt(tho), tho);
    ctx.translate(-200, -494);
    ctx.drawImage(anh, O.x, O.y, O.w, O.h);
    ctx.restore();
  }
  window.BipSong = { ve: ve, BIEU_CAM: BIEU_CAM };
})();
