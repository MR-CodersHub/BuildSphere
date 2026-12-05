(function () {
  'use strict';

  function initPasswordToggles() {
    document.querySelectorAll('[data-auth-pass-toggle]').forEach((btn) => {
      const input = document.getElementById(btn.dataset.authPassToggle);
      if (!input) return;

      btn.addEventListener('click', () => {
        const visible = input.type === 'password';
        input.type = visible ? 'text' : 'password';
        btn.setAttribute('aria-pressed', String(visible));
        btn.setAttribute('aria-label', visible ? 'Hide password' : 'Show password');
        input.focus();
      });
    });
  }

  function initLegalLinks() {
    document.querySelectorAll('.auth-legal a').forEach((link) => {
      link.addEventListener('click', (e) => e.stopPropagation());
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initPasswordToggles();
    initLegalLinks();
  });
})();
