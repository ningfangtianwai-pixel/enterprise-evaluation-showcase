import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { extname } from 'node:path';

const root = new URL('../', import.meta.url);
const required = ['README.md', 'assets/overview.png', 'assets/rules.png', 'docs/EVIDENCE.md'];
const failures = [];

for (const path of required) {
  const file = new URL(path, root);
  if (!existsSync(file)) failures.push(`missing required file: ${path}`);
}

function walk(pathUrl) {
  for (const entry of readdirSync(pathUrl, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const child = new URL(`${entry.name}${entry.isDirectory() ? '/' : ''}`, pathUrl);
    if (entry.isDirectory()) walk(child);
    else if (['.db', '.sqlite', '.sqlite3', '.xlsx', '.xls'].includes(extname(entry.name).toLowerCase()) || entry.name === '.env') failures.push(`forbidden showcase file: ${entry.name}`);
  }
}

walk(root);

for (const image of ['assets/overview.png', 'assets/rules.png']) {
  const file = new URL(image, root);
  if (!existsSync(file)) continue;
  if (readFileSync(file).subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') failures.push(`invalid PNG: ${image}`);
  if (statSync(file).size < 20_000) failures.push(`screenshot unexpectedly small: ${image}`);
}

const readme = readFileSync(new URL('README.md', root), 'utf8');
for (const fact of ['176', '75 / 78 / 23', '5 个加权模块', '8 个独立全局风险闸门', '匿名示例企业']) {
  if (!readme.includes(fact)) failures.push(`README fact missing: ${fact}`);
}

if (failures.length) {
  console.error(failures.join('\n'));
  process.exit(1);
}

console.log('Enterprise Evaluation showcase validation passed.');
