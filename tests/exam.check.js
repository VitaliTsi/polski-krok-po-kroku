// Проверка данных интерактивных экзаменов: баллы, пропуски, ключи, ссылки на правила.
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const root = path.resolve(__dirname, '..');
if (!fs.existsSync(path.join(root, 'js/data/exams.js'))) {
  console.log('exams: js/data/exams.js not found (it is kept out of the public repo) — skipped');
  process.exit(0);
}
const ctx = { window: {}, encodeURIComponent };
vm.createContext(ctx);
for (const f of ['js/data/resources.js', 'js/data/rules.js', 'js/data/exams.js']) {
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
}
const { PL_EXAMS: EXAMS, PL_RULES: RULES } = ctx.window;
const errs = [];
const placeholders = (text) => (text.match(/\{\d+\}/g) || []).map((m) => Number(m.slice(1, -1)));

for (const ex of EXAMS) {
  if (ex.audio && !fs.existsSync(path.join(root, ex.audio))) console.log('(info) ' + ex.id + ': audio file not found: ' + ex.audio);
  for (const part of ex.parts) {
    if (part.kind) {
      const sum = part.criteria.reduce((s, c) => s + c[2], 0);
      if (sum !== part.max) errs.push(`${ex.id}/${part.key}: criteria sum ${sum} != ${part.max}`);
      continue;
    }
    let total = 0;
    for (const t of part.tasks) {
      const at = `${ex.id}/${t.id}`;
      const n = t.items ? (t.type === 'who' ? t.items.reduce((s, it) => s + it.a.length, 0) : t.items.length) : t.gaps.length;
      if (Math.abs(n * t.per - t.points) > 1e-9) errs.push(`${at}: ${n} × ${t.per} != ${t.points}`);
      total += t.points;
      if (t.text && t.gaps) {
        const ph = placeholders(t.text);
        if (ph.length !== t.gaps.length || ph.some((v, i) => v !== i + 1)) errs.push(`${at}: placeholders ${ph.join(',')} vs ${t.gaps.length} gaps`);
      }
      (t.items || []).forEach((it, i) => {
        if (t.type === 'mc' && !(it.a >= 0 && it.a < it.o.length)) errs.push(`${at}.${i}: bad mc answer`);
        if (t.type === 'tf' && typeof it.a !== 'boolean') errs.push(`${at}.${i}: tf answer must be boolean`);
        if (t.type === 'letters' && !t.options.some((o) => o[0] === it.a)) errs.push(`${at}.${i}: letter ${it.a} not in options`);
        if (t.type === 'who' && it.a.some((p) => !t.persons.includes(p))) errs.push(`${at}.${i}: person not in list`);
        if (t.type === 'open' && !it.a.length) errs.push(`${at}.${i}: no accepted answers`);
        if (it.r && !RULES[it.r]) errs.push(`${at}.${i}: unknown rule ${it.r}`);
      });
      (t.gaps || []).forEach((g, i) => {
        if (t.type === 'gapsel' && !g.o.includes(g.a)) errs.push(`${at}.${i}: answer ${g.a} not in options`);
        if (t.type === 'gapbank' && !t.bank.includes(g.a)) errs.push(`${at}.${i}: answer ${g.a} not in bank`);
        if (t.type === 'gapletters' && !t.options.some((o) => o[0] === g.a)) errs.push(`${at}.${i}: letter ${g.a} not in options`);
        if (g.r && !RULES[g.r]) errs.push(`${at}.${i}: unknown rule ${g.r}`);
      });
      if (part.key === 'S' && !t.script) errs.push(`${at}: listening task without script`);
    }
    if (Math.abs(total - part.max) > 1e-9) errs.push(`${ex.id}/${part.key}: tasks sum ${total} != ${part.max}`);
  }
}
console.log('exams:', EXAMS.length);
console.log(errs.length ? 'ERRORS:\n' + errs.join('\n') : 'OK — exam points, gaps and keys are consistent');
if (errs.length) process.exitCode = 1;
