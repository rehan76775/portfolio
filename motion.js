// Scroll motion for the sections after the opening: text that spreads out, cards that turn in 3D,
// and small 3D molecules. Everything follows the scroll position. The molecules use a plain 2D canvas,
// so phones do not need a second WebGL scene.
{
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = v => 1 - (1 - v) ** 3;
  const $ = (q, root = document) => [...root.querySelectorAll(q)];
  const make = (tag, cls) => { const e = document.createElement(tag); e.className = cls; return e; };

  // ---------- Places for the 3D molecules ----------
  const orb = kind => { const c = make('canvas', 'orb ' + kind); c.setAttribute('aria-hidden', 'true'); c.dataset.kind = kind; return c; };
  const beside = (h, kind) => { const d = make('div', 'duo'); h.replaceWith(d); d.append(h, orb(kind)); };
  beside(document.querySelector('#research h2'), 'dendrimer');
  beside(document.querySelector('#awards .sub'), 'virus');
  beside(document.querySelector('#projects h2'), 'methane');
  const side = document.querySelector('#experience .two > div');
  side.classList.add('side'); side.append(orb('dna'));

  // ---------- Molecules: balls [x, y, z, size, colour] and sticks [from, to] ----------
  const SHAPES = {
    dendrimer() {
      const b = [[0, 0, 0, .15, 0]], s = [];
      const grow = (from, dir, len, gen) => {
        const p = b[from], i = b.push([p[0] + dir[0] * len, p[1] + dir[1] * len, p[2] + dir[2] * len, [.1, .075, .06][gen], [1, 2, 0][gen]]) - 1;
        s.push([from, i]);
        if (gen === 2) return;
        const up = Math.abs(dir[1]) > .9 ? [1, 0, 0] : [0, 1, 0];
        let n = [dir[1] * up[2] - dir[2] * up[1], dir[2] * up[0] - dir[0] * up[2], dir[0] * up[1] - dir[1] * up[0]];
        const m = Math.hypot(...n); n = n.map(v => v / m);
        if (gen) n = [dir[1] * n[2] - dir[2] * n[1], dir[2] * n[0] - dir[0] * n[2], dir[0] * n[1] - dir[1] * n[0]];
        [-1, 1].forEach(k => { const d = dir.map((v, j) => v * .8 + n[j] * k * .6); grow(i, d, len * .82, gen + 1); });
      };
      [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].forEach(d => grow(0, d.map(v => v / Math.sqrt(3)), .42, 0));
      return { b, s };
    },
    virus() {
      const b = [], s = [], n = 64;
      for (let i = 0; i < n; i++) {
        const y = 1 - (i + .5) * 2 / n, r = Math.sqrt(1 - y * y), a = i * 2.39996, p = [Math.cos(a) * r, y, Math.sin(a) * r];
        const at = b.push([p[0] * .58, p[1] * .58, p[2] * .58, .13, i % 3 ? 0 : 3]) - 1;
        if (i % 4 === 0) s.push([at, b.push([p[0] * .9, p[1] * .9, p[2] * .9, .085, 1]) - 1]);
      }
      return { b, s };
    },
    methane() {
      const b = [], s = [];
      [[-.36, .22, 0, 1], [.46, -.3, .2, .72]].forEach(([x, y, z, k]) => {
        const c = b.push([x, y, z, .27 * k, 3]) - 1;
        [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].forEach(d => s.push([c, b.push([x + d[0] * .25 * k, y + d[1] * .25 * k, z + d[2] * .25 * k, .16 * k, 2]) - 1]));
      });
      return { b, s };
    },
    dna() {
      const b = [], s = [], n = 17;
      for (let i = 0; i < n; i++) {
        const a = i * .52, y = (i / (n - 1) - .5) * 2.5, x = Math.cos(a) * .42, z = Math.sin(a) * .42;
        s.push([b.push([x, y, z, .095, 0]) - 1, b.push([-x, y, -z, .095, 1]) - 1]);
        if (i) s.push([b.length - 4, b.length - 2], [b.length - 3, b.length - 1]);
      }
      return { b, s };
    }
  };
  // One shaded ball picture per colour, drawn once and reused
  const balls = [['#d9fff5', '#62cdb7', '#0c4a48'], ['#ffd9de', '#ff5470', '#5e1030'], ['#fff7dd', '#f0c978', '#7a4a16'], ['#d3f3ff', '#3f9fc4', '#0b3450']].map(([hi, mid, low]) => {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const p = c.getContext('2d'), g = p.createRadialGradient(23, 20, 2, 32, 32, 31);
    g.addColorStop(0, hi); g.addColorStop(.42, mid); g.addColorStop(1, low);
    p.fillStyle = g; p.beginPath(); p.arc(32, 32, 31, 0, 7); p.fill();
    return c;
  });
  const orbs = $('.orb').map(c => ({ c, pen: c.getContext('2d'), ...SHAPES[c.dataset.kind](), band: c.closest('.band'), size: 0, now: calm ? 1 : 0 }));
  const fitOrbs = () => orbs.forEach(o => { o.size = 0; });
  function drawOrb(o, turn) {
    if (!o.size) {
      const k = Math.min(devicePixelRatio || 1, 2);
      o.size = o.c.clientWidth; o.c.width = o.size * k; o.c.height = o.c.clientHeight * k;
    }
    const { pen, c } = o, W = c.width, H = c.height, dna = o.c.dataset.kind === 'dna';
    const e = ease(o.now), R = (dna ? Math.min(W * .95, H * .325) : W * .46) * (.35 + .65 * e), wide = 1 + (1 - e) * 1.6;   // the parts fly together
    const ca = Math.cos(turn), sa = Math.sin(turn), tip = dna ? .16 : .42, cb = Math.cos(tip), sb = Math.sin(tip);
    const at = o.b.map(([x, y, z, r, k]) => {
      const x1 = x * ca + z * sa, z1 = z * ca - x * sa, y1 = y * cb - z1 * sb, z2 = z1 * cb + y * sb, f = 3.4 / (3.4 - z2);
      return { x: W / 2 + x1 * f * R * wide, y: H / 2 + y1 * f * R * wide, z: z2, r: r * f * R, k };
    });
    pen.clearRect(0, 0, W, H);
    const parts = at.map(p => [p.z, p]);
    o.s.forEach(([i, j]) => parts.push([(at[i].z + at[j].z) / 2 - .02, at[i], at[j]]));
    parts.sort((p, q) => p[0] - q[0]).forEach(([z, p, q]) => {
      pen.globalAlpha = e * clamp(.72 + z * .4, .3, 1);
      if (q) { pen.strokeStyle = '#d8efe8'; pen.lineWidth = R * .035; pen.beginPath(); pen.moveTo(p.x, p.y); pen.lineTo(q.x, q.y); pen.stroke(); }
      else pen.drawImage(balls[p.k], p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
    });
  }

  if (calm) {
    const once = () => { fitOrbs(); orbs.forEach(o => drawOrb(o, .6)); };
    once(); addEventListener('resize', once);
  } else {
    // ---------- Text: headings split into letters, paragraphs into words ----------
    const split = (h, letters) => {
      const text = h.textContent.trim(), bits = [];
      h.textContent = ''; h.classList.add('spread');
      if (letters) h.setAttribute('aria-label', text);
      text.split(/\s+/).forEach((w, i) => {
        if (i) h.append(' ');
        const word = make('span', 'w'); h.append(word);
        if (!letters) { word.textContent = w; bits.push(word); return; }
        word.setAttribute('aria-hidden', 'true');
        [...w].forEach(l => { const s = make('span', 'l'); s.textContent = l; word.append(s); bits.push(s); });
      });
      return bits;
    };
    const items = [];
    const add = (e, set, extra) => items.push({ e, set, band: e.closest('.band'), from: e.closest('.slot') || e, now: 0, last: -1, ...extra });

    function spread(it, p) {
      if (!it.spots) {                                         // how far each piece is from the middle of its line
        const lines = {};
        it.bits.forEach(b => { const l = lines[b.offsetTop] ||= [1e9, 0]; l[0] = Math.min(l[0], b.offsetLeft); l[1] = Math.max(l[1], b.offsetLeft + b.offsetWidth); });
        it.spots = it.bits.map(b => { const [a, z] = lines[b.offsetTop]; return (a + z) / 2 - b.offsetLeft - b.offsetWidth / 2; });
      }
      const n = it.bits.length, big = it.big;
      it.bits.forEach((b, i) => {
        const q = ease(clamp(p * 1.45 - .45 * i / n)), r = 1 - q;
        b.style.opacity = q > .995 ? '' : q.toFixed(3);
        b.style.transform = q > .995 ? '' : big
          ? `perspective(500px) translate3d(${(it.spots[i] * r * .92).toFixed(1)}px,${(r * 26).toFixed(1)}px,${(-r * 260).toFixed(0)}px) rotateX(${(-r * 75).toFixed(1)}deg)`
          : `translate(${(it.spots[i] * r * .4).toFixed(1)}px,${(r * 14).toFixed(1)}px)`;
      });
    }
    const text = (h, big) => { if (!h.children.length) add(h, spread, { bits: split(h, big), big }); };
    $('.band h2, .band .sub').forEach(h => text(h, true));
    $('.card h3, .topics p, .gas p, .lead, .bars h3, .bars p, .words p, .words h3, .certs b').forEach(h => text(h, false));

    // ---------- Cards: turn into place in 3D ----------
    const turn = (q, f) => $(q).forEach((e, i) => add(e, (it, p) => {
      const v = ease(p), r = 1 - v, done = v > .998;
      e.style.opacity = done ? '' : clamp(v * 1.5).toFixed(3);
      e.style.transform = done ? '' : f(r, i);
    }));
    const flip = (r, i) => `perspective(900px) translate3d(0,${(r * 70).toFixed(1)}px,${(-r * 280).toFixed(0)}px) rotateY(${(r * (i % 2 ? 80 : -80)).toFixed(1)}deg) rotateX(${(r * 22).toFixed(1)}deg)`;
    turn('.certs li', flip);
    turn('.topics article', r => `perspective(1000px) translate3d(0,${(r * 60).toFixed(1)}px,${(-r * 200).toFixed(0)}px) rotateX(${(-r * 58).toFixed(1)}deg)`);
    turn('.relay li', r => `perspective(700px) translateZ(${(-r * 160).toFixed(0)}px) rotateY(${(r * 75).toFixed(1)}deg)`);
    turn('.chips li', (r, i) => `perspective(600px) translate3d(0,${(r * 34).toFixed(1)}px,${(-r * 320).toFixed(0)}px) rotateX(${(r * (i % 2 ? 70 : -70)).toFixed(1)}deg)`);
    turn('.jobs li', r => `perspective(1000px) translate3d(${(r * 40).toFixed(1)}px,0,${(-r * 160).toFixed(0)}px) rotateX(${(-r * 62).toFixed(1)}deg)`);
    turn('.ways a', flip);
    $('.bar').forEach(e => add(e, (it, p) => { e.style.clipPath = p > .998 ? '' : `inset(0 ${((1 - ease(p)) * 100).toFixed(1)}% 0 0 round 99px)`; }));

    // ---------- Follow the scroll ----------
    const bands = [...new Set([...items, ...orbs].map(i => i.band))];
    const topIn = (e, band) => { let y = 0; while (e && e !== band) { y += e.offsetTop; e = e.offsetParent; } return y; };   // ignores our own transforms
    items.forEach(it => { if (it.bits) it.bits.forEach(b => { b.style.opacity = 0; }); else it.set(it, 0); });
    let running = false, drawn = 0;
    function frame(ms) {
      const vh = innerHeight, vw = document.documentElement.clientWidth, live = new Map();
      const end = 1 - (document.documentElement.scrollHeight - vh - scrollY) / (vh * .3);      // the last lines must finish at the page end
      bands.forEach(b => { const r = b.getBoundingClientRect(); if (r.top < vh && r.bottom > 0) live.set(b, r.top); });
      const act = items.filter(i => live.has(i.band));
      const goals = act.map(i => {
        const y = live.get(i.band) + topIn(i.from, i.band), late = i.bits ? 0 : i.e.offsetLeft / vw * .1;
        return clamp(Math.max((vh * (.97 - late) - y) / (vh * .36), end));
      });
      let busy = false;
      act.forEach((i, k) => {
        const d = goals[k] - i.now; i.now = Math.abs(d) < .002 ? goals[k] : i.now + d * .2;
        if (i.now !== i.last) { i.last = i.now; i.set(i, i.now); busy = true; }
      });
      const seen = orbs.filter(o => { if (!live.has(o.band)) return false; const r = o.c.getBoundingClientRect(); o.y = r.top; return r.top < vh && r.bottom > 0; });
      if (seen.length && ms - drawn > 30) {                    // about 30 pictures a second
        drawn = ms;
        seen.forEach(o => { o.now += (clamp((vh - o.y) / (vh * .4)) - o.now) * .2; drawOrb(o, ms / 2600 + scrollY / 420); });
      }
      running = busy || seen.length > 0;
      if (running) requestAnimationFrame(frame);
    }
    const wake = () => { if (!running) { running = true; requestAnimationFrame(frame); } };
    let wide = innerWidth;
    const again = () => { items.forEach(i => { if (i.bits) { i.spots = null; i.last = -1; } }); fitOrbs(); wake(); };
    addEventListener('scroll', wake, { passive: true });
    addEventListener('resize', () => { if (innerWidth !== wide) { wide = innerWidth; again(); } else wake(); });
    document.fonts?.ready.then(again);
    wake();

    // ---------- Mouse: cards lean towards the pointer ----------
    if (matchMedia('(hover:hover) and (pointer:fine)').matches) $('.certs li, .topics article, .ways a').forEach(e => {
      const it = items.find(i => i.e === e);
      e.addEventListener('pointermove', m => {
        if (it.now < 1) return;
        const x = (m.offsetX / e.offsetWidth - .5), y = (m.offsetY / e.offsetHeight - .5);
        if (m.target !== e) return;
        e.classList.add('lean'); e.style.transform = `perspective(700px) rotateY(${(x * 16).toFixed(1)}deg) rotateX(${(-y * 16).toFixed(1)}deg) scale(1.03)`;
      });
      e.addEventListener('pointerleave', () => { if (it.now === 1) e.style.transform = ''; setTimeout(() => e.classList.remove('lean'), 250); });
    });
  }
}
