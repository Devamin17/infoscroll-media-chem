// Run from the Website folder: node ../infoscroll-media-chem/course/_site-update-u1/merge.mjs
// Replaces only the Unit 1 entries in scripts/apchem-practice.json and scripts/apchem-video-quiz.json,
// and the Unit 1 figure files in web/public/apchem-q. Everything else is left as it is.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url));
const pj = 'scripts/apchem-practice.json', vj = 'scripts/apchem-video-quiz.json';
const P = JSON.parse(fs.readFileSync(pj, 'utf8')), V = JSON.parse(fs.readFileSync(vj, 'utf8'));
const P1 = JSON.parse(fs.readFileSync(path.join(here, 'apchem-practice-u1.json'), 'utf8')), V1 = JSON.parse(fs.readFileSync(path.join(here, 'apchem-video-quiz-u1.json'), 'utf8'));
for (const k of Object.keys(P)) if (k.startsWith('1.')) delete P[k];
const outP = { ...P1, ...P }; Object.assign(V, V1);
fs.writeFileSync(pj, JSON.stringify(outP, null, 1)); fs.writeFileSync(vj, JSON.stringify(V, null, 1));
const fd = 'web/public/apchem-q'; for (const f of fs.readdirSync(fd)) if (/^1\.\d-\d+\.svg$/.test(f)) fs.rmSync(path.join(fd, f));
for (const f of fs.readdirSync(path.join(here, 'apchem-q'))) fs.copyFileSync(path.join(here, 'apchem-q', f), path.join(fd, f));
const n = Object.values(P1).reduce((a, b) => a + b.length, 0);
console.log(`Unit 1: ${n} practice questions, ${Object.keys(V1).length} video quizzes, ${fs.readdirSync(path.join(here, 'apchem-q')).length} figures`);
