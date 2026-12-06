// Add REAL client reviews here (with the client's permission). Example format:
// { name: "Client name", company: "Company", rating: 5, text: "Their words" },
const REVIEWS = [
];

// Design samples shown only while REVIEWS is empty. They are NOT client feedback.
const SAMPLES = [
  { title: 'Business website', text: 'Sample text: the client describes the site they needed and how the finished pages turned out.' },
  { title: 'Figma to WordPress', text: 'Sample text: the client comments on how closely the build matched the design on desktop and mobile.' },
  { title: 'Online store', text: 'Sample text: the client explains how easy it is to manage products and content after launch.' },
  { title: 'Website redesign', text: 'Sample text: the client compares the old site with the new one and says what improved.' },
  { title: 'Maintenance', text: 'Sample text: the client talks about response times and how updates or fixes were handled.' },
  { title: 'Landing page', text: 'Sample text: the client describes the goal of the page and the experience of working together.' }
];
function sampleCard(s, n) {
  const el = document.createElement('figure');
  el.className = 'quote sample';
  el.innerHTML = `<span class="badge">Sample layout · not a real review</span><div class="stars off">★★★★★</div><blockquote>${s.text}</blockquote><figcaption><i>${n + 1}</i><span><b>Client name</b><small>${s.title} · Company</small></span></figcaption>`;
  return el;
}

(() => {
  const box = document.getElementById('reviews');
  if (!box) return;
  if (!REVIEWS.length) {
    SAMPLES.forEach((s, n) => box.appendChild(sampleCard(s, n)));
    return;
  }
  REVIEWS.forEach(r => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = '<div class="stars"></div><p></p><h3></h3><small></small>';
    card.querySelector('.stars').textContent = '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating);
    card.querySelector('p').textContent = `“${r.text}”`;
    card.querySelector('h3').textContent = r.name;
    card.querySelector('small').textContent = r.company || '';
    box.appendChild(card);
  });
})();
