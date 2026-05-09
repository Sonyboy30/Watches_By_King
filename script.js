// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Carousel
(function () {
  const slides = document.querySelectorAll('.carousel-slide');
  const numEl = document.getElementById('slideNum');
  const totalEl = document.getElementById('slideTotal');
  const prev = document.querySelector('.carousel-btn.prev');
  const next = document.querySelector('.carousel-btn.next');
  if (!slides.length) return;

  let i = 0;
  totalEl.textContent = slides.length;

  function go(n) {
    slides[i].classList.remove('active');
    i = (n + slides.length) % slides.length;
    slides[i].classList.add('active');
    numEl.textContent = i + 1;
  }

  prev.addEventListener('click', () => go(i - 1));
  next.addEventListener('click', () => go(i + 1));

  // Auto-advance every 5s
  setInterval(() => go(i + 1), 5000);
})();
