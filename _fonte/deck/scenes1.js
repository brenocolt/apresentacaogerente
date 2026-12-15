/* ===== Cenas 1 a 9 ===== */

/* 1. Abertura: o slide chato que desaba */
scene({
  id: 'abertura', enter: 'fade', hud: S => S.beat >= 2 ? C.ink : null,
  bg: S => mixc('#ffffff', C.paper2, S.p(2, 1.2, 1.0, E.io)),
  draw(g, S) {
    const a1 = S.beat >= 1 ? S.p(1, .25, 0, E.lin) : 0;
    const k2 = S.k(2);
    const fall = (j, fn) => {
      if (S.beat < 2) { fn(0, 0); return; }
      const d = .1 * j + R(j, 9) * .12, k = k2 - d;
      const wob = k > 0 && k < .7 ? Math.sin(k * 40) * .025 * cl(k / .15) : 0;
      const tt = Math.max(0, k - .7); const dy = .5 * 3200 * tt * tt;
      if (dy > H + 400) return; fn(dy, wob + tt * tt * (R(j, 3) - .5) * 5);
    };
    if (a1 < 1) {
      g.save(); g.globalAlpha = 1 - a1;
      T(g, 'Proposta de Gestão', 960, 470, { f: 'arial', s: 92, c: '#000', a: 'center' });
      T(g, 'Gerência de Inovação 2027.1', 960, 570, { f: 'arial', s: 46, c: '#7f7f7f', a: 'center' });
      T(g, 'Breno Colt  ·  PSGI 2026.2', 960, 950, { f: 'arial', s: 30, c: '#9a9a9a', a: 'center' });
      g.restore();
    }
    if (a1 > 0) {
      g.save(); g.globalAlpha = a1;
      const items = [['Agenda', 130, 190, 80, '#000'], ['•   Diagnóstico', 150, 350, 50, '#262626'], ['•   Propostas', 150, 460, 50, '#262626'], ['•   Implantação', 150, 570, 50, '#262626'], ['•   Indicadores', 150, 680, 50, '#262626'], ['2', 1830, 1030, 24, '#9a9a9a']];
      items.forEach((it, j) => fall(j, (dy, rot) => {
        g.save(); g.translate(it[1], it[2] + dy); g.rotate(rot);
        T(g, it[0], 0, 0, { f: 'arial', s: it[3], c: it[4], a: j === 5 ? 'right' : 'left' });
        if (j === 0) ln(g, 0, 40, 1660, 40, '#bfbfbf', 2);
        g.restore();
      }));
      g.restore();
    }
    if (S.beat >= 2) drawDarts(g, S, k2);
  }
});

/* 2. Diagnóstico: demandas que vagam sem rumo */
scene({
  id: 'diagnostico', enter: 'tear', bg: C.dark, hud: '#f2f4f8',
  draw(g, S) {
    const tb1 = S.beat >= 1 ? S.t - S.k(1) : 1e9;
    const p2 = S.p(2, 1.8, 0, E.io);
    const lone = { x: 960, y: 860 };
    const PAL = [C.yel, C.red, C.sky, C.mint, C.pink, '#f2f4f8'];
    g.save(); g.lineCap = 'round';
    const N = 150;
    for (let i = 0; i < N; i++) {
      const stop = R(i, 5) < .33; const te = stop ? tb1 + .3 + R(i, 6) * 2.4 : 1e9;
      const pos = t => {
        const tt = Math.min(t, te);
        const bx = 820 + R(i, 1) * 1000, by = 140 + R(i, 2) * 800;
        let x = bx + n1(tt * .14 + R(i, 3) * 50, i * 2 + 1) * 190, y = by + n1(tt * .14 + R(i, 4) * 50, i * 2 + 2) * 150;
        if (p2 > 0) { const dx = x - lone.x, dy = y - lone.y, d = Math.hypot(dx, dy) + 1; const push = p2 * Math.max(0, 620 - d) * .62; x += dx / d * push; y += dy / d * push; }
        return [x, cl(y, 110, 1010)];
      };
      const col = PAL[i % PAL.length]; const frozen = stop && S.t > te;
      const [x, y] = pos(S.t); if (x < 800 || x > 1880) continue;
      g.beginPath(); for (let j = 0; j < 7; j++) { const [tx, ty] = pos(S.t - j * .09); j ? g.lineTo(Math.max(800, tx), ty) : g.moveTo(tx, ty); }
      g.strokeStyle = rgba(col, frozen ? .08 : .28); g.lineWidth = 2; g.stroke();
      if (frozen) { ring(g, x, y, 8, rgba(C.red, .85), 2); ln(g, x - 4, y - 4, x + 4, y + 4, rgba(C.red, .85), 2); }
      else circ(g, x, y, 4.5, rgba(col, .9));
    }
    g.restore();
    if (p2 > 0) {
      const gr = g.createRadialGradient(lone.x, lone.y, 0, lone.x, lone.y, 240); gr.addColorStop(0, rgba(C.yel, .18 * p2)); gr.addColorStop(1, rgba(C.yel, 0));
      g.fillStyle = gr; g.fillRect(lone.x - 260, lone.y - 260, 520, 520);
      circ(g, lone.x, lone.y + Math.sin(S.t * 2) * 3, 11, C.yel);
      T(g, 'NOVO CONSULTOR', lone.x + 26, lone.y + 8, { f: 'm', w: 500, s: 20, c: C.yel, al: p2, ls: 2 });
    }
    if (S.beat >= 1) { const a = S.p(1, .8, 1.2); T(g, '× demanda parada no meio do caminho', 820, 1046, { f: 'm', s: 18, c: C.red, al: a }); }
    const blocks = [
      ['01', 'Estratégica', 'Sem metas construídas com a equipe: cada demanda depende do que cada consultor acha interessante.'],
      ['02', 'Processual', 'Sem etapas, prazos nem responsável. O processo é montado enquanto o escopo é construído.'],
      ['03', 'Pessoas', 'Quem entra aprende sozinho. Atraso e entrega não são tratados, e nada mede o engajamento.']];
    T(g, 'Diagnóstico', 120, 150, { f: 's', s: 40, c: C.yel });
    blocks.forEach((b, i) => {
      const a = S.p(i, .8); if (a <= 0) return; const dim = S.beat > i ? .38 : 1;
      g.save(); g.globalAlpha = a * dim; const y = 250 + i * 270;
      T(g, b[0], 120, y, { f: 'm', w: 500, s: 22, c: C.yel, ls: 3 });
      T(g, b[1], 120, y + 62, { f: 'd', w: 800, s: 54, c: C.paper });
      P(g, b[2], 120, y + 112, { f: 't', s: 28, c: C.soft, mw: 600, lh: 38, rv: S.p(i, 1.6, .2, E.lin) });
      g.restore();
    });
  }
});

