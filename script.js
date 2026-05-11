// ── THEME SWITCHER ────────────────────────────────────────
const themeBtn  = document.getElementById('theme-btn');
const themeIcon = document.getElementById('theme-icon');

themeBtn.addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  themeIcon.className = next === 'light' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
  localStorage.setItem('theme', next);
});

// Remember user's theme on page reload
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
  document.documentElement.setAttribute('data-theme', savedTheme);
  themeIcon.className = savedTheme === 'light' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
}

// ── GEOLOCATION GREETING ──────────────────────────────────
const greetingEl = document.getElementById('greeting');

if ('geolocation' in navigator) {
  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const { latitude, longitude } = position.coords;
      try {
        const res  = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`);
        const data = await res.json();
        const city = data.address.city || data.address.town || data.address.village || data.address.county || 'Your City';
        greetingEl.textContent = `Hello from ${city}! I'm a Web Developer`;
      } catch {
        greetingEl.textContent = "Hello! I'm a Web Developer";
      }
    },
    () => { greetingEl.textContent = "Hello! I'm a Web Developer"; }
  );
}

// ── SKILL FILTER ──────────────────────────────────────────
const skillBadges = document.querySelectorAll('.skill-badge');
const projectCards = document.querySelectorAll('.card');

skillBadges.forEach((badge) => {
  badge.addEventListener('click', () => {
    skillBadges.forEach(b => b.classList.remove('active'));
    badge.classList.add('active');
    const filter = badge.getAttribute('data-filter');
    projectCards.forEach((card) => {
      const tags = card.getAttribute('data-tags');
      card.classList.toggle('hidden', filter !== 'all' && !tags.includes(filter));
    });
  });
});

// ── CONTACT FORM ──────────────────────────────────────────
const contactForm  = document.getElementById('contact-form');
const formFeedback = document.getElementById('form-feedback');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  formFeedback.textContent = "✅ Message sent! I'll get back to you soon.";
  contactForm.reset();
  setTimeout(() => { formFeedback.textContent = ''; }, 5000);
});

// ── NAVBAR SHADOW ON SCROLL ───────────────────────────────
window.addEventListener('scroll', () => {
  document.getElementById('navbar').style.boxShadow =
    window.scrollY > 20 ? '0 4px 24px rgba(0,0,0,0.15)' : 'none';
});