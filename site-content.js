/**
 * EthicsBids Technologies — Full Site Content Manager
 * Allows admin.html to edit every section of index.html specifically
 * via localStorage ('ethicbids_site_content_v1').
 */

'use strict';

window.ETHICBIDS_CONTENT_KEY = 'ethicbids_site_content_v1';

window.EthicBidsContent = {
  get() {
    try {
      const raw = localStorage.getItem(window.ETHICBIDS_CONTENT_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch (e) {
      console.warn('Failed to parse site content:', e);
      return {};
    }
  },
  save(data) {
    localStorage.setItem(window.ETHICBIDS_CONTENT_KEY, JSON.stringify(data || {}));
  },
  resetSection(sectionKey) {
    const data = this.get();
    delete data[sectionKey];
    this.save(data);
  },
  resetAll() {
    localStorage.removeItem(window.ETHICBIDS_CONTENT_KEY);
  },

  applyToDOM() {
    const data = this.get();
    if (!data || typeof data !== 'object') return;

    // 1. Hero
    if (data.hero) {
      const badge = document.querySelector('#hero .hero-badge');
      const sub = document.querySelector('#hero .hero-sub');
      const btn1 = document.querySelector('#heroBtn1 span');
      const btn2 = document.querySelector('#heroBtn2 span');
      if (badge && data.hero.badge) {
        badge.innerHTML = `<span class="badge-dot" aria-hidden="true"></span> ${this.esc(data.hero.badge)}`;
      }
      if (sub && data.hero.subtitle) sub.textContent = data.hero.subtitle;
      if (btn1 && data.hero.btn1) btn1.textContent = data.hero.btn1;
      if (btn2 && data.hero.btn2) btn2.textContent = data.hero.btn2;
    }

    // 2. About
    if (data.about) {
      const bodies = document.querySelectorAll('#about .section-body');
      if (bodies[0] && data.about.p1) bodies[0].textContent = data.about.p1;
      if (bodies[1] && data.about.p2) bodies[1].textContent = data.about.p2;
    }

    // 3. Why Choose Us
    if (data.why) {
      const desc = document.querySelector('#why .section-desc');
      if (desc && data.why.desc) desc.textContent = data.why.desc;
      if (Array.isArray(data.why.cards)) {
        const cards = document.querySelectorAll('#why .why-card');
        data.why.cards.forEach((c, i) => {
          if (!cards[i]) return;
          const h3 = cards[i].querySelector('h3');
          const p = cards[i].querySelector('p');
          if (h3 && c.title) h3.textContent = c.title;
          if (p && c.desc) p.textContent = c.desc;
        });
      }
    }

    // 4. Services (Bento)
    if (data.services && Array.isArray(data.services.cards)) {
      const cards = document.querySelectorAll('#services .bento-card');
      data.services.cards.forEach((c, i) => {
        if (!cards[i]) return;
        const h3 = cards[i].querySelector('.bento-title');
        const p = cards[i].querySelector('.bento-desc');
        if (h3 && c.title) h3.textContent = c.title;
        if (p && c.desc) p.textContent = c.desc;
      });
    }

    // 5. Research & Thesis
    if (data.research) {
      const desc = document.querySelector('#research .section-desc');
      const intro = document.querySelector('#research .research-intro-p');
      if (desc && data.research.subtitle) desc.textContent = data.research.subtitle;
      if (intro && data.research.intro) intro.textContent = data.research.intro;
      if (Array.isArray(data.research.items)) {
        const cards = document.querySelectorAll('#pricingGrid .pricing-card');
        data.research.items.forEach((item, i) => {
          if (!cards[i]) return;
          const h3 = cards[i].querySelector('.pricing-header h3');
          const sub = cards[i].querySelector('.pricing-sub');
          const price = cards[i].querySelector('.price-amount');
          if (h3 && item.title) h3.textContent = item.title;
          if (sub && item.sub) sub.textContent = item.sub;
          if (price && item.price) price.textContent = item.price;
        });
      }
    }

    // 5b. Technologies Arsenal
    if (Array.isArray(data.tech) && data.tech.length) {
      const wrap = document.querySelector('#stack .tech-chips-wrap');
      if (wrap) {
        wrap.innerHTML = data.tech.map(t => {
          const name = typeof t === 'string' ? t : (t.name || '');
          const icon = typeof t === 'object' && t.icon ? t.icon : 'fas fa-microchip';
          return `<div class="tech-chip"><i class="${this.esc(icon)}" aria-hidden="true"></i> ${this.esc(name)}</div>`;
        }).join('');
      }
    }

    // 6. Vision, Mission & Founder
    if (data.vision) {
      const vText = document.getElementById('visionText');
      const mText = document.querySelector('#vision .mission-statement');
      const fQuote = document.querySelector('#founder .founder-quote');
      const fName = document.querySelector('#founder .attribution-name');
      const fTitle = document.querySelector('#founder .attribution-title');
      if (vText && data.vision.vision) vText.textContent = data.vision.vision;
      if (mText && data.vision.mission) mText.textContent = data.vision.mission;
      if (fQuote && data.vision.founderQuote) fQuote.textContent = data.vision.founderQuote;
      if (fName && data.vision.founderName) fName.textContent = data.vision.founderName;
      if (fTitle && data.vision.founderTitle) fTitle.textContent = data.vision.founderTitle;
    }

    // 7. Community Impact Stats
    if (data.impact && Array.isArray(data.impact.stats)) {
      const cards = document.querySelectorAll('#impact .stat-card');
      data.impact.stats.forEach((st, i) => {
        if (!cards[i]) return;
        const num = cards[i].querySelector('.stat-number');
        const lbl = cards[i].querySelector('.stat-label');
        const sub = cards[i].querySelector('.stat-sub');
        if (num && st.target) {
          num.dataset.target = st.target;
          num.dataset.suffix = st.suffix || '';
          num.textContent = st.target + (st.suffix || '');
        }
        if (lbl && st.label) lbl.textContent = st.label;
        if (sub && st.sub) sub.textContent = st.sub;
      });
    }

    // 8. Contact Info
    if (data.contact) {
      const phoneLink = document.querySelector('#contact a[href^="tel:"]');
      const emailLink = document.querySelector('#contact a[href^="mailto:"]');
      const ghLink = document.querySelector('#contact a[href*="github.com"]');
      const igLink = document.querySelector('#contact a[href*="instagram.com"]');

      if (phoneLink && data.contact.phone) {
        phoneLink.href = 'tel:' + data.contact.phone.replace(/\s+/g, '');
        const v = phoneLink.querySelector('.contact-card-value');
        if (v) v.textContent = data.contact.phone;
      }
      if (emailLink && data.contact.email) {
        emailLink.href = 'mailto:' + data.contact.email;
        const v = emailLink.querySelector('.contact-card-value');
        if (v) v.textContent = data.contact.email;
      }
      if (ghLink && data.contact.github) {
        ghLink.href = 'https://github.com/' + data.contact.github.replace(/^@/, '');
        const v = ghLink.querySelector('.contact-card-value');
        if (v) v.textContent = data.contact.github;
      }
      if (igLink && data.contact.instagram) {
        const handle = data.contact.instagram.replace(/^@/, '');
        igLink.href = 'https://instagram.com/' + handle;
        const v = igLink.querySelector('.contact-card-value');
        if (v) v.textContent = '@' + handle;
      }
    }
  },

  esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
};

document.addEventListener('DOMContentLoaded', () => {
  window.EthicBidsContent.applyToDOM();
  if (window.self === window.top && window.EthicBidsAnalytics) {
    window.EthicBidsAnalytics.recordPageView();
  }
});

window.ETHICBIDS_ANALYTICS_KEY = 'ethicbids_analytics_v1';

window.EthicBidsAnalytics = {
  get() {
    try {
      const raw = localStorage.getItem(window.ETHICBIDS_ANALYTICS_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return {
        totalViews: parsed.totalViews || 0,
        uniqueVisits: parsed.uniqueVisits || 0,
        viewersByEmail: Array.isArray(parsed.viewersByEmail) ? parsed.viewersByEmail : []
      };
    } catch (e) {
      return { totalViews: 0, uniqueVisits: 0, viewersByEmail: [] };
    }
  },
  save(data) {
    localStorage.setItem(window.ETHICBIDS_ANALYTICS_KEY, JSON.stringify(data));
  },
  recordPageView() {
    const data = this.get();
    data.totalViews += 1;
    if (!sessionStorage.getItem('ethicbids_visit_counted')) {
      sessionStorage.setItem('ethicbids_visit_counted', '1');
      data.uniqueVisits += 1;
    }
    this.save(data);
  },
  recordEmail(email) {
    const clean = String(email || '').trim().toLowerCase();
    if (!clean || !clean.includes('@')) return;
    const data = this.get();
    const existing = data.viewersByEmail.find(v => v.email === clean);
    const now = new Date().toISOString();
    if (existing) {
      existing.count = (existing.count || 1) + 1;
      existing.lastSeen = now;
    } else {
      data.viewersByEmail.unshift({ email: clean, count: 1, lastSeen: now });
    }
    this.save(data);
  },
  reset() {
    localStorage.removeItem(window.ETHICBIDS_ANALYTICS_KEY);
  }
};

window.addEventListener('storage', e => {
  if (e.key === window.ETHICBIDS_CONTENT_KEY) {
    window.EthicBidsContent.applyToDOM();
  }
});
