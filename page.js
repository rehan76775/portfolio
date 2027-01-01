// Content lists, photo gallery, stacking cards and scroll zoom
{
  const el = id => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  // ---------- Photos: file, width, height, caption. Best work photos first ----------
  const work = [
    ['expo', 1200, 1600, 'Presenting Green Gas Consortia-G1, my project on faster biogas production'],
    ['stage', 1600, 900, 'On stage with the winner\'s cheque, M. A. Raoof Innovative Startup Expo, 19 December 2024'],
    ['conference', 1600, 1200, 'Receiving my organizing member certificate at the Global Health Conference 2024'],
    ['award', 1280, 960, 'A proud moment after presenting my household biogas plant design'],
    ['explain', 960, 1280, 'Explaining how the plant was monitored and sampled'],
    ['field', 1200, 1600, 'Taking field measurements with a teammate'],
    ['talk', 960, 1280, 'Walking the audience through my research method'],
    ['sample', 1200, 1600, 'Checking a sample on site'],
    ['point', 960, 1280, 'Pointing out a key step in the study'],
    ['convocation', 1200, 1600, 'At the university convocation'],
    ['covid', 1200, 1600, 'Beside a COVID-19 RNA isolation kit display'],
    ['testing', 1200, 1600, 'Testing in the field while a teammate records the results'],
    ['podium', 960, 1280, 'At the podium, with the study workflow on screen']
  ];
  const people = [
    ['formal', 1200, 1600, 'Formal portrait'],
    ['jacket', 1086, 1448, 'Outdoors, away from the bench'],
    ['shirt', 1169, 1600, 'Shirt-and-tie portrait'],
    ['event', 896, 1195, 'At a formal event'],
    ['suit', 1015, 1460, 'Three-piece suit, outdoors'],
    ['guests', 1080, 728, 'With colleagues and guests on campus'],
    ['corridor', 970, 1480, 'A short break in the corridor'],
    ['shawl', 1240, 1456, 'Winter evening, blazer and shawl'],
    ['cap', 476, 901, 'Traditional cap and waistcoat'],
    ['waistcoat', 720, 1280, 'In a classic waistcoat']
  ];
  const all = [...work, ...people];
  const pic = ([f, w, h, c], i) => `<button class="shot" data-i="${i}"><span class="frame"><img src="photos/small/${f}.webp" decoding="async" width="${w}" height="${h}" loading="lazy" alt=""></span><span class="say">${c}</span></button>`;
  el('flow').innerHTML = work.map((p, i) => pic(p, i)).join('');
  el('wall').innerHTML = people.map((p, i) => pic(p, i + work.length)).join('');

  // ---------- Achievements ----------
  const wins = [
    ['Winner, Innovative Startup Expo', 'M. A. Raoof Innovative Startup Expo 2024, Faculty of Sciences, The University of Lahore. Awarded on 19 December 2024.', 'stage-card'],
    ['Bronze Medal', 'BS Microbiology and Biotechnology, The University of Lahore.', 'formal'],
    ['Green Gas Consortia-G1', 'A microbial consortium I developed for the first two stages of biogas production, hydrolysis and acidogenesis.', 'expo'],
    ['Thesis on household biogas', 'Chemical and microbial analysis of the university biogas plant, and a design for household plants.', 'explain'],
    ['Leading people', 'President of the Society of Life Sciences, Project Management Head of the Lahore Microbiologist Association, and advisor to the IMBB Industrial Advisory Board.', 'convocation']
  ];
  el('stack').innerHTML = wins.map(([t, d, f], i) =>
    `<div class="slot" style="--i:${i}"><article class="card c${i + 1}"><div><h3>${t}</h3><p>${d}</p></div><img src="photos/small/${f}.webp" srcset="photos/small/${f}.webp 660w, photos/${f}.webp 1200w" sizes="(max-width:760px) 220px, 44vw" alt="" loading="lazy" decoding="async"></article></div>`).join('');

  el('certs').innerHTML = [
    ['Internship, Lab 330', 'The University of Lahore'],
    ['Current Tech in Bioinformatics', '1st National Hands-on Training Workshop, 2021'],
    ['Bioinformatics Training I', 'For wet lab life scientists'],
    ['AOAC International', 'Member'],
    ['Global Health Conference 2024', 'Organizing member, 13 to 15 November 2024'],
    ['Global Health Conference 2024', "Participant. Held with Queen's University Belfast"],
    ['MH Qazi Bio-Innovative Exhibition', '2024'],
    ['Innovation Olympiad 3.0', 'Event management team, 2023'],
    ['Idea Development Expo', '2023'],
    ["Fresher's Week", 'Conducted as Vice President, Society of Life Sciences'],
    ['World Day for Cultural Diversity', 'See Pakistan 2023'],
    ['Management Trainee Programme', 'Participant'],
    ['Forensics in Science', 'Participant'],
    ['Math War 4', 'Participant']
  ].map(([t, d]) => `<li class="glass"><b>${t}</b><span>${d}</span></li>`).join('');

  // ---------- Projects: start and end year on a 2021 to 2024 scale ----------
  el('bars').innerHTML = [
    ['Microbial consortia development', 'Lead researcher', 2021, 2024, 'Optimised consortia for biogas production and waste treatment at the UOL Biogas Plant.'],
    ['Aptamer-based drug discovery', 'Principal researcher', 2022, 2024, 'Designed and screened RNA and DNA aptamers, on the computer and in the wet lab.'],
    ['Biogas optimisation study', 'Researcher', 2021, 2022, 'Biochemical and microbial analysis of the university biogas plant.']
  ].map(([t, r, a, b, d]) => `<article><div class="bar" style="margin-left:${(a - 2021) * 25}%;width:${(b - a + 1) * 25}%"><b>${a}–${b}</b></div><h3>${t}</h3><p>${r}. ${d}</p></article>`).join('');

  el('skills').innerHTML = ['Bacterial culture and streaking', 'Isolation of bacteria, fungi and viruses', 'Gram and acid-fast staining', 'Plaque formation', 'Microscopy', 'Consortia design', 'Aptamer synthesis', 'Molecular docking', 'Primer design', 'Real-time PCR', 'BOD and COD analysis', 'Anaerobic digestion', 'Titration', 'SPSS', 'HTML and web development']
    .map(s => `<li>${s}</li>`).join('');

  el('jobs').innerHTML = [
    ['Since June 2026', 'Chief Research Officer', 'INNOVAC Biotechnologies'],
    ['3 years', 'Researcher', 'Molecular Biology and Vaccine Design Lab (Lab 330), The University of Lahore'],
    ['1 year', 'Researcher', 'UOL Biogas Plant, The University of Lahore'],
    ['Leadership', 'President', 'Society of Life Sciences, The University of Lahore'],
    ['Leadership', 'Project Management Head', 'Lahore Microbiologist Association'],
    ['Advisory', 'Advisor', 'Industrial Advisory Board, IMBB, The University of Lahore'],
    ['Teaching', 'Teacher', 'Oxford Grammar School, Lahore'],
    ['10 years', 'Home tutor', 'Independent, Lahore'],
    ['7 days', 'Pharmaceutical intern', 'Almasood Pharmaceuticals, Lahore']
  ].map(([w, t, p]) => `<li><span>${w}</span><div><h3>${t}</h3><p>${p}</p></div></li>`).join('');

  // ---------- Photo viewer ----------
  const view = el('view'); let now = 0;
  const show = i => { now = (i + all.length) % all.length; const [f, w, h, c] = all[now]; const b = el('big'); b.src = `photos/${f}.webp`; b.width = w; b.height = h; b.alt = c; el('said').textContent = c; if (!calm) b.animate([{ transform: 'scale(.86)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' }); };
  document.querySelectorAll('.shot').forEach(s => s.addEventListener('click', () => { show(+s.dataset.i); view.showModal(); }));
  el('shut').onclick = () => view.close();
  el('back').onclick = () => show(now - 1); el('fore').onclick = () => show(now + 1);
  view.addEventListener('click', e => { if (e.target === view) view.close(); });
  view.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') show(now - 1); if (e.key === 'ArrowRight') show(now + 1); });

  // ---------- Sideways 3D gallery ----------
  const flow = el('flow'), cards = [...flow.children];
  const step = d => flow.scrollBy({ left: d * (cards[1].offsetLeft - cards[0].offsetLeft), behavior: calm ? 'auto' : 'smooth' });
  el('prev').onclick = () => step(-1); el('next').onclick = () => step(1);
  flow.addEventListener('keydown', e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); step(e.key === 'ArrowLeft' ? -1 : 1); } });
  function tilt() {
    if (calm) return;
    const mid = flow.scrollLeft + flow.clientWidth / 2;
    cards.forEach(c => {
      const d = (c.offsetLeft + c.offsetWidth / 2 - mid) / (c.offsetWidth * 1.15), a = Math.abs(d);
      if (a > 2.4) { c.style.transform = ''; return; }          // far cards cost no memory
      c.style.transform = `perspective(1100px) translateX(${-d * 9}%) translateZ(${-a * 130}px) rotateY(${-clamp(d, -1, 1) * 38}deg)`;
      c.style.zIndex = 20 - Math.round(a * 6);
    });
  }
  flow.addEventListener('scroll', () => requestAnimationFrame(tilt), { passive: true });

  // ---------- Moving colour sky: painted on one tiny canvas, stretched by CSS ----------
  const MOODS = [
    ['#063038', '#138b86', '#b52d55', '#0e6d9c', '#8a5a24'],
    ['#26202f', '#c02a5a', '#0f7f86', '#a85a1c', '#0c5560'],
    ['#142441', '#1670a8', '#c23a4e', '#138777', '#a0662a'],
    ['#25231f', '#b8641f', '#12857f', '#b32a5a', '#0b5a5c']
  ].map(m => m.map(c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16))));
  const sky = el('sky'), ink = sky.getContext('2d');
  const now3 = MOODS[0].map(c => [...c]);
  let goal = MOODS[0], painted = 0;

  // Drifting molecules and a flowing DNA strand, drawn as thin lines on one small canvas
  const net = el('net'), pen = net.getContext('2d');
  let NW = 0, NH = 0, drawn = 0;
  const rnd = (n => () => (n = (n * 16807) % 2147483647) / 2147483647)(41);
  const hex = Array.from({ length: 11 }, () => ({ x: rnd(), y: rnd(), r: 13 + rnd() * 20, v: .004 + rnd() * .008, w: rnd() * 6, t: rnd() > .45, c: rnd() }));
  const fit = () => { NW = net.width = Math.min(innerWidth, 1400); NH = net.height = Math.round(NW * innerHeight / innerWidth); };
  // One shaded ball per colour, drawn once: two strands, then the base pairs
  const BEADS = [['#e2fff7', '#6fd6c0', '#0d4f4c'], ['#ffdfe4', '#ff6c84', '#611233'], ['#fff6d8', '#f2c76e', '#754512'], ['#d8f4ff', '#4fb4dc', '#0c3854'], ['#ffe6d8', '#ff9a72', '#6e2a17'], ['#efe8ff', '#ab94f0', '#35246b']];
  const beads = BEADS.map(([hi, main, low]) => {
    const c = document.createElement('canvas'); c.width = c.height = 32;
    const p = c.getContext('2d'), g = p.createRadialGradient(11, 10, 1, 16, 16, 15.5);
    g.addColorStop(0, hi); g.addColorStop(.42, main); g.addColorStop(1, low);
    p.fillStyle = g; p.beginPath(); p.arc(16, 16, 15.5, 0, 7); p.fill();
    return c;
  });
  function molecules(ms) {
    if (ms - drawn < 40 || document.hidden) return;          // about 25 frames a second is enough
    drawn = ms;
    const t = ms / 1000, tint = c => c < .34 ? '169,227,213' : c < .67 ? '255,140,160' : '240,217,160';
    pen.clearRect(0, 0, NW, NH); pen.lineWidth = 1.4;
    // DNA molecule across the screen: shaded balls and sticks, far side first
    const gap = 17, n = Math.ceil(NW / gap) + 8, amp = Math.min(84, NW * .17), parts = [];
    for (let i = 0; i < n; i++) {
      const x = i * gap - 50, mid = NH * .62 - x * .32 + Math.sin(t * .25) * 24, a = i * .36 + t * .55, pair = i * 7 % 3 ? 2 : 4;
      const on = (b, k) => { const h = Math.sin(b) * k; return [x + h * .3 * amp, mid + h * amp, Math.cos(b) * k]; };   // leaned to sit square on the strand
      const A = on(a, 1), B = on(a + 2.5, 1), mix = k => A.map((v, j) => v + (B[j] - v) * k);
      parts.push([(A[2] + B[2]) / 2 - .05, A, B]);
      [[A, 6.5, 0], [mix(.27), 4, pair], [mix(.42), 4, pair], [mix(.58), 4, pair + 1], [mix(.73), 4, pair + 1], [B, 6.5, 1]].forEach(([p, r, c]) => parts.push([p[2], p, null, r, c]));
      if (i) { const o = parts.old; parts.push([(A[2] + o[0][2]) / 2 - .05, A, o[0], 3, 0], [(B[2] + o[1][2]) / 2 - .05, B, o[1], 3, 1]); }
      parts.old = [A, B];
    }
    parts.sort((p, q) => p[0] - q[0]).forEach(([z, p, q, r, c]) => {
      pen.globalAlpha = .34 + z * .2;
      if (q) { pen.lineWidth = r || 1.6; pen.strokeStyle = r ? BEADS[c][1] : '#d8efe8'; pen.beginPath(); pen.moveTo(p[0], p[1]); pen.lineTo(q[0], q[1]); pen.stroke(); }
      else { const k = r * (1 + z * .28); pen.drawImage(beads[c], p[0] - k, p[1] - k, k * 2, k * 2); }
    });
    pen.globalAlpha = 1; pen.lineWidth = 1.4;
    // Ring molecules floating upwards
    hex.forEach(h => {
      const y = (1.15 - ((h.y + t * h.v) % 1.3)) * NH, x = h.x * NW + Math.sin(t * .3 + h.w) * 18, a = h.w + t * .12;
      const at = k => [x + Math.cos(a + k * Math.PI / 3) * h.r, y + Math.sin(a + k * Math.PI / 3) * h.r];
      pen.strokeStyle = `rgba(${tint(h.c)},.3)`; pen.fillStyle = `rgba(${tint(h.c)},.42)`;
      pen.beginPath(); for (let k = 0; k < 6; k++) pen.lineTo(...at(k)); pen.closePath(); pen.stroke();
      for (let k = 0; k < 6; k += h.t ? 2 : 3) {
        const [px, py] = at(k), ex = px + (px - x) * .75, ey = py + (py - y) * .75;
        pen.beginPath(); pen.moveTo(px, py); pen.lineTo(ex, ey); pen.stroke();
        pen.beginPath(); pen.arc(ex, ey, 3, 0, 7); pen.fill();
      }
    });
  }
  function paint(ms) {
    if (ms - painted > 55 && !document.hidden) {
      painted = ms;
      now3.forEach((c, i) => c.forEach((v, k) => { c[k] += (goal[i][k] - v) * .06; }));
      const t = ms / 5200, W = sky.width, H = sky.height, rgb = (c, a) => `rgba(${c.map(Math.round)},${a})`;
      ink.fillStyle = rgb(now3[0], 1); ink.fillRect(0, 0, W, H);
      [[.2, .25, 1, .7], [.85, .8, -1.2, .75], [.8, .2, .8, .6], [.15, .85, -.9, .5]].forEach(([x, y, k, a], i) => {
        const cx = (x + Math.sin(t * k + i) * .2) * W, cy = (y + Math.cos(t * k * .8 + i * 2) * .16) * H;
        const g = ink.createRadialGradient(cx, cy, 0, cx, cy, Math.max(W, H) * .55);
        g.addColorStop(0, rgb(now3[i + 1], a)); g.addColorStop(1, rgb(now3[i + 1], 0));
        ink.fillStyle = g; ink.fillRect(0, 0, W, H);
      });
    }
    molecules(ms);
    if (!calm) requestAnimationFrame(paint);
  }

  // ---------- Light version of the opening, for devices without 3D ----------
  const story = el('story'), pose = document.querySelector('.still'), caps = [...document.querySelectorAll('.cap')];
  function still() {
    if (calm || document.documentElement.classList.contains('gl')) return;
    const r = story.getBoundingClientRect(), s = clamp(-r.top / (r.height - innerHeight)) * 3;
    if (r.bottom < 0) return;
    const z = s < 1 ? 1 + s * .7 : s < 2 ? 1.7 - (s - 1) * 1.05 : .65 + (s - 2) * .6;
    pose.style.setProperty('--z', z.toFixed(3));
    pose.style.opacity = clamp((2.9 - s) * 3);
    document.querySelector('.hint').style.opacity = clamp(1 - s * 5);
    caps.forEach((c, i) => { const o = clamp(1.9 - Math.abs(s - i) * 4.2); c.style.opacity = o; c.inert = o < .05; });
  }

  // ---------- Page scroll: stacking cards, photo zoom, colour mood ----------
  const slots = [...document.querySelectorAll('.slot')], pics = [...document.querySelectorAll('#wall .frame')];
  const bands = [...document.querySelectorAll('[data-mood]')];
  function move() {
    const vh = innerHeight;
    let mood = 1;
    bands.forEach(b => { if (b.getBoundingClientRect().top < vh * .55) mood = +b.dataset.mood; });
    goal = MOODS[mood - 1];
    still();
    if (calm) return;
    slots.forEach((s, i) => {
      const nextSlot = slots[i + 1]; if (!nextSlot) return;
      const k = clamp(1 - (nextSlot.getBoundingClientRect().top - s.getBoundingClientRect().top) / s.offsetHeight);
      s.firstElementChild.style.transform = `scale(${1 - k * .09}) rotateX(${-k * 5}deg)`;
    });
    pics.forEach(f => {
      const r = f.getBoundingClientRect(); if (r.bottom < -80 || r.top > vh + 80) return;
      f.firstElementChild.style.transform = `scale(${1.28 - .28 * clamp((vh - r.top) / (vh * .75))})`;
    });
  }
  let due = false;
  const tick = () => { if (!due) { due = true; requestAnimationFrame(() => { due = false; move(); }); } };
  addEventListener('scroll', tick, { passive: true });
  let wide = 0;
  const refit = () => { if (innerWidth !== wide) { wide = innerWidth; fit(); } };      // ignores the phone's address bar
  addEventListener('resize', () => { refit(); tick(); tilt(); });
  refit(); move(); tilt(); paint(1000);
}

// ---------- Visit counter: one visit per browser session, no visitor data kept ----------
{
  const box = document.getElementById('visits'), KEY = 'visit-counted';
  let seen = false;
  try { seen = !!sessionStorage.getItem(KEY); } catch {}
  const fresh = !seen && /(^|\.)rehanrashed\.space$/.test(location.hostname);      // test copies only read the number
  fetch('https://fiekzljqfkxtjyfpdtvs.supabase.co/rest/v1/rpc/visit', {
    method: 'POST',
    headers: { apikey: 'sb_publishable_sshUK5ZHzcduQG74rBrt0Q_gPkmqy_c', 'Content-Type': 'application/json' },      // public key, safe to show
    body: JSON.stringify({ fresh })
  }).then(r => r.ok ? r.json() : Promise.reject()).then(n => {
    if (fresh) try { sessionStorage.setItem(KEY, '1'); } catch {}
    if (!(n > 0)) return;
    box.children[0].textContent = n.toLocaleString('en');
    box.children[1].textContent = n === 1 ? 'visit to this website' : 'visits to this website';
    box.hidden = false;
  }).catch(() => {});      // if the counter cannot be reached, the line stays hidden
}
