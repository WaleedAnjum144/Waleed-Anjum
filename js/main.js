// Mobile menu, scroll reveal and contact forms
const burger = document.querySelector('.burger'), nav = document.querySelector('.nav');
const setMenu = open => { nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); document.body.classList.toggle('locked', open); };
burger.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
matchMedia('(min-width: 961px)').addEventListener('change', () => setMenu(false));

document.querySelectorAll('.year').forEach(e => e.textContent = new Date().getFullYear());

if ('IntersectionObserver' in window) {
  document.documentElement.classList.add('js');
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

document.querySelectorAll('form[data-subject]').forEach(form => form.addEventListener('submit', e => {
  e.preventDefault();
  const subject = form.dataset.subject;
  const text = [...new FormData(form)].map(([k, v]) => `${k}: ${v}`).join('\n');
  if (e.submitter && e.submitter.dataset.via === 'mail') {
    location.href = `mailto:waleedanjum482@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  } else {
    window.open(`https://wa.me/923067123116?text=${encodeURIComponent(subject + '\n' + text)}`, '_blank', 'noopener');
  }
}));
