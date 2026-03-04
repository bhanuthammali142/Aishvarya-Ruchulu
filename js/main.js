/* ===================================================
   AISHWARYA RUCHULU — Main JavaScript
   =================================================== */

'use strict';

/* ── Navbar Scroll ── */
(function () {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  const onScroll = () => {
    if (window.scrollY > 60) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ── Hero BG Zoom ── */
(function () {
  const bg = document.querySelector('.hero-bg');
  if (!bg) return;
  setTimeout(() => bg.classList.add('zoomed'), 100);
})();

/* ── Hamburger / Mobile Nav ── */
(function () {
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  const closeBtn  = document.getElementById('mobileNavClose');
  if (!hamburger || !mobileNav) return;

  const toggle = (open) => {
    hamburger.classList.toggle('open', open);
    mobileNav.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  };

  hamburger.addEventListener('click', () => toggle(!mobileNav.classList.contains('open')));
  closeBtn && closeBtn.addEventListener('click', () => toggle(false));
  mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggle(false)));
})();

/* ── Scroll Reveal ── */
(function () {
  const selectors = '.reveal, .reveal-left, .reveal-right';
  const els = document.querySelectorAll(selectors);
  if (!els.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  els.forEach(el => io.observe(el));
})();

/* ── Active Nav Link ── */
(function () {
  const links = document.querySelectorAll('.nav-links a');
  const path  = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
})();

/* ── Lightbox ── */
(function () {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  if (!lightbox) return;

  document.querySelectorAll('[data-lightbox]').forEach(el => {
    el.addEventListener('click', () => {
      const src = el.dataset.lightbox;
      lightboxImg.src = src;
      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  const close = () => {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    lightboxImg.src = '';
  };

  lightboxClose && lightboxClose.addEventListener('click', close);
  lightbox.addEventListener('click', e => { if (e.target === lightbox) close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();

/* ── Menu Tabs ── */
(function () {
  const tabs     = document.querySelectorAll('.menu-tab');
  const sections = document.querySelectorAll('.menu-section');
  if (!tabs.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      tabs.forEach(t => t.classList.remove('active'));
      sections.forEach(s => s.classList.remove('active'));
      tab.classList.add('active');
      const sec = document.getElementById('menu-' + target);
      if (sec) sec.classList.add('active');
    });
  });
})();

/* ── Gallery Filter (Gallery Page) ── */
(function () {
  const filters = document.querySelectorAll('.filter-btn');
  const items   = document.querySelectorAll('.masonry-item');
  if (!filters.length) return;

  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filters.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      items.forEach(item => {
        if (filter === 'all' || item.dataset.category === filter) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
})();

/* ── Contact Form ── */
(function () {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const guestsRow = document.getElementById('guestsRow');
  const orderType = document.getElementById('orderType');
  if (orderType && guestsRow) {
    orderType.addEventListener('change', () => {
      guestsRow.style.display = orderType.value === 'catering' ? 'block' : 'none';
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name    = form.querySelector('#fname').value.trim();
    const phone   = form.querySelector('#fphone').value.trim();
    const type    = form.querySelector('#orderType').value;
    const message = form.querySelector('#fmessage').value.trim();

    if (!name || !phone) {
      showToast('Please fill in your name and phone number.', 'error');
      return;
    }

    // Build WhatsApp message
    const waText = encodeURIComponent(
      `Hello Aishwarya Ruchulu! 👋\n\nName: ${name}\nPhone: ${phone}\nOrder Type: ${type}\nMessage: ${message || 'N/A'}`
    );
    window.open(`https://wa.me/917997420136?text=${waText}`, '_blank');
    showToast('Redirecting to WhatsApp... We\'ll get back to you shortly! 🎉', 'success');
    form.reset();
    if (guestsRow) guestsRow.style.display = 'none';
  });
})();

/* ── Toast ── */
function showToast(message, type = 'success') {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    bottom: 100px;
    left: 50%;
    transform: translateX(-50%) translateY(20px);
    background: ${type === 'success' ? '#25d366' : '#e8232a'};
    color: #fff;
    padding: 14px 28px;
    border-radius: 50px;
    font-size: 0.9rem;
    font-weight: 600;
    z-index: 9999;
    box-shadow: 0 8px 24px rgba(0,0,0,0.4);
    transition: all 0.4s cubic-bezier(0.4,0,0.2,1);
    opacity: 0;
    white-space: nowrap;
    font-family: 'Outfit', sans-serif;
  `;
  document.body.appendChild(toast);
  requestAnimationFrame(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
  });
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(20px)';
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}

/* ── Number Counter Animation ── */
(function () {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el  = e.target;
      const end = parseFloat(el.dataset.count);
      const dec = el.dataset.count.includes('.') ? 1 : 0;
      let start = 0;
      const dur = 1800;
      const step = (timestamp) => {
        if (!start) start = timestamp;
        const progress = Math.min((timestamp - start) / dur, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        el.textContent = (end * ease).toFixed(dec) + (el.dataset.suffix || '');
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
      io.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => io.observe(el));
})();

/* ── Smooth WhatsApp CTA ── */
document.querySelectorAll('[data-whatsapp]').forEach(el => {
  el.addEventListener('click', () => {
    const msg = el.dataset.whatsapp || 'Hello! I would like to place an order.';
    window.open(`https://wa.me/917997420136?text=${encodeURIComponent(msg)}`, '_blank');
  });
});
