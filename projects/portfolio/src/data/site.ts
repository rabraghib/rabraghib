import about from '../../../../content/data/about.ts';

export { about };

export const routes = {
  home: '/',
  sitemap: '/sitemap.xml',
  project: (id: string) => `/work/${id}/`
} as const;

// Keep the existing section IDs so bookmarked links remain valid.
export const sections = {
  overview: 'overview',
  work: 'projects',
  about: 'career',
  contact: 'contact'
} as const;

export const site = {
  name: `${about.name} | @${about.handle}`,
  language: 'en',
  favicon: '/assets/favicon.svg',
  imageAlt: `Portrait of ${about.name}`,
  emailUrl: `mailto:${about.email}`
} as const;
