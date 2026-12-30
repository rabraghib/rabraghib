import { readFile, writeFile } from 'node:fs/promises';

import ejs from 'ejs';
import about from '../../content/data/about.ts';
import brand from '../../content/data/brand.ts';

const root = new URL('../../', import.meta.url);

function badge({ label, logo, url, alt, release = false }) {
  const color = brand.colors[release ? 'slate-900' : 'blue-100'].slice(1);
  const endpoint = release
    ? `github/v/release/${about.handle}/${about.handle}`
    : `badge/${encodeURIComponent(label)}--${color}`;
  const query = new URLSearchParams({
    style: 'for-the-badge',
    ...(logo ? { logo, logoColor: brand.colors.white.slice(1) } : {}),
    labelColor: brand.colors['slate-900'].slice(1),
    label,
    color
  });
  return { url, alt, src: `https://img.shields.io/${endpoint}?${query}` };
}

const badges = [
  {
    label: '',
    url: `https://github.com/${about.handle}/${about.handle}`,
    alt: 'GitHub Release Version',
    release: true
  },
  {
    label: 'Email',
    url: `mailto:${about.email}`,
    alt: 'Email me'
  },
  ...about.profiles
    .filter(profile => ['x', 'linkedin'].includes(profile.platform))
    .map(profile => ({
      label: profile.label,
      logo: profile.platform === 'x' ? 'x' : '',
      url: profile.url,
      alt: `${about.name} ${profile.label} profile`
    }))
].map(badge);

const template = await readFile(new URL('content/README.md.ejs', root), 'utf8');
const output = ejs.render(template, { about, badges });
await writeFile(new URL('README.md', root), output);
console.log('Generated README.md from the shared public profile.');
