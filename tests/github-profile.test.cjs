const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');
const source = ts.transpileModule(fs.readFileSync('lib/github-profile.ts', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 }
}).outputText;
const sandbox = { exports: {} };
vm.runInNewContext(source, sandbox);
const { parseCalendar } = sandbox.exports;
const cells = Array.from({ length: 365 }, (_, i) => {
  const day = new Date(Date.UTC(2025, 0, 1 + i)).toISOString().slice(0, 10);
  const label = ['No contributions', '1 contribution', '1,250 contributions'][i % 3];
  return `<td data-date="${day}" id="cell-${i}" data-level="${i%5}"></td><tool-tip for="cell-${i}">${label} on ${day}</tool-tip>`;
});
test('calendar matches labels to dates and restores chronological order', () => {
  const result = parseCalendar([...cells].reverse().join(''));
  assert.equal(result.length, 365);
  assert.deepEqual(Array.from(result.slice(0, 3), day => day[2]), [0, 1, 1250]);
});
test('incomplete calendar defers to last published snapshot', () => {
  assert.equal(parseCalendar(cells.filter((_, i) => i !== 65).join('')), null);
  assert.equal(parseCalendar(''), null);
});
