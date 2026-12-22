// ==========================================================
// SETTINGS: change these, nothing else in this file needs editing
// ==========================================================
const CONFIG = {
  // WhatsApp Business number with country code, digits only.
  // Example for 0300 1234567 → '923001234567'
  // While this is empty, the WhatsApp buttons stay hidden.
  whatsappNumber: '',
  whatsappMessage: "Hi Webenzy, I'd like to talk about a project.",

  // Web app URL from Google Apps Script (see README.md).
  // It looks like https://script.google.com/macros/s/.../exec
  formEndpoint: 'https://script.google.com/macros/s/AKfycbyouMV1AmSDZFeFh6k60RWIfwDZqAO5KOPNWu-rWGZ1S7ThYjupg8LefXlu2qdYFvNU/exec',

  // Social media page links. Empty ones stay hidden.
  // Paste each full link between the quotes, e.g.
  // instagram: 'https://www.instagram.com/webenzy',
  social: {
    instagram: 'https://www.instagram.com/webenzy.digital?cnvx=ajRjMzVyazNpanhv',
    facebook: '',
    linkedin: '',
  },
};

// ---------- WhatsApp links ----------
if (CONFIG.whatsappNumber) {
  const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(CONFIG.whatsappMessage)}`;
  document.querySelectorAll('[data-whatsapp]').forEach((link) => {
    link.href = url;
    link.hidden = false;
  });
}

// ---------- Social links ----------
let hasSocial = false;
Object.entries(CONFIG.social).forEach(([name, url]) => {
  const link = document.querySelector(`[data-social="${name}"]`);
  if (link && url) {
    link.href = url;
    link.hidden = false;
    hasSocial = true;
  }
});
document.querySelector('[data-social-list]').hidden = !hasSocial;

// ---------- Mobile menu ----------
const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('.nav');

function setMenu(open) {
  nav.classList.toggle('is-open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
}

menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenu(false);
});

// ---------- FAQ: keep only one answer open ----------
const questions = document.querySelectorAll('.faq details');
questions.forEach((item) => {
  item.addEventListener('toggle', () => {
    if (!item.open) return;
    questions.forEach((other) => {
      if (other !== item) other.open = false;
    });
  });
});

// ---------- Copy email button ----------
document.querySelectorAll('[data-copy]').forEach((button) => {
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      button.textContent = 'Copied';
    } catch {
      button.textContent = 'Press Ctrl+C';
      window.getSelection().selectAllChildren(button.previousElementSibling);
    }
    setTimeout(() => { button.textContent = 'Copy'; }, 2000);
  });
});

// ---------- Contact form → Google Sheets ----------
const form = document.getElementById('contact-form');
const statusText = form.querySelector('.form__status');
const submitBtn = form.querySelector('.form__submit');
const success = document.querySelector('.form__success');

function showError(message) {
  statusText.textContent = message;
}

function checkFields() {
  let firstInvalid = null;
  form.querySelectorAll('input[required], input[type="email"]').forEach((field) => {
    const value = field.value.trim();
    let valid = field.checkValidity() && (!field.required || value !== '');
    if (field.name === 'phone' && value) valid = value.replace(/\D/g, '').length >= 10;
    field.classList.toggle('is-invalid', !valid);
    if (!valid && !firstInvalid) firstInvalid = field;
  });
  return firstInvalid;
}

form.addEventListener('input', (event) => event.target.classList.remove('is-invalid'));

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  statusText.textContent = '';

  const invalid = checkFields();
  if (invalid) {
    showError('Please add your name and a valid phone number, and check your email if you entered one.');
    invalid.focus();
    return;
  }

  if (!CONFIG.formEndpoint) {
    showError('This form is not connected yet. Please email us at hello@webenzy.com.');
    return;
  }

  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending…';

  try {
    const response = await fetch(CONFIG.formEndpoint, {
      method: 'POST',
      body: new URLSearchParams(new FormData(form)),
    });
    const result = await response.json();
    if (result.result !== 'success') throw new Error('Not saved');

    form.reset();
    form.hidden = true;
    success.hidden = false;
  } catch {
    showError('Sorry, something went wrong. Please try again, or contact us by WhatsApp or email.');
  } finally {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send message';
  }
});

// ---------- Footer year ----------
document.getElementById('year').textContent = new Date().getFullYear();
