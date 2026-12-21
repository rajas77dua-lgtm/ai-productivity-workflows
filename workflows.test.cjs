// Run the same functions as the offline page, without a browser or npm packages.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');

const html = readFileSync(join(__dirname, 'workflows.html'), 'utf8');
const source = html.match(/<script id="workflow-core">([\s\S]*?)<\/script>/)[1];
const { sourceLines, buildPrompt, workflows, exampleFor, checkQuotes } =
  runInNewContext(source + '\n({ sourceLines, buildPrompt, workflows, exampleFor, checkQuotes })');

const examples = {
  brief: ['ok', 'warn', 'miss'],
  compare: ['ok', 'ok', 'miss', 'warn'],
  actions: ['ok', 'miss', 'warn']
};

for (const [name, expected] of Object.entries(examples)) {
  test(name + ' example identifies the intended mistakes', () => {
    const w = workflows[name];
    const { focus, sourceA, sourceB } = exampleFor(name);
    const lines = [...sourceLines(sourceA, 'A'), ...sourceLines(sourceB, 'B')];
    const prompt = buildPrompt(w, focus, lines);
    assert.ok(prompt.includes(focus));
    for (const [id, line] of lines) assert.ok(prompt.includes('[' + id + '] ' + line));
    const results = checkQuotes(w.sample.join('\n'), lines);
    assert.deepEqual(Array.from(results, result => result.kind), expected);
  });
}

const lines = sourceLines('  First line.\r\n\r\nSecond    line.\n', 'A');
test('blank lines do not affect numbering', () => {
  assert.equal(lines.length, 2);
  assert.equal(lines[1][0], 'A2');
});

test('curly quotes and whitespace are normalised', () => {
  assert.equal(checkQuotes('[A2] “Second line.”', lines)[0].kind, 'ok');
});

test('a wrong reference points to the line containing the quotation', () => {
  const [result] = checkQuotes('[A1] "Second line."', lines);
  assert.equal(result.kind, 'warn');
  assert.match(result.message, /Found on A2/);
});

test('empty quotations, unknown lines and altered case do not pass', () => {
  for (const pair of ['[A1] ""', '[A9] "Unknown"', '[A1] "first line."']) {
    assert.equal(checkQuotes(pair, lines)[0].kind, 'miss');
  }
});

test('untagged text and references without quotes are not scored', () => {
  assert.equal(checkQuotes('Some "quoted words". See [A2].', lines).length, 0);
});

test('a quote cannot cross a source line break', () => {
  assert.equal(checkQuotes('[A1] "line. Second"', lines)[0].kind, 'miss');
});
