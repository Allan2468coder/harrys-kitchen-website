/* navigation.js — Harry's Kitchen responsive navigation */

(function () {
  'use strict';

  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('nav-links');

  if (!hamburger || !navLinks) return;

  /* ── Toggle menu ────────────────────────────────────────── */
  hamburger.addEventListener('click', function () {
    const isOpen = navLinks.classList.toggle('is-open');
    hamburger.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  /* ── Close on link click (mobile) ──────────────────────── */
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('is-open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  /* ── Close on outside click ─────────────────────────────── */
  document.addEventListener('click', function (e) {
    if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
      navLinks.classList.remove('is-open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });

  /* ── Close on Escape ─────────────────────────────────────── */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && navLinks.classList.contains('is-open')) {
      navLinks.classList.remove('is-open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      hamburger.focus();
    }
  });

  /* ── Wayfinding — mark active link ──────────────────────── */
  (function markActiveLink() {
    var current = window.location.pathname.split('/').pop() || 'index.html';
    // handle base-path prefixed routes
    if (current === '' || current === '/') current = 'index.html';
    navLinks.querySelectorAll('a').forEach(function (a) {
      var href = a.getAttribute('href') || '';
      var page = href.split('/').pop();
      if (page === current || (current === 'index.html' && (page === '' || page === '/' || href === './' || href === '/'))) {
        a.classList.add('active');
        a.setAttribute('aria-current', 'page');
      }
    });
  })();

  /* ── Sticky header shadow on scroll ─────────────────────── */
  var header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 20) {
        header.style.boxShadow = '0 4px 24px rgba(0,0,0,0.55)';
      } else {
        header.style.boxShadow = '0 2px 12px rgba(0,0,0,0.4)';
      }
    }, { passive: true });
  }

  /* ── Scroll-to-top button ─────────────────────────────────── */
  var scrollBtn = document.getElementById('scrollTop');
  if (scrollBtn) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 400) {
        scrollBtn.classList.add('visible');
      } else {
        scrollBtn.classList.remove('visible');
      }
    }, { passive: true });

    scrollBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ── Intersection observer — fade-in on scroll ──────────── */
  if ('IntersectionObserver' in window) {
    var style = document.createElement('style');
    style.textContent = [
      '.fade-in { opacity: 0; transform: translateY(28px); transition: opacity 0.65s ease, transform 0.65s ease; }',
      '.fade-in.visible { opacity: 1; transform: translateY(0); }',
    ].join('\n');
    document.head.appendChild(style);

    document.querySelectorAll('.food-card, .value-card, .team-card, .testimonial-card, .contact-info-card, .section-head, .about-split > *').forEach(function (el) {
      el.classList.add('fade-in');
    });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.fade-in').forEach(function (el) {
      observer.observe(el);
    });
  }

})();
