/* Bíp sống: vẽ Bíp Tròn mặt trắng bằng canvas, cùng bộ vẽ với xưởng video Tool Xịn
   (nhaminh-tiktok-ai/engine/bip.js). Dùng: window.BipSong.ve(ctx, x, y, tile, opt). */
(function () {
"use strict";
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const em = { nay: (t, s = 1.7) => 1 + (s + 1) * Math.pow(t - 1, 3) + s * Math.pow(t - 1, 2) };
function bam(...xs) {
  let h = 2166136261;
  for (const x of xs) { const s = String(x); for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); }
  return (h >>> 0) / 4294967296;
}
function nhieu(x, seed = 0) {
  const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
  return lerp(bam(i, seed), bam(i + 1, seed), u) * 2 - 1;
}
const TU_THE = {
  dung: (t) => ({ tayT: 0.35, tayP: 0.35, khuyuT: 0.2, khuyuP: 0.2 }),
  vay: (t) => ({ tayT: 0.3, tayP: 2.5 + Math.sin(t * 9) * 0.35, khuyuT: 0.2, khuyuP: -0.5 + Math.sin(t * 9) * 0.25, mat: 'cuoi' }),
  chi: (t) => ({ tayT: 0.3, tayP: 1.55 + Math.sin(t * 3) * 0.05, khuyuT: 0.2, khuyuP: 0.05, nhinX: 1 }),
  'chi-len': (t) => ({ tayT: 0.3, tayP: 2.6, khuyuT: 0.2, khuyuP: 0.05, nhinX: 0.6, nhinY: -1 }),
  vui: (t) => {
    const n = Math.abs(Math.sin(t * 5.5));
    return { tayT: 2.5 + n * 0.3, tayP: 2.5 + n * 0.3, khuyuT: -0.3, khuyuP: -0.3, nhay: -n * 60, co: 1 + (1 - n) * 0.06, mat: 'cuoi' };
  },
  nghi: (t) => ({ tayT: 0.3, tayP: 2.2, khuyuT: 0.2, khuyuP: 2.3, nghieng: -0.06, nhinX: -0.6, nhinY: -1, mat: 'mo' }),
  ngac: (t) => ({ tayT: 1.2, tayP: 1.2, khuyuT: -0.6, khuyuP: -0.6, mat: 'tron', kieuMieng: 'o', co: 1.03 }),
  'gioi-thieu': (t) => ({ tayT: 1.1 + Math.sin(t * 2) * 0.05, tayP: 1.1 + Math.sin(t * 2 + 1) * 0.05, khuyuT: -0.4, khuyuP: -0.4, mat: 'cuoi' }),
  buon: (t) => ({ tayT: 0.15, tayP: 0.15, khuyuT: 0, khuyuP: 0, nghieng: 0.03, mat: 'buon', nhinY: 0.8 }),
  'ok': (t) => ({ tayT: 0.3, tayP: 2.0, khuyuT: 0.2, khuyuP: 1.3, mat: 'nhay', ngonCai: true }),
};
// Linh vật "Bíp" của kênh Tool Xịn, mẫu "Bíp Tròn mặt trắng" (12/2026):
// đầu tròn tím như mũ phi hành gia, mặt kính trắng xanh nhạt, mắt to, má hồng,
// tai và bóng ăng-ten màu chanh, thân tròn có tia sét chanh.
// 8 biểu cảm chỉ đổi mắt, miệng và bóng ăng-ten; đầu và thân giữ nguyên.
// Vẽ hoàn toàn bằng code (canvas 2D). Cùng cách gọi với veLinhVat (Bé Nhà) nên mọi bố cục dùng được.

const MAU_BIP = {
  tim: '#7B4FE0', timDam: '#5834B4', timSang: '#AA8CF5', tim2: '#A68CF5',
  kinh: '#E2F6FF', vienKinh: '#BFE5F8', mat: '#181434', trang: '#FFFFFF',
  hong: '#FF8FB8', chanh: '#B6F23A', ngoc: '#2EE6E6', xam: '#9A98B8', toi: '#0A0C22',
};
const M = MAU_BIP;

// 8 biểu cảm chính (tên dùng trong kịch bản: "bieu_cam")
const BIEU_CAM = ['vui', 'nghe-lenh', 'boi-roi', 'so', 'buon', 'tu-hao', 'ngu', 'loi'];
// tên mắt cũ của bộ tư thế chung → biểu cảm Bíp
const DOI_MAT = { mo: 'mo', cuoi: 'vui', tron: 'nghe-lenh', buon: 'buon', nhay: 'nhay' };

// tư thế riêng của Bíp (bổ sung cho bộ tư thế chung của Bé Nhà)
const TU_THE_BIP = {
  'nghe-lenh': (t) => ({ tayT: 2.3, tayP: 2.3, nghieng: Math.sin(t * 2) * 0.02, mat: 'nghe-lenh' }),
  'boi-roi': (t) => ({ tayT: 0.3, tayP: 2.75 + Math.sin(t * 7) * 0.12, nghieng: 0.07, mat: 'boi-roi' }),
  so: (t) => ({ tayT: 1.15, tayP: 1.15, nghieng: Math.sin(t * 40) * 0.012, co: 0.97, mat: 'so' }),
  'tu-hao': (t) => ({ tayT: 0.75, tayP: 0.75, co: 1.03, nhay: -Math.abs(Math.sin(t * 2.2)) * 8, mat: 'tu-hao' }),
  ngu: (t) => ({ tayT: 0.12, tayP: 0.12, nghieng: 0.06, co: 1 + Math.sin(t * 1.4) * 0.015, mat: 'ngu' }),
  loi: (t) => ({ tayT: 0.9 + Math.sin(t * 23) * 0.1, tayP: 0.4, nghieng: Math.sin(t * 31) * 0.03, mat: 'loi' }),
};

const MAC_DINH = { tayT: 0.35, tayP: 0.35, nghieng: 0, nhay: 0, co: 1, mat: 'mo', kieuMieng: 'cuoi', nhinX: 0, nhinY: 0 };
// toạ độ gốc khung 400x520, chân ở y=494 (giữ như Bíp cũ để mọi bố cục không phải đổi)
const GX = 200, GY = 494;
const DAU = { x: 200, y: 215, rx: 142, ry: 135 };
const MAT = { x: 200, y: 222, rx: 105, ry: 94 };

function chop(t) {
  const chu = 3.4, p = t % chu;
  return p > chu - 0.14 ? 1 - Math.abs((p - (chu - 0.07)) / 0.07) : 0;
}

function sao(ctx, cx, cy, r, mau, goc = 0) {
  ctx.fillStyle = mau; ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = goc - Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.45 : r;
    ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
  }
  ctx.closePath(); ctx.fill();
}

