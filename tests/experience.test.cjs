const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');
const source = ts.transpileModule(fs.readFileSync('lib/experience.ts', 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 }
}).outputText;
const sandbox = { exports: {} };
vm.runInNewContext(source, sandbox);
const { monthsWorked } = sandbox.exports;

test('counts inclusive periods once, excluding gaps and future work', () => {
  assert.equal(monthsWorked([
    { start: '2024-01', end: '2024-03' },
    { start: '2024-03', end: '2024-04' },
    { start: '2024-07' },
    { start: '2025-01' }
  ], new Date('2024-08-15')), 6);
});

test('the current month rolls over at midnight in Lima', () => {
  const jobs = [{ start: '2025-12' }];
  assert.equal(monthsWorked(jobs, new Date('2026-01-01T04:59Z')), 1);
  assert.equal(monthsWorked(jobs, new Date('2026-01-01T05:00Z')), 2);
});
