/* ==========================================================================
   Farhan's SEO Growth Hub — V2 Interactive Scripts
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Sticky Header
  const header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.classList.toggle('scrolled', window.scrollY > 14);
    });
  }

  // Mobile Menu Toggle
  const mobileBtn = document.querySelector('.mobile-btn');
  const navLinks = document.querySelector('.nav-links');
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(open));
    });
  }

  // FAQ Accordion
  const faqs = document.querySelectorAll('.faq-box');
  faqs.forEach((box) => {
    const btn = box.querySelector('.faq-btn');
    const body = box.querySelector('.faq-body');
    if (!btn || !body) return;

    btn.addEventListener('click', () => {
      const isOpen = box.classList.contains('open');
      faqs.forEach((other) => {
        other.classList.remove('open');
        const otherBody = other.querySelector('.faq-body');
        if (otherBody) otherBody.style.maxHeight = null;
      });
      if (!isOpen) {
        box.classList.add('open');
        body.style.maxHeight = body.scrollHeight + 'px';
      }
    });
  });

  // Testimonial Slider
  const track = document.querySelector('.slider-track');
  const prev = document.getElementById('revPrev');
  const next = document.getElementById('revNext');
  if (track && prev && next) {
    let idx = 0;
    const cards = track.querySelectorAll('.review-card');

    const perView = () => (window.innerWidth <= 640 ? 1 : window.innerWidth <= 1024 ? 2 : 3);
    const render = () => {
      const max = Math.max(0, cards.length - perView());
      if (idx > max) idx = max;
      if (idx < 0) idx = 0;
      const w = cards[0].getBoundingClientRect().width;
      track.style.transform = `translateX(-${idx * (w + 24)}px)`;
    };

    next.addEventListener('click', () => {
      const max = Math.max(0, cards.length - perView());
      idx = idx >= max ? 0 : idx + 1;
      render();
    });

    prev.addEventListener('click', () => {
      const max = Math.max(0, cards.length - perView());
      idx = idx <= 0 ? max : idx - 1;
      render();
    });

    window.addEventListener('resize', render);
  }

  // Free Audit Modal
  const modal = document.getElementById('auditModal');
  const closeBtn = document.getElementById('closeAudit');
  if (modal) {
    document.querySelectorAll('[data-open-audit]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });

    const close = () => {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    };
    if (closeBtn) closeBtn.addEventListener('click', close);
    modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  }

  // Lead & Free Audit Forms
  document.querySelectorAll('.js-form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = form.querySelector('.form-msg');
      const data = new FormData(form);
      const name = String(data.get('name') || 'Business Owner');
      const business = String(data.get('business') || 'Your Business');
      const phone = String(data.get('phone') || '');
      const service = String(data.get('service') || 'Local SEO');
      const waText = encodeURIComponent(`Hi Farhan, I'm ${name} from ${business}. I requested ${service}.`);

      if (msg) {
        msg.className = 'form-msg ok';
        msg.innerHTML = `Thank you, <strong>${esc(name)}</strong>! We received your request for <strong>${esc(business)}</strong> (${esc(service)}). Farhan will contact <strong>${esc(phone)}</strong> soon — or <a href="https://wa.me/8801584061681?text=${waText}" target="_blank" rel="noopener" style="text-decoration:underline;font-weight:700;">message on WhatsApp now</a>.`;
      }
      form.reset();
    });
  });

  // Blog Category Filter
  const filterBtns = document.querySelectorAll('[data-filter]');
  const posts = document.querySelectorAll('[data-cat]');
  if (filterBtns.length && posts.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.getAttribute('data-filter');
        filterBtns.forEach((b) => { b.classList.remove('btn-navy'); b.classList.add('btn-outline-navy'); });
        btn.classList.remove('btn-outline-navy');
        btn.classList.add('btn-navy');
        posts.forEach((p) => {
          p.style.display = cat === 'all' || p.getAttribute('data-cat') === cat ? 'flex' : 'none';
        });
      });
    });
  }
});

function esc(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
