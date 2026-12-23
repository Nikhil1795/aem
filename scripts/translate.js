import localeConfig from '../locale-config.js';

export const SITES = [
  { path: '/us/', label: 'US (English)', flag: '🇺🇸' },
  { path: '/en-ca/', label: 'Canada (English)', flag: '🇨🇦' },
  { path: '/fr-ca/', label: 'Canada (French)', flag: '🇨🇦' },
  { path: '/es-mx/', label: 'Mexico (Spanish)', flag: '🇲🇽' },
];

export function applyLocale() {
  document.documentElement.lang = localeConfig.lang;
}