/* 4. Estrutura: base e quatro pilares */
scene({
  id: 'estrutura', enter: 'slam', bg: C.paper2,
  draw(g, S) {
    ln(g, 120, 900, 1800, 900, C.line, 2);
    const bp = S.p(0, .9, .1, E.out5);
    if (bp > 0) {
      const h = 90 * bp; fr(g, 260, 890 - h, 1400, h, 10, C.ink);
      if (bp > .6) { T(g, 'BASE · PMBOK 8 NA INOVAÇÃO', 960, 857, { f: 'd', w: 800, s: 34, c: C.paper, a: 'center', b: 'middle', al: (bp - .6) / .4 }); T(g, '2.1', 290, 857, { f: 'm', s: 22, c: C.yel, b: 'middle', al: (bp - .6) / .4 }); }
    }
    const pil = [['2.2', ['Estruturação'], C.blue, C.paper], ['2.3', ['Pessoas e', 'Cultura'], C.red, C.paper], ['2.4', ['Alinhamento', 'Estratégico'], C.yel, C.ink], ['2.5', ['Expansão'], C.green, C.paper]];
    const cx = [445, 778, 1112, 1445];
    pil.forEach((p, i) => {
      const q = S.p(1, 1.1, i * .18, E.back); if (q <= 0) return; const top = 330, bot = 800, h = (bot - top) * q;
      g.save(); rr(g, cx[i] - 125, bot - h, 250, h, 14); g.clip();
      fr(g, cx[i] - 125, bot - h, 250, bot - top, 14, p[2]);
      for (let s = 0; s < 4; s++) ln(g, cx[i] - 80 + s * 53, bot - h + 120, cx[i] - 80 + s * 53, bot, rgba(p[3] === C.ink ? C.ink : '#ffffff', .12), 3);
      T(g, p[0], cx[i], bot - h + 52, { f: 'm', w: 500, s: 22, c: p[3], a: 'center', al: .8 });
      p[1].forEach((l, k) => T(g, l, cx[i], bot - h + 110 + k * 40, { f: 't', w: 700, s: 33, c: p[3], a: 'center' }));
      g.restore();
    });
    const rp = S.p(2, .9, 0, E.bounce);
    if (S.beat >= 2) {
      const dy = (1 - rp) * -420;
      g.save(); g.translate(0, dy);
      g.beginPath(); g.moveTo(240, 250); g.lineTo(960, 120); g.lineTo(1680, 250); g.closePath(); g.fillStyle = C.ink; g.fill();
      fr(g, 240, 248, 1440, 76, 8, C.ink);
      T(g, 'INOVAÇÃO COMO MOTOR DE RESULTADOS', 960, 288, { f: 'd', w: 800, s: 34, c: C.yel, a: 'center', b: 'middle' });
      g.restore();
      const a = S.p(2, .8, .9);
      ['2.6  Gestão da mudança', '2.7  Implantação', '2.8  Indicadores'].forEach((s, i) => chip(g, s, 560 + i * 400, 970, { f: 'm', s: 22, st: C.ink, c: C.ink, a: 'center', w: 500, al: a }));
      g.globalAlpha = 1;
    }
  }
});

/* 5. PMBOK 8: o ciclo vira método */
scene({
  id: 'pmbok', enter: 'wash', bg: '#10182a', hud: '#f2f4f8',
  draw(g, S) {
    const p3 = S.p(3, 1.0, 0, E.io);
    const cx = lerp(1330, 1500, p3), cy = 540, R0 = lerp(260, 170, p3);
    const ciclo = ['Idealização', 'Planejamento', 'Construção', 'Implementação', 'Acompanhamento'];
    const foco = ['INICIAÇÃO', 'PLANEJAMENTO', 'EXECUÇÃO', 'ENCERRAMENTO', 'MONITORAMENTO'];
    const rp = S.p(0, 1.6, .1, E.io);
    g.save(); g.globalAlpha = 1 - p3 * .85;
    ring(g, cx, cy, R0, rgba('#ffffff', .25), 3, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * rp);
    if (rp > .98) { const a = S.t * .55 - Math.PI / 2; const gx = cx + Math.cos(a) * R0, gy = cy + Math.sin(a) * R0; const gr = g.createRadialGradient(gx, gy, 0, gx, gy, 40); gr.addColorStop(0, rgba(C.yel, .9)); gr.addColorStop(1, rgba(C.yel, 0)); g.fillStyle = gr; g.fillRect(gx - 40, gy - 40, 80, 80); circ(g, gx, gy, 7, C.yel); }
    ciclo.forEach((c, i) => {
      const a = -Math.PI / 2 + i * Math.PI * 2 / 5; const q = S.p(0, .6, .3 + i * .22, E.back); if (q <= 0) return;
      const x = cx + Math.cos(a) * R0, y = cy + Math.sin(a) * R0; circ(g, x, y, 15 * q, C.yel);
      const lx = cx + Math.cos(a) * (R0 + 70), ly = cy + Math.sin(a) * (R0 + 58);
      const al = Math.cos(a) > .3 ? 'left' : Math.cos(a) < -.3 ? 'right' : 'center';
      const lxx = al === 'left' ? lx - 30 : al === 'right' ? lx + 30 : lx;
      T(g, c, lxx, ly, { f: 'd', w: 800, s: 27, c: C.paper, a: al, al: q * (1 - p3) });
      if (S.beat >= 1) T(g, '→ ' + foco[i], lxx, ly + 36, { f: 'm', w: 500, s: 20, c: C.yel, a: al, ls: 2, al: S.p(1, .6, i * .18) * (1 - p3) });
    });
    T(g, 'PMBOK', cx, cy - 6, { f: 'd', w: 800, s: lerp(70, 40, p3), c: C.paper, a: 'center', al: rp });
    T(g, '8ª edição · PMI, 2025', cx, cy + 40, { f: 'm', s: 20, c: C.soft, a: 'center', al: rp * (1 - p3) });
    g.restore();
    /* coluna esquerda */
    const l0 = S.beat >= 1 ? 'agora com método.' : 'O mesmo ciclo,';
    T(g, 'O mesmo ciclo,', 120, 220, { f: 'd', w: 800, s: 58, c: C.paper, al: S.p(0, .7) * (1 - p3) });
    T(g, 'agora com método.', 120, 300, { f: 'd', w: 800, s: 58, c: C.yel, al: S.p(1, .7) * (1 - p3) });
    if (S.beat >= 2) {
      const a = S.p(2, .6) * (1 - p3);
      T(g, 'Da entrega ao valor.', 120, 420, { f: 's', s: 50, c: C.paper, al: a });
      const nums = [[6, 'princípios'], [7, 'domínios de desempenho'], [5, 'áreas de foco'], [40, 'processos: referência, não receita']];
      nums.forEach((n, i) => {
        const x = 120 + (i % 2) * 290, y = 600 + Math.floor(i / 2) * 200, q = S.p(2, 1.2, .3 + i * .15);
        T(g, count(n[0], q), x, y, { f: 'a', s: 110, c: C.yel, al: a * cl(q * 3) });
        P(g, n[1], x, y + 46, { f: 't', s: 24, c: C.soft, mw: 250, al: a * cl(q * 3) });
      });
    }
    if (S.beat >= 3) {
      const a = p3;
      T(g, 'Toda demanda nasce', 120, 220, { f: 'd', w: 800, s: 58, c: C.paper, al: a });
      T(g, 'com linha de base.', 120, 300, { f: 'd', w: 800, s: 58, c: C.yel, al: a });
      P(g, 'O retrato do problema antes da entrega, medido do mesmo jeito depois e comparado com a meta.', 120, 380, { f: 't', s: 28, c: C.soft, mw: 640, rv: S.p(3, 1.4, .3, E.lin) });
      /* gráfico ilustrativo */
      const gx = 160, gy = 900, bh = 4.6; const q = S.p(3, 1.3, .6, E.out);
      const bars = [['Linha de base', 60, C.soft], ['Depois', 25, C.mint]];
      ln(g, gx - 20, gy, gx + 760, gy, rgba('#ffffff', .3), 2);
      bars.forEach((b, i) => { const h = b[1] * bh * q; const x = gx + 60 + i * 260; fr(g, x, gy - h, 150, h, 8, b[2]); T(g, count(b[1], q) + '%', x + 75, gy - h - 16, { f: 'a', s: 46, c: C.paper, a: 'center', al: q }); T(g, b[0], x + 75, gy + 36, { f: 't', s: 22, c: C.soft, a: 'center' }); });
      const my = gy - 30 * bh; ln(g, gx, my, gx + 600, my, C.yel, 3, [10, 8]); T(g, 'meta 30%', gx + 610, my + 8, { f: 'm', w: 500, s: 20, c: C.yel, al: q });
      T(g, 'exemplo: % de faróis vermelhos que chegam sem aviso (ilustrativo)', gx - 20, gy + 80, { f: 'm', s: 17, c: C.dim });
      const cls = [['meta atingida', C.mint], ['melhoria abaixo da meta', C.soft], ['sem melhoria', C.soft]];
      cls.forEach((c, i) => { const aa = S.p(3, .5, 1.6 + i * .15); chip(g, c[0], 1000, 760 + i * 70, { s: 24, f: 'm', w: 500, bg: i === 0 ? C.mint : null, st: i === 0 ? null : rgba('#ffffff', .35), c: i === 0 ? C.ink : C.soft, al: aa }); });
    }
  }
});

