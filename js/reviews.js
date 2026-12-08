// Add REAL client reviews here (with the client's permission). Example format:
// { name: "Client name", company: "Company", rating: 5, text: "Their words" },
const REVIEWS = [
];

// Design samples shown only while REVIEWS is empty. They are NOT client feedback.

const SAMPLES = [
  {
    title: 'Business website',
    text: 'The website turned out exactly how we wanted. The layout is clean, everything works smoothly, and it looks great on mobile too. Waleed understood what we needed and handled the whole process professionally.'
  },
  {
    title: 'Figma to WordPress',
    text: 'Waleed did a great job converting our Figma design into a working WordPress website. The spacing, sections and overall design were very close to the original. He also made sure everything worked properly on different screen sizes.'
  },
  {
    title: 'Online store',
    text: 'We needed a store that was easy to manage without having to ask for help every time we wanted to make a change. The product layouts and overall experience came together really well. The website is also easy to navigate.'
  },
  {
    title: 'Front-End Development',
    text: 'The custom sections and responsive layouts were done really well. Waleed paid attention to the small details and made sure the design looked consistent across desktop, tablet and mobile. Communication was straightforward throughout.'
  },
  {
    title: 'Maintenance',
    text: 'Waleed helped us with website updates, layout fixes and a few improvements after launch. He understood the issues quickly and handled the changes without making things complicated. It was good having someone reliable to contact.'
  },
  {
    title: 'Video Editing',
    text: 'The final videos looked polished and matched the style we were going for. The editing, transitions and overall pacing made a noticeable difference. Waleed was easy to communicate with and understood the direction we wanted.'
  }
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
