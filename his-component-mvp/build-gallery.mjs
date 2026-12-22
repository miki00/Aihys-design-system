import { readFile, writeFile } from 'node:fs/promises';
import { tokens } from './tokens.js';

const read = (file) => readFile(new URL(file, import.meta.url), 'utf8');
const componentRoot = 'UI-PC/Components';
const buttonRoot = componentRoot + '/通用组件/HysButton';
const buttonStyle = buttonRoot + '/button.css';
const switchRoot = componentRoot + '/数据录入/HysSwitch';
const collapseRoot = componentRoot + '/交互反馈/HysCollapse';
const [collapseCSS, collapseModule, collapseExamples] = await Promise.all([
  collapseRoot + '/collapse.css', collapseRoot + '/collapse-design.js', collapseRoot + '/collapse-examples.js',
].map(read));
const tableExamples = await read('UI-PC/Components/数据展示/HysTable/table-examples.js');
const dateExamples = await read('UI-PC/Components/数据录入/HysDatePicker/date-examples.js');
const tabsExamples = await read('UI-PC/Components/导航组件/HysTabs/tabs-examples.js');
const inputRoot = componentRoot + '/数据录入/HysInput';
const [inputCSS, inputExamples, inputGallery] = await Promise.all([
  inputRoot + '/input.css', inputRoot + '/input-examples.js', 'input-gallery.js',
].map(read));
const inputAssets = Object.fromEntries(await Promise.all(['user', 'lock', 'browse', 'clear', 'resizer'].map(async (name) =>
  [name, 'data:image/svg+xml;base64,' + (await readFile(new URL(inputRoot + '/assets/' + name + '.svg', import.meta.url))).toString('base64')])));
const linkRoot = componentRoot + '/通用组件/HysLink';
const [linkCSS, linkModule, linkExamples, linkGallery] = await Promise.all([
  linkRoot + '/link.css', linkRoot + '/link-design.js', linkRoot + '/link-examples.js', 'link-gallery.js',
].map(read));
const linkAssets = Object.fromEntries(await Promise.all(['small', 'medium', 'large'].flatMap((size) =>
  ['link', 'jump'].map(async (name) => [name + '-' + size, 'data:image/svg+xml;base64,' +
    (await readFile(new URL(linkRoot + '/assets/' + name + '-' + size + '.svg', import.meta.url))).toString('base64')]))));
const selectRoot = componentRoot + '/数据录入/HysSelect';
const [selectCSS, selectModule, selectExamples, selectGallery] = await Promise.all([
  selectRoot + '/select.css', selectRoot + '/select-design.js', selectRoot + '/select-examples.js', 'select-gallery.js',
].map(read));
const selectAssets = Object.fromEntries(await Promise.all([
  'down-small', 'up-small', 'down-medium', 'up-medium', 'down-large', 'up-large', 'down-disabled', 'tag-close', 'checked', 'user', 'clear',
].map(async (name) => [name, 'data:image/svg+xml;base64,' + (await readFile(new URL(selectRoot + '/assets/' + name + '.svg', import.meta.url))).toString('base64')])));
const [template, css, js, catalog, componentCSS, buttonCSS, buttonModule, buttonExamples, iconCatalog, colorDesign, directory, names, manifest, switchCSS, switchExamples, galleryExamples] =
  await Promise.all([
    'gallery.html', 'gallery.css', 'gallery.mjs', 'catalog.json', 'styles.css', buttonStyle,
    buttonRoot + '/button-design.js', buttonRoot + '/button-examples.js', buttonRoot + '/button-icons.json', 'color-design.json',
    componentRoot + '/directory.json', 'component-names.json', 'package.json',
    switchRoot + '/switch.css', switchRoot + '/switch-examples.js', 'gallery-component-examples.js',
  ].map(read));
