// Project cards, hover scrolling, filters and side preview
addEventListener('DOMContentLoaded', () => {
  const show = document.getElementById('showcase');
  const grid = document.getElementById('projects') || (show && show.querySelector('.slides'));
  if (!grid) return;
  const list = PROJECTS.slice(0, show ? 9 : PROJECTS.length);

  // Local screenshot if captured, otherwise a live screenshot from WordPress mShots
  const source = p => (window.LOCAL_SHOTS || []).includes(p.slug)
    ? `assets/projects/${p.slug}.jpg`
    : `https://s0.wp.com/mshots/v1/${encodeURIComponent(p.url)}?w=800&vpw=1280&vph=800&screen_height=12000`;

  // mShots returns a small 4:3 "generating" image on first request, so retry
  function load(img, url, tries = 0) {
    const probe = new Image();
    probe.onload = () => {
      const pending = url.startsWith('http') && probe.naturalWidth <= 400;
      if (!pending) { img.src = probe.src; img.hidden = false; }
      else if (tries < 6) setTimeout(() => load(img, url, tries + 1), 5000);
    };
    probe.onerror = () => { if (tries < 3) setTimeout(() => load(img, url, tries + 1), 5000); };
    probe.src = tries && url.startsWith('http') ? `${url}&r=${tries}` : url;
  }

  list.forEach(p => {
    const card = document.createElement('article');
    card.className = 'card project';
    card.dataset.cat = p.cat;
    card.innerHTML = `<a class="shot" href="${p.url}" target="_blank" rel="noopener">
        <span class="ph">${p.name}<br><small>${p.domain}</small></span>
        <img alt="Screenshot of ${p.name}" hidden></a>
      <div class="info"><h3>${p.name}</h3><p>${p.desc}</p>
      <div class="links"><a href="${p.url}" target="_blank" rel="noopener">Visit site ↗</a><button type="button">Side preview</button></div></div>`;
    grid.appendChild(card);

    const box = card.querySelector('.shot'), img = box.querySelector('img');
    load(img, source(p));
    const scroll = () => {
      const distance = Math.max(0, img.offsetHeight - box.offsetHeight);
      img.style.transition = `transform ${Math.max(1.5, distance / 140)}s linear`;
      img.style.transform = `translateY(-${distance}px)`;
    };
    const reset = () => { img.style.transition = 'transform 1s ease'; img.style.transform = 'translateY(0)'; };
    card.addEventListener('mouseenter', scroll);
    card.addEventListener('mouseleave', reset);
    box.addEventListener('focus', scroll);
    box.addEventListener('blur', reset);
    card.querySelector('button').addEventListener('click', () => open(p, img));
  });

  const startShow = () => show && makeCarousel(show, [...grid.children]);

  document.body.insertAdjacentHTML('beforeend', `<div class="overlay"></div>
    <aside class="drawer" aria-label="Project preview"><header><h3></h3><button class="close" aria-label="Close">×</button></header>
    <div class="tabs"><button data-mode="live">Live website</button><button data-mode="shot">Screenshot</button></div><div class="view"></div><footer><a class="btn" target="_blank" rel="noopener">Open live website</a></footer></aside>`);
  const drawer = document.querySelector('.drawer'), overlay = document.querySelector('.overlay');
  const view = drawer.querySelector('.view'), tabs = [...drawer.querySelectorAll('.tabs button')];
  function open(p, img) {
    drawer.querySelector('h3').textContent = p.name;
    drawer.querySelector('footer a').href = p.url;
    const local = (window.LOCAL_SHOTS || []).includes(p.slug);
    const show = mode => {
      tabs.forEach(t => t.classList.toggle('on', t.dataset.mode === mode));
      view.innerHTML = mode === 'live'
        ? `<iframe src="${p.url}" title="${p.name} live website"></iframe>`
        : img.hidden ? '<p>Screenshot is still loading.</p>' : `<img src="${img.src}" alt="${p.name} full preview">`;
      view.scrollTop = 0;
    };
    tabs.forEach(t => t.onclick = () => show(t.dataset.mode));
    show(local ? 'shot' : 'live');
    drawer.classList.add('open'); overlay.classList.add('open');
  }
  const close = () => { drawer.classList.remove('open'); overlay.classList.remove('open'); view.innerHTML = ''; };
  overlay.addEventListener('click', close);
  drawer.querySelector('.close').addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  document.querySelectorAll('.filters button').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.filters button').forEach(x => x.classList.toggle('on', x === b));
    grid.querySelectorAll('.project').forEach(c => c.hidden = b.dataset.f !== 'all' && c.dataset.cat !== b.dataset.f);
  }));
  startShow();
});