function giot(ctx, x, y, r, mau) {
  ctx.fillStyle = mau; ctx.beginPath();
  ctx.moveTo(x, y - r * 2.1);
  ctx.bezierCurveTo(x + r * 0.4, y - r * 1.2, x + r, y - r * 0.6, x + r, y);
  ctx.arc(x, y, r, 0, Math.PI);
  ctx.bezierCurveTo(x - r, y - r * 0.6, x - r * 0.4, y - r * 1.2, x, y - r * 2.1);
  ctx.fill();
}

// Vẽ Bíp. b = But (chỉ cần b.ctx), x,y = vị trí chân, tile = tỉ lệ
// opt: { tuThe, bieuCam, tl, t, mieng (0..1), huong (1 | -1), vao (0..1) }
function veBip(b, x, y, tile, opt = {}) {
  const ctx = b.ctx;
  const tl = opt.tl ?? 0, t = opt.t ?? 0;
  const f = TU_THE_BIP[opt.tuThe] || TU_THE[opt.tuThe] || TU_THE.dung;
  const P = { ...MAC_DINH, ...f(tl) };
  let bc = opt.bieuCam || DOI_MAT[P.mat] || P.mat || 'mo';
  if (bc === 'ngac') bc = 'nghe-lenh';
  const vao = opt.vao ?? 1;
  const sVao = vao < 1 ? em.nay(clamp(vao)) : 1;
  if (!(sVao > 0.01)) return;
  const tho = Math.sin(t * 2.4) * 0.015;
  const huong = opt.huong || 1;
  ctx.save();
  ctx.translate(x, y + (P.nhay || 0) * tile);
  ctx.scale(tile * huong * sVao, tile * sVao);
  ctx.rotate(P.nghieng + nhieu(t * 0.7, 5) * 0.015);
  ctx.scale(1 / Math.sqrt((P.co || 1) * (1 + tho)), (P.co || 1) * (1 + tho));
  ctx.translate(-GX, -GY);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';

  const elip = (cx, cy, rx, ry, mau, quay = 0) => { ctx.fillStyle = mau; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, quay, 0, Math.PI * 2); ctx.fill(); };
  const tron = (cx, cy, r, mau) => elip(cx, cy, r, r, mau);
  const rr = (x0, y0, w, h, r, mau) => { ctx.fillStyle = mau; ctx.beginPath(); ctx.roundRect(x0, y0, w, h, r); ctx.fill(); };
  const net = (mau, w, ve) => { ctx.strokeStyle = mau; ctx.lineWidth = w; ctx.beginPath(); ve(); ctx.stroke(); };
  // chữ trong khung đã lật theo hướng: lật lại để chữ không bị ngược
  const chu = (s, cx, cy, co, mau) => {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(huong, 1);
    ctx.font = `${co}px BVP, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = mau; ctx.fillText(s, 0, 0); ctx.restore();
  };

  // bóng dưới chân
  elip(200, 494, 112 - Math.abs(P.nhay || 0) * 0.4, 12, 'rgba(0,0,0,0.32)');
  // chân
  // chân robot: ống chân có khớp gối + giày, thân nâng lên 40 đơn vị
  for (const sx of [-1, 1]) {
    const lx = 200 + sx * 42;
    rr(lx - 20, 416, 40, 62, 20, M.timDam);
    rr(lx - 13, 420, 14, 50, 7, 'rgba(255,255,255,0.13)');
    rr(lx - 33 + sx * 4, 468, 66, 28, 14, M.timDam);
    rr(lx - 27 + sx * 4, 471, 54, 11, 6, M.tim);
    rr(lx - 30 + sx * 4, 488, 60, 6, 3, M.chanh);
  }
  ctx.translate(0, -40);
  // tay: hình bầu dục treo ở vai, góc như Bé Nhà (0 = buông xuống, π/2 = giang ngang)
  // tay giơ cao (> ~75°) vẽ sau cùng để nổi trước đầu
  const tay = (s, goc) => {
    // tay robot: vai khớp cầu, cánh tay, khuỷu, cẳng tay, bàn tay tròn có ngón cái
    const vx = 200 + s * 80, vy = 358, L1 = 36 + clamp((goc - 1) / 1.4) * 10, L2 = 38;
    const g2 = goc + 0.2;
    const ex = vx + s * Math.sin(goc) * L1, ey = vy + Math.cos(goc) * L1;
    const hx = ex + s * Math.sin(g2) * L2, hy = ey + Math.cos(g2) * L2;
    const ong = (x0, y0, x1, y1) => { net(M.timDam, 38, () => { ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); }); net(M.tim, 20, () => { ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); }); };
    const duong = () => { ctx.moveTo(vx, vy); ctx.quadraticCurveTo(ex, ey, hx, hy); };
    net(M.timDam, 40, duong); net(M.tim, 22, duong);
    const tx = hx + s * Math.sin(g2) * 8, ty = hy + Math.cos(g2) * 8;
    tron(tx, ty, 25, M.timDam);
    tron(tx - s * 4, ty - 5, 15, M.tim);
    elip(tx - s * Math.cos(g2) * 19, ty + Math.sin(g2) * 4 - 2, 9, 12, M.timDam, -s * g2);
  };
  const TAY = [[-1, P.tayT], [1, P.tayP]];
  TAY.filter(([, g]) => g <= 1.3).forEach(([s, g]) => tay(s, g));
  // thân
  rr(118, 330, 164, 136, 40, M.timDam);
  rr(128, 336, 144, 120, 32, M.tim);
  // tia sét
  ctx.fillStyle = M.chanh; ctx.beginPath();
  [[194, 358], [217, 358], [207, 378], [219, 378], [192, 420], [201, 390], [185, 390]].forEach(([a, c], i) => (i ? ctx.lineTo(a, c) : ctx.moveTo(a, c)));
  ctx.closePath(); ctx.fill();

  // ăng-ten + bóng (xám khi ngủ, hồng khi lỗi)
  const lac = Math.sin(t * 3) * 3;
  net(M.timDam, 7, () => { ctx.moveTo(200, 84); ctx.quadraticCurveTo(200 + lac * 0.5, 62, 200 + lac, 44); });
  const ax = 200 + lac, ay = 31;
  const mauBong = bc === 'ngu' ? M.xam : bc === 'loi' ? M.hong : M.chanh;
  if (bc !== 'ngu') {
    const sang = bc === 'vui' || bc === 'tu-hao' || bc === 'nghe-lenh' ? 1 : 0.5 + 0.25 * Math.sin(t * 4);
    ctx.save(); ctx.shadowColor = mauBong; ctx.shadowBlur = 22 * sang; tron(ax, ay, 15, mauBong); ctx.restore();
  }
  tron(ax, ay, 15, mauBong);
  tron(ax - 5, ay - 5, 4, 'rgba(255,255,255,0.85)');
  if (bc === 'nghe-lenh') {
    // vòng sóng toả ra từ bóng ăng-ten
    for (let i = 0; i < 2; i++) {
      const p = (t * 0.9 + i * 0.5) % 1;
      ctx.globalAlpha *= 1 - p * 0.7;
      net(M.chanh, 3, () => ctx.arc(ax, ay, 20 + p * 16, 0, Math.PI * 2));
      ctx.globalAlpha /= 1 - p * 0.7;
    }
  }

  // tai (chanh, nửa ló ra sau đầu)
  elip(58, 215, 22, 26, M.chanh); elip(342, 215, 22, 26, M.chanh);
  if (bc === 'nghe-lenh') {
    for (const s of [-1, 1]) for (let i = 0; i < 2; i++) {
      const r = 34 + i * 12 + Math.sin(t * 6 + i) * 2;
      net(M.ngoc, 4, () => ctx.arc(200 + s * 143, 215, r, s > 0 ? -0.6 : Math.PI - 0.6, s > 0 ? 0.6 : Math.PI + 0.6));
    }
  }

  // đầu: viền tối phía dưới, lớp tím, vệt bóng
  elip(DAU.x, DAU.y, DAU.rx, DAU.ry, M.timDam);
  elip(DAU.x, DAU.y - 6, DAU.rx - 6, DAU.ry - 7, M.tim);
  elip(131, 134, 44, 17, 'rgba(255,255,255,0.32)', -0.08);
  // mặt kính
  elip(MAT.x, MAT.y, MAT.rx, MAT.ry, M.vienKinh);
  elip(MAT.x, MAT.y + 2, MAT.rx - 6, MAT.ry - 7, M.kinh);
  net('rgba(255,255,255,0.95)', 7, () => { ctx.moveTo(121, 196); ctx.quadraticCurveTo(126, 166, 160, 152); });

  // ---- mặt ----
  const ch = chop(t);
  const nx = (P.nhinX || 0) * 6, ny = (P.nhinY || 0) * 6;
  const m = clamp(opt.mieng ?? 0);
  const noi = m > 0.05;
  const ma = (y0 = 247) => { elip(127, y0, 16, 9, M.hong); elip(273, y0, 16, 9, M.hong); };
  // mắt to có lòng trắng; dx,dy = hướng nhìn của con ngươi; rc = bán kính con ngươi
  const matTo = (cx, cy, r, rc, dx = 0, dy = 0, nhay = true) => {
    const k = nhay ? 1 - ch * 0.92 : 1;
    ctx.save(); ctx.translate(cx, cy); ctx.scale(1, Math.max(0.08, k));
    tron(0, 0, r, M.trang);
    tron(dx + nx, dy + ny, rc, M.mat);
    if (rc > 10) { tron(dx + nx - rc * 0.32, dy + ny - rc * 0.34, rc * 0.3, M.trang); tron(dx + nx + rc * 0.35, dy + ny + rc * 0.3, rc * 0.14, M.trang); }
    else tron(dx + nx - rc * 0.3, dy + ny - rc * 0.3, rc * 0.32, M.trang);
    ctx.restore();
  };
  const cungLen = (cx, cy, w = 20) => net(M.mat, 7, () => { ctx.moveTo(cx - w, cy + 7); ctx.quadraticCurveTo(cx, cy - 15, cx + w, cy + 7); });
  const cungXuong = (cx, cy, w = 20) => net(M.mat, 6, () => { ctx.moveTo(cx - w, cy - 4); ctx.quadraticCurveTo(cx, cy + 11, cx + w, cy - 4); });
  const zigzag = (cy, w = 26) => net(M.mat, 4, () => { const n = 6; for (let i = 0; i <= n; i++) ctx.lineTo(200 - w + (2 * w * i) / n, cy + (i % 2 ? 5 : -2)); });
  const mayDam = (y0, lech = [0, 0]) => {
    net(M.timDam, 6, () => { ctx.moveTo(140, y0 + 10 + lech[0]); ctx.lineTo(177, y0 + lech[1]); });
    net(M.timDam, 6, () => { ctx.moveTo(223, y0 + lech[1]); ctx.lineTo(260, y0 + 10 + lech[0]); });
  };
  const mieng = (macDinh) => {
    if (!noi) return macDinh();
    // miệng mở theo giọng đọc
    const h = 4 + m * 15, w = 17 - m * 3;
    elip(200, 262 + h * 0.2, w, h, M.mat);
    if (h > 9) elip(200, 262 + h * 0.75, w * 0.55, h * 0.3, M.hong);
  };

  switch (bc) {
    case 'vui': {
      cungLen(150, 199); cungLen(250, 199); ma();
      const h = 22 + m * 6;
      ctx.fillStyle = M.mat; ctx.beginPath(); ctx.moveTo(170, 251); ctx.lineTo(230, 251); ctx.quadraticCurveTo(229, 251 + h * 1.1, 200, 251 + h); ctx.quadraticCurveTo(171, 251 + h * 1.1, 170, 251); ctx.fill();
      elip(200, 251 + h * 0.68, 14, 6.5, M.hong);
      break;
    }
    case 'nghe-lenh':
      matTo(161, 202, 28, 18, 0, -5); matTo(239, 202, 28, 18, 0, -5); ma();
      mieng(() => elip(200, 259, 8, 10, M.mat));
      break;
    case 'boi-roi': {
      // vòng loading thay cho mắt
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2 + t * 5, buoc = (i / 10);
        ctx.globalAlpha *= 0.25 + buoc * 0.75;
        tron(200 + Math.cos(a) * 38, 208 + Math.sin(a) * 38, 8.5, buoc > 0.5 ? M.timDam : '#9C8FE0');
        ctx.globalAlpha /= 0.25 + buoc * 0.75;
      }
      mieng(() => zigzag(268, 25));
      chu('?', 314 + Math.sin(t * 3) * 3, 96, 52, M.chanh);
      break;
    }
    case 'so': {
      const run = Math.sin(t * 40) * 1.2;
      matTo(161 + run, 206, 28, 8, 0, 2, false); matTo(239 + run, 206, 28, 8, 0, 2, false);
      mayDam(162, [0, 0]);
      giot(ctx, 285, 190 + ((t * 18) % 12), 7, M.ngoc);
      mieng(() => zigzag(264, 25));
      break;
    }
    case 'buon':
      matTo(161, 211, 28, 15, 0, 5); matTo(239, 211, 28, 15, 0, 5);
      mayDam(165, [0, 0]);
      giot(ctx, 145, 244 + ((t * 14) % 16), 6, M.ngoc);
      mieng(() => net(M.mat, 5, () => { ctx.moveTo(185, 272); ctx.quadraticCurveTo(200, 260, 215, 272); }));
      break;
    case 'tu-hao': {
      const nhip = 1 + Math.sin(t * 5) * 0.06;
      sao(ctx, 161, 204, 25 * nhip, M.chanh); sao(ctx, 239, 204, 25 * nhip, M.chanh); ma();
      mieng(() => net(M.mat, 5, () => { ctx.moveTo(188, 252); ctx.quadraticCurveTo(205, 266, 222, 250); }));
      for (const [sx, sy, r, p] of [[87, 99, 11, 0], [297, 82, 7, 1.7], [320, 122, 9, 3.1]]) {
        const a = 0.55 + 0.45 * Math.sin(t * 4 + p);
        ctx.globalAlpha *= a; sao(ctx, sx, sy, r, M.ngoc, t * 0.5); ctx.globalAlpha /= a;
      }
      break;
    }
    case 'ngu': {
      cungXuong(161, 204); cungXuong(239, 204); ma();
      elip(200, 261, 7, 9 + Math.sin(t * 1.4) * 1.5, M.mat);
      for (const [i, cx, cy, co] of [[0, 297, 100, 34], [1, 331, 67, 27], [2, 357, 40, 20]]) {
        const p = (t * 0.6 + i * 0.33) % 1;
        ctx.globalAlpha *= 0.4 + 0.6 * Math.sin(p * Math.PI);
        chu('Z', cx, cy - p * 6, co, M.tim2);
        ctx.globalAlpha /= 0.4 + 0.6 * Math.sin(p * Math.PI);
      }
      break;
    }
    case 'loi': {
      const g = Math.floor(t * 12);
      const lech = (k) => ((g * 37 + k * 11) % 9) - 4;
      for (const cx of [161, 239]) net(M.mat, 9, () => { ctx.moveTo(cx - 17, 187); ctx.lineTo(cx + 17, 221); ctx.moveTo(cx + 17, 187); ctx.lineTo(cx - 17, 221); });
      // vạch nhiễu như màn hình hỏng
      rr(110 + lech(1), 169, 120, 7, 2, M.ngoc);
      rr(177 + lech(2), 229, 106, 7, 2, M.hong);
      rr(117 + lech(3), 266, 68, 6, 2, M.ngoc);
      mieng(() => zigzag(262, 22));
      break;
    }
    case 'nhay':
      matTo(164, 216, 28, 20); cungLen(236, 214, 22); ma(252);
      mieng(() => net(M.mat, 5, () => { ctx.moveTo(182, 263); ctx.quadraticCurveTo(200, 278, 218, 263); }));
      break;
    default:
      // mẫu chính: mắt to tròn, cười nhẹ
      matTo(164, 216, 29, 20); matTo(236, 216, 29, 20); ma(252);
      mieng(() => net(M.mat, 5, () => { ctx.moveTo(185, 264); ctx.quadraticCurveTo(200, 274, 215, 264); }));
  }
  TAY.filter(([, g]) => g > 1.3).forEach(([s, g]) => tay(s, g));
  ctx.restore();
}

window.BipSong = { ve: veBip, BIEU_CAM: BIEU_CAM };
})();
