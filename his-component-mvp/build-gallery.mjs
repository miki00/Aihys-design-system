import { readFile, writeFile } from 'node:fs/promises';
import { tokens } from './tokens.js';

const read = (file) => readFile(new URL(file, import.meta.url), 'utf8');
const [template, css, js, catalog] = await Promise.all(
  ['gallery.html', 'gallery.css', 'gallery.mjs', 'catalog.json'].map(read),
);
const react = process.argv.includes('--react');
const tokenCSS = Object.entries(tokens).map(([name, value]) =>
  '--his-' + name + ':' + value + (typeof value === 'number' ? 'px' : '') + ';',
).join('');
const literal = (value) => JSON.stringify(value).replaceAll('<', '\\u003c');
const script = 'const HIS_TOKENS = ' + literal(tokens) + ';\n' +
  'const HIS_CATALOG = ' + literal(JSON.parse(catalog)) + ';\n' + js;
const entry = template
  .replace('<!-- styles -->', () => '<style>:root{' + tokenCSS + '}\n' + css + '</style>')
  .replace('<!-- scripts -->', () => '<script>\n' + script + '\n</script>' +
    (react ? '\n<script type="module" src="./live.jsx"></script>' : ''));
const target = react ? 'index.html' : 'HIS-Gallery.html';
await writeFile(new URL(target, import.meta.url), entry);
console.log('Built ' + target);