const switchAssetPattern = /url\("\.\/(assets\/[\w.]+)"\)/g;
const switchAssetURLs = new Map(await Promise.all(
  Array.from(switchCSS.matchAll(switchAssetPattern), async ([url, file]) => {
    const asset = await readFile(new URL(switchRoot + '/' + file, import.meta.url));
    const format = file.endsWith('.svg') ? 'svg+xml' : 'png';
    return [url, 'url("data:image/' + format + ';base64,' + asset.toString('base64') + '")'];
  }),
));
const embeddedSwitchCSS = switchCSS.replace(switchAssetPattern, (url) => switchAssetURLs.get(url));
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
  'const HIS_INPUT_ASSETS = ' + literal(inputAssets) + ';\n' +
  'const HIS_LINK_ASSETS = ' + literal(linkAssets) + ';\n' +
  'const HIS_SELECT_ASSETS = ' + literal(selectAssets) + ';\n' +
  'const tokens = HIS_TOKENS;\n' + [buttonModule, buttonExamples, switchExamples, tabsExamples, dateExamples, tableExamples, collapseModule, collapseExamples, galleryExamples, inputExamples, linkModule, linkExamples, selectModule, selectExamples].map(inlineModule).join('\n') + '\n' + inputGallery + '\n' + linkGallery + '\n' + selectGallery + '\n' + js;
async function buildStandaloneExamples() {
  const { build } = await import('vite');
  const { fileURLToPath } = await import('node:url');
  const result = await build({
    configFile: false,
    root: fileURLToPath(new URL('.', import.meta.url)),
    logLevel: 'error',
    define: { 'process.env.NODE_ENV': JSON.stringify('production') },
    build: {
      write: false,
      lib: {
        entry: fileURLToPath(new URL('gallery-components.jsx', import.meta.url)),
        name: 'HISGalleryExamples',
        formats: ['iife'],
      },
    },
  });
  const chunk = result[0].output.find((output) => output.type === 'chunk');
  const stylesheet = result[0].output.find((output) => output.fileName.endsWith('.css'));
  if (!chunk || !stylesheet) throw new Error('Missing standalone gallery script or stylesheet');
  return {
    script: chunk.code.replace(/<\/script/gi, '<\\/script'),
    style: stylesheet.source,
    start: "window.HISLiveGalleryExamples = HISGalleryExamples.mountGalleryExamples;\n" +
      "window.dispatchEvent(new Event('his-gallery-components-ready'));",
  };
}

const standalone = react ? null : await buildStandaloneExamples();
const entry = template
  .replace('<!-- package version -->', () => 'v' + version)
  .replace('src="./aihys-logo.png"', () => logo ? 'src="data:image/png;base64,' + logo.toString('base64') + '"' : 'src="./aihys-logo.png"')
  .replace('<!-- styles -->', () => '<style>:root{' + tokenCSS + '}\n' +
    componentCSS.replace(/^@import [^\n]+\n/gm, '') + '\n' + buttonCSS + '\n' + inputCSS + '\n' + linkCSS + '\n' + selectCSS + '\n' + embeddedSwitchCSS + '\n' + collapseCSS.replace(/^@import [^\n]+\n/gm, '') + '\n' + (standalone?.style ?? '') + '\n' + css + '</style>')
  .replace('<!-- scripts -->', () => '<script>\n' + script + '\n</script>' +
    (react ? '\n<script type="module" src="./live.jsx"></script>' : '\n<script>\n' + standalone.script + '\n' + standalone.start + '\n</script>'));
const target = react ? 'index.html' : 'HIS-Gallery.html';
await writeFile(new URL(target, import.meta.url), entry);
console.log('Built ' + target);

if (!react) {
  const preview = entry.replace('<script>\n', '<script>\nif (!location.hash) location.hash = "HysSelect/states";\n');
  await writeFile(new URL('HIS-Select-Preview.html', import.meta.url), preview);
  console.log('Built HIS-Select-Preview.html');
  await writeFile(new URL('HIS-Table-Preview.html', import.meta.url), entry.replace('<script>\n', '<script>\nif (!location.hash) location.hash = \"HysTable/states\";\n'));
  console.log('Built HIS-Table-Preview.html');
  await writeFile(new URL('HIS-Collapse-Preview.html', import.meta.url), entry.replace('<script>\n', '<script>\nif (!location.hash) location.hash = "HysCollapse/states";\n'));
  console.log('Built HIS-Collapse-Preview.html');
}
