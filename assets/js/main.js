/**
 * BuildSphere — Construction & Infrastructure Development
 * Global Core Interactive Engine (ES6 Vanilla JS)
 */

(function () {
  'use strict';

  const STORAGE_THEME = 'buildsphere_theme';
  const STORAGE_DIR = 'buildsphere_dir';

  /* ========================================================================
     1. Toast Notification System
     ======================================================================== */
  function ensureToastContainer() {
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'toast-container';
      container.setAttribute('aria-live', 'polite');
      container.setAttribute('aria-atomic', 'true');
      document.body.appendChild(container);
    }
    return container;
  }

  window.BuildSphereToast = function (title, message, type = 'info') {
    const container = ensureToastContainer();
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.setAttribute('role', 'status');

    const content = document.createElement('div');
    const titleEl = document.createElement('div');
    titleEl.className = 'toast__title';
    titleEl.textContent = title;

    const msgEl = document.createElement('div');
    msgEl.className = 'toast__msg';
    msgEl.textContent = message;

    content.appendChild(titleEl);
    if (message) content.appendChild(msgEl);

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', 'Dismiss notification');
    closeBtn.innerHTML = '&times;';
    closeBtn.style.cssText = 'font-size:1.3rem;line-height:1;color:#AEB5B9;padding:0 4px;';
    closeBtn.addEventListener('click', () => toast.remove());

    toast.appendChild(content);
    toast.appendChild(closeBtn);
    container.appendChild(toast);

    setTimeout(() => {
      if (toast.parentElement) {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(8px)';
        toast.style.transition = 'opacity 220ms ease, transform 220ms ease';
        setTimeout(() => toast.remove(), 230);
      }
    }, 4500);
  };

  /* ========================================================================
     2. Theme (Light/Dark) & Direction (LTR/RTL) Persistence
     ======================================================================== */
  function getTheme() {
    return document.documentElement.getAttribute('data-theme') ||
      localStorage.getItem(STORAGE_THEME) ||
      'light';
  }

  function applyTheme(theme) {
    const normalized = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', normalized);
    localStorage.setItem(STORAGE_THEME, normalized);

    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      const isDark = normalized === 'dark';
      btn.setAttribute('aria-pressed', String(isDark));
      btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
      const labelSpan = btn.querySelector('[data-theme-label]');
      if (labelSpan) labelSpan.textContent = isDark ? 'Light' : 'Dark';
      const sunIcon = btn.querySelector('.icon-sun');
      const moonIcon = btn.querySelector('.icon-moon');
      if (sunIcon && moonIcon) {
        sunIcon.style.display = isDark ? 'block' : 'none';
        moonIcon.style.display = isDark ? 'none' : 'block';
      }
    });
  }

  function getDir() {
    return document.documentElement.getAttribute('dir') ||
      localStorage.getItem(STORAGE_DIR) ||
      'ltr';
  }

  function applyDir(dir) {
    const normalized = dir === 'rtl' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('dir', normalized);
    localStorage.setItem(STORAGE_DIR, normalized);

    document.querySelectorAll('[data-dir-toggle]').forEach((btn) => {
      const isRtl = normalized === 'rtl';
      btn.setAttribute('aria-pressed', String(isRtl));
      btn.setAttribute('aria-label', isRtl ? 'Switch layout to LTR' : 'Switch layout to RTL');
      const lbl = btn.querySelector('[data-dir-label]');
      if (lbl) lbl.textContent = isRtl ? 'LTR' : 'RTL';
    });

    // Trigger custom event for sliders or directional components
    window.dispatchEvent(new CustomEvent('buildsphere:dirchange', { detail: { dir: normalized } }));
  }

  function initPreferences() {
    applyTheme(getTheme());
    applyDir(getDir());

    document.addEventListener('click', (e) => {
      const themeBtn = e.target.closest('[data-theme-toggle]');
      if (themeBtn) {
        const nextTheme = getTheme() === 'dark' ? 'light' : 'dark';
        applyTheme(nextTheme);
        return;
      }

      const dirBtn = e.target.closest('[data-dir-toggle]');
      if (dirBtn) {
        const nextDir = getDir() === 'rtl' ? 'ltr' : 'rtl';
        applyDir(nextDir);
      }
    });
  }

  /* ========================================================================
     3. Sticky Header, Active Navigation & Mobile Drawer
     ======================================================================== */
  function initHeaderAndNav() {
    const header = document.querySelector('.site-header');
    if (header) {
      const onScroll = () => {
        if (window.scrollY > 36) {
          header.classList.add('is-scrolled');
        } else {
          header.classList.remove('is-scrolled');
        }
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    // Highlight active route across header links, profile dropdown & mobile drawer
    const currentFile = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
    const aliasParent = {
      'service-details.html': 'services.html',
      'project-details.html': 'projects.html',
      'blog-details.html': 'blog.html'
    }[currentFile];

    document.querySelectorAll('.primary-nav a, .header-actions .nav-dropdown a, .mobile-drawer a').forEach((link) => {
      const href = (link.getAttribute('href') || '').split('?')[0].toLowerCase();
      if (href === currentFile || (aliasParent && href === aliasParent)) {
        link.classList.add('is-active');
        const parentItem = link.closest('.nav-item');
        if (parentItem) {
          const trigger = parentItem.querySelector(':scope > .nav-link, :scope > .profile-trigger');
          if (trigger) trigger.classList.add('is-active');
        }
      }
    });

    // Accessible click & keyboard dropdown support (Equipment & Profile)
    document.querySelectorAll('.nav-item').forEach((item) => {
      const trigger = item.querySelector(':scope > .nav-link, :scope > .profile-trigger');
      const dropdown = item.querySelector(':scope > .nav-dropdown');
      if (!trigger || !dropdown) return;

      if (trigger.classList.contains('profile-trigger')) {
        trigger.addEventListener('click', (e) => {
          e.stopPropagation();
          const willOpen = !item.classList.contains('is-open');
          document.querySelectorAll('.nav-item.is-open').forEach((i) => i.classList.remove('is-open'));
          item.classList.toggle('is-open', willOpen);
          trigger.setAttribute('aria-expanded', String(willOpen));
        });
      }

      trigger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          if (trigger.tagName === 'BUTTON' || trigger.getAttribute('href') === '#') {
            e.preventDefault();
          }
          const willOpen = !item.classList.contains('is-open');
          item.classList.toggle('is-open', willOpen);
          trigger.setAttribute('aria-expanded', String(willOpen));
        }
      });
    });

    function closeDropdowns() {
      document.querySelectorAll('.nav-item.is-open').forEach((i) => {
        i.classList.remove('is-open');
        const tr = i.querySelector('[aria-expanded]');
        if (tr) tr.setAttribute('aria-expanded', 'false');
      });
    }

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.nav-item') || e.target.closest('.nav-dropdown a')) {
        closeDropdowns();
      }
    });

    // Mobile Drawer Binding
    const drawer = document.getElementById('mobile-drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    const openBtn = document.getElementById('mobile-menu-open');
    const closeBtn = document.getElementById('mobile-menu-close');

    function setDrawer(open) {
      if (!drawer || !backdrop) return;
      drawer.classList.toggle('is-open', open);
      backdrop.classList.toggle('is-open', open);
      document.body.classList.toggle('nav-open', open);
      if (openBtn) openBtn.setAttribute('aria-expanded', String(open));
      drawer.setAttribute('aria-hidden', String(!open));
    }

    if (openBtn) openBtn.addEventListener('click', () => setDrawer(true));
    if (closeBtn) closeBtn.addEventListener('click', () => setDrawer(false));
    if (backdrop) backdrop.addEventListener('click', () => setDrawer(false));

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      closeDropdowns();
      if (drawer && drawer.classList.contains('is-open')) {
        setDrawer(false);
      }
    });

    // Mobile Accordion Groups
    document.querySelectorAll('.mobile-nav-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const group = btn.closest('.mobile-nav-group');
        if (!group) return;
        const isOpen = group.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(isOpen));
      });
    });
  }

  /* ========================================================================
     4. Scroll Reveal & Animated Counters
     ======================================================================== */
  function initScrollReveal() {
    const reveals = document.querySelectorAll('.reveal');
    if (!reveals.length) return;

    if (!('IntersectionObserver' in window)) {
      reveals.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    reveals.forEach((el) => observer.observe(el));

    // Safety fallback so nothing stays hidden if scrolled quickly or tall section
    setTimeout(() => {
      reveals.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 120) {
          el.classList.add('is-visible');
        }
      });
    }, 350);
  }

  function animateCounter(el) {
    if (el.dataset.animated === 'true') return;
    el.dataset.animated = 'true';

    const target = parseFloat(el.dataset.count || '0');
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const duration = 1450;
    const startTime = performance.now();

    function frame(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = target * eased;
      el.textContent = `${prefix}${decimals > 0 ? current.toFixed(decimals) : Math.round(current).toLocaleString()}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        el.textContent = `${prefix}${decimals > 0 ? target.toFixed(decimals) : target.toLocaleString()}${suffix}`;
      }
    }

    requestAnimationFrame(frame);
  }

  function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animateCounter);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    counters.forEach((c) => observer.observe(c));
  }

  /* ========================================================================
     5. Testimonials Slider
     ======================================================================== */
  function initSliders() {
    document.querySelectorAll('[data-slider]').forEach((slider) => {
      const track = slider.querySelector('.slider-track');
      const slides = Array.from(slider.querySelectorAll('.testimonial-slide'));
      const prevBtn = slider.querySelector('[data-slider-prev]');
      const nextBtn = slider.querySelector('[data-slider-next]');
      const dotsWrap = slider.querySelector('[data-slider-dots]');
      if (!track || !slides.length) return;

      let current = 0;
      let timer = null;

      // Build pagination dots
      const dots = [];
      if (dotsWrap) {
        dotsWrap.innerHTML = '';
        slides.forEach((_, idx) => {
          const dot = document.createElement('button');
          dot.type = 'button';
          dot.className = 'slider-dot' + (idx === 0 ? ' is-active' : '');
          dot.setAttribute('aria-label', `Go to testimonial ${idx + 1}`);
          dot.addEventListener('click', () => goTo(idx));
          dotsWrap.appendChild(dot);
          dots.push(dot);
        });
      }

      function updatePosition() {
        const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
        const offset = current * 100;
        track.style.transform = `translateX(${isRtl ? offset : -offset}%)`;
        dots.forEach((d, idx) => d.classList.toggle('is-active', idx === current));
      }

      function goTo(idx) {
        current = (idx + slides.length) % slides.length;
        updatePosition();
      }

      if (prevBtn) prevBtn.addEventListener('click', () => goTo(current - 1));
      if (nextBtn) nextBtn.addEventListener('click', () => goTo(current + 1));

      window.addEventListener('buildsphere:dirchange', updatePosition);

      function startAuto() {
        stopAuto();
        timer = setInterval(() => goTo(current + 1), 6500);
      }

      function stopAuto() {
        if (timer) clearInterval(timer);
      }

      slider.addEventListener('mouseenter', stopAuto);
      slider.addEventListener('mouseleave', startAuto);
      startAuto();
    });
  }

  /* ========================================================================
     6. FAQ Accordion
     ======================================================================== */
  function initAccordions() {
    document.querySelectorAll('.faq-list').forEach((list) => {
      const items = list.querySelectorAll('.faq-item');
      items.forEach((item) => {
        const trigger = item.querySelector('.faq-trigger');
        if (!trigger) return;
        trigger.addEventListener('click', () => {
          const isOpen = item.classList.contains('is-open');
          items.forEach((other) => {
            other.classList.remove('is-open');
            const t = other.querySelector('.faq-trigger');
            if (t) t.setAttribute('aria-expanded', 'false');
          });
          if (!isOpen) {
            item.classList.add('is-open');
            trigger.setAttribute('aria-expanded', 'true');
          }
        });
      });
    });
  }

  /* ========================================================================
     7. Back-to-Top Button & Footer Newsletter
     ======================================================================== */
  function initBackToTop() {
    if (document.body.classList.contains('auth-page')) return;
    let btn = document.getElementById('back-to-top');
    if (!btn) {
      btn = document.createElement('button');
      btn.id = 'back-to-top';
      btn.type = 'button';
      btn.className = 'back-to-top';
      btn.setAttribute('aria-label', 'Back to top');
      btn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>`;
      document.body.appendChild(btn);
    }

    const onScroll = () => {
      btn.classList.toggle('is-visible', window.scrollY > 420);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function initFooterNewsletter() {
    document.querySelectorAll('[data-newsletter-form]').forEach((form) => {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = form.querySelector('input[type="email"]');
        if (!input) return;
        const val = input.value.trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(val)) {
          window.BuildSphereToast('Invalid Email', 'Please enter a valid work or personal email address.', 'error');
          input.focus();
          return;
        }
        window.BuildSphereToast('Subscribed', 'You are now registered for BuildSphere Engineering Briefings.', 'success');
        input.value = '';
      });
    });
  }

  /* ========================================================================
     8. Construction Progress Bars & Subtle Hero Parallax
     ======================================================================== */
  function initConstructionMotion() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Animate structural milestone & capacity progress bars on scroll
    const bars = document.querySelectorAll('.progress-bar__fill');
    if (bars.length && 'IntersectionObserver' in window && !prefersReduced) {
      bars.forEach((bar) => {
        const targetWidth = bar.style.width || bar.dataset.width || '0%';
        bar.dataset.targetWidth = targetWidth;
        bar.style.width = '0%';
      });

      const barObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const target = entry.target.dataset.targetWidth || '100%';
              requestAnimationFrame(() => {
                entry.target.style.width = target;
              });
              barObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.25 }
      );
      bars.forEach((b) => barObserver.observe(b));
    }

    // Subtle GPU parallax on hero photography
    if (!prefersReduced) {
      const heroImgs = document.querySelectorAll('.hero-v1__media img, .page-banner__bg img');
      if (heroImgs.length) {
        let ticking = false;
        window.addEventListener(
          'scroll',
          () => {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(() => {
              const y = Math.min(window.scrollY, 700);
              heroImgs.forEach((img) => {
                img.style.transform = `scale(1.04) translate3d(0, ${(y * 0.14).toFixed(1)}px, 0)`;
              });
              ticking = false;
            });
          },
          { passive: true }
        );
      }
    }

    // Floating Architectural Elevation HUD Gauge on Main Content Pages
    const mainEl = document.querySelector('main');
    const isAuthOrError = document.querySelector('.auth-shell, .status-page') || document.body.classList.contains('auth-page');
    if (mainEl && !isAuthOrError && !document.getElementById('elevation-hud')) {
      const hud = document.createElement('aside');
      hud.id = 'elevation-hud';
      hud.className = 'elevation-hud';
      hud.setAttribute('aria-hidden', 'true');
      hud.innerHTML = `
        <span style="color:#AEB5B9;">SITE DATUM</span>
        <span class="elevation-hud__num" id="hud-elev-val">EL +0.0m</span>
        <span id="hud-elev-zone" style="color:#F6F4EF;font-size:0.65rem;">SUBSTRUCTURE</span>
        <div class="elevation-hud__bar"><div class="elevation-hud__fill" id="hud-elev-fill"></div></div>
      `;
      document.body.appendChild(hud);

      const elevVal = hud.querySelector('#hud-elev-val');
      const elevZone = hud.querySelector('#hud-elev-zone');
      const elevFill = hud.querySelector('#hud-elev-fill');

      const updateHud = () => {
        const scrollMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const pct = Math.min(100, Math.max(0, (window.scrollY / scrollMax) * 100));
        hud.classList.toggle('is-visible', window.scrollY > 180);
        const meters = Math.round((pct / 100) * 214);
        if (elevVal) elevVal.textContent = `EL +${meters}.0m`;
        if (elevFill) elevFill.style.width = `${pct.toFixed(1)}%`;
        if (elevZone) {
          elevZone.textContent =
            pct < 25 ? 'FOUNDATION' : pct < 55 ? 'STRUCTURAL CORE' : pct < 85 ? 'SUPERSTRUCTURE' : 'ROOF CROWN';
        }
      };

      window.addEventListener('scroll', updateHud, { passive: true });
      updateHud();
    }
  }

  /* ========================================================================
     9. Initialize All Core Modules
     ======================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    initPreferences();
    initHeaderAndNav();
    initScrollReveal();
    initCounters();
    initSliders();
    initAccordions();
    initBackToTop();
    initFooterNewsletter();
    initConstructionMotion();
  });
})();
