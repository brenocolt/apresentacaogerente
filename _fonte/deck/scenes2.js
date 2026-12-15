/* ===== Cenas 10 a 18 ===== */

/* 10. Repasse do Comercial e Funil de Inovação */
scene({
  id: 'funil', enter: 'pixel', bg: C.paper,
  draw(g, S) {
    withPage(g, S, 0, 1, () => {
      T(g, 'Qual escopo atacar na batalha?', 120, 150, { f: 'd', w: 800, s: 54, c: C.ink });
      T(g, 'REPASSE DO COMERCIAL · 60 MIN · 2ª SEMANA DE CADA BATALHA', 120, 192, { f: 'm', w: 500, s: 18, c: C.dim, ls: 3 });
      const crit = [['impacto comercial', C.blue], ['evidência', C.red], ['ligação com a batalha', C.yel], ['esforço', C.green]];
      let lx = 120; crit.forEach(c => { circ(g, lx + 10, 262, 10, c[1]); T(g, c[0], lx + 30, 270, { f: 't', w: 500, s: 24, c: C.ink }); lx += TW(g, c[0], { s: 24, w: 500 }) + 80; });
      const sc = [['Escopo A', [3, 3, 2, 2]], ['Escopo B', [2, 2, 3, 1]], ['Escopo C', [1, 2, 1, 2]]];
      const x0 = 420, u = 105;
      sc.forEach((s, i) => {
        const y = 340 + i * 150; T(g, s[0], 120, y + 52, { f: 'd', w: 800, s: 38, c: C.ink });
        let acc = 0; s[1].forEach((v, j) => { const q = S.p(0, .45, .3 + i * .5 + j * .12, E.out); fr(g, x0 + acc * u + 2, y, (v * u - 4) * q, 76, 8, crit[j][1]); if (q > .8) T(g, String(v), x0 + acc * u + v * u / 2, y + 52, { f: 'a', s: 36, c: j === 2 ? C.ink : C.paper, a: 'center' }); acc += v; });
        const tot = s[1].reduce((a, b) => a + b, 0), q = S.p(0, .4, .3 + i * .5 + .6); const pass = tot >= 8;
        T(g, tot + '/12', x0 + 12 * u + 40, y + 54, { f: 'a', s: 50, c: pass ? C.ink : C.red, al: q });
        if (q > .5) { if (pass) { circ(g, x0 + 12 * u + 200, y + 38, 26, C.ink); check(g, x0 + 12 * u + 200, y + 40, 24, C.yel, 5, S.p(0, .4, .3 + i * .5 + .8)); } else { const qq = S.p(0, .3, .3 + i * .5 + .8); ln(g, x0 + 12 * u + 182, y + 20, x0 + 12 * u + 182 + 36 * qq, y + 20 + 36 * qq, C.red, 6); ln(g, x0 + 12 * u + 218, y + 20, x0 + 12 * u + 218 - 36 * qq, y + 20 + 36 * qq, C.red, 6); } }
      });
      const tx = x0 + 8 * u, ta = S.p(0, .6, 2.2);
      ln(g, tx, 310, tx, 790, rgba(C.ink, ta), 3, [10, 8]); chip(g, 'entra com 8 de 12', tx, 300, { s: 22, bg: C.ink, c: C.paper, a: 'center', w: 600, al: ta });
      T(g, 'exemplo ilustrativo', x0 + 12 * u, 830, { f: 'm', s: 16, c: C.dim, a: 'right' });
      P(g, 'O Comercial influencia. A Inovação decide.', 960, 950, { f: 's', s: 52, c: C.ink, a: 'center', mw: 1600, rv: S.p(0, 1.2, 2.6, E.lin) });
    });
    withPage(g, S, 1, null, () => {
      T(g, 'Funil de Inovação', 120, 150, { f: 'd', w: 800, s: 54, c: C.ink });
      const fx = 960, top = 250, bot = 760, wt = 720, wb = 180;
      const half = y => lerp(wt, wb, cl((y - top) / (bot - top))) / 2;
      g.beginPath(); g.moveTo(fx - wt / 2, top); g.lineTo(fx - wb / 2, bot); g.lineTo(fx + wb / 2, bot); g.lineTo(fx + wt / 2, top); g.strokeStyle = C.ink; g.lineWidth = 4; g.stroke();
      const gates = [[360, 'ligada a um objetivo?'], [480, 'tem evidência?'], [600, 'há gente e prazo na matriz?']];
      gates.forEach((gt, i) => { const a = S.p(1, .5, .3 + i * .2); ln(g, fx - half(gt[0]), gt[0], fx + half(gt[0]), gt[0], rgba(C.ink, .35 * a), 2, [6, 6]); T(g, (i + 1) + '. ' + gt[1], fx + half(gt[0]) + 24, gt[0] + 8, { f: 't', w: 500, s: 24, c: C.ink, al: a }); });
      T(g, 'banco de ideias · Comercial · aderência · CS · gerentes', fx, top - 30, { f: 'm', s: 20, c: C.dim, a: 'center' });
      const dest = [[300, 420, 'Operações', 'melhoria interna', C.blue], [300, 620, 'Banco de ideias', 'volta na oficina seguinte', C.green], [1620, 860, 'Volta a quem propôs', 'ideia sem evidência', C.red], [300, 860, 'Exploratória', '1 pequena por batalha', C.orange]];
      /* partículas */
      if (S.k(1) > .8) {
        const tt = S.k(1) - .8, per = 6, n = 34;
        for (let i = 0; i < n; i++) {
          const ph = (tt / per + i / n) % 1; if (tt < (i / n) * per && tt < per) { /* ainda não nasceu */ }
          const fate = R(i, 11); const gi = fate < .25 ? 0 : fate < .45 ? 1 : fate < .6 ? 2 : 3; /* 3 = passa */
          const exitY = gi < 3 ? gates[gi][0] : bot; const sx = fx + (R(i, 12) - .5) * wt * .8;
          let x, y, c = C.ink;
          const fallT = .55 * (gi < 3 ? (exitY - top) / (bot - top) : 1);
          if (ph < fallT) { const f = ph / fallT; y = lerp(top - 20, exitY, f); x = lerp(sx, fx + (R(i, 13) - .5) * 2 * half(y) * .7, f); }
          else {
            const f = E.io(cl((ph - fallT) / .3));
            let tx, ty;
            if (gi === 3) { tx = fx; ty = 870; c = C.yel; } else if (gi === 0) { const d = R(i, 14) < .7 ? dest[0] : dest[3]; tx = d[0]; ty = d[1]; c = d[4]; } else if (gi === 1) { tx = dest[2][0]; ty = dest[2][1]; c = C.red; } else { tx = dest[1][0]; ty = dest[1][1]; c = C.green; }
            const x0 = gi === 3 ? fx : fx + (R(i, 13) - .5) * 2 * half(exitY) * .7; x = lerp(x0, tx, f); y = lerp(exitY, ty, f) - Math.sin(f * Math.PI) * 60;
            if (ph > fallT + .3) continue;
          }
          circ(g, x, y, 9, c);
        }
      }
      dest.forEach((d, i) => { const a = S.p(1, .5, .8 + i * .15); g.save(); g.globalAlpha *= a; fr(g, d[0] - 150, d[1] - 50, 300, 100, 14, mixc(C.paper, d[4], .12)); sr(g, d[0] - 150, d[1] - 50, 300, 100, 14, d[4], 2); T(g, d[2], d[0], d[1] - 4, { f: 't', w: 700, s: 26, c: C.ink, a: 'center' }); T(g, d[3], d[0], d[1] + 28, { f: 't', s: 19, c: C.dim, a: 'center' }); g.restore(); });
      fr(g, fx - 170, 820, 340, 100, 14, C.ink); T(g, 'Demanda da batalha', fx, 878, { f: 't', w: 700, s: 28, c: C.yel, a: 'center' });
      if (S.beat >= 2) {
        const q = S.p(2, 2.2, .2, E.io), cx = 1700, cy = 330, r0 = 92;
        circ(g, cx, cy, r0 + 26, C.paper2); sr(g, cx - r0 - 26, cy - r0 - 26, 2 * r0 + 52, 2 * r0 + 52, r0 + 26, rgba(C.ink, .15), 2);
        for (let d = 0; d < 7; d++) { const a0 = -Math.PI / 2 + d * Math.PI * 2 / 7 + .04, a1 = a0 + Math.PI * 2 / 7 - .08; const f = cl(q * 7 - d); g.lineCap = 'butt'; ring(g, cx, cy, r0, rgba(C.ink, .12), 22, a0, a1); ring(g, cx, cy, r0, d === 6 ? C.red : C.ink, 22, a0, a0 + (a1 - a0) * f); }
        T(g, '7', cx, cy + 22, { f: 'a', s: 76, c: C.ink, a: 'center' }); T(g, 'DIAS', cx, cy + 56, { f: 'm', w: 500, s: 16, c: C.dim, a: 'center', ls: 3 });
        P(g, 'Nenhuma ideia fica mais de sete dias sem decisão.', cx, cy + 165, { f: 's', s: 30, c: C.ink, a: 'center', mw: 380, rv: S.p(2, 1, 1.4, E.lin) });
      }
    });
  }
});

