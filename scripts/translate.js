import localeConfig from '../locale-config.js';

export const SITES = [
  { host: 'main--us--nikhil1795.aem.page', label: 'English (US)' },
  { host: 'main--behrcanada--nikhil1795.aem.page', label: 'English (Canada)' },
  { host: 'main--behrcanadafrench--nikhil1795.aem.page', label: 'Français (Canada)' },
  { host: 'main--behrmexico--nikhil1795.aem.page', label: 'Español (México) · auto' },
];

export function applyLocale() {
  document.documentElement.lang = localeConfig.lang;
}

export function loadTranslateWidget() {
  const { translateWidget } = localeConfig;
  if (!translateWidget || window.google?.translate) return;

  window.googleTranslateElementInit = () => {
    // eslint-disable-next-line no-new
    new window.google.translate.TranslateElement({
      pageLanguage: translateWidget.pageLanguage,
      includedLanguages: translateWidget.includedLanguages,
      layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
      autoDisplay: false,
    }, 'google-translate-element');
  };

  const script = document.createElement('script');
  script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
  document.head.appendChild(script);
}
