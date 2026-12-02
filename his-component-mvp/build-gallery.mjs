import { readFile, writeFile } from 'node:fs/promises';
import { tokens } from './tokens.js';

const read = (file) => readFile(new URL(file, import.meta.url), 'utf8');
const [template, css, js, catalog, componentCSS, buttonModule, iconCatalog, colorDesign] = await Promise.all(
  ['gallery.html', 'gallery.css', 'gallery.mjs', 'catalog.json', 'styles.css', 'button-design.js', 'button-icons.json', 'color-design.json'].map(read),
);
const react = process.argv.includes('--react');
const logo = react ? null : await readFile(new URL('./aihys-logo.png', import.meta.url));
const tokenCSS = Object.entries(tokens).map(([name, value]) =>
  '--his-' + name + ':' + value + (typeof value === 'number' ? 'px' : '') + ';',
).join('');
const literal = (value) => JSON.stringify(value).replaceAll('<', '\\u003c');
const script = 'const HIS_TOKENS = ' + literal(tokens) + ';\n' +
  'const HIS_CATALOG = ' + literal(JSON.parse(catalog)) + ';\n' +
  'const HIS_BUTTON_ICONS = ' + literal(JSON.parse(iconCatalog)) + ';\n' +
  'const HIS_COLOR_DESIGN = ' + literal(JSON.parse(colorDesign)) + ';\n' +
  'const tokens = HIS_TOKENS;\n' + buttonModule.replace(/^import .*;\n|^export /gm, '') + '\n' + js;
const entry = template
  .replace('src="./aihys-logo.png"', () => logo ? 'src="data:image/png;base64,' + logo.toString('base64') + '"' : 'src="./aihys-logo.png"')
  .replace('<!-- styles -->', () => '<style>:root{' + tokenCSS + '}\n' + componentCSS + '\n' + css + '</style>')
  .replace('<!-- scripts -->', () => '<script>\n' + script + '\n</script>' +
    (react ? '\n<script type="module" src="./live.jsx"></script>' : ''));
const target = react ? 'index.html' : 'HIS-Gallery.html';
await writeFile(new URL(target, import.meta.url), entry);
console.log('Built ' + target);