/* 11. Exemplo de OKR da Batalha 1 */
scene({
  id: 'okr', enter: 'daybreak', bg: C.paper2,
  draw(g, S) {
    chip(g, 'EXEMPLO · BATALHA 1 · A DEBATER NA OFICINA', 120, 120, { f: 'm', s: 18, st: C.red, c: C.red, w: 500, al: S.p(0, .5) });
    T(g, 'OBJETIVO', 120, 225, { f: 'm', w: 500, s: 20, c: C.dim, ls: 3, al: S.p(0, .5, .2) });
    P(g, 'Transformar o portfólio da Produtiva em soluções que comprovam resultado e chegam a pequenos negócios de fora de Natal.', 120, 300, { f: 's', s: 58, c: C.ink, mw: 1650, lh: 70, rv: S.p(0, 2.2, .4, E.lin) });
    const krs = [
      ['KR1', 'Ativos documentados', '100% dos escopos ativos com versão numerada e lista de aderência no Hangar Academy, e 100% das ferramentas com dono, manual e critério de desativação.', 'até 31/01', 1, '100%', C.blue],
      ['KR2', 'Resultado medido no cliente', 'Aderência medida em pelo menos 90% dos projetos encerrados em fevereiro e março, com linha de base em todo termo.', 'fev e mar', .9, '≥90%', C.red],
      ['KR3', 'Online com tecnologia', 'Pelo menos 2 escopos aprovados para o portfólio online, cada um com um componente de automação validado.', 'até 31/03', 2, '≥2', C.green]];
    krs.forEach((k, i) => {
      const q = S.p(1, .8, i * .35, E.out); if (q <= 0) return; const x = 120 + i * 580, y = 450, w = 530, h = 410;
      g.save(); g.globalAlpha *= q; g.translate(0, (1 - q) * 60);
      g.save(); g.shadowColor = 'rgba(0,0,0,.10)'; g.shadowBlur = 30; g.shadowOffsetY = 10; fr(g, x, y, w, h, 18, '#ffffff'); g.restore();
      const rx = x + 90, ry = y + 95, rp = S.p(1, 1.6, .4 + i * .35, E.io);
      g.lineCap = 'round'; ring(g, rx, ry, 56, rgba(C.ink, .08), 12);
      if (k[4] === 2) { for (let s = 0; s < 2; s++) { const a0 = -Math.PI / 2 + s * Math.PI + .12, a1 = a0 + (Math.PI - .24) * cl(rp * 2 - s); if (a1 > a0) ring(g, rx, ry, 56, k[6], 12, a0, a1); } }
      else ring(g, rx, ry, 56, k[6], 12, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * k[4] * rp);
      T(g, k[5], rx, ry + 12, { f: 'a', s: k[5].length > 3 ? 32 : 38, c: C.ink, a: 'center' });
      T(g, k[0], x + 180, y + 80, { f: 'm', w: 500, s: 20, c: k[6], ls: 3 }); P(g, k[1], x + 180, y + 118, { f: 'd', w: 800, s: 28, c: C.ink, mw: 320, lh: 34 });
      P(g, k[2], x + 40, y + 210, { f: 't', s: 24, c: C.ink, mw: 450, lh: 32 });
      ln(g, x + 40, y + h - 62, x + w - 40, y + h - 62, rgba(C.ink, .1), 2);
      T(g, k[3].toUpperCase(), x + 40, y + h - 26, { f: 'm', w: 500, s: 18, c: C.dim, ls: 2 }); T(g, 'LINHA DE BASE: 0', x + w - 40, y + h - 26, { f: 'm', w: 500, s: 18, c: C.dim, ls: 2, a: 'right' });
      g.restore();
    });
    if (S.beat >= 2) {
      const a = S.p(2, .6), q = S.p(2, 1.4, .3, E.io);
      T(g, 'Uso de IA nas empresas', 120, 968, { f: 't', w: 700, s: 28, c: C.ink, al: a });
      [['pequenos negócios', 46, C.green], ['médias e grandes', 63, C.ink]].forEach((b, i) => { const y = 935 + i * 46, x = 760; fr(g, x, y - 16, 800, 26, 13, rgba(C.ink, .08 * a)); fr(g, x, y - 16, 800 * b[1] / 100 * q, 26, 13, b[2]); T(g, b[0], x - 14, y + 4, { f: 't', s: 20, c: C.dim, a: 'right', al: a }); T(g, count(b[1], q) + '%', x + 800 * b[1] / 100 * q + 14, y + 6, { f: 'a', s: 28, c: C.ink, al: a }); });
      T(g, 'Fonte: Sebrae e FGV IBRE (2026)', 120, 1004, { f: 'm', s: 17, c: C.dim, al: a });
    }
  }
});