/* 6. Porte, abordagem e registros */
scene({
  id: 'porte', enter: 'line', bg: C.paper,
  draw(g, S) {
    withPage(g, S, 0, 2, () => {
      T(g, 'Porte e abordagem', 120, 160, { f: 'd', w: 800, s: 60, c: C.ink, al: S.p(0, .6) });
      const x0 = 470, wk = 100, rows = [['P', 'pequena', 3, 3, C.yel, 'ajustar uma etapa de escopo · automação simples no n8n'], ['M', 'média', 6, 6, C.orange, 'reformular parte de um escopo · ferramenta com uma integração'], ['G', 'grande', 10, 12, C.red, 'criar um escopo · sistema com várias integrações']];
      for (let w = 0; w <= 12; w++) { const x = x0 + w * wk; ln(g, x, 250, x, 560, rgba(C.ink, w % 3 === 0 ? .14 : .06), 1); if (w % 3 === 0) T(g, w + ' sem', x, 238, { f: 'm', s: 18, c: C.dim, a: 'center' }); }
      rows.forEach((r, i) => {
        const y = 290 + i * 95, q = S.p(0, 1.2, .3 + i * .25, E.out); const w1 = r[2] * wk * q;
        T(g, r[0], 120, y + 36, { f: 'a', s: 54, c: C.ink }); T(g, r[1], 175, y + 22, { f: 't', w: 700, s: 26, c: C.ink }); P(g, r[5], 175, y + 52, { f: 't', s: 18, c: C.dim, mw: 270, lh: 22 });
        fr(g, x0, y + 4, w1, 50, 10, r[4]);
        if (r[3] > r[2] && q > .99) { const q2 = S.p(0, .6, 1.6); g.save(); rr(g, x0 + w1, y + 4, (r[3] - r[2]) * wk * q2, 50, 10); g.clip(); for (let s = -10; s < 40; s++) ln(g, x0 + w1 + s * 14, y + 60, x0 + w1 + s * 14 + 50, y, rgba(C.red, .7), 3); g.restore(); }
        T(g, r[2] === r[3] ? r[2] + ' semanas' : r[2] + ' a ' + r[3] + ' semanas', x0 + r[3] * wk * q + 18, y + 38, { f: 'm', w: 500, s: 22, c: C.ink, al: cl(q * 2 - 1) });
      });
      if (S.beat >= 1) {
        const cols = [['Preditiva', 'só CIEP', 'etapas fixas e critério de saída'], ['Adaptativa', 'só CIT', 'rodadas de 2 semanas testadas pelo validador'], ['Híbrida', 'CIEP + CIT', 'rodadas de CIT dentro de CIEP e marco de integração']];
        cols.forEach((c, i) => {
          const x = 120 + i * 580, y = 650, a = S.p(1, .7, i * .35);
          g.save(); g.globalAlpha *= a;
          T(g, c[0], x, y, { f: 'd', w: 800, s: 40, c: C.ink }); T(g, c[1].toUpperCase(), x, y + 40, { f: 'm', w: 500, s: 20, c: C.red, ls: 2 });
          const dy = y + 110, q = S.p(1, 1.4, .3 + i * .35, E.io);
          if (i === 0) { for (let s = 0; s < 5; s++) { fr(g, x + s * 96, dy - 18, 86 * cl(q * 5 - s), 36, 6, C.blue); } }
          if (i === 1) { for (let s = 0; s < 4; s++) { const ox = x + 50 + s * 120, qq = cl(q * 4 - s); ring(g, ox, dy, 32, C.orange, 6, -Math.PI / 2 + S.t * 2, -Math.PI / 2 + S.t * 2 + Math.PI * 1.7 * qq); T(g, '2s', ox, dy + 8, { f: 'm', s: 18, c: C.ink, a: 'center', al: qq }); } }
          if (i === 2) { fr(g, x, dy - 18, 470 * q, 36, 6, rgba(C.blue, .35)); for (let s = 0; s < 2; s++) { const ox = x + 120 + s * 140, qq = cl(q * 3 - s); ring(g, ox, dy, 30, C.orange, 6, S.t * 2, S.t * 2 + Math.PI * 1.7 * qq); } const qd = cl(q * 3 - 2); g.save(); g.translate(x + 410, dy); g.rotate(Math.PI / 4); g.scale(qd, qd); g.fillStyle = C.red; g.fillRect(-16, -16, 32, 32); g.restore(); }
          P(g, c[2], x, dy + 80, { f: 't', s: 24, c: C.dim, mw: 470 });
          g.restore();
        });
      }
    });
    withPage(g, S, 2, null, () => {
      T(g, 'Registros mínimos', 120, 160, { f: 'd', w: 800, s: 60, c: C.ink });
      /* termo */
      const x = 120, y = 230, w = 760, h = 760;
      g.save(); g.shadowColor = 'rgba(0,0,0,.12)'; g.shadowBlur = 30; g.shadowOffsetY = 12; fr(g, x, y, w, h, 14, '#ffffff'); g.restore();
      T(g, 'Termo de abertura', x + 50, y + 80, { f: 'd', w: 800, s: 38, c: C.ink }); T(g, '1 PÁGINA · ANEXO A', x + 50, y + 118, { f: 'm', w: 500, s: 18, c: C.dim, ls: 2 });
      const f = ['objetivo da batalha', 'resultado esperado', 'métrica e linha de base', 'entregáveis', 'o que fica de fora', 'critério de aceite', 'marcos', 'riscos', 'pessoas'];
      f.forEach((s, i) => { const q = S.p(2, .4, .5 + i * .14); const yy = y + 190 + i * 58; sr(g, x + 50, yy - 20, 30, 30, 6, rgba(C.ink, .35), 2); check(g, x + 65, yy - 3, 22, C.blue, 4, q); T(g, s, x + 100, yy + 4, { f: 't', s: 28, c: C.ink }); });
      const sq = S.p(2, .5, 2.0, E.back);
      if (sq > 0) { g.save(); g.translate(x + 560, y + 650); g.rotate(-.18); g.scale(2 - sq, 2 - sq); g.globalAlpha *= cl(sq * 2); sr(g, -170, -44, 340, 88, 10, C.red, 5); T(g, 'SEM TERMO,', 0, -6, { f: 'd', w: 800, s: 26, c: C.red, a: 'center' }); T(g, 'NÃO COMEÇA', 0, 26, { f: 'd', w: 800, s: 26, c: C.red, a: 'center' }); g.restore(); }
      /* status */
      const sx = 980, sy = 230, sw = 820;
      g.save(); g.shadowColor = 'rgba(0,0,0,.12)'; g.shadowBlur = 30; g.shadowOffsetY = 12; fr(g, sx, sy, sw, 520, 14, C.ink); g.restore();
      T(g, 'Status semanal', sx + 50, sy + 80, { f: 'd', w: 800, s: 38, c: C.paper }); T(g, 'NO MONDAY, ATÉ A RN · ANEXO B', sx + 50, sy + 118, { f: 'm', w: 500, s: 18, c: C.yel, ls: 2 });
      const st = [['Feito', 'termo aprovado e linha de base medida'], ['Próximo passo', 'protótipo para o validador testar'], ['Impedimento', 'acesso à base de clientes'], ['Aprendizado', 'alinhar o critério de aceite no início']];
      st.forEach((s, i) => { const k = S.k(2) - .9 - i * .7; const yy = sy + 200 + i * 78; T(g, s[0], sx + 50, yy, { f: 'm', w: 500, s: 22, c: C.yel, al: cl(k * 3) }); T(g, typed(s[1], k * 40), sx + 290, yy, { f: 't', s: 27, c: C.paper }); });
      T(g, 'exemplo ilustrativo', sx + sw - 40, sy + 490, { f: 'm', s: 16, c: C.dim, a: 'right' });
      P(g, 'Quem aprovou o termo cancela a demanda se o objetivo deixar de existir ou se o atraso passar de 50% do prazo sem recuperação.', sx, 830, { f: 't', s: 26, c: C.ink, mw: 820, rv: S.p(2, 1.4, 3.0, E.lin) });
    });
  }
});

