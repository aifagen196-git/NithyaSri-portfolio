// scroll reveal
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// theme toggle — defaults to LIGHT, remembers choice
const root = document.documentElement;
const toggle = document.getElementById('themeToggle');
const saved = localStorage.getItem('nsr-theme');
if (saved === 'dark') { root.removeAttribute('data-theme'); toggle.textContent = '🌙'; }
else { root.setAttribute('data-theme', 'light'); toggle.textContent = '☀️'; }
toggle.addEventListener('click', () => {
  const isLight = root.getAttribute('data-theme') === 'light';
  if (isLight) { root.removeAttribute('data-theme'); toggle.textContent = '🌙'; localStorage.setItem('nsr-theme', 'dark'); }
  else { root.setAttribute('data-theme', 'light'); toggle.textContent = '☀️'; localStorage.setItem('nsr-theme', 'light'); }
});
