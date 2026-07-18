// Navbar scroll effect
window.addEventListener('scroll', () => {
  const nav = document.getElementById('main-nav');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 40);
});

// Scroll-reveal for cards and sections
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.product-card, .about-card, .feature-item, .number-item')
    .forEach(el => { el.classList.add('reveal'); observer.observe(el); });

  // Animate numbers on About page
  document.querySelectorAll('.number-value[data-target]').forEach(el => {
    const target = +el.dataset.target;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 60));
      const tick = () => {
        current = Math.min(current + step, target);
        el.textContent = current.toLocaleString() + (target >= 1000 ? '+' : '');
        if (current < target) requestAnimationFrame(tick);
      };
      tick();
    }, { threshold: 0.5 });
    io.observe(el);
  });

  // Color swatch toggle
  document.querySelectorAll('.swatch').forEach(s => {
    s.addEventListener('click', () => {
      s.parentElement.querySelectorAll('.swatch').forEach(x => x.classList.remove('active'));
      s.classList.add('active');
    });
  });
});
