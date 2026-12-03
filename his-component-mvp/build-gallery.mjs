import { readFile, writeFile } from 'node:fs/promises';
import { tokens } from './tokens.js';

const read = (file) => readFile(new URL(file, import.meta.url), 'utf8');
const componentRoot = 'UI-PC/Components';
const buttonRoot = componentRoot + '/通用组件/HysButton';
const buttonStyle = buttonRoot + '/button.css';
const [template, css, js, catalog, componentCSS, buttonCSS, buttonModule, buttonExamples, iconCatalog, colorDesign, directory, names, manifest] =
  await Promise.all([
    'gallery.html', 'gallery.css', 'gallery.mjs', 'catalog.json', 'styles.css', buttonStyle,
    buttonRoot + '/button-design.js', buttonRoot + '/button-examples.js', buttonRoot + '/button-icons.json', 'color-design.json',
    componentRoot + '/directory.json', 'component-names.json', 'package.json',
  ].map(read));
const react = process.argv.includes('--react');
const logo = react ? null : await readFile(new URL('./aihys-logo.png', import.meta.url));
const tokenCSS = Object.entries(tokens).map(([name, value]) =>
  '--his-' + name + ':' + value + (typeof value === 'number' ? 'px' : '') + ';',
).join('');
const literal = (value) => JSON.stringify(value).replaceAll('<', '\\u003c');
const { version } = JSON.parse(manifest);
const inlineModule = (source) => source.replace(/^import .*;\n|^export /gm, '');
const script = 'const HIS_TOKENS = ' + literal(tokens) + ';\n' +
  'const HIS_PACKAGE_VERSION = ' + literal(version) + ';\n' +
  'const HIS_CATALOG = ' + literal(JSON.parse(catalog)) + ';\n' +
  'const HIS_DIRECTORY = ' + literal(JSON.parse(directory)) + ';\n' +
  'const HIS_COMPONENT_NAMES = ' + literal(JSON.parse(names)) + ';\n' +
  'const HIS_BUTTON_ICONS = ' + literal(JSON.parse(iconCatalog)) + ';\n' +
  'const HIS_COLOR_DESIGN = ' + literal(JSON.parse(colorDesign)) + ';\n' +
  'const tokens = HIS_TOKENS;\n' + [buttonModule, buttonExamples].map(inlineModule).join('\n') + '\n' + js;
const entry = template
  .replace('<!-- package version -->', () => 'v' + version)
  .replace('src="./aihys-logo.png"', () => logo ? 'src="data:image/png;base64,' + logo.toString('base64') + '"' : 'src="./aihys-logo.png"')
  .replace('<!-- styles -->', () => '<style>:root{' + tokenCSS + '}\n' +
    componentCSS.replace(/^@import [^\n]+\n/gm, '') + '\n' + buttonCSS + '\n' + css + '</style>')
  .replace('<!-- scripts -->', () => '<script>\n' + script + '\n</script>' +
    (react ? '\n<script type="module" src="./live.jsx"></script>' : ''));
const target = react ? 'index.html' : 'HIS-Gallery.html';
await writeFile(new URL(target, import.meta.url), entry);
console.log('Built ' + target);
