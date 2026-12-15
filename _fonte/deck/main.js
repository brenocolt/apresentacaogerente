/* ===== Execução: renderização, transições, navegação e interface ===== */
(async function () {
  const QS = new URLSearchParams(location.search);
  const NOTES = window.__NOTES; const byId = {}; NOTES.forEach(n => byId[n.id] = n);
  SC.forEach(s => { const n = byId[s.id]; s.title = n.title; s.sec = n.sec; s.sect = n.sect; s.notes = n.notes; s.nb = n.notes.length; });
  const TR = { fade: [0, .7], wash: [1, 1.5], tear: [2, 1.4], flaps: [3, 1.25], slam: [4, .95], fold: [5, 1.35], line: [6, 1.25], daybreak: [7, 1.8], iris: [8, 1.15], pixel: [9, 1.05], glitch: [10, .8], zoom: [11, 1.15] };
  const now = () => performance.now() / 1000;
  const stage = document.getElementById('stage'), ui = document.getElementById('ui');
  const cA = document.createElement('canvas'), cB = document.createElement('canvas');
  const gA = cA.getContext('2d'), gB = cB.getContext('2d');
  let box = [0, 0, 1, 1], dpr = 1;

  /* ---------- fontes ---------- */
  const FF = window.__FONTS || {};
  const fdefs = [['Unb', FF.unb, { weight: '200 900' }], ['Geist', FF.geist, { weight: '100 900' }], ['GeistMono', FF.geistmono, { weight: '100 900' }], ['News', FF.news, { weight: '200 800', style: 'italic' }], ['Anton', FF.anton, { weight: '400' }]];
  for (const [fam, data, desc] of fdefs) { if (!data) continue; try { const f = new FontFace(fam, 'url(data:font/woff2;base64,' + data + ')', desc); await f.load(); document.fonts.add(f); } catch (e) { console.warn('fonte', fam, e); } }

  /* ---------- WebGL ---------- */
  let gl = QS.has('nogl') ? null : stage.getContext('webgl2', { antialias: false, alpha: false, premultipliedAlpha: false });
  let g2 = null, prog, uni = {}, texA, texB;
  const FS = `#version 300 es
precision highp float;
uniform sampler2D tA,tB; uniform float p,time,black,grain; uniform int mode; uniform vec4 box; uniform vec3 bg; uniform vec2 ctr;
out vec4 o;
const vec3 INK=vec3(.082,.078,.071); const vec3 PAPER=vec3(.984,.965,.925); const vec3 YEL=vec3(1.,.77,.08);
float h21(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
float vn(vec2 q){vec2 i=floor(q),f=fract(q);f=f*f*(3.-2.*f);float a=h21(i),b=h21(i+vec2(1,0)),c=h21(i+vec2(0,1)),d=h21(i+vec2(1,1));return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
float fbm(vec2 q){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(q);q*=2.03;a*=.5;}return s;}
vec3 A(vec2 u){return texture(tA,clamp(u,0.,1.)).rgb;} vec3 B(vec2 u){return texture(tB,clamp(u,0.,1.)).rgb;}
bool inb(vec2 u){return u.x>=0.&&u.x<=1.&&u.y>=0.&&u.y<=1.;}
float jag(float y){return .5+(vn(vec2(y*42.,1.3))-.5)*.03+(vn(vec2(y*7.,4.1))-.5)*.09;}
vec3 trans(vec2 uv){
  float asp=16./9.;
  if(mode==0){return mix(A(uv),B(uv),smoothstep(0.,1.,p));}
  if(mode==1){float n=fbm(vec2(uv.x*asp,uv.y)*2.6+3.)*.8+uv.x*.25; float e=p*1.35-.12; float m=1.-smoothstep(e-.03,e+.03,n); float rim=exp(-abs(n-e)*70.)*(1.-smoothstep(.85,1.,p)); return mix(mix(A(uv)*(1.-.25*p),B(uv),m),INK,rim*.85);}
  if(mode==2){float e=smoothstep(0.,1.,p); float off=e*.85; vec2 uL=uv+vec2(off,off*.12); vec2 uR=uv-vec2(off,-off*.08);
    float eL=jag(uL.y)-uL.x; float eR=uR.x-jag(uR.y); vec3 c=B(uv);
    float s=min(abs(eL),abs(eR)); c*=1.-.45*exp(-s*25.)*smoothstep(0.,.08,p);
    if(eL>0.&&inb(uL)){float w=.004+.008*vn(vec2(uL.y*260.,2.)); c=eL<w?PAPER*(.9+.1*vn(vec2(uL.y*900.,5.))):A(uL);}
    if(eR>0.&&inb(uR)){float w=.004+.008*vn(vec2(uR.y*260.,7.)); c=eR<w?PAPER*(.9+.1*vn(vec2(uR.y*900.,9.))):A(uR);}
    return c;}
  if(mode==3){float N=10.; float i=floor(uv.x*N); float cx=(i+.5)/N; float q=clamp(p*1.6-i/N*.6,0.,1.); q=smoothstep(0.,1.,q); float w=abs(cos(q*3.14159)); float sx=(uv.x-cx)/max(w,1e-3)+cx;
    if(abs(sx-cx)>.5/N) return INK*.9; vec3 c=q<.5?A(vec2(sx,uv.y)):B(vec2(sx,uv.y)); return c*(.55+.45*w);}
  if(mode==4){float e=1.-pow(1.-clamp(p/.55,0.,1.),4.); float s=mix(2.4,1.,e); vec2 sh=vec2(0); if(p>.55){float k=(p-.55)/.45; sh=vec2(sin(k*60.),cos(k*47.))*.014*(1.-k)*(1.-k);}
    vec2 ub=(uv-.5)/s+.5+sh; vec3 b=inb(ub)?B(ub):INK; vec3 a=A(uv+sh)*(1.-.6*smoothstep(.2,.55,p)); vec3 c=mix(a,b,smoothstep(0.,.3,p)); return c+vec3(.4)*exp(-abs(p-.55)*28.);}
  if(mode==5){float e=smoothstep(0.,1.,p); float fx=mix(1.02,-.62,e);
    if(uv.x>fx){return B(uv)*(1.-.45*exp(-(uv.x-fx)*16.));}
    float sx=2.*fx-uv.x; if(sx<=1.){vec3 back=mix(PAPER*.96,A(vec2(sx,uv.y)),.1); back*=.82+.18*smoothstep(0.,.25,fx-uv.x); if(sx>.996) back*=.7; return back;}
    vec3 c=A(uv); return c*(1.-.35*exp(-((2.*fx-1.)-uv.x)*30.));}
  if(mode==6){float a=smoothstep(0.,.4,p); float b=smoothstep(.35,1.,p); float hh=b*.52; float d=abs(uv.y-.5); vec3 c=d<hh?B(uv):A(uv)*(1.-.35*b);
    float th=3./box.w; if(abs(d-hh)<th&&abs(uv.x-.5)<a*.5&&b<.999) c=YEL; return c;}
  if(mode==7){float w1=smoothstep(0.,.45,p); vec3 a=mix(A(uv),vec3(1.,.97,.9),w1*.95); float r=smoothstep(.35,1.,p)*2.; vec2 d=uv-vec2(.5,-.3); d.x*=asp; float L=length(d);
    float m=1.-smoothstep(r-.3,r,L); vec3 c=mix(a,B(uv),m); return c+vec3(1.,.8,.4)*.3*exp(-abs(L-r)*7.)*(1.-p);}
  if(mode==8){float r=smoothstep(0.,1.,p)*1.3; vec2 d=(uv-ctr); d.x*=asp; float L=length(d); float m=1.-smoothstep(r-.004,r,L); vec2 ua=(uv-.5)/(1.+p*.08)+.5; vec3 c=mix(A(ua)*(1.-.3*p),B(uv),m); if(abs(L-r)<.006&&p<.98) c=YEL; return c;}
  if(mode==9){float k=p<.5?p*2.:(1.-p)*2.; float cells=mix(500.,14.,pow(k,.5)); vec2 gr=vec2(cells*asp,cells); vec2 q=(floor(uv*gr)+.5)/gr; return k<.02?(p<.5?A(uv):B(uv)):(p<.5?A(q):B(q));}
  if(mode==10){float k=sin(p*3.14159); float row=floor(uv.y*26.); float r=h21(vec2(row,floor(p*16.))); float sh=(r-.5)*.3*k*step(.5,r); vec2 u2=uv+vec2(sh,0.); bool useB=p>.5+(h21(vec2(row,7.))-.5)*.4; float ca=.014*k;
    vec3 c; if(useB){c=vec3(B(u2+vec2(ca,0)).r,B(u2).g,B(u2-vec2(ca,0)).b);} else {c=vec3(A(u2+vec2(ca,0)).r,A(u2).g,A(u2-vec2(ca,0)).b);} return c*(1.-.15*k*step(.5,fract(uv.y*240.)));}
  if(mode==11){float e=smoothstep(0.,1.,p); float s=1.+e*e*5.; vec2 u=(uv-ctr)/s+ctr; vec3 a=vec3(0); for(int i=0;i<10;i++){a+=A(mix(u,ctr,float(i)*.012*e));} a/=10.;
    float sb=mix(.82,1.,smoothstep(.2,1.,p)); vec2 ub=(uv-.5)/sb+.5; vec3 b=inb(ub)?B(ub):INK; return mix(a,b,smoothstep(.25,.8,p));}
  return A(uv);
}
void main(){
  vec2 fc=gl_FragCoord.xy; vec2 uv=(fc-box.xy)/box.zw;
  vec3 c; if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.) c=bg; else c=mode<0?A(uv):trans(uv);
  c+=(h21(fc+fract(time*7.)*311.)-.5)*grain;
  c=mix(c,vec3(0),black); o=vec4(c,1.);
}`;
  if (gl) {
    try {
      const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
      prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, '#version 300 es\nin vec2 q;void main(){gl_Position=vec4(q,0,1);}')); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
      gl.useProgram(prog); const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, 'q'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      ['tA', 'tB', 'p', 'time', 'black', 'grain', 'mode', 'box', 'bg', 'ctr'].forEach(n => uni[n] = gl.getUniformLocation(prog, n));
      const mk = unit => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t; };
      texA = mk(0); texB = mk(1); gl.uniform1i(uni.tA, 0); gl.uniform1i(uni.tB, 1); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    } catch (e) { console.error(e); window.__glerr = String(e); gl = null; }
  }
  if (!gl) { const c2 = document.createElement('canvas'); c2.id = 'stage2'; c2.className = stage.className; stage.replaceWith(c2); c2.id = 'stage'; g2 = c2.getContext('2d'); }
  const view = document.getElementById('stage');

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2); const ww = innerWidth, hh = innerHeight;
    view.width = Math.round(ww * dpr); view.height = Math.round(hh * dpr);
    const s = Math.min(ww / W, hh / H); const bw = W * s * dpr, bh = H * s * dpr; box = [(view.width - bw) / 2, (view.height - bh) / 2, bw, bh];
    const rw = Math.min(Math.round(bw), 2560); const rh = Math.round(rw * 9 / 16);
    if (cA.width !== rw) { cA.width = cB.width = rw; cA.height = cB.height = rh; }
  }
  addEventListener('resize', resize); resize();

  /* ---------- estado ---------- */
  let cur = null, tr = null, black = false, auto = false, muted = true, t0show = 0;
  const listeners = [];
  function mkRun(idx, beat, complete, start) {
    const t = start == null ? now() : start; const r = { idx, sc: SC[idx], beat, st: [], t0: complete ? t - 60 : t };
    for (let i = 0; i < beat; i++) r.st[i] = t - 60; r.st[beat] = complete ? t - 60 : t; return r;
  }
  function mkS(r, tn) {
    const k = i => (i <= r.beat && r.st[i] != null) ? tn - r.st[i] : -1e4;
    return { t: tn - r.t0, beat: r.beat, k, p: (i, d = 1, dl = 0, e = E.out) => e(cl((k(i) - dl) / d)) };
  }
  function bgOf(r, S) { const b = r.sc.bg; return typeof b === 'function' ? b(S) : b; }
  function hud(g, r, S) {
    const sc = r.sc; let c = typeof sc.hud === 'function' ? sc.hud(S) : sc.hud === undefined ? C.ink : sc.hud; if (!c) return;
    g.save(); g.globalAlpha = .55;
    T(g, 'PRODUTIVA JÚNIOR · GERÊNCIA DE INOVAÇÃO 2027.1', 120, 62, { f: 'm', w: 500, s: 16, c, ls: 2 });
    T(g, String(r.idx + 1).padStart(2, '0') + ' / ' + SC.length, 1800, 62, { f: 'm', w: 500, s: 16, c, a: 'right', ls: 2 });
    if (sc.sect) T(g, sc.sect.toUpperCase(), 1800, 1046, { f: 'm', w: 500, s: 15, c, a: 'right', ls: 2 });
    g.globalAlpha = .35; const tot = SC.length, prog = (r.idx + (r.beat + 1) / sc.nb) / tot; ln(g, 0, 1078, W * prog, 1078, c, 4);
    g.restore();
  }
  function render(r, g, tn) {
    const s = g.canvas.width / W; g.setTransform(s, 0, 0, s, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.lineCap = 'butt'; g.setLineDash([]);
    const S = mkS(r, tn); g.fillStyle = bgOf(r, S); g.fillRect(0, 0, W, H);
    try { r.sc.draw(g, S); } catch (e) { console.error(r.sc.id, e); window.__err = r.sc.id + ': ' + e; }
    g.setTransform(s, 0, 0, s, 0, 0); g.globalAlpha = 1; hud(g, r, S); return S;
  }
  const bgVec = h => hexrgb(h.startsWith('rgb') ? '#101216' : h).map(v => v / 255);
  function present(mode, p, S) {
    const bgc = cur ? bgOf(cur, S) : '#000000'; const bgh = bgc.startsWith('rgb') ? bgc : bgc;
    if (gl) {
      gl.viewport(0, 0, view.width, view.height);
      gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, texA); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cA);
      if (mode >= 0) { gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, texB); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cB); }
      gl.uniform1f(uni.p, p); gl.uniform1f(uni.time, now()); gl.uniform1f(uni.black, black ? 1 : 0); gl.uniform1f(uni.grain, .014); gl.uniform1i(uni.mode, mode);
      gl.uniform4f(uni.box, box[0], box[1], box[2], box[3]); const bv = bgh.startsWith('rgb') ? bgh.match(/\d+/g).map(v => v / 255) : bgVec(bgh); gl.uniform3f(uni.bg, bv[0], bv[1], bv[2]);
      gl.uniform2f(uni.ctr, .5, .5); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    } else {
      g2.setTransform(1, 0, 0, 1, 0, 0); g2.fillStyle = black ? '#000' : bgh; g2.fillRect(0, 0, view.width, view.height); if (black) return;
      g2.globalAlpha = 1; g2.drawImage(cA, box[0], box[1], box[2], box[3]);
      if (mode >= 0) { g2.globalAlpha = E.io(p); g2.drawImage(cB, box[0], box[1], box[2], box[3]); g2.globalAlpha = 1; }
    }
  }

  /* ---------- som ---------- */
  let actx = null;
  function sfx(type) {
    if (muted) return; try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)(); const t = actx.currentTime;
      if (type === 'tick') { const o = actx.createOscillator(), gn = actx.createGain(); o.frequency.value = 1320; gn.gain.setValueAtTime(.0001, t); gn.gain.exponentialRampToValueAtTime(.05, t + .005); gn.gain.exponentialRampToValueAtTime(.0001, t + .06); o.connect(gn).connect(actx.destination); o.start(t); o.stop(t + .07); return; }
      const len = 1.2, b = actx.createBuffer(1, actx.sampleRate * len, actx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
      const src = actx.createBufferSource(); src.buffer = b; const f = actx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = 1.2; f.frequency.setValueAtTime(250, t); f.frequency.exponentialRampToValueAtTime(2600, t + .55); f.frequency.exponentialRampToValueAtTime(400, t + 1.1);
      const gn = actx.createGain(); gn.gain.setValueAtTime(.0001, t); gn.gain.exponentialRampToValueAtTime(.12, t + .35); gn.gain.exponentialRampToValueAtTime(.0001, t + 1.1);
      src.connect(f).connect(gn).connect(actx.destination); src.start(t); src.stop(t + len);
    } catch (e) { }
  }

  /* ---------- navegação ---------- */
  function emit() { listeners.forEach(f => f()); try { history.replaceState(null, '', '#' + cur.sc.id + (cur.beat ? '-' + (cur.beat + 1) : '')); } catch (e) { } }
  function go(idx, beat = 0, complete = false, animated = true, name) {
    idx = cl(idx, 0, SC.length - 1);
    if (!animated || !cur) { cur = mkRun(idx, beat, complete); tr = null; emit(); return; }
    const nm = name || SC[idx].enter || 'fade'; const [mode, dur] = TR[nm] || TR.fade; const tn = now();
    tr = { from: cur, to: mkRun(idx, beat, complete, tn + dur * .35), t0: tn, dur, mode };
    sfx('whoosh'); cur = tr.to; emit();
  }
  function finishTr() { if (tr) { tr = null; } }
  function next() {
    if (!t0show) t0show = now();
    if (tr) { finishTr(); return; }
    if (cur.beat < cur.sc.nb - 1) { cur.beat++; cur.st[cur.beat] = now(); sfx('tick'); emit(); }
    else if (cur.idx < SC.length - 1) go(cur.idx + 1);
  }
  function back() {
    if (tr) { finishTr(); }
    if (cur.beat > 0) { cur.beat--; emit(); }
    else if (cur.idx > 0) go(cur.idx - 1, SC[cur.idx - 1].nb - 1, true, true, 'fade');
  }
  function jump(id, beat = 0) { const i = typeof id === 'number' ? id : SC.findIndex(s => s.id === id); if (i >= 0) go(i, cl(beat, 0, SC[i].nb - 1), true, false); }

  /* ---------- miniaturas ---------- */
  const thumbs = [];
  async function makeThumbs(onp) {
    const tc = document.createElement('canvas'); tc.width = 480; tc.height = 270; const tg = tc.getContext('2d');
    for (let i = 0; i < SC.length; i++) {
      const r = mkRun(i, SC[i].nb - 1, true); render(r, gA, now()); tg.drawImage(cA, 0, 0, 480, 270); thumbs[i] = tc.toDataURL('image/jpeg', .8); onp((i + 1) / SC.length);
      await new Promise(res => setTimeout(res, 0));
    }
  }

  /* ---------- laço ---------- */
  function loop() {
    const tn = now(); let S;
    if (tr) {
      const p = QS.has('trp') ? +QS.get('trp') : (tn - tr.t0) / tr.dur;
      if (p >= 1) { tr = null; S = render(cur, gA, tn); present(-1, 0, S); }
      else { render(tr.from, gA, tn); S = render(tr.to, gB, tn); present(tr.mode, cl(p), S); }
    } else { S = render(cur, gA, tn); present(-1, 0, S); }
    if (auto && !tr) { const k = tn - cur.st[cur.beat]; const hold = cur.beat === cur.sc.nb - 1 ? 5 : 4.5; if (k > hold) next(); }
    requestAnimationFrame(loop);
  }

  /* ---------- interface ---------- */
  const el = (c, h = '') => { const d = document.createElement('div'); d.className = c; d.innerHTML = h; return d; };
  let notes = null, over = null, help = null, pop = null;
  const toast = m => { const d = el('toast', m); ui.append(d); setTimeout(() => d.style.opacity = 0, 1300); setTimeout(() => d.remove(), 1800); };
  const fmt = s => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  function meta() {
    const el2 = t0show ? now() - t0show : 0; const target = SC.slice(0, cur.idx + 1).reduce((a, s) => a + s.sec, 0); const diff = el2 - target;
    const st = t0show ? (diff > 10 ? `<b class=late>+${fmt(diff)} atrasado</b>` : diff < -10 ? `<b class=early>${fmt(-diff)} adiantado</b>` : '<b class=ok>no tempo</b>') : 'o cronômetro começa no primeiro clique';
    const nx = SC[cur.idx + 1]; return `${fmt(el2)} de 10:00 · alvo até o fim desta cena: ${fmt(target)} · ${st}<br>cena ${cur.idx + 1}/${SC.length} · passo ${cur.beat + 1}/${cur.sc.nb}${nx ? ' · próxima: ' + nx.title : ''}`;
  }
  function upd() {
    const n = cur.sc.notes[cur.beat] || '';
    if (notes) { notes.querySelector('p').textContent = n; notes.querySelector('.meta').innerHTML = meta(); }
    if (pop && !pop.closed) { const d = pop.document; d.getElementById('s').textContent = (cur.idx + 1) + '. ' + cur.sc.title; d.getElementById('n').textContent = n; d.getElementById('m').innerHTML = meta(); }
  }
  listeners.push(upd); setInterval(upd, 1000);
  const toggleNotes = () => { if (notes) { notes.remove(); notes = null; } else { notes = el('notes', '<p></p><div class="meta"></div>'); ui.append(notes); upd(); } };
  const toggleOver = () => {
    if (over) { over.remove(); over = null; return; }
    over = el('over'); SC.forEach((s, i) => { const b = document.createElement('button'); b.innerHTML = `<div class="th"></div><span>${i + 1}. ${s.title}</span>`; b.querySelector('.th').style.backgroundImage = thumbs[i] ? `url(${thumbs[i]})` : ''; b.setAttribute('aria-current', cur.idx === i); b.onclick = () => { toggleOver(); jump(i, 0); cur = mkRun(i, 0, false); emit(); }; over.append(b); });
    ui.append(over); over.querySelector('[aria-current=true]')?.focus();
  };
  const toggleHelp = () => { if (help) { help.remove(); help = null; return; } help = el('help', [['Avançar', '→, espaço ou clique'], ['Voltar', '←'], ['Tela cheia', 'F'], ['Passar sozinho', 'A'], ['Som', 'M'], ['Notas do apresentador', 'N'], ['Notas em outra janela', 'P'], ['Todas as cenas', 'O'], ['Tela preta', '.'], ['Ajuda', '?']].map(([a, b]) => `<b>${a}</b><span>${b}</span>`).join('')); ui.append(help); };
  const openPop = () => {
    try { pop = open('', 'notas-inovacao', 'width=1000,height=640'); if (!pop) throw 0; pop.document.title = 'Notas do apresentador';
      pop.document.body.innerHTML = '<style>body{margin:0;background:#101218;color:#f2f4f8;font:30px/1.45 system-ui;padding:40px;display:grid;gap:24px}#n{white-space:pre-line}#m,#s{color:#a4abb8;font-size:20px;font-variant-numeric:tabular-nums}#s{color:#ffc414}.late{color:#ef4129}.early{color:#8fe0b8}.ok{color:#8fe0b8}</style><div id="s"></div><div id="n"></div><div id="m"></div>';
      pop.document.onkeydown = key; upd(); } catch (e) { if (!notes) toggleNotes(); }
  };
  function key(e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return; const k = e.key;
    if (over && k !== 'Escape' && k !== 'o' && k !== 'O') return;
    if (['ArrowRight', 'ArrowDown', ' ', 'PageDown', 'Enter'].includes(k)) { e.preventDefault(); if (!e.repeat) next(); }
    else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); if (!e.repeat) back(); }
    else if (k === 'Home') jump(0); else if (k === 'End') jump(SC.length - 1);
    else if (k === 'f' || k === 'F') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => { }); }
    else if (k === 'a' || k === 'A') { auto = !auto; toast(auto ? 'Passando sozinho' : 'Manual'); }
    else if (k === 'm' || k === 'M') { muted = !muted; toast(muted ? 'Som desligado' : 'Som ligado'); if (!muted) sfx('tick'); }
    else if (k === 'n' || k === 'N') toggleNotes(); else if (k === 'p' || k === 'P') openPop(); else if (k === 'o' || k === 'O') toggleOver();
    else if (k === '?' || k === 'h' || k === 'H') toggleHelp(); else if (k === '.' || k === 'b' || k === 'B') black = !black;
    else if (k === 'Escape') { if (over) toggleOver(); if (help) toggleHelp(); }
  }
  addEventListener('keydown', key);
  view.addEventListener('click', e => { if (e.target === view) next(); });
  let tx0 = null; view.addEventListener('touchstart', e => { tx0 = e.touches[0].clientX; }, { passive: true }); view.addEventListener('touchend', e => { if (tx0 == null) return; const dx = e.changedTouches[0].clientX - tx0; if (dx > 60) back(); tx0 = null; }, { passive: true });
  let idleT; const wake = () => { document.body.classList.remove('idle'); clearTimeout(idleT); idleT = setTimeout(() => document.body.classList.add('idle'), 2200); }; addEventListener('pointermove', wake); wake();
  addEventListener('hashchange', () => { const m = /^#([a-z]+)(?:-(\d+))?$/.exec(location.hash); if (m && (m[1] !== cur.sc.id || (m[2] ? +m[2] - 1 : 0) !== cur.beat)) jump(m[1], m[2] ? +m[2] - 1 : 0); });

  /* ---------- início ---------- */
  const m = /^#([a-z]+)(?:-(\d+))?$/.exec(location.hash || ''); const si = m ? SC.findIndex(s => s.id === m[1]) : -1;
  if (!QS.has('quick')) {
    const ld = el('load', '<p>Abrindo a apresentação</p><div><i></i></div>'); ui.append(ld); const bar = ld.querySelector('i');
    await makeThumbs(p => bar.style.width = Math.round(p * 100) + '%'); ld.remove();
  }
  if (si >= 0) go(si, m[2] ? cl(+m[2] - 1, 0, SC[si].nb - 1) : 0, QS.has('still') || !!m[2], false); else go(0, 0, false, false);
  if (QS.has('trp') && si > 0) { cur = mkRun(si - 1, SC[si - 1].nb - 1, true); go(si, 0, true, true); }
  window.__deck = { go, jump, next, back, SC, info: () => ({ id: cur.sc.id, beat: cur.beat }), gl: !!gl };
  requestAnimationFrame(loop); window.ready = true;
  document.documentElement.dataset.gl = gl ? '1' : '0'; if (window.__glerr) document.documentElement.dataset.glerr = window.__glerr.slice(0, 300);
  setInterval(() => { if (window.__err) document.documentElement.dataset.err = window.__err; }, 300);
})();
