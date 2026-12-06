// Show-all button and active menu link while scrolling
addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('projects'), more = document.getElementById('more');
  more.addEventListener('click', () => { const clipped = grid.classList.toggle('clip'); more.textContent = clipped ? 'Show all projects' : 'Show fewer'; if (clipped) document.getElementById('work').scrollIntoView(); });
  document.querySelectorAll('.filters button').forEach(b => b.addEventListener('click', () => {
    const all = b.dataset.f === 'all';
    grid.classList.toggle('clip', all); more.hidden = !all; more.textContent = 'Show all projects';
  }));
  const links = [...document.querySelectorAll('.nav > a:not(.btn)')];
  const mark = () => {
    let current = links[0];
    links.forEach(a => { const s = document.querySelector(a.getAttribute('href')); if (s && s.getBoundingClientRect().top < 160) current = a; });
    links.forEach(a => a.classList.toggle('active', a === current));
  };
  addEventListener('scroll', mark, { passive: true }); mark();
});
