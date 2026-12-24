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

// ---------- Scroll fade in and fade out ----------
(function setupScrollReveal() {
  const selectors = [
    '.hero__text',
    '.scene',
    '.intro__frame',
    '.intro__frame video',
    '.section-head',
    '.card',
    '.steps li',
    '.who__inner > div',
    '.sticker',
    '.why-card',
    '.vision .label',
    '.vision h2',
    '.vision > .container > .lead',
    '.pillars li',
    '.faq__inner > div',
    '.faq__chat',
    '.contact__text',
    '.form-card',
    '.footer__grid',
  ];

  const elements = document.querySelectorAll(selectors.join(','));

  elements.forEach((element) => {
    const parent = element.parentElement;
    if (parent) {
      const siblings = [...parent.children].filter((sibling) => sibling.tagName === element.tagName);
      const index = siblings.indexOf(element);
      if (index >= 0) element.style.setProperty('--reveal-delay', `${(index % 4) * 90}ms`);
    }
    element.classList.add('scroll-reveal');
  });

  let framePending = false;

  function updateScrollReveal() {
    framePending = false;
    const viewportHeight = window.innerHeight;

    elements.forEach((element) => {
      const rect = element.getBoundingClientRect();
      const inView = rect.bottom > 0 && rect.top < viewportHeight * 0.96;
      element.classList.toggle('is-visible', inView);
    });
  }

  function requestRevealUpdate() {
    if (framePending) return;
    framePending = true;
    window.requestAnimationFrame(updateScrollReveal);
  }

  window.addEventListener('scroll', requestRevealUpdate, { passive: true });
  window.addEventListener('resize', requestRevealUpdate);
  window.requestAnimationFrame(updateScrollReveal);
})();

// ---------- Webenzy question assistant ----------
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const chatMessages = document.getElementById('chat-messages');

const assistantAnswers = [
  {
    match: ['price', 'pricing', 'cost', 'budget', 'quote', 'how much', 'charge'],
    answer: 'Every project is different, so we don’t have fixed prices. Tell us what you need and we’ll send a clear quote that fits your goals and budget. You can use the contact form below to get started.',
  },
  {
    match: ['how long', 'how much time', 'timeline', 'time take', 'duration', 'delivery time', 'when can', 'deadline'],
    answer: 'Most small-business websites take about two to four weeks. App and AI project timelines depend on the scope, and we’ll agree on a clear timeline before work begins.',
  },
  {
    match: ['update my website', 'edit my website', 'update website', 'edit website', 'update my site', 'edit my site', 'update it myself', 'change the text', 'cms'],
    answer: 'Yes. Tell us which parts you’d like to update yourself and we can set that up as part of the website build.',
  },
  {
    match: ['other countries', 'other country', 'international', 'abroad', 'my country', 'work remotely'],
    answer: 'Yes. We work online with clients in other countries. Tell us where you’re based and what you’re planning.',
  },
  {
    match: ['process', 'how does it work', 'how do we start', 'first step', 'next step'],
    answer: 'We start by learning about your business and goals, then design and build with your feedback, and launch the project with ongoing support.',
  },
  {
    match: ['ai agent', 'chatbot', 'ai automation', 'automate', 'artificial intelligence'],
    answer: 'We build AI automations for routine work such as booking replies, reminders and follow-ups, as well as AI assistants for WhatsApp or websites.',
  },
  {
    match: ['app development', 'mobile app', 'iphone app', 'android app', 'ios app', 'apps', 'app'],
    answer: 'Yes. We design and build mobile apps for Android and iPhone, from the initial idea through to the app store.',
  },
  {
    match: ['social media', 'instagram', 'facebook', 'linkedin', 'social marketing'],
    answer: 'We create social media content and campaigns to help build your brand on Instagram, Facebook and LinkedIn.',
  },
  {
    match: ['quality assurance', 'testing', 'test my website', 'bug', 'broken link'],
    answer: 'We provide careful quality assurance testing for websites and apps, checking that they work smoothly before and after launch.',
  },
  {
    match: ['design', 'ui', 'ux', 'user experience'],
    answer: 'We design websites and app screens that are easy to use and look on-brand across devices.',
  },
  {
    match: ['seo', 'search engine', 'google ranking'],
    answer: 'SEO needs vary by project. Tell us what you’re aiming for and we can discuss the right website and marketing work for your goals.',
  },
  {
    match: ['hosting', 'domain', 'website address'],
    answer: 'Hosting and domain needs depend on your project. Mention them when you request a quote and we’ll clarify the options and responsibilities.',
  },
  {
    match: ['support', 'after launch', 'maintenance', 'website live'],
    answer: 'We stay available to support and improve your project after launch. The ongoing support needed can be discussed as part of your project.',
  },
  {
    match: ['payment', 'installment', 'pay in', 'payment plan'],
    answer: 'Payment terms depend on the project and will be discussed in your quote. Contact us with a few details and we’ll explain the next steps.',
  },
  {
    match: ['services', 'what do you do', 'what can you do', 'what can you help', 'offer'],
    answer: 'We offer UI/UX design, web development, mobile app development, AI automation and agents, social media marketing, and quality assurance.',
  },
  {
    match: ['website', 'websites', 'web development', 'web app', 'only build'],
    answer: 'Websites are one of our services, but we also offer UI/UX design, mobile apps, AI automation and agents, social media marketing, and quality assurance.',
  },
  {
    match: ['mobile friendly', 'mobile first', 'phone', 'responsive'],
    answer: 'Yes. We build mobile-first experiences designed to work smoothly across phones and other screen sizes.',
  },
  {
    match: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'who are you'],
    answer: 'Hi, I’m Ollie! What can I help you with? You can ask about our services, costs, timelines, or how to start a project.',
  },
  {
    match: ['contact', 'human', 'person', 'talk to someone', 'email'],
    answer: 'You can reach our team at hello@webenzy.com or use the contact form below. We aim to reply within one business day.',
  },
];

function getAssistantAnswer(question) {
  const normalized = ` ${question.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim()} `;
  const intent = assistantAnswers.find(({ match }) => match.some((phrase) => normalized.includes(` ${phrase} `)));

  return intent
    ? intent.answer
    : 'I don’t have that detail to hand yet. Try asking about our services, pricing, project timelines, website updates, or contact our team at hello@webenzy.com for a specific answer.';
}

function addChatMessage(text, sender) {
  const message = document.createElement('div');
  message.className = `chat__message chat__message--${sender}`;

  const label = document.createElement('span');
  label.className = 'chat__sender';
  label.textContent = sender === 'user' ? 'You' : 'Ollie';

  const body = document.createElement('p');
  body.textContent = text;
  message.append(label, body);
  chatMessages.append(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function askAssistant(question) {
  const cleanQuestion = question.trim();
  if (!cleanQuestion) return;

  addChatMessage(cleanQuestion, 'user');
  addChatMessage(getAssistantAnswer(cleanQuestion), 'bot');
}

chatForm.addEventListener('submit', (event) => {
  event.preventDefault();
  askAssistant(chatInput.value);
  chatInput.value = '';
  chatInput.focus();
});

document.querySelectorAll('.chat__suggestion').forEach((button) => {
  button.addEventListener('click', () => askAssistant(button.textContent));
});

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
