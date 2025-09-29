// Live Construction - JS
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
burger?.addEventListener('click', () => {
  const isOpen = nav.style.display === 'flex';
  nav.style.display = isOpen ? 'none' : 'flex';
  burger.setAttribute('aria-expanded', String(!isOpen));
});

// Reveal on scroll
const revealEls = document.querySelectorAll('.reveal');
const onScroll = () => {
  const trigger = window.innerHeight * 0.9;
  revealEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if(rect.top < trigger) el.classList.add('visible');
  });
};
window.addEventListener('scroll', onScroll);
window.addEventListener('load', onScroll);

// WhatsApp submit
const form = document.getElementById('quoteForm');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(form);
  const name = data.get('name');
  const phone = data.get('phone');
  const email = data.get('email');
  const service = data.get('service');
  const message = data.get('message');
  const text = `Hola! Soy ${name}.\nTel: ${phone}\nEmail: ${email}\nServicio: ${service}\nDetalles: ${message}`;
  const url = `https://wa.me/593983706294?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank');
});
