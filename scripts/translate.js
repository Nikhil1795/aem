import localeConfig from '../locale-config.js';

export const SITES = [
  { path: '/us/', label: 'English (US)' },
  { path: '/en-ca/', label: 'English (Canada)' },
  { path: '/fr-ca/', label: 'Français (Canada)' },
  { path: '/es-mx/', label: 'Español (México)' },
];

export function applyLocale() {
  document.documentElement.lang = localeConfig.lang;
}