/* 12. Capacidade em pontos e matriz de decisão */
scene({
  id: 'capacidade', enter: 'zoom', bg: C.paper,
  draw(g, S) {
    const pa = 1 - S.p(2, .45, 0, E.io);
    if (pa > .001) {
      g.save(); g.globalAlpha *= pa; g.translate(0, -(1 - pa) * 40);
      T(g, 'Carga em pontos, não em horas', 120, 150, { f: 'd', w: 800, s: 54, c: C.ink });
      T(g, 'LIDERAR P/M/G = 2/3/4 · PARTICIPAR = 1/2/3 · MENTORAR OU MANTER FERRAMENTA = 1', 120, 195, { f: 'm', w: 500, s: 18, c: C.dim, ls: 2 });
      const base = 960, u = 104, cw = 170, cx0 = 330, gap = 230;
      const cols = [[[3, 'Lidera M', C.blue], [1, 'Participa P', C.sky], [1, 'Mentoria', C.mint]], [[2, 'Lidera P', C.blue], [1, 'Participa P', C.sky]], [[4, 'Lidera G', C.navy]], [[2, 'Participa M', C.sky], [2, 'Participa M', C.sky]], [[1, 'Mentoria', C.mint], [1, 'Ferramenta', C.yel]], [[3, 'Participa G', C.sky], [2, 'Lidera P', C.blue]]];
      const limY = base - 5 * u;
      ln(g, 200, limY, 1780, limY, C.red, 3, [12, 8]); T(g, 'limite: 5 pontos', 1780, limY - 14, { f: 'm', w: 500, s: 20, c: C.red, a: 'right' });
      ln(g, 200, base, 1780, base, C.ink, 3);
      let bi = 0;
      cols.forEach((col, i) => {
        const x = cx0 + i * gap; T(g, 'Consultor ' + 'ABCDEF'[i], x, base + 44, { f: 't', w: 600, s: 24, c: C.ink, a: 'center' });
        let acc = 0;
        col.forEach(b => { const d = .2 + bi * .12; bi++; const q = S.p(0, .7, d, E.bounce); const yb = base - acc * u; const yy = lerp(-200, yb - b[0] * u, q); fr(g, x - cw / 2, yy + 3, cw, b[0] * u - 6, 10, b[2]); if (q > .2) { const tc = b[2] === C.yel || b[2] === C.mint || b[2] === C.sky ? C.ink : C.paper; T(g, b[1], x, yy + b[0] * u / 2 - 2, { f: 't', w: 600, s: 21, c: tc, a: 'center' }); T(g, b[0] + (b[0] > 1 ? ' pts' : ' pt'), x, yy + b[0] * u / 2 + 24, { f: 'm', s: 18, c: tc, a: 'center' }); } acc += b[0]; });
      });
      /* nova demanda */
      if (S.beat >= 1) {
        const k = S.k(1); const xA = cx0, xE = cx0 + 4 * gap; let x, y, col = C.orange, sh = 0;
        const hy = 260;
        if (k < .6) { x = 960; y = lerp(140, hy, E.out(k / .6)); }
        else if (k < 1.4) { x = lerp(960, xA, E.io((k - .6) / .8)); y = hy; }
        else if (k < 2.2) { x = xA; y = hy; col = C.red; sh = Math.sin(k * 50) * 10 * (1 - (k - 1.4) / .8); }
        else if (k < 3.0) { x = lerp(xA, xE, E.io((k - 2.2) / .8)); y = hy; }
        else { x = xE; const f = E.bounce(cl((k - 3.0) / .7)); y = lerp(hy, base - 2 * u - 3 * u + 3 * u / 2 - 3 * u / 2 + 0, f); col = k > 3.4 ? C.green : C.orange; }
        const bh = 3 * u - 6; const yTop = (k >= 3.0) ? lerp(hy - bh / 2, base - 5 * u + 3, E.bounce(cl((k - 3.0) / .7))) : y - bh / 2;
        fr(g, x - cw / 2 + sh, yTop, cw, bh, 10, col);
        T(g, 'Nova demanda', x + sh, yTop + bh / 2 - 8, { f: 't', w: 700, s: 22, c: C.paper, a: 'center' }); T(g, 'liderar M · 3', x + sh, yTop + bh / 2 + 22, { f: 'm', s: 18, c: C.paper, a: 'center' });
        if (k > 1.4 && k < 2.6) chip(g, 'sem pontos livres', xA, hy - 190, { s: 22, bg: C.red, c: '#fff', a: 'center', w: 700 });
        P(g, 'Sem pontos livres, a demanda espera.', 1780, 300, { f: 's', s: 40, c: C.ink, a: 'right', mw: 600, rv: cl((k - 3.6) / 1) });
      }
      g.restore();
    }
    withPage(g, S, 2, null, () => {
      T(g, 'Matriz de decisão', 120, 150, { f: 'd', w: 800, s: 54, c: C.ink });
      P(g, 'para o Gerente de Inovação não virar gargalo', 120, 205, { f: 's', s: 34, c: C.dim, mw: 1200 });
      const rows = [['Termo de demanda pequena', 'Sênior, em rodízio', '3 dias úteis', C.mint], ['Termo de demanda média ou grande', 'Gerente de Inovação', '5 dias úteis', C.yel], ['Mudança ou cancelamento', 'Quem aprovou o termo', '', C.sky], ['Nova versão de escopo e portfólio online', 'Diretor de Projetos', '', C.pink], ['Prioridade dos GTs', 'Gerente de Operações', '', C.soft], ['Prioridade do squad de CS', 'Gerente de CS', '', C.soft]];
      rows.forEach((r, i) => {
        const y = 320 + i * 112, q = S.p(2, .6, .3 + i * .18, E.out); if (q <= 0) return;
        g.save(); g.globalAlpha *= q; g.translate((1 - q) * -40, 0);
        T(g, r[0], 120, y + 10, { f: 't', w: 500, s: 32, c: C.ink, b: 'middle' });
        const lq = S.p(2, .5, .5 + i * .18, E.io); ln(g, 860, y + 8, 860 + 160 * lq, y + 8, rgba(C.ink, .4), 2, [4, 8]);
        chip(g, r[1], 1040, y + 8, { s: 28, bg: r[3], c: C.ink, w: 700 });
        if (r[2]) T(g, r[2], 1800, y + 10, { f: 'a', s: 40, c: C.ink, a: 'right', b: 'middle' });
        ln(g, 120, y + 62, 1800, y + 62, rgba(C.ink, .08), 2);
        g.restore();
      });
    });
  }
});