/* 7. Estruturação: os dois processos produtivos, CIEP (preditivo) e CIT (adaptativo) */
scene({
  id: 'estruturacao', enter: 'fold', bg: C.paper2,
  draw(g, S) {
    T(g, 'Estruturação', 120, 150, { f: 'd', w: 800, s: 58, c: C.ink }); T(g, 'CIEP CONSTRÓI ESCOPOS · CIT CONSTRÓI FERRAMENTAS', 150 + TW(g, 'Estruturação', { f: 'd', w: 800, s: 58 }), 150, { f: 'm', w: 500, s: 20, c: C.dim, ls: 3 });
    const lane = (y, nm, sub, col, q) => { T(g, nm, 120, y + 62, { f: 'a', s: 76, c: col, al: q }); sub.split(' · ').forEach((l, i) => T(g, l, 122, y + 100 + i * 24, { f: 'm', w: 500, s: 17, c: C.dim, ls: 2, al: q })); };
    /* página 1: as duas trilhas */
    withPage(g, S, 0, 2, () => {
      const x0 = 400, bw = 1160;
      lane(230, 'CIEP', 'ESCOPO · PREDITIVA', C.blue, S.p(0, .5));
      const segs = [['Diagnóstico', 15, C.ink, 'termo aprovado'], ['Pesquisa', 20, C.blue, 'benchmarking e escuta'], ['Construção', 40, C.yel, 'nova versão no Hangar Academy'], ['Validação', 15, C.red, 'parecer e aprovações'], ['Repasse', 10, C.green, '3 treinamentos']];
      let acc = 0;
      segs.forEach((sg, i) => {
        const q = S.p(0, .5, .2 + i * .25, E.out), w = sg[1] / 100 * bw, x = x0 + acc / 100 * bw; acc += sg[1]; if (q <= 0) return;
        fr(g, x + 3, 230, (w - 6) * q, 84, 10, sg[2]);
        T(g, sg[1] + '%', x + 18, 292, { f: 'a', s: 48, c: sg[2] === C.yel ? C.ink : C.paper, al: cl(q * 2 - 1) });
        T(g, sg[0], x + 6, 350, { f: 't', w: 700, s: 24, c: C.ink, al: q });
        P(g, sg[3], x + 6, 378, { f: 't', s: 19, c: C.dim, mw: Math.max(125, w - 20), lh: 23, al: q });
      });
      const aq = S.p(0, .6, 1.6);
      arrow(g, 1572, 272, 1622, 272, rgba(C.ink, aq), 3, 14);
      P(g, 'acompanha os 2 primeiros projetos', 1636, 258, { f: 't', w: 700, s: 20, c: C.ink, mw: 190, lh: 24, al: aq });
      /* CIT */
      if (S.beat >= 1) {
        const lq = S.p(1, .5);
        lane(540, 'CIT', 'FERRAMENTA · ADAPTATIVA', C.orange, lq);
        const wk = bw / 6, y = 560;
        const cs = [['Diagnóstico', 0, 1, C.ink, 'problema, lista de funcionalidades, dados e acessos'], ['Rodada 1', 1, 3, C.orange, 'versão testada pelo validador em caso real'], ['Rodada 2', 3, 5, C.orange, 'pedido novo entra na lista, se couber no termo'], ['Entrega', 5, 6, C.green, 'aceite, dono, manual e repasse']];
        cs.forEach((c, i) => {
          const q = S.p(1, .5, .3 + i * .35, E.out); if (q <= 0) return;
          const x = x0 + c[1] * wk, w = (c[2] - c[1]) * wk;
          fr(g, x + 3, y, (w - 6) * q, 84, 10, c[3]);
          const tq = cl(q * 2 - 1);
          if (c[3] === C.orange) {
            const ox = x + 52, oy = y + 42, sp = S.t * 2.2 + i;
            ring(g, ox, oy, 24, rgba(C.paper, .95 * tq), 5, sp, sp + Math.PI * 1.6);
            const ea = sp + Math.PI * 1.6; g.save(); g.translate(ox + Math.cos(ea) * 24, oy + Math.sin(ea) * 24); g.rotate(ea + Math.PI / 2); g.beginPath(); g.moveTo(9, 0); g.lineTo(-6, -8); g.lineTo(-6, 8); g.closePath(); g.fillStyle = rgba(C.paper, .95 * tq); g.fill(); g.restore();
            T(g, '2 sem', x + 92, y + 52, { f: 'a', s: 36, c: C.paper, al: tq });
            /* laço de retorno: o que o validador pede volta para a lista */
            const lx0 = x + w - 30, lx1 = x + 30, ly = y - 8, lp = S.p(1, .8, .6 + i * .35, E.io);
            if (lp > 0) { g.save(); g.globalAlpha *= lp; g.beginPath(); g.moveTo(lx0, ly); g.bezierCurveTo(lx0, ly - 52, lx1, ly - 52, lx1, ly); g.strokeStyle = C.orange; g.lineWidth = 3; g.setLineDash([8, 7]); g.stroke(); g.setLineDash([]); g.beginPath(); g.moveTo(lx1, ly + 2); g.lineTo(lx1 - 8, ly - 12); g.lineTo(lx1 + 8, ly - 12); g.closePath(); g.fillStyle = C.orange; g.fill(); T(g, 'validador testa', (lx0 + lx1) / 2, ly - 46, { f: 'm', w: 500, s: 15, c: C.orange, a: 'center' }); g.restore(); }
          } else T(g, c[2] - c[1] + ' sem', x + 16, y + 52, { f: 'a', s: 30, c: C.paper, al: tq });
          T(g, c[0], x + 6, y + 120, { f: 't', w: 700, s: 24, c: C.ink, al: q });
          P(g, c[4], x + 6, y + 148, { f: 't', s: 19, c: C.dim, mw: Math.max(150, w - 24), lh: 23, al: q });
        });
        const aq2 = S.p(1, .6, 1.9);
        arrow(g, 1572, 602, 1622, 602, rgba(C.ink, aq2), 3, 14);
        P(g, 'operação: manter, melhorar ou desativar', 1636, 588, { f: 't', w: 700, s: 20, c: C.ink, mw: 190, lh: 24, al: aq2 });
        T(g, 'EX.: DEMANDA MÉDIA', 122, 706, { f: 'm', s: 14, c: C.orange, ls: 1, al: aq2 }); T(g, '6 SEMANAS', 122, 726, { f: 'm', s: 14, c: C.orange, ls: 1, al: aq2 });
        /* rodadas por porte e critério de pronto */
        const rq = S.p(1, .6, 2.3);
        g.save(); g.globalAlpha *= rq;
        T(g, 'RODADAS POR PORTE', 120, 852, { f: 'm', w: 500, s: 17, c: C.dim, ls: 2 });
        [['pequena · 1', C.yel], ['média · 2', C.orange], ['grande · 4', C.red]].forEach((c, i) => chip(g, c[0], 400 + i * 200, 846, { s: 22, bg: c[1], c: c[1] === C.yel ? C.ink : C.paper, w: 700 }));
        T(g, 'PRONTO SÓ QUANDO', 120, 942, { f: 'm', w: 500, s: 17, c: C.dim, ls: 2 });
        const dn = ['roda com dados reais', 'avisa falhas no Slack', 'está em contas da Produtiva', 'tem manual atualizado'];
        let dx = 400; dn.forEach((d, i) => { const q = S.p(1, .4, 2.6 + i * .2); check(g, dx + 14, 936, 24, C.green, 5, q); T(g, d, dx + 36, 944, { f: 't', w: 600, s: 23, c: C.ink }); dx += TW(g, d, { f: 't', w: 600, s: 23 }) + 80; });
        g.restore();
      }
    });
    /* página 2: como se mede */
    withPage(g, S, 2, 3, () => {
      T(g, 'Como se mede', 120, 250, { f: 'd', w: 800, s: 40, c: C.ink });
      /* CIEP: aderência */
      lane(300, 'CIEP', 'ADERÊNCIA AO ESCOPO', C.blue, 1);
      const cx = 330, cy = 830, r0 = 200, v = .64 * S.p(2, 1.8, .3, E.el);
      g.lineCap = 'butt';
      ring(g, cx, cy, r0, rgba(C.red, .85), 34, Math.PI, Math.PI + Math.PI * .7);
      ring(g, cx, cy, r0, rgba(C.green, .85), 34, Math.PI + Math.PI * .7, Math.PI * 2);
      [0, 70, 100].forEach(t => { const a = Math.PI + Math.PI * t / 100; T(g, t + '%', cx + Math.cos(a) * (r0 + 42), cy + Math.sin(a) * (r0 + 42) + 7, { f: 'm', s: 17, c: C.dim, a: 'center' }); });
      const na = Math.PI + Math.PI * v; g.save(); g.lineCap = 'round'; ln(g, cx, cy, cx + Math.cos(na) * 95, cy + Math.sin(na) * 95, C.ink, 7); g.restore(); circ(g, cx, cy, 13, C.ink);
      T(g, Math.round(v * 100) + '%', cx, cy - 112, { f: 'a', s: 54, c: C.ink, a: 'center' });
      T(g, 'aderência média (ilustrativo)', cx, cy + 44, { f: 'm', s: 15, c: C.dim, a: 'center' });
      P(g, '(aplicados + adaptados) ÷ (total − não contratados)', 120, 470, { f: 'm', w: 500, s: 21, c: C.blue, mw: 760, rv: S.p(2, 1, .4, E.lin) });
      T(g, 'abaixo de 70% por 2 batalhas:', 580, 600, { f: 't', w: 700, s: 21, c: C.ink, al: S.p(2, .5, 1.2) });
      [['escopo → reformulação', C.red], ['capacitação → treinamento', C.blue], ['cliente ou prazo → Comercial', C.green]].forEach((r, i) => chip(g, r[0], 580, 650 + i * 64, { s: 20, bg: r[1], c: C.paper2, w: 700, al: S.p(2, .5, 1.4 + i * .25) }));
      ln(g, 960, 300, 960, 900, rgba(C.ink, .15), 2);
      /* CIT: horas e uso */
      const X0 = 1020;
      g.save(); g.translate(X0 - 120, 0); lane(300, 'CIT', 'FERRAMENTA EM OPERAÇÃO', C.orange, 1); g.restore();
      P(g, 'horas economizadas após 2 semanas de uso, contra a linha de base; depois, uso e falhas todo mês', X0, 470, { f: 't', s: 22, c: C.ink, mw: 780, rv: S.p(2, 1, .4, E.lin) });
      T(g, 'EXECUÇÕES POR MÊS (ILUSTRATIVO)', X0, 580, { f: 'm', w: 500, s: 15, c: C.dim, ls: 2 });
      const us = [38, 46, 44, 15, 0, 0, 0], by = 880, bh = 5.4, bq = S.p(2, 1.2, .9, E.out);
      ln(g, X0, by, X0 + 480, by, rgba(C.ink, .3), 2);
      us.forEach((u, i) => { const h = u * bh * cl(bq * 1.4 - i * .06); const x = X0 + 12 + i * 66; if (u > 0) fr(g, x, by - h, 48, h, 6, i < 3 ? C.orange : rgba(C.orange, .45)); else fr(g, x, by - 4, 48, 4, 2, rgba(C.red, .6 * bq)); T(g, 'm' + (i + 1), x + 24, by + 26, { f: 'm', s: 15, c: C.dim, a: 'center' }); });
      const zq = S.p(2, .6, 2.0);
      g.save(); g.globalAlpha *= zq; sr(g, X0 + 4 + 4 * 66, by - 120, 3 * 66 + 4, 110, 10, C.red, 3, [8, 6]); T(g, '3 meses sem uso', X0 + 6 + 5.5 * 66, by - 132, { f: 'm', w: 500, s: 16, c: C.red, a: 'center' }); g.restore();
      T(g, 'NA RETROSPECTIVA', 1560, 600, { f: 'm', w: 500, s: 15, c: C.dim, ls: 2, al: S.p(2, .5, 2.2) });
      [['manter', C.green], ['melhorar', C.blue], ['desativar', C.red]].forEach((r, i) => chip(g, r[0], 1560, 650 + i * 64, { s: 22, bg: i === 2 ? r[1] : null, st: i === 2 ? null : r[1], c: i === 2 ? C.paper2 : r[1], w: 700, al: S.p(2, .5, 2.4 + i * .2) }));
      P(g, 'melhorar vira demanda pequena no funil', 1560, 860, { f: 't', s: 18, c: C.dim, mw: 250, lh: 22, al: S.p(2, .5, 3.0) });
    });
    /* página 3: como chega a quem usa */
    withPage(g, S, 3, null, () => {
      T(g, 'Como chega a quem usa', 120, 250, { f: 'd', w: 800, s: 40, c: C.ink });
      T(g, 'CIEP · TODA NOVA VERSÃO EM TRÊS TREINAMENTOS', 120, 320, { f: 'm', w: 500, s: 18, c: C.blue, ls: 2 });
      const tr = [['Comercial', '60 min', 'presencial e gravado · semana anterior ao lançamento'], ['Gerentes', '60 min', 'online e obrigatório · semana do lançamento'], ['Consultores', '90 min', 'prático e obrigatório · antes do 1º projeto vendido']];
      const lq = S.p(3, 1.2, .2, E.io); ln(g, 200, 440, 200 + 1300 * lq, 440, C.ink, 4);
      tr.forEach((t, i) => {
        const x = 200 + i * 560, q = S.p(3, .6, .3 + i * .3, E.back); if (q <= 0) return;
        circ(g, x, 440, 20 * q, [C.red, C.blue, C.green][i]);
        T(g, t[1], x - 20, 400, { f: 'a', s: 40, c: [C.red, C.blue, C.green][i], al: cl(q) });
        T(g, t[0], x - 20, 515, { f: 'd', w: 800, s: 32, c: C.ink, al: cl(q) });
        P(g, t[2], x - 20, 555, { f: 't', s: 21, c: C.dim, mw: 440, lh: 26, al: cl(q) });
      });
      const cq = S.p(3, .6, 1.4);
      g.save(); g.globalAlpha *= cq; g.translate(0, (1 - cq) * 30);
      T(g, 'CIT · TODA FERRAMENTA EM UM REPASSE PARA QUEM VAI USAR', 120, 690, { f: 'm', w: 500, s: 18, c: C.orange, ls: 2 });
      fr(g, 120, 720, 760, 150, 16, C.ink);
      T(g, '30 min', 160, 800, { f: 'a', s: 60, c: C.orange });
      T(g, 'CS, Comercial ou gerentes', 360, 780, { f: 'd', w: 800, s: 24, c: C.paper });
      P(g, 'online e gravado · demonstração em caso real · antes do anúncio no Slack', 360, 818, { f: 't', s: 20, c: C.soft, mw: 480, lh: 25 });
      g.restore();
      T(g, 'NA ENTREGA, SEMPRE', 980, 750, { f: 'm', w: 500, s: 17, c: C.dim, ls: 2, al: cq });
      ['dono da manutenção na matriz · 1 ponto', 'manual de uso', 'critério de desativação'].forEach((d, i) => { const q = S.p(3, .4, 1.8 + i * .25); const yy = 800 + i * 52; sr(g, 980, yy - 18, 30, 30, 6, rgba(C.ink, .35 * cq), 2); check(g, 995, yy - 2, 22, C.orange, 4, q); T(g, d, 1030, yy + 6, { f: 't', w: 600, s: 24, c: C.ink, al: cq }); });
      chip(g, 'preparo médio abaixo de 3,5  →  sessão extra de dúvidas', 960, 1000, { s: 24, bg: C.yel, c: C.ink, a: 'center', w: 600, al: S.p(3, .6, 2.6) });
    });
  }
});

