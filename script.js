(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');

  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');
        menuButton.setAttribute('aria-label', 'Open menu');
      });
    });
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Give visitors a visible contact destination even when no mail app is configured.
  const copyButton = document.querySelector('[data-copy-email]');
  const copyFeedback = document.querySelector('.copy-feedback');

  if (copyButton) {
    copyButton.addEventListener('click', async () => {
      const email = copyButton.getAttribute('data-copy-email') || 'contact@mediaground.in';
      let copied = false;

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
          copied = true;
        } else {
          const helper = document.createElement('textarea');
          helper.value = email;
          helper.setAttribute('readonly', '');
          helper.style.position = 'absolute';
          helper.style.left = '-9999px';
          document.body.appendChild(helper);
          helper.select();
          copied = document.execCommand('copy');
          helper.remove();
        }
      } catch (error) {
        copied = false;
      }

      if (copyFeedback) {
        copyFeedback.textContent = copied
          ? 'Email address copied: ' + email
          : 'Please copy this address: ' + email;
      }
    });
  }
})();
