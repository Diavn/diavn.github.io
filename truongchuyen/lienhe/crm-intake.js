/* V-TALENT CRM V2.1. Disabled until the Apps Script endpoint has passed deployment tests. */
(() => {
  'use strict';
  const ENDPOINT = 'https://script.google.com/macros/s/AKfycbzdOb6elKRL7DSVh8qmEZyDIfSXw6HNPkzji4hJFaUn31MvPd7aMpJ54W7kDIXVlFIKZw/exec';
  const ENABLED = false; // Activate only after end-to-end POST and legacy writer reconciliation.
  if (!ENABLED) return;
  if (!/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(ENDPOINT)) return;
  const init = () => {
    const f = document.getElementById('contact-form');
    if (!f || !window.crypto || !crypto.randomUUID) return;
    const phone = f.elements.phone;
    const btn = f.querySelector('button[type="submit"]');
    const token = document.createElement('input');
    token.type = 'hidden'; token.name = 'request_id'; token.value = crypto.randomUUID();
    f.append(token);
    f.action = ENDPOINT;
    const privacy = f.querySelector('a[href="https://formsubmit.co/privacy.pdf"]');
    if (privacy) {
      const vi = privacy.querySelector('[data-vi]'), en = privacy.querySelector('[data-en]');
      if (vi) vi.textContent = 'Thông tin được lưu trong hệ thống Google Sheets riêng tư để xử lý yêu cầu liên hệ.';
      if (en) en.textContent = 'Your details are stored in a private Google Sheets system to respond to your inquiry.';
      privacy.replaceWith(...privacy.childNodes);
    }
    const validPhone = () => /^\+?[0-9 ().-]+$/.test(phone.value.trim()) && phone.value.replace(/\D/g,'').length >= 7 && phone.value.replace(/\D/g,'').length <= 15;
    phone.addEventListener('input', () => phone.setCustomValidity(''));
    f.addEventListener('submit', e => {
      if (!validPhone()) {
        e.preventDefault();
        phone.setCustomValidity(document.documentElement.lang === 'en' ? 'Enter a valid phone number (7–15 digits).' : 'Vui lòng nhập số điện thoại hợp lệ (7–15 chữ số).');
        phone.reportValidity(); return;
      }
      if (btn && btn.disabled) { e.preventDefault(); return; }
      if (btn) btn.disabled = true;
    });
    window.addEventListener('pageshow', () => { if (btn) btn.disabled = false; });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
