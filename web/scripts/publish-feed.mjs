// Export the validated public reader feed after next build.
import { readFile, writeFile, mkdir, access } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
const source = resolve('data');
const destination = resolve('out/data');
await access(resolve('out/index.html'));
const names = ['signals','high_signals','high_signals_new','quarterly','cdc_arthritis',
  'trends','recalls','alerts','recent','newsletter/index','manifest'];
const files = {};
for (const name of names) {
  files[name] = JSON.parse(await readFile(resolve(source, name + '.json'), 'utf8'));
}
const m = files.manifest;
if (!Number.isFinite(Date.parse(m.generated_at)) || !files.signals.rows.length ||
    files.signals.rows.length !== m.signal_rows ||
    files.high_signals.items.length !== m.high_signal_rows ||
    files.high_signals_new.items.length !== m.new_high_signals) {
  throw new Error('Snapshot counts or date failed validation');
}
for (const name of names) {
  const path = resolve(destination, name + '.json');
  await mkdir(dirname(path), {recursive:true});
  await writeFile(path, JSON.stringify(files[name]) + '\n');
}
console.log('Prepared public data for ' + m.generated_at);
