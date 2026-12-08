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

/* Hybrid blog system (agency + blog, 2026-12-08) */
document.addEventListener('DOMContentLoaded', () => {
  const topBtn = document.createElement('button');
  topBtn.className = 'back-to-top';
  topBtn.type = 'button';
  topBtn.setAttribute('aria-label', 'Back to top');
  topBtn.textContent = '↑';
  document.body.appendChild(topBtn);
  window.addEventListener('scroll', () => topBtn.classList.toggle('show', window.scrollY > 600), { passive: true });
  topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  document.querySelectorAll('[data-newsletter-form]').forEach((form) => {
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const email = String(data.get('email') || '').trim();
      const btn = form.querySelector('button[type="submit"]');
      if (btn) { btn.disabled = true; btn.textContent = 'Subscribing...'; }
      try {
        await fetch('https://script.google.com/macros/s/AKfycbz2cmLw2WfginRBOOI8T3XxihW5Fw5gCbxjH-EIHMbLwF7nuQv-NiJBkKr-bV4Eu3sX/exec', {
          method: 'POST',
          mode: 'no-cors',
          body: new URLSearchParams({ name, email })
        });
        window.location.href = '/farhans-seo-growth-hub/newsletter-success/';
      } catch (err) {
        if (btn) { btn.disabled = false; btn.textContent = 'Subscribe'; }
        alert('Subscription failed. Please try again.');
      }
    });
  });

  document.querySelectorAll('[data-copy-url]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(btn.getAttribute('data-copy-url'));
        btn.textContent = 'Link Copied';
      } catch (err) {
        btn.textContent = 'Copy Failed';
      }
    });
  });

  const blogGrid = document.getElementById('blogGrid');
  const blogSearch = document.getElementById('blogSearch');
  let activeFilter = 'all';
  let activePage = 1;

  function paginate(grid, page) {
    if (!grid) return;
    const pageSize = Number(grid.getAttribute('data-page-size') || 9);
    const cards = Array.from(grid.querySelectorAll(':scope > article'));
    const visible = cards.filter((card) => card.getAttribute('data-match') !== '0');
    const pages = Math.max(1, Math.ceil(visible.length / pageSize));
    const current = Math.min(Math.max(1, page), pages);
    cards.forEach((card) => { card.style.display = 'none'; });
    visible.slice((current - 1) * pageSize, current * pageSize).forEach((card) => { card.style.display = 'flex'; });
    const controls = document.querySelector(`[data-pagination-for="${grid.id}"]`);
    if (!controls) return;
    controls.innerHTML = '';
    if (pages <= 1) return;
    const makeBtn = (label, target, disabled, active) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = label;
      b.disabled = disabled;
      if (active) b.className = 'active';
      b.addEventListener('click', () => {
        if (grid.id === 'blogGrid') activePage = target;
        paginate(grid, target);
        grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
      controls.appendChild(b);
    };
    makeBtn('Previous', current - 1, current === 1, false);
    for (let i = 1; i <= pages; i += 1) makeBtn(String(i), i, false, i === current);
    makeBtn('Next', current + 1, current === pages, false);
  }

  function applyBlogFilters() {
    if (!blogGrid) return;
    const q = blogSearch ? blogSearch.value.trim().toLowerCase() : '';
    blogGrid.querySelectorAll(':scope > article').forEach((card) => {
      const catMatch = activeFilter === 'all' || card.getAttribute('data-cat') === activeFilter;
      const textMatch = !q || (card.getAttribute('data-search') || '').includes(q);
      card.setAttribute('data-match', catMatch && textMatch ? '1' : '0');
    });
    activePage = 1;
    paginate(blogGrid, activePage);
    const empty = document.getElementById('blogEmpty');
    if (empty) empty.hidden = blogGrid.querySelectorAll('article[data-match="1"]').length > 0;
  }

  if (blogGrid) {
    document.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.getAttribute('data-filter');
        document.querySelectorAll('[data-filter]').forEach((b) => {
          b.classList.remove('btn-navy');
          b.classList.add('btn-outline-navy');
        });
        btn.classList.remove('btn-outline-navy');
        btn.classList.add('btn-navy');
        applyBlogFilters();
      });
    });
    if (blogSearch) blogSearch.addEventListener('input', applyBlogFilters);
    applyBlogFilters();
  }

  document.querySelectorAll('.paginated-grid').forEach((grid) => {
    if (grid.id !== 'blogGrid') paginate(grid, 1);
  });

  const searchResults = document.getElementById('searchResults');
  if (searchResults && Array.isArray(window.SEARCH_INDEX)) {
    const params = new URLSearchParams(window.location.search);
    const q = (params.get('q') || '').trim().toLowerCase();
    const input = document.getElementById('siteSearchInput');
    if (input) input.value = params.get('q') || '';
    const matches = window.SEARCH_INDEX.filter((item) => !q || (`${item.title} ${item.category} ${item.excerpt}`).toLowerCase().includes(q));
    const heading = document.getElementById('searchHeading');
    if (heading) heading.textContent = q ? `${matches.length} result${matches.length === 1 ? '' : 's'} for "${params.get('q')}"` : 'Search the site';
    searchResults.innerHTML = matches.length ? matches.map((item) => `
      <article class="search-result">
        <span class="eyebrow">${item.category}</span>
        <h3><a href="${item.url}">${item.title}</a></h3>
        <p>${item.excerpt}</p>
        <a class="card-cta" href="${item.url}">Open Page →</a>
      </article>`).join('') : '<p>No matching guides found. Try “Google Maps”, “reviews” or “citations”.</p>';
  }
});
