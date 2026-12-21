import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve('skills');
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.json'));
for (const f of files) {
  const obj = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
  for (const key of ['id', 'name', 'recommendedModel', 'triggers', 'steps']) {
    if (!obj[key]) throw new Error(`${f} missing required key: ${key}`);
  }
}
console.log(`Validated ${files.length} skill playbooks OK.`);
