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

  // Mobile Bar: add WhatsApp button so all pages match the homepage (Call + WhatsApp + Free Audit)
  const mobileBar = document.querySelector('.mobile-bar');
  if (mobileBar && !mobileBar.querySelector('[data-wa-btn]')) {
    const wa = document.createElement('a');
    wa.href = 'https://wa.me/8801584061681';
    wa.target = '_blank';
    wa.rel = 'noopener';
    wa.className = 'btn btn-whatsapp btn-sm';
    wa.style.flex = '1';
    wa.setAttribute('data-wa-btn', '1');
    wa.textContent = 'WhatsApp';
    mobileBar.insertBefore(wa, mobileBar.children[1] || null);
  }

  // Menu unification: make every inner page's menu identical to the homepage
  // (homepage order is Blog before FAQ; inner pages had FAQ before Blog)
  const navLinks = document.querySelector('.nav-links');
  if (navLinks) {
    const blogLink = navLinks.querySelector('a[href="blog.html"]');
    const faqLink = navLinks.querySelector('a[href="faq.html"]');
    if (blogLink && faqLink && (blogLink.compareDocumentPosition(faqLink) & Node.DOCUMENT_POSITION_PRECEDING)) {
      navLinks.insertBefore(blogLink, faqLink);
    }
    // Same CTA text as the homepage
    document.querySelectorAll('.header-cta').forEach((btn) => {
      if (btn.textContent.trim() === 'Free Audit') btn.textContent = 'Get Free SEO Audit';
    });
  }

  // Mobile Menu Toggle (reuses navLinks declared above)
  // Full-screen overlay menu: toggle header state for the CTA + close icon
  const mobileBtn = document.querySelector('.mobile-btn');
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      mobileBtn.setAttribute('aria-expanded', String(open));
      const hdr = mobileBtn.closest('.site-header');
      if (hdr) hdr.classList.toggle('menu-open', open);
      document.body.style.overflow = open ? 'hidden' : '';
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

  // First FAQ open by default (Kuestenkurs pattern)
  const firstFaq = document.querySelector('.faq-box');
  if (firstFaq && !firstFaq.classList.contains('open')) {
    firstFaq.classList.add('open');
    const firstBody = firstFaq.querySelector('.faq-body');
    if (firstBody) firstBody.style.maxHeight = firstBody.scrollHeight + 'px';
  }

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

  // Lead & Free Audit Forms — no backend on this static site, so send via WhatsApp
  document.querySelectorAll('.js-form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = form.querySelector('.form-msg');
      const data = new FormData(form);
      const name = String(data.get('name') || 'Business Owner');
      const business = String(data.get('business') || 'Your Business');
      const phone = String(data.get('phone') || '');
      const website = String(data.get('website') || '');
      const service = String(data.get('service') || 'Local SEO');
      const message = String(data.get('message') || '');
      const text = `Hi Farhan, I want a Free SEO Audit.\n\nName: ${name}\nBusiness: ${business}\nPhone: ${phone}${website ? `\nWebsite: ${website}` : ''}\nService Needed: ${service}${message ? `\nMessage: ${message}` : ''}`;
      window.open('https://wa.me/8801584061681?text=' + encodeURIComponent(text), '_blank');

      if (msg) {
        msg.className = 'form-msg ok';
        msg.innerHTML = `Thank you, <strong>${esc(name)}</strong>! Opening WhatsApp with your request for <strong>${esc(business)}</strong> (${esc(service)}) — just press send there and Farhan will contact <strong>${esc(phone)}</strong> soon.`;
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
