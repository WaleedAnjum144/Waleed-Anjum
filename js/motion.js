// Carousels, testimonials and number count-up
(() => {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function carousel(root, cards) {
    const track = root.querySelector('.slides'), dots = root.querySelector('.dots');
    cards.forEach(c => track.appendChild(c));
    let index = 0, timer;
    const step = () => cards[0].offsetWidth + 22;
    const last = () => Math.max(0, cards.length - Math.round((track.parentElement.clientWidth + 22) / step()));
    function go(i) {
      const end = last();
      index = i > end ? 0 : i < 0 ? end : i;
      track.style.transform = `translateX(${-index * step()}px)`;
      dots.innerHTML = '';
      for (let n = 0; n <= end; n++) {
        const d = document.createElement('button');
        d.setAttribute('aria-label', `Slide ${n + 1}`);
        if (n === index) d.className = 'on';
        d.onclick = () => go(n);
        dots.appendChild(d);
      }
    }
    const stop = () => clearInterval(timer);
    const play = () => { stop(); if (!calm) timer = setInterval(() => go(index + 1), 4500); };
    root.querySelector('.prev').onclick = () => go(index - 1);
    root.querySelector('.next').onclick = () => go(index + 1);
    root.addEventListener('mouseenter', stop); root.addEventListener('mouseleave', play);
    root.addEventListener('focusin', stop); root.addEventListener('focusout', play);
    let x = null;
    track.addEventListener('touchstart', e => { x = e.touches[0].clientX; stop(); }, { passive: true });
    track.addEventListener('touchend', e => { const d = e.changedTouches[0].clientX - x; if (Math.abs(d) > 40) go(index + (d < 0 ? 1 : -1)); play(); });
    addEventListener('resize', () => go(index));
    go(0); play();
  }
  window.makeCarousel = carousel;

  // Hero: typing headline and drifting particles
  const type = document.getElementById('type');
  if (type && !calm) {
    const words = type.dataset.words.split('|'); let w = 0, n = words[0].length, back = true;
    (function tick() {
      n += back ? -1 : 1; type.textContent = words[w].slice(0, n) || ' ';
      let wait = back ? 40 : 85;
      if (back && n === 0) { back = false; w = (w + 1) % words.length; }
      else if (!back && n === words[w].length) { back = true; wait = 1900; }
      setTimeout(tick, wait);
    })();
  }
  document.querySelectorAll('#stars, .dotsfx').forEach(cv => {
    const x = cv.getContext('2d'); let pts = [];
    const size = () => { cv.width = cv.offsetWidth; cv.height = cv.offsetHeight; pts = Array.from({ length: Math.round(Math.min(90, cv.width / 15)) }, (_, i) => ({ x: Math.random() * cv.width, y: Math.random() * cv.height, v: .15 + Math.random() * .4, r: .6 + Math.random() * 1.6, c: i % 3 ? '150,255,225' : '180,150,255' })); };
    const paint = () => { x.clearRect(0, 0, cv.width, cv.height); pts.forEach(p => { x.fillStyle = `rgba(${p.c},.6)`; x.beginPath(); x.arc(p.x, p.y, p.r, 0, 7); x.fill(); }); };
    size(); paint(); addEventListener('resize', () => { size(); paint(); });
    if (!calm) (function draw() { pts.forEach(p => { p.y -= p.v; if (p.y < 0) p.y = cv.height; }); paint(); requestAnimationFrame(draw); })();
  });

  const t = document.getElementById('testimonials');
  if (t && typeof REVIEWS !== 'undefined') {
    // Real reviews from js/reviews.js; until then, clearly marked empty slots
    const items = REVIEWS.length ? REVIEWS : [1, 2, 3, 4].map(n => ({ empty: n }));
    carousel(t, !REVIEWS.length ? SAMPLES.map(sampleCard) : items.map(r => {
      const el = document.createElement('figure');
      el.className = 'quote' + (r.empty ? ' placeholder' : '');
      el.innerHTML = '<span class="mark">“</span><blockquote></blockquote><figcaption><b></b><small></small></figcaption>';
      el.querySelector('blockquote').textContent = r.empty ? 'This space is reserved for a client review.' : r.text;
      el.querySelector('b').textContent = r.empty ? `Review slot ${r.empty}` : `${r.name} ${'★'.repeat(r.rating)}`;
      el.querySelector('small').textContent = r.empty ? 'Awaiting client feedback' : (r.company || '');
      return el;
    }));
  }

  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting || calm) return;
    io.unobserve(e.target);
    const end = +e.target.dataset.count; let n = 0;
    e.target.textContent = 0;
    const id = setInterval(() => { e.target.textContent = ++n; if (n >= end) clearInterval(id); }, 900 / end);
  }));
  document.querySelectorAll('[data-count]').forEach(e => io.observe(e));
})();
