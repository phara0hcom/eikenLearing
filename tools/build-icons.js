// Picks the pictures used in content.js and art.js out of Microsoft Fluent Emoji (MIT).
// npm i @iconify-json/fluent-emoji-flat && node tools/build-icons.js
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
const set = JSON.parse(fs.readFileSync(require.resolve('@iconify-json/fluent-emoji-flat/icons.json', { paths: [process.cwd()] })));
const src = ['content.js', 'art.js', 'app.js'].map(f => { try { return fs.readFileSync(path.join(root, 'public/js', f), 'utf8') } catch { return '' } }).join('\n');
const used = [...new Set([...src.matchAll(/'([a-z0-9-]+)'/g)].map(m => m[1]))], out = {};
for (const n of used) { const k = set.icons[n] ? n : set.aliases?.[n]?.parent; if (k) out[n] = set.icons[k].body }
fs.writeFileSync(path.join(root, 'public/js/icons.js'), '// Pictures: Microsoft Fluent Emoji (MIT License). Built by tools/build-icons.js\nconst ICONS = ' + JSON.stringify(out, null, 0) + ';\n');
const { LESSONS } = require('../public/js/content.js');
const need = new Set(LESSONS.flatMap(L => [...L.words.map(w => w[1]), ...[...L.choose, ...L.read.parts.flatMap(p => p.qs), ...L.listen.qs].flatMap(q => [q.pic, ...(q.p || [])])]).filter(n => n && !n.includes(':')));
console.log(Object.keys(out).length, 'icons; missing:', [...need].filter(n => !out[n]).join(' ') || 'none');