/* 13. Expansão: squad de CS, consultoria online e ficha */
const BR = [[4.4, -51.6], [2.1, -50.4], [0.0, -50.0], [-0.8, -48.0], [-1.0, -46.5], [-1.6, -44.6], [-2.5, -44.0], [-2.8, -42.0], [-2.9, -40.5], [-3.7, -38.4], [-4.8, -37.0], [-5.1, -35.5], [-6.5, -34.9], [-8.0, -34.8], [-9.6, -35.6], [-11.0, -37.0], [-13.0, -38.5], [-15.5, -38.9], [-18.0, -39.6], [-20.4, -40.2], [-21.9, -40.9], [-23.0, -42.0], [-23.0, -43.6], [-23.8, -45.4], [-24.6, -47.2], [-25.8, -48.5], [-28.2, -48.7], [-30.3, -50.2], [-32.2, -52.1], [-33.7, -53.4], [-32.5, -53.2], [-30.9, -55.5], [-30.2, -57.6], [-28.3, -55.8], [-27.2, -54.0], [-25.6, -54.6], [-24.0, -54.3], [-22.6, -55.6], [-22.1, -57.9], [-20.1, -58.1], [-17.6, -57.8], [-16.3, -58.4], [-16.1, -60.3], [-13.7, -60.8], [-12.5, -63.5], [-11.0, -65.4], [-10.0, -65.4], [-10.5, -68.0], [-11.0, -69.8], [-10.0, -71.5], [-9.4, -72.8], [-8.0, -73.9], [-7.2, -73.8], [-4.3, -70.0], [-1.6, -69.4], [1.2, -69.9], [1.8, -67.4], [0.8, -66.3], [1.9, -64.0], [3.9, -64.1], [4.5, -62.8], [5.2, -60.7], [4.0, -59.6], [2.3, -59.9], [1.4, -58.4], [2.1, -56.2], [2.4, -54.6], [2.3, -52.9], [3.6, -51.8]];
const CITIES = [['Natal', -5.79, -35.21], ['Mossoró', -5.19, -37.34], ['Caicó', -6.46, -37.10], ['João Pessoa', -7.12, -34.86], ['Campina Grande', -7.23, -35.88], ['Recife', -8.05, -34.88], ['Fortaleza', -3.73, -38.52], ['Juazeiro do Norte', -7.21, -39.31], ['Teresina', -5.09, -42.80], ['São Luís', -2.53, -44.30], ['Maceió', -9.67, -35.74], ['Aracaju', -10.91, -37.07], ['Salvador', -12.97, -38.50], ['Brasília', -15.79, -47.88], ['Belo Horizonte', -19.92, -43.94], ['São Paulo', -23.55, -46.63], ['Rio de Janeiro', -22.91, -43.17], ['Manaus', -3.12, -60.02], ['Belém', -1.46, -48.50], ['Goiânia', -16.69, -49.25], ['Curitiba', -25.43, -49.27], ['Porto Alegre', -30.03, -51.23]];
const MAP = { x0: 930, y0: 110, s: 22 };
const prj = (lat, lon) => [MAP.x0 + (lon + 74) * MAP.s, MAP.y0 + (5.6 - lat) * MAP.s];
let BRDOTS = null;
function brDots() {
  if (BRDOTS) return BRDOTS; const poly = BR.map(([a, b]) => prj(a, b)); const pts = [];
  const inside = (x, y) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
  for (let y = 90; y < 1060; y += 17) for (let x = 900; x < 1900; x += 17) if (inside(x, y)) pts.push([x, y]);
  return (BRDOTS = pts);
}
scene({
  id: 'expansao', enter: 'wash', bg: C.night, hud: '#f2f4f8',
  draw(g, S) {
    withPage(g, S, 0, 1, () => {
      T(g, 'Squad de CS + CIT', 120, 150, { f: 'd', w: 800, s: 56, c: C.paper });
      T(g, 'FERRAMENTAS DO CS ESTRATÉGICO, CADA UMA COM SUA MEDIDA', 120, 195, { f: 'm', w: 500, s: 18, c: C.sky, ls: 3 });
      const tools = [['Agente de análise de grupos', 'horas economizadas'], ['Alertas de risco no Slack', '% de faróis vermelhos avisados'], ['Base de clientes no Neon + Monday', 'dados do cliente em um só lugar'], ['Roteiro pós-projeto 30/60/90', 'contatos no prazo e renovações']];
      tools.forEach((t, i) => { const q = S.p(0, .6, .2 + i * .2); const y = 300 + i * 150; g.save(); g.globalAlpha *= q; fr(g, 120, y, 8, 100, 4, C.yel); T(g, t[0], 160, y + 42, { f: 't', w: 700, s: 30, c: C.paper }); T(g, '→ ' + t[1], 160, y + 84, { f: 't', s: 24, c: C.soft }); g.restore(); });
      const bx = 1000, by = 840, q = S.p(0, 1.4, 1.0, E.io), u = 26;
      T(g, 'Horas economizadas por mês', bx, 290, { f: 't', w: 700, s: 30, c: C.paper });
      T(g, 'EXEMPLO ILUSTRATIVO DA PROPOSTA', bx, 326, { f: 'm', w: 500, s: 16, c: C.dim, ls: 2 });
      const b1 = 16 * u * q, b2 = 2.67 * u * cl(q * 1.2);
      fr(g, bx + 40, by - b1, 220, b1, 10, C.soft); fr(g, bx + 420, by - b2, 220, b2, 10, C.mint);
      T(g, count(16, q) + ' h', bx + 150, by - b1 - 20, { f: 'a', s: 54, c: C.paper, a: 'center' }); T(g, '2,7 h', bx + 530, by - b2 - 20, { f: 'a', s: 54, c: C.paper, a: 'center', al: cl(q * 2 - 1) });
      T(g, 'antes: 2 h × 8 vezes', bx + 150, by + 44, { f: 't', s: 22, c: C.soft, a: 'center' }); T(g, 'depois: 20 min × 8 vezes', bx + 530, by + 44, { f: 't', s: 22, c: C.soft, a: 'center' });
      ln(g, bx, by, bx + 700, by, rgba('#ffffff', .3), 2);
      const bq = S.p(0, .6, 2.4); if (bq > 0) { g.save(); g.globalAlpha *= bq; ln(g, bx + 680, by - b1, bx + 680, by - b2, C.yel, 4); ln(g, bx + 664, by - b1, bx + 696, by - b1, C.yel, 4); ln(g, bx + 664, by - b2, bx + 696, by - b2, C.yel, 4); T(g, '≈ 13 h', bx + 712, by - (b1 + b2) / 2, { f: 'a', s: 58, c: C.yel }); T(g, 'economizadas', bx + 712, by - (b1 + b2) / 2 + 36, { f: 't', s: 22, c: C.yel }); g.restore(); }
    });
    withPage(g, S, 1, 2, () => {
      const dots = brDots(); const nat = prj(-5.79, -35.21); const k = S.k(1);
      const rad = Math.max(0, k - .4) * 700;
      dots.forEach(([x, y]) => { const d = Math.hypot(x - nat[0], y - nat[1]); const lit = cl((rad - d) / 120); circ(g, x, y, 2.6, rgba(lit > 0 ? C.sky : '#ffffff', .14 + .3 * lit)); });
      for (let r = 0; r < 3; r++) { const ph = (S.t * .5 + r / 3) % 1; ring(g, nat[0], nat[1], 20 + ph * 160, rgba(C.yel, .6 * (1 - ph)), 2); }
      CITIES.slice(1).forEach((c, i) => {
        const [x, y] = prj(c[1], c[2]); const d = Math.hypot(x - nat[0], y - nat[1]); const f = cl((rad - d * .9) / 260); if (f <= 0) return;
        const mx = (x + nat[0]) / 2, my = (y + nat[1]) / 2 - d * .25;
        g.beginPath(); for (let s = 0; s <= 24; s++) { const t = s / 24 * f; const px = (1 - t) * (1 - t) * nat[0] + 2 * (1 - t) * t * mx + t * t * x, py = (1 - t) * (1 - t) * nat[1] + 2 * (1 - t) * t * my + t * t * y; s ? g.lineTo(px, py) : g.moveTo(px, py); }
        g.strokeStyle = rgba(C.yel, .55); g.lineWidth = 2; g.stroke();
        if (f >= 1) { circ(g, x, y, 6, C.yel); if (['Fortaleza', 'Recife', 'Salvador', 'Brasília', 'São Paulo', 'Belém', 'Manaus'].includes(c[0])) T(g, c[0], x - 12, y + 6, { f: 'm', s: 17, c: C.soft, a: 'right' }); }
      });
      circ(g, nat[0], nat[1], 12, C.yel); T(g, 'Natal', nat[0] + 18, nat[1] - 14, { f: 't', w: 700, s: 26, c: C.paper });
      T(g, 'Consultoria online', 120, 260, { f: 'd', w: 800, s: 64, c: C.paper, al: S.p(1, .6) });
      P(g, '100% online, para clientes de fora de Natal, com a mesma qualidade dos projetos presenciais.', 120, 340, { f: 't', s: 32, c: C.soft, mw: 680, rv: S.p(1, 1.2, .3, E.lin) });
      P(g, 'Muda a forma de executar, não o conteúdo do escopo.', 120, 560, { f: 's', s: 44, c: C.yel, mw: 680, rv: S.p(1, 1, 1.4, E.lin) });
      const steps = ['checklist de aptidão do cliente', 'RAC por vídeo e autorização de dados', 'reunião semanal fixa e entrevistas em dupla'];
      steps.forEach((s, i) => { const a = S.p(1, .5, 2.2 + i * .2); chip(g, s, 120, 770 + i * 70, { s: 24, st: rgba('#ffffff', .4), c: C.paper, al: a }); });
      T(g, 'Base: Nissen (2018); Rasiel (1999)', 120, 1000, { f: 'm', s: 17, c: C.dim, al: S.p(1, .5, 2.6) });
    });
    withPage(g, S, 2, null, () => {
      T(g, 'Ficha de potencial online', 120, 150, { f: 'd', w: 800, s: 56, c: C.paper });
      T(g, '8 CRITÉRIOS DE 1 A 3 · ANEXO G', 120, 195, { f: 'm', w: 500, s: 18, c: C.sky, ls: 3 });
      const crit = ['presença física', 'interação simultânea', 'complexidade', 'confiança', 'dados', 'experiência a distância', 'consultores preparados', 'procura fora de Natal'];
      let cx = 120, cy = 270; crit.forEach((c, i) => { const w = TW(g, c, { s: 22, w: 500 }) + 32; if (cx + w > 1800) { cx = 120; cy += 56; } chip(g, c, cx, cy, { s: 22, st: rgba('#ffffff', .35), c: C.soft, al: S.p(2, .4, .1 + i * .06) }); cx += w + 12; });
      const sx = 200, sw = 1520, sy = 560, u = sw / 16; const q = S.p(2, .8, .5, E.out);
      const zones = [[8, 14.5, 'fica fora', C.red], [14.5, 19.5, 'entra com adaptação', C.yel], [19.5, 24, 'pronto', C.mint]];
      zones.forEach((z, i) => { fr(g, sx + (z[0] - 8) * u + 2, sy, ((z[1] - z[0]) * u - 4) * q, 56, 10, rgba(z[3], .85)); T(g, z[2], sx + (z[0] - 8) * u + 16, sy + 37, { f: 't', w: 700, s: 24, c: C.ink, al: q }); T(g, ['até 14 pontos', '15 a 19 pontos', '20 pontos ou mais'][i], sx + (z[0] - 8) * u + 16, sy + 92, { f: 'm', s: 20, c: C.soft, al: q }); });
      const hy = [['Layout e Capacidade Produtiva', 12, 'fora no início'], ['Processos · Gestão de Estoque', 17, 'com adaptação'], ['Planejamento Estratégico · Financeiro', 22, 'prontos']];
      hy.forEach((h, i) => {
        const f = S.p(2, .8, 1.2 + i * .35, E.bounce); if (f <= 0) return; const x = sx + (h[1] - 8) * u; const y = lerp(sy - 260, sy - 8, f);
        g.beginPath(); g.moveTo(x, y); g.lineTo(x - 14, y - 22); g.lineTo(x + 14, y - 22); g.closePath(); g.fillStyle = C.paper; g.fill();
        const ty = sy - 90 - (i % 2) * 80 + (y - (sy - 8)); ln(g, x, ty + 12, x, y - 26, rgba('#ffffff', .35), 2); T(g, h[0], x, ty, { f: 't', w: 700, s: 24, c: C.paper, a: 'center' });
      });
      T(g, 'posições ilustrativas da hipótese inicial', sx + sw, sy + 140, { f: 'm', s: 17, c: C.dim, a: 'right' });
      const a = S.p(2, .6, 2.6);
      fr(g, 120, 860, 1680, 120, 18, rgba('#ffffff', .07 * a));
      T(g, 'Meta: iniciar ao menos 1 piloto até 31 de maio.', 160, 935, { f: 'd', w: 800, s: 38, c: C.yel, al: a });
    });
  }
});

