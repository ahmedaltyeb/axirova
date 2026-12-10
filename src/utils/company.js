/** Public company facts confirmed by the company owner. */
export const COMPANY = Object.freeze({
  name: 'AXIROVA AI Solutions & Quality Assurance',
  alternateName: 'Axirova Technology',
  brand: 'AXIROVA',
  origin: 'https://axirova.si',
  tagline: 'Build Smarter. Scale Faster.',
  email: 'info@axirova.si',
  phone: '+971 50 135 6639',
  locality: 'Dubai',
  district: 'Business Bay',
  country: 'AE',
  social: Object.freeze({
    linkedin: 'https://www.linkedin.com/company/axirova',
    instagram: 'https://www.instagram.com/axirova.ai/',
    snapchat: 'https://www.snapchat.com/@axirova.ai',
  }),
});

export function basePath(path = '/') {
  return path.replace(/^\/ar(?=\/|$)/, '').replace(/\/+$/, '') || '/';
}
/** @param {string} path @param {string} lang */
export function languagePath(path, lang) {
  const clean = basePath(path);
  return lang === 'ar' ? `/ar${clean === '/' ? '/' : clean}` : clean;
}
/** @param {string} path */
export function pathLanguage(path) {
  return /^\/ar(?:\/|$)/.test(path) ? 'ar' : 'en';
}
