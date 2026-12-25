export { installFriendlyValidation } from './friendly-validation.js';

function locale(language) {
  const base = language.toLowerCase().split('-')[0];
  if (base !== 'ar' && base !== 'en') throw new RangeError('Expected ar or en');
  return base;
}

export function setLanguage(doc, language) {
  const lang = locale(language);
  doc.documentElement.lang = language;
  doc.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  for (const element of doc.querySelectorAll('[data-ar][data-en]')) {
    element.textContent = element.dataset[lang];
  }
}

export function convertDigits(value, language) {
  const zero = locale(language) === 'ar' ? 0x660 : 0x30;
  return String(value).replace(/[0-9٠-٩۰-۹]/g, digit =>
    String.fromCharCode(zero + (digit.charCodeAt(0) & 15)));
}

export function formatDate(date, language, options = {}) {
  const lang = locale(language);
  return new Intl.DateTimeFormat(language, {
    calendar: 'gregory',
    numberingSystem: lang === 'ar' ? 'arab' : 'latn',
    dateStyle: 'long',
    ...options
  }).format(date);
}