/* 14. Gestão da mudança: Kotter e ADKAR */
scene({
  id: 'mudanca', enter: 'flaps', bg: C.paper,
  draw(g, S) {
    withPage(g, S, 0, 1, () => {
      T(g, 'Kotter: oito etapas', 120, 150, { f: 'd', w: 800, s: 56, c: C.ink });
      T(g, 'DE JANEIRO A JUNHO', 120, 195, { f: 'm', w: 500, s: 18, c: C.dim, ls: 3 });
      const st = [['Urgência', 'jan'], ['Coalizão', 'jan'], ['Visão', 'jan'], ['Comunicação', 'jan a mar'], ['Remover obstáculos', 'fev'], ['Vitórias rápidas', 'mar'], ['Consolidar', 'Batalha 2'], ['Ancorar', 'jun']];
      const x0 = 170, y0 = 960, sw = 200, rise = 82;
      st.forEach((s, i) => {
        const q = S.p(0, .5, .2 + i * .14, E.out); if (q <= 0) return; const x = x0 + i * sw, top = y0 - (i + 1) * rise;
        fr(g, x, lerp(y0, top, q), sw - 6, (y0 - top) * q, 6, i === 7 ? C.yel : mixc(C.line, C.ink, i / 9));
        T(g, String(i + 1), x + 16, lerp(y0, top, q) + 42, { f: 'a', s: 34, c: i === 7 ? C.ink : C.paper });
        P(g, s[0], x + 4, top - (TW(g, s[0], { w: 700, s: 23 }) > sw - 10 ? 70 : 44), { f: 't', w: 700, s: 23, c: C.ink, mw: sw - 10, lh: 26, al: q });
        T(g, s[1].toUpperCase(), x + 4, top - 14, { f: 'm', w: 500, s: 16, c: C.red, ls: 1, al: q });
      });
      const k = S.k(0) - 1.6; if (k > 0) { const f = Math.min(7.999, k * 2.2); const i = Math.floor(f), fr2 = f - i; const x = x0 + i * sw + sw / 2 + fr2 * sw, yb = y0 - (i + 1) * rise; const y = lerp(yb, yb - rise, E.io(fr2)) - Math.sin(fr2 * Math.PI) * 50 - 16; circ(g, i >= 7 ? x0 + 7 * sw + sw / 2 : x, i >= 7 ? y0 - 8 * rise - 16 : y, 14, C.red); }
    });
    withPage(g, S, 1, null, () => {
      T(g, 'ADKAR para cada público', 120, 150, { f: 'd', w: 800, s: 56, c: C.ink });
      T(g, 'EXEMPLO ILUSTRATIVO DE LEITURA DO PULSO', 120, 195, { f: 'm', w: 500, s: 18, c: C.dim, ls: 3 });
      const cols = ['Consciência', 'Desejo', 'Conhecimento', 'Habilidade', 'Reforço'], rows = ['Equipe da Inovação', 'Comercial', 'Gerentes, consultores e CS'];
      const x0 = 640, cw = 228, y0 = 300, rh = 150; const block = [9, 2, 9];
      cols.forEach((c, j) => T(g, c, x0 + j * cw + cw / 2, y0 - 20, { f: 't', w: 700, s: 24, c: C.ink, a: 'center' }));
      rows.forEach((r, i) => {
        P(g, r, 120, y0 + i * rh + 70, { f: 't', w: 700, s: 30, c: C.ink, mw: 460 });
        cols.forEach((c, j) => {
          const q = S.p(1, .35, .3 + (i * 5 + j) * .08); const x = x0 + j * cw, y = y0 + i * rh;
          const isB = block[i] === j, after = block[i] < j;
          const col = isB ? C.red : after ? rgba(C.ink, .08) : C.green;
          fr(g, x + 6, y + 6, (cw - 12) * q, rh - 12, 12, col);
          if (isB && q > .9) { const pulse = .5 + .5 * Math.sin(S.t * 5); sr(g, x, y, cw, rh, 16, rgba(C.red, .4 + .6 * pulse), 4); T(g, 'BLOQUEIO', x + cw / 2, y + rh / 2 + 8, { f: 'm', w: 500, s: 22, c: '#fff', a: 'center', ls: 2 }); }
        });
      });
      P(g, 'A primeira condição não atingida é o ponto de bloqueio. A ação corretiva sai no alinhamento seguinte.', 120, 830, { f: 's', s: 40, c: C.ink, mw: 1650, rv: S.p(1, 1.4, 1.6, E.lin) });
    });
  }
});

