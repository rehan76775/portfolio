// Content lists, photo gallery, stacking cards and scroll zoom
{
  const el = id => document.getElementById(id);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  // ---------- Photos: file, width, height, caption. Best work photos first ----------
  const work = [
    ['expo', 1200, 1600, 'Presenting Green Gas Consortia-G1, my project on faster biogas production'],
    ['cheque', 1180, 1360, 'Winner of the M. A. Raoof Innovative Startup Expo, 19 December 2024'],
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
    ['corridor', 970, 1480, 'A short break in the corridor'],
    ['shawl', 1240, 1456, 'Winter evening, blazer and shawl'],
    ['cap', 476, 901, 'Traditional cap and waistcoat'],
    ['waistcoat', 720, 1280, 'In a classic waistcoat']
  ];
  const all = [...work, ...people];
  const pic = ([f, w, h, c], i) => `<button class="shot" data-i="${i}"><span class="frame"><img src="photos/${f}.webp" width="${w}" height="${h}" loading="lazy" alt=""></span><span class="say">${c}</span></button>`;
  el('flow').innerHTML = work.map((p, i) => pic(p, i)).join('');
  el('wall').innerHTML = people.map((p, i) => pic(p, i + work.length)).join('');

  // ---------- Achievements ----------
  const wins = [
    ['Winner, Innovative Startup Expo', 'M. A. Raoof Innovative Startup Expo 2024, Faculty of Sciences, The University of Lahore. Awarded on 19 December 2024.', 'cheque'],
    ['Bronze Medal', 'BS Microbiology and Biotechnology, The University of Lahore.', 'formal'],
    ['Green Gas Consortia-G1', 'A microbial consortium I developed for the first two stages of biogas production, hydrolysis and acidogenesis.', 'expo'],
    ['Thesis on household biogas', 'Chemical and microbial analysis of the university biogas plant, and a design for household plants.', 'explain'],
    ['Leading people', 'President of the Society of Life Sciences, Project Management Head of the Lahore Microbiologist Association, and advisor to the IMBB Industrial Advisory Board.', 'convocation']
  ];
  el('stack').innerHTML = wins.map(([t, d, f], i) =>
    `<div class="slot" style="--i:${i}"><article class="card c${i + 1}"><div><h3>${t}</h3><p>${d}</p></div><img src="photos/${f}.webp" alt="" loading="lazy"></article></div>`).join('');

  el('certs').innerHTML = [
    ['Internship, Lab 330', 'The University of Lahore'],
    ['Current Tech in Bioinformatics', '1st National Hands-on Training Workshop, 2021'],
    ['Bioinformatics Training I', 'For wet lab life scientists'],
    ['AOAC International', 'Member'],
    ['GHC 2024', 'Organizer'],
    ['GHC 2024', "Participant, with Queen's University Belfast"],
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
    ['Now', 'Chief Research Officer', 'INNOVAC Biotechnologies'],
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
      const d = clamp((c.offsetLeft + c.offsetWidth / 2 - mid) / (c.offsetWidth * 1.15), -2.4, 2.4), a = Math.abs(d);
      c.style.transform = `perspective(1100px) translateX(${-d * 9}%) translateZ(${-a * 130}px) rotateY(${-clamp(d, -1, 1) * 38}deg)`;
      c.style.zIndex = 20 - Math.round(a * 6);
    });
  }
  flow.addEventListener('scroll', () => requestAnimationFrame(tilt), { passive: true });

  // ---------- Page scroll: stacking cards, photo zoom, colour mood ----------
  const slots = [...document.querySelectorAll('.slot')], pics = [...document.querySelectorAll('#wall .frame')];
  const skies = [...document.querySelectorAll('.sky i')], bands = [...document.querySelectorAll('[data-mood]')];
  function move() {
    const vh = innerHeight;
    let mood = 1;
    bands.forEach(b => { if (b.getBoundingClientRect().top < vh * .55) mood = +b.dataset.mood; });
    skies.forEach((s, i) => s.classList.toggle('on', i === mood - 1));
    if (calm) return;
    slots.forEach((s, i) => {
      const nextSlot = slots[i + 1]; if (!nextSlot) return;
      const k = clamp(1 - (nextSlot.getBoundingClientRect().top - s.getBoundingClientRect().top) / s.offsetHeight);
      s.firstElementChild.style.transform = `scale(${1 - k * .09}) rotateX(${-k * 5}deg)`;
      s.firstElementChild.style.filter = k > .02 ? `brightness(${1 - k * .35})` : '';
    });
    pics.forEach(f => {
      const r = f.getBoundingClientRect(); if (r.bottom < -80 || r.top > vh + 80) return;
      f.firstElementChild.style.transform = `scale(${1.28 - .28 * clamp((vh - r.top) / (vh * .75))})`;
    });
  }
  let due = false;
  const tick = () => { if (!due) { due = true; requestAnimationFrame(() => { due = false; move(); }); } };
  addEventListener('scroll', tick, { passive: true });
  addEventListener('resize', () => { tick(); tilt(); });
  move(); tilt();
}
