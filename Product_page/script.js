/* ============================================
   ARCADIA HOBBY HOUSE — script.js
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ─── Hero particles ─── */
  const container = document.getElementById('heroParticles');
  if (container) {
    for (let i = 0; i < 40; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      const size = Math.random() * 3 + 1.5;
      p.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;width:${size}px;height:${size}px;animation-duration:${Math.random()*12+8}s;animation-delay:${Math.random()*8}s;opacity:${Math.random()*.5+.2};`;
      container.appendChild(p);
    }
  }

  /* ─── Scroll reveal ─── */
  const revealEls = document.querySelectorAll('.product-card, .category-card, .section-header, .shipping-inner, .community-card, .stat-item');
  revealEls.forEach((el, i) => {
    el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 6) * 0.07}s`;
  });
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => revealObserver.observe(el));

  /* ─── Cart Toast ─── */
  const toast       = document.getElementById('cartToast');
  const toastProduct= document.getElementById('toastProduct');
  const toastPrice  = document.getElementById('toastPrice');
  const toastClose  = document.getElementById('toastClose');
  let toastTimer;

  function showToast(name, price) {
    toastProduct.textContent = name;
    toastPrice.textContent   = price;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3500);
  }

  toastClose.addEventListener('click', () => {
    clearTimeout(toastTimer);
    toast.classList.remove('show');
  });

  /* ─── Add to Cart buttons ─── */
  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const name  = btn.dataset.name  || 'Product';
      const price = btn.dataset.price || '';

      // Bounce the button
      btn.style.transform = 'scale(1.35)';
      setTimeout(() => btn.style.transform = '', 200);

      showToast(name, price);
    });
  });

  /* ─── Wishlist toggle ─── */
  document.querySelectorAll('.wishlist-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const icon = btn.querySelector('i');
      const isWished = icon.classList.contains('bi-heart-fill');
      icon.classList.toggle('bi-heart-fill', !isWished);
      icon.classList.toggle('bi-heart', isWished);
      btn.style.transform = 'scale(1.3)';
      setTimeout(() => btn.style.transform = '', 180);
    });
  });

  /* ─── Smooth scroll for anchor links ─── */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  /* ─── Floating card parallax ─── */
  const heroSection   = document.querySelector('.hero-section');
  // Exclude carousel cards so the carousel slides don't get "parallax" translated.
  const floatingCards = document.querySelectorAll('.floating-card:not(#heroCarousel .floating-card)');
  if (heroSection && floatingCards.length) {
    heroSection.addEventListener('mousemove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      const cx = (e.clientX - rect.left) / rect.width - 0.5;
      const cy = (e.clientY - rect.top)  / rect.height - 0.5;
      floatingCards.forEach((card, i) => {
        const f = (i + 1) * 6;
        card.style.transform = `translate(${cx*f}px, ${cy*f}px)`;
      });
    });
    heroSection.addEventListener('mouseleave', () => {
      floatingCards.forEach(card => card.style.transform = '');
    });
  }

  /* ─── Hero carousel: click to advance ─── */
  const heroCarouselEl = document.getElementById('heroCarousel');
  if (heroCarouselEl && window.bootstrap?.Carousel) {
    const heroCarousel = window.bootstrap.Carousel.getOrCreateInstance(heroCarouselEl, {
      interval: 2500,
      ride: 'carousel',
      wrap: true
    });

    heroCarouselEl.addEventListener('click', (e) => {
      // Don't interfere with the built-in arrow buttons.
      if (e.target.closest('.carousel-control-prev, .carousel-control-next')) return;
      heroCarousel.next();
    });
  }

});
