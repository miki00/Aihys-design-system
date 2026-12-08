const linkDemoHref = '#HysLink/usage';
const linkImports = "import { Link } from '@aihys/his-ui';\nimport '@aihys/his-ui/styles.css';\n\n";

function linkExampleCode({ examples }) {
  return linkImports + 'export function Example() {\n  return (\n    <div style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap" }}>\n' +
    examples.map((example) => {
      const attrs = ['href=' + JSON.stringify(linkDemoHref)];
      for (const key of ['theme', 'size', 'prefixIcon', 'suffixIcon']) if (example[key]) attrs.push(key + '=' + JSON.stringify(example[key]));
      if (example.underline) attrs.push('underline');
      if (example.disabled) attrs.push('disabled');
      return '      <Link ' + attrs.join(' ') + '>' + example.label + '</Link>';
    }).join('\n') + '\n    </div>\n  );\n}';
}

function linkSpecimen(example) {
  const { theme, size } = getLinkConfig(example);
  const style = Object.entries(getLinkStyle(example)).map(([name, value]) => name + ':' + value).join(';');
  const glyph = (name) => name ? '<span class="his-link-glyph" aria-hidden="true" style="mask-image:url(&quot;' +
    HIS_LINK_ASSETS[name + '-' + size] + '&quot;)"></span>' : '';
  return '<div class="link-specimen">' + (example.caption ? '<p class="input-sample-label">' + escapeHtml(example.caption) + '</p>' : '') +
    '<span data-link-sample><a class="his-link" data-his-theme="' + theme + '" data-his-size="' + size +
    '" data-his-underline="' + Boolean(example.underline) + '" style="' + escapeHtml(style) + '"' +
    (example.disabled ? ' role="link" aria-disabled="true" tabindex="-1"' : ' href="' + linkDemoHref + '"') + '>' +
    glyph(example.prefixIcon) + '<span class="his-link-label">' + escapeHtml(example.label) + '</span>' +
    glyph(example.suffixIcon) + '</a></span></div>';
}

function renderLinkPage(component, heading, source) {
  const outline = renderComponentOutline(component);
  const examples = linkExamples.map((group) => '<section class="section button-example" aria-labelledby="link-example-' + group.id + '">' +
    '<h2 id="link-example-' + group.id + '" tabindex="-1">' + group.title + '</h2><div class="button-example-panel">' +
    '<div class="button-example-preview link-example-preview">' + group.examples.map(linkSpecimen).join('') + '</div>' +
    '<details class="button-example-code"><summary>代码<span class="code-chevron" aria-hidden="true"></span></summary>' +
    codeBlock(linkExampleCode(group)) + '</details></div></section>').join('');
  return '<div class="button-page link-page"><div class="button-page-intro">' + heading +
    '<p class="intro button-intro">' + component.summary + source + '</p></div>' + outline +
    '<div class="button-page-content">' + examples +
    '<section class="section button-doc-section"><h2 id="link-usage" tabindex="-1">使用规范</h2>' + renderRules(component) + '</section>' +
    '<section class="section button-doc-section"><h2 id="link-code" tabindex="-1">代码与 API</h2><h3>React 示例</h3>' +
    codeBlock(linkImports + 'export function Example() {\n  return (\n    <Link href="https://www.figma.com/design/kEXFj9LhzsyvzwgcpqVwcK?node-id=69043-216748"\n      target="_blank" suffixIcon="jump">\n      查看设计规范\n    </Link>\n  );\n}') +
    '<h3 class="button-api-title">组件 API</h3>' + renderComponentApi(component) + '</section></div></div>';
}
