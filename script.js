const header = document.getElementById('siteHeader');
const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');
const languageToggle = document.getElementById('languageToggle');
const bookingForm = document.getElementById('bookingForm');
const formStatus = document.getElementById('formStatus');
const phoneInput = document.getElementById('phone');
const comparisonRange = document.getElementById('comparisonRange');
const comparisonAfter = document.getElementById('comparisonAfter');
const comparisonHandle = document.getElementById('comparisonHandle');

let language = localStorage.getItem('boreal-auto-spa-language') || 'fr';

function setLanguage(nextLanguage) {
  language = nextLanguage;
  document.documentElement.lang = language;

  document.querySelectorAll('[data-fr][data-en]').forEach((element) => {
    element.innerHTML = element.dataset[language];
  });

  document.querySelectorAll('[data-placeholder-fr][data-placeholder-en]').forEach((element) => {
    element.placeholder = language === 'fr'
      ? element.dataset.placeholderFr
      : element.dataset.placeholderEn;
  });

  languageToggle.textContent = language === 'fr' ? 'EN' : 'FR';
  languageToggle.setAttribute(
    'aria-label',
    language === 'fr' ? 'Switch to English' : 'Passer au français'
  );

  document.title = language === 'fr'
    ? 'Boréal Auto Spa | Esthétique automobile haut de gamme'
    : 'Boréal Auto Spa | Premium automotive detailing';

  localStorage.setItem('boreal-auto-spa-language', language);
}

languageToggle.addEventListener('click', () => {
  setLanguage(language === 'fr' ? 'en' : 'fr');
});

menuToggle.addEventListener('click', () => {
  const isOpen = mobileNav.classList.toggle('open');
  document.body.classList.toggle('menu-open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
});

document.querySelectorAll('.mobile-nav a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileNav.classList.remove('open');
    document.body.classList.remove('menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

function updateHeader() {
  header.classList.toggle('scrolled', window.scrollY > 20);
}
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

const sections = document.querySelectorAll('main section[id]');
const desktopLinks = document.querySelectorAll('.desktop-nav a');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    desktopLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
    });
  });
}, { rootMargin: '-35% 0px -55% 0px' });
sections.forEach((section) => sectionObserver.observe(section));

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('visible');
    observer.unobserve(entry.target);
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

function updateComparison(value) {
  comparisonAfter.style.width = `${value}%`;
  comparisonHandle.style.left = `${value}%`;
}
comparisonRange.addEventListener('input', (event) => updateComparison(event.target.value));
updateComparison(comparisonRange.value);

document.querySelectorAll('.faq-item').forEach((item) => {
  const button = item.querySelector('.faq-question');
  const answer = item.querySelector('.faq-answer');

  button.addEventListener('click', () => {
    const opening = !item.classList.contains('active');

    document.querySelectorAll('.faq-item').forEach((otherItem) => {
      otherItem.classList.remove('active');
      otherItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
      otherItem.querySelector('.faq-answer').style.maxHeight = null;
    });

    if (opening) {
      item.classList.add('active');
      button.setAttribute('aria-expanded', 'true');
      answer.style.maxHeight = `${answer.scrollHeight}px`;
    }
  });
});

phoneInput.addEventListener('input', (event) => {
  const numbers = event.target.value.replace(/\D/g, '').slice(0, 10);
  if (numbers.length <= 3) event.target.value = numbers;
  else if (numbers.length <= 6) event.target.value = `${numbers.slice(0, 3)} ${numbers.slice(3)}`;
  else event.target.value = `${numbers.slice(0, 3)} ${numbers.slice(3, 6)}-${numbers.slice(6)}`;
});

bookingForm.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!bookingForm.checkValidity()) {
    formStatus.textContent = language === 'fr'
      ? 'Veuillez remplir tous les champs obligatoires.'
      : 'Please complete all required fields.';
    bookingForm.reportValidity();
    return;
  }

  formStatus.textContent = language === 'fr'
    ? 'Merci! Votre demande a été reçue. Nous vous contacterons rapidement.'
    : 'Thank you! Your request has been received. We will contact you shortly.';

  bookingForm.reset();
  window.setTimeout(() => { formStatus.textContent = ''; }, 7000);
});

document.getElementById('year').textContent = new Date().getFullYear();
setLanguage(language);
