/* Motor da apresentação: palco 1920x1080, cenas em passos, transições em WebGL2, notas, visão geral. */
'use strict';
const W = 1920, H = 1080;
const C = {
  paper: '#f4efe3', paper2: '#fbf6ec', ink: '#151412', dim: '#8a837a', line: '#cfc5b6',
  yel: '#ffc414', blue: '#2347d9', navy: '#292ba3', red: '#ef4129', green: '#0d3b2a',
  mint: '#8fe0b8', orange: '#f27a3a', dark: '#101216', pink: '#ff9db8', sky: '#9db4ff',
  night: '#0b2346', soft: '#cfc8ba', white: '#ffffff'
};
const cl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
const lerp = (a, b, t) => a + (b - a) * t;
const E = {
  lin: t => t,
  io: t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
  out: t => 1 - Math.pow(1 - t, 3),
  out5: t => 1 - Math.pow(1 - t, 5),
  back: t => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
  el: t => t === 0 || t === 1 ? t : Math.pow(2, -10 * t) * Math.sin((t * 10 - .75) * (2 * Math.PI) / 3) + 1,
  bounce: t => { const n = 7.5625, d = 2.75; if (t < 1 / d) return n * t * t; if (t < 2 / d) return n * (t -= 1.5 / d) * t + .75; if (t < 2.5 / d) return n * (t -= 2.25 / d) * t + .9375; return n * (t -= 2.625 / d) * t + .984375; }
};
function hr(n) { n = (n | 0) >>> 0; n = Math.imul(n ^ (n >>> 16), 2246822519) >>> 0; n = Math.imul(n ^ (n >>> 13), 3266489917) >>> 0; n ^= n >>> 16; return (n >>> 0) / 4294967296; }
const R = (i, s = 0) => hr(i * 7919 + s * 104729 + 12345);
const n1 = (x, s = 0) => { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(R(i, s), R(i + 1, s), u) * 2 - 1; };
function hexrgb(h) { h = h.replace('#', ''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
function mixc(a, b, t) { const A = hexrgb(a), B = hexrgb(b); return 'rgb(' + A.map((v, i) => Math.round(lerp(v, B[i], cl(t)))).join(',') + ')'; }
function rgba(h, a) { const [r, g, b] = hexrgb(h); return `rgba(${r},${g},${b},${a})`; }

/* ---------- texto ---------- */
const FAM = { d: '"Unb"', t: '"Geist"', m: '"GeistMono"', s: '"News"', a: '"Anton"', arial: 'Arial,Helvetica,sans-serif' };
function fnt(o) { const f = o.f || 't', w = o.w || (f === 'd' ? 800 : 400), s = o.s || 32; return (f === 's' ? 'italic ' : '') + w + ' ' + s + 'px ' + FAM[f] + (f === 'arial' ? '' : ',Arial,sans-serif'); }
function setLS(g, v) { if ('letterSpacing' in g) g.letterSpacing = (v || 0) + 'px'; }
function T(g, str, x, y, o = {}) {
  g.save(); if (o.al != null) g.globalAlpha *= o.al; g.font = fnt(o); g.fillStyle = o.c || C.ink;
  g.textAlign = o.a || 'left'; g.textBaseline = o.b || 'alphabetic'; setLS(g, o.ls); g.fillText(str, x, y); g.restore();
}
function TW(g, str, o = {}) { g.save(); g.font = fnt(o); setLS(g, o.ls); const w = g.measureText(str).width; g.restore(); return w; }
/* parágrafo com quebra e revelação palavra a palavra; rv 0..1 */
function P(g, str, x, y, o = {}) {
  g.save(); g.font = fnt(o); g.fillStyle = o.c || C.ink; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; setLS(g, 0);
  if (o.al != null) g.globalAlpha *= o.al;
  const mw = o.mw || 800, lh = o.lh || (o.s || 32) * 1.32, sp = g.measureText(' ').width;
  const lines = [[]]; let lw = 0;
  for (const para of str.split('\n')) {
    if (lines[lines.length - 1].length) { lines.push([]); lw = 0; }
    for (const w of para.split(' ')) { if (!w) continue; const ww = g.measureText(w).width; if (lw + ww > mw && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push([w, ww]); lw += ww + sp; }
  }
  const N = lines.reduce((s, l) => s + l.length, 0); let idx = 0; const rv = o.rv == null ? 1 : o.rv; const base = g.globalAlpha;
  lines.forEach((ln, li) => {
    const lineW = ln.reduce((s, [, ww]) => s + ww, 0) + sp * (ln.length - 1);
    let cx = o.a === 'center' ? x - lineW / 2 : o.a === 'right' ? x - lineW : x;
    for (const [w, ww] of ln) { const q = cl((rv * (N + 5) - idx) / 5); if (q > 0) { g.globalAlpha = base * q; g.fillText(w, cx, y + li * lh + (1 - E.out(q)) * 16); } cx += ww + sp; idx++; }
  });
  g.restore(); return lines.length * lh;
}
function typed(str, n) { return str.slice(0, Math.max(0, Math.floor(n))); }

/* ---------- formas ---------- */
function rr(g, x, y, w, h, r) { r = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2); g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); }
function fr(g, x, y, w, h, r, c) { rr(g, x, y, w, h, r); g.fillStyle = c; g.fill(); }
function sr(g, x, y, w, h, r, c, lw = 2, dash) { rr(g, x, y, w, h, r); g.strokeStyle = c; g.lineWidth = lw; if (dash) g.setLineDash(dash); g.stroke(); g.setLineDash([]); }
function circ(g, x, y, r, c) { g.beginPath(); g.arc(x, y, Math.max(0, r), 0, Math.PI * 2); g.fillStyle = c; g.fill(); }
function ring(g, x, y, r, c, lw = 2, a0 = -Math.PI / 2, a1 = a0 + Math.PI * 2) { g.beginPath(); g.arc(x, y, Math.max(0, r), a0, a1); g.strokeStyle = c; g.lineWidth = lw; g.stroke(); }
function ln(g, x1, y1, x2, y2, c, lw = 2, dash) { g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.strokeStyle = c; g.lineWidth = lw; if (dash) g.setLineDash(dash); g.stroke(); g.setLineDash([]); }
function arrow(g, x1, y1, x2, y2, c, lw = 3, hd = 16) {
  ln(g, x1, y1, x2, y2, c, lw); const a = Math.atan2(y2 - y1, x2 - x1);
  g.beginPath(); g.moveTo(x2, y2); g.lineTo(x2 - hd * Math.cos(a - .45), y2 - hd * Math.sin(a - .45)); g.lineTo(x2 - hd * Math.cos(a + .45), y2 - hd * Math.sin(a + .45)); g.closePath(); g.fillStyle = c; g.fill();
}
function check(g, x, y, s, c, lw = 5, p = 1) {
  g.save(); g.beginPath(); g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = c; g.lineWidth = lw;
  const pts = [[-.5, 0], [-.15, .35], [.55, -.4]]; const L1 = Math.hypot(.35, .35), L2 = Math.hypot(.7, .75), L = L1 + L2; let rem = p * L;
  g.moveTo(x + pts[0][0] * s, y + pts[0][1] * s);
  const seg = (a, b, len) => { const f = cl(rem / len); g.lineTo(x + lerp(a[0], b[0], f) * s, y + lerp(a[1], b[1], f) * s); rem -= len; };
  seg(pts[0], pts[1], L1); if (rem > 0) seg(pts[1], pts[2], L2); g.stroke(); g.restore();
}
function chip(g, str, x, y, o = {}) {
  const s = o.s || 24, padx = o.px || s * .7, h = o.h || s * 1.8; const w = TW(g, str, { f: o.f || 't', w: o.w || 500, s }) + padx * 2;
  const xx = o.a === 'center' ? x - w / 2 : o.a === 'right' ? x - w : x;
  if (o.al != null && o.al <= .001) return w;
  g.save(); if (o.al != null) g.globalAlpha *= o.al;
  if (o.bg) fr(g, xx, y - h / 2, w, h, o.r == null ? h / 2 : o.r, o.bg);
  if (o.st) sr(g, xx, y - h / 2, w, h, o.r == null ? h / 2 : o.r, o.st, o.lw || 2, o.dash);
  T(g, str, xx + padx, y + 1, { f: o.f || 't', w: o.w || 500, s, c: o.c || C.ink, b: 'middle' });
  g.restore(); return w;
}
/* página dentro de uma cena: entra no passo i e sai no passo i+1 */
function pg(S, i, out) { const a = i === 0 ? 1 : S.p(i, .7, 0, E.io); const b = out == null ? 1 : 1 - S.p(out, .45, 0, E.io); return { a: a * b, dy: (1 - a) * 40 - (1 - b) * 40 }; }
function withPage(g, S, i, out, fn) { const q = pg(S, i, out); if (q.a <= .001) return; g.save(); g.globalAlpha *= q.a; g.translate(0, q.dy); fn(q.a); g.restore(); }
function count(v, p, dec = 0) { const x = v * cl(p); return dec ? x.toFixed(dec).replace('.', ',') : String(Math.round(x)); }

/* ---------- cenas ---------- */
const SC = [];
function scene(o) { SC.push(o); }

/* ---------- alvo e dardos (alusão a decidir no feeling) ---------- */
function drawDart(g, x, y, sc, ang, col) {
  g.save(); g.translate(x, y); g.rotate(ang); g.scale(sc, sc);
  g.save(); g.translate(10, 16); g.globalAlpha *= .16; g.lineCap = 'round';
  ln(g, 0, 0, 150, 0, '#000', 9); g.beginPath(); g.moveTo(120, 0); g.lineTo(175, -26); g.lineTo(165, 0); g.lineTo(175, 26); g.closePath(); g.fillStyle = '#000'; g.fill(); g.restore();
  g.lineCap = 'round';
  ln(g, 0, 0, 22, 0, '#9a948a', 3);
  ln(g, 20, 0, 78, 0, C.ink, 13);
  for (let i = 0; i < 4; i++) ln(g, 30 + i * 11, -6, 30 + i * 11, 6, rgba('#ffffff', .25), 2);
  ln(g, 78, 0, 140, 0, '#3a3835', 5);
  g.beginPath(); g.moveTo(112, 0); g.lineTo(168, -30); g.lineTo(158, 0); g.lineTo(168, 30); g.closePath(); g.fillStyle = col; g.fill();
  g.beginPath(); g.moveTo(112, 0); g.lineTo(162, -8); g.lineTo(158, 0); g.lineTo(162, 8); g.closePath(); g.fillStyle = rgba(C.ink, .35); g.fill();
  g.restore();
}
function drawBoard(g, cx, cy, R0, q) {
  g.save(); g.translate(cx, cy); g.scale(q, q);
  g.save(); g.shadowColor = 'rgba(0,0,0,.22)'; g.shadowBlur = 40; g.shadowOffsetY = 18; circ(g, 0, 0, R0, C.ink); g.restore();
  const rings = [[.9, C.paper2], [.75, C.red], [.6, C.paper2], [.45, C.red], [.3, C.paper2], [.14, C.yel]];
  rings.forEach(r => circ(g, 0, 0, R0 * r[0], r[1]));
  for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; ln(g, Math.cos(a) * R0 * .16, Math.sin(a) * R0 * .16, Math.cos(a) * R0 * .9, Math.sin(a) * R0 * .9, rgba(C.ink, .12), 2); }
  circ(g, 0, 0, R0 * .045, C.ink);
  g.restore();
}
/* k: tempo desde o início do passo; o alvo entra em t0 e os dardos chegam um a um, sem acertar a meta */
function drawDarts(g, S, k) {
  const t0 = 1.5, cx = 960, cy = 500, R0 = 290;
  if (k < t0) return;
  const D = [[-185, -115, C.blue], [205, 150, C.red], [-30, 262, C.yel], [350, -215, C.blue], [120, -200, C.red], [-380, 120, C.yel], [62, 98, C.blue]];
  const ts = D.map((d, i) => t0 + .8 + i * .42), fl = .3;
  let sx = 0, sy = 0;
  ts.forEach(t => { const dt = k - t - fl; if (dt > 0) { const e = Math.exp(-dt * 9); sx += Math.sin(dt * 57) * 9 * e; sy += Math.cos(dt * 43) * 6 * e; } });
  g.save(); g.translate(sx, sy);
  const bq = E.back(cl((k - t0) / .6));
  drawBoard(g, cx, cy, R0, bq);
  /* meta intacta */
  const mk = k - (ts[ts.length - 1] + fl + .5);
  if (mk > 0) {
    const pr = (mk * .8) % 1; ring(g, cx, cy, R0 * .14 + pr * 70, rgba(C.yel, .9 * (1 - pr)), 5);
    const a = cl(mk / .5);
    g.save(); g.globalAlpha *= a; ln(g, cx - 30, cy + 30, cx - 330, cy + 330 * 0 + 330, C.ink, 3); circ(g, cx - 30, cy + 30, 7, C.ink);
    T(g, 'META', cx - 345, cy + 340, { f: 'd', w: 800, s: 40, c: C.ink, a: 'right', b: 'middle' });
    T(g, '0 ACERTOS', cx - 345, cy + 385, { f: 'm', w: 500, s: 20, c: C.red, a: 'right', b: 'middle', ls: 3 });
    g.restore();
  }
  D.forEach((d, i) => {
    const u = (k - ts[i]) / fl; if (u <= 0) return;
    const tx = cx + d[0], ty = cy + d[1], ang = -.62 + (R(i, 4) - .5) * .35;
    if (u < 1) {
      const e = u * u, x0 = 2150, y0 = 1250 + i * 30;
      drawDart(g, lerp(x0, tx, e), lerp(y0, ty, e), lerp(3.4, 1, E.out(u)), ang, d[2]);
    } else {
      const dt = k - ts[i] - fl; const wob = Math.sin(dt * 70) * .09 * Math.exp(-dt * 7);
      if (dt < .25) { const q = dt / .25; for (let j = 0; j < 6; j++) { const a = j * Math.PI / 3 + i; ln(g, tx + Math.cos(a) * (14 + q * 30), ty + Math.sin(a) * (14 + q * 30), tx + Math.cos(a) * (20 + q * 44), ty + Math.sin(a) * (20 + q * 44), rgba(C.ink, .5 * (1 - q)), 3); } }
      drawDart(g, tx, ty, 1, ang + wob, d[2]);
    }
  });
  g.restore();
  P(g, 'é assim que a Inovação escolhe suas demandas hoje.', 960, 985, { f: 's', s: 46, c: C.dim, a: 'center', mw: 1500, rv: cl((k - ts[ts.length - 1] - 1.2) / 1.2) });
}
