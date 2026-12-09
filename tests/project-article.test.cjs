const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');

const source = ts.transpileModule(fs.readFileSync('lib/project-article.ts', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS },
}).outputText;
const sandbox = { exports: {} };
vm.runInNewContext(source, sandbox);
const { parseProjectArticle, projectArticlePath } = sandbox.exports;

test('existing project copy and incomplete articles are not published', () => {
  assert.equal(parseProjectArticle(), null);
  assert.equal(parseProjectArticle('Existing long project description.'), null);
  assert.equal(parseProjectArticle('# Heading\n\nSummary\n\n## A section'), null);
});

test('the article parser preserves a localized headline, summary, and body', () => {
  const article = parseProjectArticle('# Proyecto\r\n\r\nResumen\r\n\r\n## Desarrollo\r\n\r\nEl contenido.');
  assert.equal(article.title, 'Proyecto');
  assert.equal(article.summary, 'Resumen');
  assert.equal(JSON.stringify(article.blocks), JSON.stringify([
    { heading: true, text: 'Desarrollo' },
    { heading: false, text: 'El contenido.' },
  ]));
});

test('canonical project URLs distinguish both languages', () => {
  assert.equal(projectArticlePath('es', 'nexode'), '/proyectos/nexode');
  assert.equal(projectArticlePath('en', 'nexode'), '/en/projects/nexode');
});
