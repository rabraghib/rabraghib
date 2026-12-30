import { copyFile, mkdir, rm, writeFile } from 'node:fs/promises';
import { stripVTControlCharacters } from 'node:util';

import about from '../../content/data/about.ts';
import brand from '../../content/data/brand.ts';

const root = new URL('../../', import.meta.url);
const outputDirectory = new URL('dist/projects/cli-card/', root);
const sourceDirectory = new URL('projects/cli-card/', root);
const color = (hex, value) => {
  const [red, green, blue] = hex
    .slice(1)
    .match(/.{2}/g)
    .map(channel => parseInt(channel, 16));
  return `\u001b[38;2;${red};${green};${blue}m${value}\u001b[0m`;
};
const accent = value => color(brand.colors['blue-100'], value);
const muted = value => color(brand.colors['slate-400'], value);
const white = value => color(brand.colors.white, value);
const visibleLength = value => [...stripVTControlCharacters(value)].length;
const links = about.profiles.map(profile => ({
  label: profile.label,
  value: profile.url
}));
links.push(
  { label: 'Web', value: about.website },
  { label: 'Email', value: about.email }
);
const labelWidth = Math.max(...links.map(link => link.label.length + 1), 5);
const highlightHandle = value => {
  const position = value.indexOf(about.handle);
  return position < 0
    ? accent(value)
    : muted(value.slice(0, position)) +
        accent(about.handle) +
        muted(value.slice(position + about.handle.length));
};
const rows = [
  white(about.name) + accent(' / ') + white(about.handle),
  white(about.headline),
  '',
  ...links.map(
    link =>
      `${white(`${link.label}:`.padStart(labelWidth))}  ${highlightHandle(link.value)}`
  ),
  '',
  `${white('Card:'.padStart(labelWidth))}  ${muted('npx ')}${accent(about.handle)}`
];
const width = Math.max(...rows.map(visibleLength));
const lines = rows.map((row, index) => {
  const padding = width - visibleLength(row);
  const left = index < 2 ? Math.floor(padding / 2) : 0;
  return `${accent('│')}  ${' '.repeat(left)}${row}${' '.repeat(padding - left)}  ${accent('│')}`;
});
const blank = `${accent('│')}${' '.repeat(width + 4)}${accent('│')}`;
const output = [
  '',
  ` ${accent(`╭${'─'.repeat(width + 4)}╮`)}`,
  ` ${blank}`,
  ...lines.map(line => ` ${line}`),
  ` ${blank}`,
  ` ${accent(`╰${'─'.repeat(width + 4)}╯`)}`,
  ''
].join('\n');
// Recreate this fixed build directory so packages never include stale files.
await rm(outputDirectory, { recursive: true, force: true });
await mkdir(new URL('bin/', outputDirectory), { recursive: true });
await writeFile(new URL('bin/output', outputDirectory), output);
for (const file of ['package.json', 'README.md', 'bin/cli.cjs']) {
  await copyFile(
    new URL(file, sourceDirectory),
    new URL(file, outputDirectory)
  );
}
console.log('Built dist/projects/cli-card (no runtime dependencies).');
