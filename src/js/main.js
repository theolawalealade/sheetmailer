/* ==========================================================================
   SheetMailer Interactive Scripts
   1. Floating Navbar Mobile Hamburger Menu
   2. Support Form Submission (FormSubmit -> Gmail)
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Mobile Hamburger Menu
     ------------------------------------------------------------------------ */
  const navbar = document.querySelector('.floating-navbar');
  const toggleBtn = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.navbar-actions');

  if (navbar && toggleBtn && navMenu) {
    const setMenuOpen = (isOpen) => {
      navbar.classList.toggle('is-open', isOpen);
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
      toggleBtn.setAttribute(
        'aria-label',
        isOpen ? 'Close navigation menu' : 'Open navigation menu'
      );
    };

    toggleBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      const isOpen = !navbar.classList.contains('is-open');
      setMenuOpen(isOpen);
    });

    // Close menu when selecting any nav link
    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        setMenuOpen(false);
      });
    });

    // Close menu on outside click
    document.addEventListener('click', (event) => {
      if (navbar.classList.contains('is-open') && !navbar.contains(event.target)) {
        setMenuOpen(false);
      }
    });

    // Close menu on Escape key
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && navbar.classList.contains('is-open')) {
        setMenuOpen(false);
        toggleBtn.focus();
      }
    });

    // Reset open state when switching to desktop viewport
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 768 && navbar.classList.contains('is-open')) {
        setMenuOpen(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Support Request Form -> Gmail (olawalealade7@gmail.com)
     ------------------------------------------------------------------------ */
  const supportForm = document.getElementById('support-form');

  if (supportForm) {
    const submitBtn = supportForm.querySelector('.btn-submit');
    const statusBox = document.getElementById('support-status');
    const recipientEmail = 'olawalealade7@gmail.com';
    const ajaxEndpoint = `https://formsubmit.co/ajax/${recipientEmail}`;

    const showStatus = (type, title, htmlBody) => {
      if (!statusBox) return;
      statusBox.className = `support-status is-visible support-status--${type}`;
      statusBox.innerHTML = `<div class="support-status-title">${title}</div><div>${htmlBody}</div>`;
      statusBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };

    const setSubmitting = (isSubmitting) => {
      if (!submitBtn) return;
      submitBtn.disabled = isSubmitting;
      if (isSubmitting) {
        submitBtn.dataset.originalHtml = submitBtn.innerHTML;
        submitBtn.innerHTML =
          '<span class="btn-spinner" aria-hidden="true"></span><span>Sending Request...</span>';
      } else if (submitBtn.dataset.originalHtml) {
        submitBtn.innerHTML = submitBtn.dataset.originalHtml;
      }
    };

    supportForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      // Native HTML5 validation check
      if (!supportForm.checkValidity()) {
        supportForm.reportValidity();
        return;
      }

      const formData = new FormData(supportForm);
      const honey = String(formData.get('_honey') || '').trim();
      if (honey) {
        // Silently ignore bot submissions
        supportForm.reset();
        return;
      }

      const name = String(formData.get('name') || '').trim();
      const email = String(formData.get('email') || '').trim();
      const topic = String(formData.get('topic') || 'General Support').trim();
      const message = String(formData.get('message') || '').trim();

      setSubmitting(true);
      if (statusBox) {
        statusBox.className = 'support-status';
      }

      const subjectLine = `SheetMailer Support [${topic}] — ${name}`;

      try {
        const response = await fetch(ajaxEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name,
            email,
            topic,
            message,
            _subject: subjectLine,
            _replyto: email,
            _template: 'table',
            _captcha: 'false',
          }),
        });

        const result = await response.json().catch(() => ({}));

        if (response.ok && result.success !== 'false' && result.success !== false) {
          supportForm.reset();
          showStatus(
            'success',
            'Message sent successfully!',
            `Thank you, <strong>${escapeHtml(name)}</strong>. Your support request has been delivered to <strong>${recipientEmail}</strong>, and we will reply directly to <strong>${escapeHtml(email)}</strong>.`
          );
        } else {
          throw new Error(result.message || 'Could not deliver message at this moment.');
        }
      } catch (error) {
        const mailtoUrl =
          `mailto:${recipientEmail}` +
          `?subject=${encodeURIComponent(subjectLine)}` +
          `&body=${encodeURIComponent(
            `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`
          )}`;

        showStatus(
          'error',
          'Unable to send automatically right now',
          `Please try again in a moment, or <a href="${mailtoUrl}">click here to send your message directly via your email app</a> to ${recipientEmail}.`
        );
      } finally {
        setSubmitting(false);
      }
    });
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }
})();
