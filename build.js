// Builds dist/index.html from src/template.html + data/*.json, and validates the data.
const fs = require('fs'), path = require('path');
const dir = __dirname, dataDir = path.join(dir, 'data');
const files = fs.readdirSync(dataDir).filter(f => /^fall\d+\.json$/.test(f));
const cases = [], problems = [];
const QK = ['mc', 'tf', 'match', 'order', 'open', 'deduction'];
const ids = new Set();
for (const f of files) {
  let c;
  try { c = JSON.parse(fs.readFileSync(path.join(dataDir, f), 'utf8')); } catch (e) { problems.push(`${f}: invalid JSON ${e.message}`); continue; }
  for (const k of ['id', 'nr', 'title', 'tagline', 'thema', 'steps']) if (c[k] === undefined) problems.push(`${f}: missing ${k}`);
  (c.steps || []).forEach((s, i) => {
    const w = `${f} step ${i} (${s.kind})`;
    if (s.id) { if (ids.has(s.id)) problems.push(`${w}: duplicate id ${s.id}`); ids.add(s.id); }
    if ((QK.includes(s.kind) || s.kind === 'evidence') && !s.id) problems.push(`${w}: missing id`);
    switch (s.kind) {
      case 'story': if (!s.text) problems.push(`${w}: no text`); break;
      case 'evidence': if (!s.term || !s.definition) problems.push(`${w}: term/definition`); break;
      case 'mc': case 'deduction':
        if (!Array.isArray(s.options) || s.options.length < 2 || !(s.answer >= 0 && s.answer < s.options.length)) problems.push(`${w}: options/answer`);
        if (!s.question) problems.push(`${w}: no question`); break;
      case 'tf': if (typeof s.answer !== 'boolean' || !s.statement) problems.push(`${w}: statement/answer`); break;
      case 'match': if (!Array.isArray(s.pairs) || s.pairs.length < 2 || s.pairs.some(p => !Array.isArray(p) || p.length !== 2)) problems.push(`${w}: pairs`);
        else { const r = s.pairs.map(p => p[1]); if (new Set(r).size !== r.length) problems.push(`${w}: duplicate right side`); const l = s.pairs.map(p => p[0]); if (new Set(l).size !== l.length) problems.push(`${w}: duplicate left side`); } break;
      case 'order': if (!Array.isArray(s.items) || s.items.length < 2) problems.push(`${w}: items`); break;
      case 'open': if (!s.question || !Array.isArray(s.model) || !s.model.length) problems.push(`${w}: question/model`); break;
      default: problems.push(`${w}: unknown kind`);
    }
  });
  cases.push(c);
}
let theo = [];
try { theo = JSON.parse(fs.readFileSync(path.join(dataDir, 'theoretiker.json'), 'utf8')); } catch (e) { problems.push('theoretiker.json: ' + e.message); }
const json = JSON.stringify({ cases, theo }).replace(/</g, '\\u003c');
const tpl = fs.readFileSync(path.join(dir, 'src/template.html'), 'utf8');

fs.writeFileSync(path.join(dir, 'index.html'), tpl.replace('__DATA__', () => json));
for (const c of cases.sort((a, b) => a.nr - b.nr)) {
  const k = {}; c.steps.forEach(s => k[s.kind] = (k[s.kind] || 0) + 1);
  console.log(`Fall ${c.nr} ${c.title}: ${c.steps.length} steps`, JSON.stringify(k));
}
console.log(`theo: ${theo.length}`);
console.log(problems.length ? 'PROBLEMS:\n' + problems.join('\n') : 'No problems.');