/* 15. Plano de implantação: as 31 ações do Anexo J, semana a semana */
const IMPL = [
  ['Transição', '#cfc8ba', [['Passagem de bastão', [[0, 0], [2, 2]], []]]],
  ['Base metodológica', C.yel, [['Capacitações 1 e 2', [[2, 3]], []], ['Onda 1 · kit mínimo (termo, status, lições)', [[2, 4]], []], ['Onda 2 · piloto em 1 demanda de CIEP e 1 de CIT', [[5, 8]], []], ['Onda 3 · toda demanda nova pelo método', [[9, 12]], []], ['Onda 4 · comparação com a linha de base', [[13, 24]], []]]],
  ['Estruturação', C.sky, [['Listas de itens de aderência', [[3, 3]], []], ['Formulário de aderência e envio automático', [[4, 4]], []], ['Primeira medição de aderência', [], [12]], ['Treinamentos das primeiras reformulações', [[13, 20]], []], ['Acompanhamento dos projetos com a nova versão', [[15, 24]], []]]],
  ['Pessoas e Cultura', C.pink, [['Onboarding com mentor (trilha de 4 semanas)', [[2, 5]], []], ['Mentoria quinzenal até o fim da batalha', [[6, 12]], []], ['Pulso de engajamento', [], [2, 12, 24]], ['Documento da batalha → rubrica e conversas', [], [12, 14]], ['Retrospectiva (70 min)', [], [12, 24]]]],
  ['Alinhamento', C.mint, [['Campos no Monday e levantamento retroativo', [[2, 2]], []], ['Repasse do Comercial e oficina de início', [], [2, 14]], ['Matriz de decisão em uso', [[5, 24]], []], ['Relatório mensal à Diretoria de Projetos', [], [5, 9, 13, 17, 21, 24]], ['Mínimo de propostas e metas de resultado', [], [12]]]],
  ['Squad CS + CIT', C.orange, [['Levantamento de problemas com o CS', [], [2, 14]], ['Primeira entrega do squad (vitória rápida)', [[3, 10]], []]]],
  ['Consultoria online', '#c9a7ff', [['Diagnóstico (inventário e hipótese)', [[2, 3]], []], ['Pesquisa (entrevistas, benchmarking, fichas)', [[4, 6]], []], ['Construção do playbook (até v0.9)', [[7, 10]], []], ['Validação e aprovação da v1.0', [[11, 12]], []], ['Treinamentos e início das ofertas', [[13, 14]], []], ['Pilotos (contingência 15/05 · meta 31/05)', [[15, 24]], [19, 20]]]],
  ['Gestão da mudança', '#e8e2d6', [['Kotter 1–3 · urgência, coalizão e visão', [[2, 2]], []], ['Kotter 4–5 · comunicar e remover obstáculos', [[2, 8]], []], ['Kotter 6 · vitórias rápidas', [[9, 12]], []], ['Kotter 7–8 · consolidar e ancorar', [[13, 24]], []]]]
];
scene({
  id: 'implantacao', enter: 'line', bg: C.dark, hud: '#f2f4f8',
  draw(g, S) {
    const NC = 25, gx0 = 830, cw = 39, X = c => gx0 + c * cw, y0 = 282, rh = 21.6;
    const rows = []; IMPL.forEach((gp, gi) => gp[2].forEach((r, ri) => rows.push({ gp, gi, first: ri === 0, r })));
    const N = rows.length;
    T(g, 'Plano de implantação', 120, 128, { f: 'd', w: 800, s: 46, c: C.paper });
    const cq = S.p(0, 1.6, .2, E.out);
    const st = [[N, 'ações'], [NC, 'semanas'], [IMPL.length, 'frentes']];
    let sx = 1800; for (let i = st.length - 1; i >= 0; i--) { const w2 = TW(g, st[i][1], { f: 'm', s: 18 }); T(g, st[i][1], sx, 128, { f: 'm', s: 18, c: C.soft, a: 'right' }); const v = count(st[i][0], cq); T(g, v, sx - w2 - 10, 128, { f: 'a', s: 50, c: C.yel, a: 'right' }); sx -= w2 + 10 + TW(g, String(st[i][0]), { f: 'a', s: 50 }) + 40; }
    /* foco por batalha */
    const f1 = S.beat === 1 ? S.p(1, .5) : 0, f2 = S.beat === 2 ? S.p(2, .5) : 0;
    const cur = S.beat === 1 ? lerp(0, 13, cl((S.k(1) - .4) / 6, 0, 1)) : S.beat === 2 ? lerp(13, 25, cl((S.k(2) - .4) / 6, 0, 1)) : null;
    const br = [[1, 13, 'BATALHA 1 · IMPLANTA AS BASES', C.yel, f2], [13, 25, 'BATALHA 2 · MEDE E AJUSTA', C.mint, f1]];
    br.forEach((b, i) => { const q = S.p(0, .6, .2 + i * .2); g.save(); g.globalAlpha *= q * (1 - .6 * b[4]); fr(g, X(b[0]) + 2, 168, (X(b[1]) - X(b[0]) - 4), 34, 8, rgba(b[3], .2)); T(g, b[2], X(b[0]) + 12, 191, { f: 'm', w: 500, s: 16, c: b[3], ls: 2 }); g.restore(); });
    const months = [['DEZ', 0, 1], ['JAN', 1, 5], ['FEV', 5, 9], ['MAR', 9, 13], ['ABR', 13, 17], ['MAI', 17, 21], ['JUN', 21, 25]];
    const gq = S.p(0, .6);
    months.forEach(m => { T(g, m[0], (X(m[1]) + X(m[2])) / 2, 232, { f: 'm', w: 500, s: 18, c: C.paper, a: 'center', ls: 2, al: gq }); ln(g, X(m[1]), 214, X(m[1]), y0 + N * rh, rgba('#ffffff', .16 * gq), 2); });
    for (let c = 0; c < NC; c++) { T(g, c === 0 ? '2ªq' : 'S' + ((c - 1) % 4 + 1), X(c) + cw / 2, 258, { f: 'm', s: 12, c: C.dim, a: 'center', al: gq }); if (c % 4 !== 1) ln(g, X(c), 266, X(c), y0 + N * rh, rgba('#ffffff', .05 * gq), 1); }
    ln(g, X(NC), 214, X(NC), y0 + N * rh, rgba('#ffffff', .16 * gq), 2);
    /* sombra na batalha fora de foco */
    rows.forEach((o, i) => {
      const y = y0 + i * rh, col = o.gp[1], q = S.p(0, .5, .35 + i * .055, E.out); if (q <= 0) return;
      const live = cur == null ? true : o.r[1].some(b => b[0] <= cur && b[1] + 1 > cur - .5) || o.r[2].some(m => Math.abs(m + .5 - cur) < 1.2);
      const lit = cur != null && live;
      if (o.first) { ln(g, 120, y - 2, 1800, y - 2, rgba('#ffffff', .08 * q), 1); T(g, o.gp[0].toUpperCase(), 120, y + 15, { f: 'm', w: 500, s: 12.5, c: col, ls: 1.5, al: q }); }
      fr(g, 318, y + 4, 4, rh - 8, 2, rgba(col, .8 * q));
      T(g, o.r[0], 334, y + 15.5, { f: 't', w: lit ? 700 : 500, s: 15.5, c: lit ? C.paper : C.soft, al: q * (cur == null || lit ? 1 : .55) });
      o.r[1].forEach(b => { const w = (X(b[1] + 1) - X(b[0]) - 4) * q; g.save(); if (cur != null && X(b[0]) > X(cur) + 2) g.globalAlpha *= .3; fr(g, X(b[0]) + 2, y + 3, w, rh - 6, 5, col); g.restore(); });
      o.r[2].forEach(m => { const mq = cl(q * 2 - 1); g.save(); if (cur != null && m > cur) g.globalAlpha *= .3; g.translate(X(m) + cw / 2, y + rh / 2); g.rotate(Math.PI / 4); g.scale(mq, mq); g.fillStyle = col; g.fillRect(-6.5, -6.5, 13, 13); g.restore(); });
    });
    if (f1 > 0) fr(g, X(13), 268, X(25) - X(13), N * rh + 4, 0, rgba(C.dark, .55 * f1));
    if (f2 > 0) fr(g, X(0), 268, X(13) - X(0), N * rh + 4, 0, rgba(C.dark, .55 * f2));
    if (cur != null) {
      const cx = X(cur); ln(g, cx, 214, cx, y0 + N * rh + 6, C.yel, 3); circ(g, cx, 214, 8, C.yel);
    }
    const lg = S.p(0, .6, 2.4);
    g.save(); g.globalAlpha *= lg; fr(g, 120, 1000, 26, 12, 4, C.soft); T(g, 'período', 156, 1011, { f: 'm', s: 15, c: C.soft });
    g.save(); g.translate(267, 1006); g.rotate(Math.PI / 4); g.fillStyle = C.soft; g.fillRect(-6, -6, 12, 12); g.restore(); T(g, 'marco', 284, 1011, { f: 'm', s: 15, c: C.soft });
    T(g, 'Cada ação com responsável, entregável e o motivo de estar naquele momento: Anexo J', 1800, 1011, { f: 'm', s: 15, c: C.soft, a: 'right' }); g.restore();
  }
});

/* 18. Perguntas: volta ao slide chato */
scene({
  id: 'perguntas', enter: 'fade', bg: '#ffffff', hud: null,
  draw(g, S) {
    T(g, 'Perguntas?', 960, 500, { f: 'arial', s: 96, c: '#000', a: 'center', b: 'middle' });
    if (S.beat >= 1) {
      const k = S.k(1), cx = 1500, cy = 500;
      drawBoard(g, cx, cy, 120, E.back(cl((k - .3) / .5)));
      const u = (k - 1.0) / .3;
      if (u > 0) {
        const dt = k - 1.3, wob = dt > 0 ? Math.sin(dt * 70) * .09 * Math.exp(-dt * 7) : 0;
        if (u < 1) { const e = u * u; drawDart(g, lerp(2150, cx, e), lerp(1250, cy, e), lerp(3.4, .8, E.out(u)), -.62, C.green); }
        else { if (dt < .35) { const q = dt / .35; ring(g, cx, cy, 20 + q * 90, rgba(C.yel, 1 - q), 6); } drawDart(g, cx, cy, .8, -.62 + wob, C.green); }
      }
    }
    T(g, String(SC.length), 1830, 1030, { f: 'arial', s: 24, c: '#9a9a9a', a: 'right' });
  }
});