/* 8. Pessoas e Cultura */
scene({
  id: 'pessoas', enter: 'iris', bg: C.green, hud: '#f2f4f8',
  draw(g, S) {
    withPage(g, S, 0, 1, () => {
      T(g, 'Júnior, Pleno e Sênior', 120, 150, { f: 'd', w: 800, s: 56, c: C.paper });
      T(g, 'SEM ALTERAR A AVALIAÇÃO DE DESEMPENHO', 120, 195, { f: 'm', w: 500, s: 20, c: C.mint, ls: 3 });
      const cx = 520, cy = 600, r0 = 270; const crit = ['Tempo no subnúcleo', 'Qualidade das entregas', 'Prazo', 'Autonomia e liderança', 'Resultado gerado', 'Contribuição para a equipe'];
      const val = [3, 2, 3, 2, 2, 3]; const q = S.p(0, 1.6, .6, E.el);
      for (let l = 1; l <= 3; l++) { g.beginPath(); for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + i * Math.PI / 3; const x = cx + Math.cos(a) * r0 * l / 3, y = cy + Math.sin(a) * r0 * l / 3; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); g.strokeStyle = rgba('#ffffff', .18); g.lineWidth = 2; g.stroke(); }
      crit.forEach((c, i) => { const a = -Math.PI / 2 + i * Math.PI / 3; ln(g, cx, cy, cx + Math.cos(a) * r0, cy + Math.sin(a) * r0, rgba('#ffffff', .18), 2); const lx = cx + Math.cos(a) * (r0 + 30), ly = cy + Math.sin(a) * (r0 + 30); const al = Math.abs(Math.cos(a)) < .2 ? 'center' : Math.cos(a) > 0 ? 'left' : 'right'; P(g, c, al === 'right' ? lx : al === 'center' ? lx : lx, ly + (Math.sin(a) < -.5 ? -18 : Math.sin(a) > .5 ? 26 : 0), { f: 't', w: 500, s: 22, c: C.soft, mw: 200, lh: 26, a: al }); });
      g.beginPath(); val.forEach((v, i) => { const a = -Math.PI / 2 + i * Math.PI / 3; const rv = r0 * lerp(1, v, q) / 3; const x = cx + Math.cos(a) * rv, y = cy + Math.sin(a) * rv; i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath();
      g.fillStyle = rgba(C.yel, .35); g.fill(); g.strokeStyle = C.yel; g.lineWidth = 4; g.stroke();
      T(g, 'consultor de exemplo (ilustrativo)', cx, 1000, { f: 'm', s: 18, c: C.soft, a: 'center' });
      /* escala */
      const sx = 1060, sw = 740, sy = 430, u = sw / 12;
      const zones = [[6, 11, 'Júnior', rgba('#ffffff', .25)], [11, 15, 'Pleno', C.mint], [15, 18, 'Sênior', C.yel]];
      zones.forEach((z, i) => { const zq = S.p(0, .6, .2 + i * .2); fr(g, sx + (z[0] - 6) * u + 2, sy, ((z[1] - z[0]) * u - 4) * zq, 46, 8, z[3]); T(g, z[2], sx + (z[0] - 6) * u + 8, sy - 18, { f: 't', w: 700, s: 26, c: C.paper, al: zq }); });
      [6, 11, 15, 18].forEach(v => T(g, String(v), sx + (v - 6) * u, sy + 100, { f: 'm', s: 20, c: C.soft, a: 'center', al: Math.abs(v - (6 + 9 * q)) < .8 ? 0 : 1 }));
      const sc = 6 + 9 * q; const mx = sx + (sc - 6) * u;
      g.beginPath(); g.moveTo(mx, sy + 52); g.lineTo(mx - 12, sy + 72); g.lineTo(mx + 12, sy + 72); g.closePath(); g.fillStyle = C.paper; g.fill();
      T(g, Math.round(sc) + ' pontos', mx, sy + 150, { f: 'a', s: 40, c: C.yel, a: 'center', al: q });
      const roles = [['Pleno', '11+ pontos · lidera demandas pequenas e médias'], ['Sênior', '15+ pontos · lidera qualquer porte, aprova termos pequenos em rodízio e é mentor']];
      roles.forEach((r, i) => { const a = S.p(0, .6, 1.4 + i * .3); T(g, r[0], sx, 660 + i * 110, { f: 'd', w: 800, s: 32, c: i ? C.yel : C.mint, al: a }); P(g, r[1], sx, 698 + i * 110, { f: 't', s: 24, c: C.soft, mw: 740, al: a }); });
      const la = S.p(0, .6, 2.2); fr(g, sx, 890, 740, 80, 14, rgba('#000000', .25 * la)); T(g, '🔒', sx + 24, 942, { f: 't', s: 30, al: la }); T(g, 'rubrica pública · pontuação e nível privados', sx + 76, 941, { f: 't', w: 500, s: 26, c: C.paper, al: la });
    });
    withPage(g, S, 1, 2, () => {
      T(g, 'Onboarding com mentor', 120, 150, { f: 'd', w: 800, s: 56, c: C.paper });
      T(g, '4 SEMANAS · MENTOR PLENO OU SÊNIOR · 1 PONTO DE CARGA', 120, 195, { f: 'm', w: 500, s: 20, c: C.mint, ls: 3 });
      const nodes = [['Semana 1', 'apresentação da área, do método e das ferramentas'], ['Semana 2', 'tarefa guiada com o mentor'], ['Semana 3', 'tarefa real acompanhada'], ['Semana 4', 'entrega com autonomia']];
      const x0 = 240, x1 = 1680, y = 520; const lp = S.p(1, 1.2, .2, E.io);
      g.beginPath(); for (let i = 0; i <= 60; i++) { const f = i / 60 * lp; const x = lerp(x0, x1, f), yy = y + Math.sin(f * Math.PI * 3) * 40; i ? g.lineTo(x, yy) : g.moveTo(x, yy); } g.strokeStyle = rgba('#ffffff', .35); g.lineWidth = 4; g.setLineDash([2, 12]); g.lineCap = 'round'; g.stroke(); g.setLineDash([]);
      nodes.forEach((n, i) => { const f = i / 3, x = lerp(x0, x1, f), yy = y + Math.sin(f * Math.PI * 3) * 40, q = S.p(1, .5, .4 + i * .3, E.back); circ(g, x, yy, 18 * q, C.paper); T(g, n[0], x, yy - 50, { f: 'd', w: 800, s: 28, c: C.paper, a: 'center', al: cl(q) }); P(g, n[1], x, yy + 70, { f: 't', s: 24, c: C.soft, mw: 330, a: 'center', al: cl(q) }); });
      if (S.beat >= 1) { const loop = ((S.k(1) - 1.4) / 7) % 1; if (S.k(1) > 1.4) { const f = Math.max(0, loop), f2 = Math.max(0, loop - .045); const px = lerp(x0, x1, f), py = y + Math.sin(f * Math.PI * 3) * 40; const mx = lerp(x0, x1, f2), my = y + Math.sin(f2 * Math.PI * 3) * 40; ln(g, px, py, mx, my, rgba(C.mint, .7), 2); circ(g, mx, my, 10, C.mint); circ(g, px, py, 12, C.yel); } }
      chip(g, 'novo consultor', 120, 880, { s: 22, bg: C.yel, c: C.ink, w: 600 }); chip(g, 'mentor', 340, 880, { s: 22, bg: C.mint, c: C.ink, w: 600 });
      const a = S.p(1, .6, 1.8);
      P(g, 'Em 30 e 60 dias: sabe o que fazer? sabe como fazer? sente segurança? Meta: média 4 de 5.', 120, 970, { f: 't', w: 500, s: 30, c: C.paper, mw: 1700, al: a });
    });
    withPage(g, S, 2, null, () => {
      T(g, 'A cultura muda em três movimentos', 120, 150, { f: 'd', w: 800, s: 56, c: C.paper });
      const cols = [['Propósito visível', 'cada entrega mostra o resultado que gerou, não só o que foi entregue', C.yel], ['Reconhecimento', 'toda entrega no Slack, com autor e resultado, e as principais na RN', C.mint], ['Aprender com o erro', 'atraso avisado recebe apoio; retrospectiva de 70 minutos sem culpados', C.pink]];
      cols.forEach((c, i) => { const x = 120 + i * 580, q = S.p(2, .7, .2 + i * .25, E.out); g.save(); g.globalAlpha *= q; g.translate(0, (1 - q) * 40); fr(g, x, 280, 520, 6, 3, c[2]); T(g, c[0], x, 360, { f: 'd', w: 800, s: 36, c: C.paper }); P(g, c[1], x, 420, { f: 't', s: 28, c: C.soft, mw: 500, lh: 38 }); g.restore(); });
      const a = S.p(2, .6, 1.4);
      ['manter', 'melhorar', 'parar'].forEach((s, i) => chip(g, s, 120 + i * 230, 760, { s: 30, bg: i === 2 ? C.pink : i === 1 ? C.mint : C.yel, c: C.ink, w: 700, al: a }));
      P(g, 'Antes de cada retrospectiva, um pulso anônimo mede o engajamento e os elementos do ADKAR. O primeiro, em janeiro, é a linha de base.', 120, 870, { f: 't', s: 28, c: C.soft, mw: 1500, rv: S.p(2, 1.4, 1.8, E.lin) });
    });
  }
});

/* 9. Registro por áudio no Monday */
scene({
  id: 'audio', enter: 'glitch', bg: '#0c0d0f', hud: '#f2f4f8',
  draw(g, S) {
    T(g, 'Registro do SDR e do closer, por áudio', 120, 150, { f: 'd', w: 800, s: 50, c: C.paper });
    T(g, 'EXEMPLO FICTÍCIO · MVP 3', 120, 192, { f: 'm', w: 500, s: 18, c: C.dim, ls: 3 });
    const k0 = S.k(0), talking = S.beat === 0 && k0 > .6 && k0 < 9.5;
    const mx = 220, my = 330;
    for (let r = 0; r < 3; r++) { const ph = ((S.t * .9 + r / 3) % 1); if (talking) ring(g, mx, my, 60 + ph * 80, rgba(C.red, .5 * (1 - ph)), 3); }
    circ(g, mx, my, 58, S.beat === 0 ? C.red : '#2a2c33');
    fr(g, mx - 14, my - 34, 28, 48, 14, C.paper); ln(g, mx - 26, my + 2, mx - 26, my + 4, C.paper, 4); g.beginPath(); g.arc(mx, my + 2, 26, 0, Math.PI); g.strokeStyle = C.paper; g.lineWidth = 4; g.stroke(); ln(g, mx, my + 28, mx, my + 42, C.paper, 4);
    for (let i = 0; i < 44; i++) { const x = 320 + i * 12; const amp = talking ? (.25 + .75 * Math.abs(n1(S.t * 9 + i * .7, i))) * (0.5 + .5 * Math.abs(Math.sin(S.t * 3 + i * .2))) : .06; const h = 8 + amp * 90; fr(g, x, my - h / 2, 6, h, 3, talking ? C.paper : '#3a3d45'); }
    const tr = '“Falei agora com a dona de uma padaria em Mossoró. Ofertei Planejamento Financeiro e Custeio e Precificação. Ela fechou o financeiro; o custeio ficou para depois por causa do preço. Foi tudo online.”';
    const nch = S.beat === 0 ? (k0 - .8) * 26 : 1e9;
    fr(g, 120, 430, 760, 470, 18, '#17181b');
    T(g, 'TRANSCRIÇÃO', 160, 480, { f: 'm', w: 500, s: 18, c: C.dim, ls: 3 });
    P(g, typed(tr, nch), 160, 540, { f: 's', s: 34, c: C.paper, mw: 680, lh: 46 });
    /* cartão Monday */
    const cx = 1000, cy = 260, cw = 800;
    fr(g, cx, cy, cw, 640, 18, '#f6f7fb');
    fr(g, cx, cy, cw, 70, 18, '#ffffff'); fr(g, cx, cy + 50, cw, 20, 0, '#ffffff');
    circ(g, cx + 40, cy + 35, 9, C.red); circ(g, cx + 64, cy + 35, 9, C.yel); circ(g, cx + 88, cy + 35, 9, C.mint);
    T(g, 'Monday · Comercial', cx + 120, cy + 43, { f: 't', w: 700, s: 24, c: '#323338' });
    T(g, 'Padaria (exemplo)', cx + 40, cy + 125, { f: 't', w: 700, s: 30, c: '#323338' });
    const rows = [['Escopos ofertados', [['Planejamento Financeiro', '#579bfc'], ['Custeio e Precificação', '#579bfc']]], ['Resultado por escopo', [['Ganho', '#00c875'], ['Perdido', '#e2445c']]], ['Motivo da perda', [['Preço', '#fdab3d']]], ['Demanda não atendida', [['nenhuma', '#c4c4c4']]], ['Formato', [['Online', '#a25ddc']]], ['Cidade / UF', [['Mossoró / RN', '#037f4c']]]];
    rows.forEach((r, i) => {
      const y = cy + 185 + i * 68; ln(g, cx + 30, y + 34, cx + cw - 30, y + 34, '#e6e9ef', 1);
      T(g, r[0], cx + 40, y + 8, { f: 't', w: 500, s: 22, c: '#676879', b: 'middle' });
      const fq = S.p(1, .35, .8 + i * .35, E.back);
      if (fq <= 0) { const sh = .5 + .5 * Math.sin(S.t * 4 - i); fr(g, cx + 300, y - 8, 380, 32, 8, mixc('#e6e9ef', '#d0d4e4', sh)); }
      else { let xx = cx + 300; r[1].forEach(([s, c]) => { g.save(); g.translate(xx, y + 8); g.scale(fq, fq); const w = chip(g, s, 0, 0, { s: 17, bg: c, c: '#ffffff', r: 6, w: 600 }); g.restore(); xx += w + 10; }); }
    });
    /* centelhas da IA */
    if (S.beat >= 1) {
      const k = S.k(1);
      for (let i = 0; i < 26; i++) { const f = ((k * .6 + i / 26) % 1); if (k > 3.2) break; const x = lerp(880, 1000, f) + Math.sin(f * 9 + i) * 10, y = lerp(660, 420, f) - Math.sin(f * Math.PI) * 140; circ(g, x, y, 3 + 3 * Math.sin(f * Math.PI), rgba(C.yel, .9 * Math.sin(f * Math.PI))); }
      chip(g, '✦ IA preenche', 940, 395, { s: 22, bg: C.yel, c: C.ink, a: 'center', w: 700, al: S.p(1, .4) * (1 - S.p(1, .4, 3.4)) });
      const bq = S.p(1, .5, 3.0, E.back); const sent = S.k(1) > 3.8;
      g.save(); g.translate(cx + cw - 40, cy + 610); g.scale(bq, bq);
      chip(g, sent ? '✓ Enviado ao Monday' : 'Conferir e enviar', 0, 0, { s: 24, bg: sent ? '#00c875' : '#0073ea', c: '#ffffff', a: 'right', r: 8, w: 700 }); g.restore();
    }
    if (S.beat >= 2) {
      const q = S.p(2, 1.6, .2, E.io), a = S.p(2, .5);
      T(g, 'Hoje: nenhum registro de oferta, venda ou perda.', 120, 958, { f: 't', w: 500, s: 26, c: C.soft, al: a });
      fr(g, 1000, 930, 800, 40, 20, '#24262d'); fr(g, 1000, 930, 800 * .9 * q, 40, 20, C.mint);
      T(g, count(90, q) + '%', 1000 + 800 * .9 * q - 14, 958, { f: 'a', s: 30, c: C.ink, a: 'right', al: cl(q * 3) });
      T(g, 'META: NEGÓCIOS COMPLETOS A PARTIR DE FEVEREIRO', 1000, 1002, { f: 'm', w: 500, s: 17, c: C.mint, ls: 2, al: a });
    }
  }
});
