/**
 * Christopher Fleming portfolio — lightweight enhancements.
 * No framework, build step, API keys, or tracking is required.
 * Contact form deliberately opens an email draft; no information is submitted to a server.
 */
document.addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('#contact-form');
  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const name = form.elements.namedItem('name').value.trim();
      const email = form.elements.namedItem('email').value.trim();
      const subject = form.elements.namedItem('subject').value.trim();
      const message = form.elements.namedItem('message').value.trim();
      if (!name || !email || !subject || !message) return;

      const body = `From: ${name}\nReply email: ${email}\n\n${message}`;
      const mailto = `mailto:CT.Fleming@pm.me?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
    });
  }

  // Close expanded navigation after Esc or outside click (mobile keyboard support).
  const mobileNav = document.querySelector('.mobile-nav');
  if (mobileNav) {
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mobileNav.open) {
        mobileNav.open = false;
        mobileNav.querySelector('summary')?.focus();
      }
    });
    document.addEventListener('click', (event) => {
      if (mobileNav.open && !mobileNav.contains(event.target)) mobileNav.open = false;
    });
  }
});
