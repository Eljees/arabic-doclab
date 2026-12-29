import { readFileSync } from 'node:fs';
import { runPipeline } from '../src/index.js';
for (const f of JSON.parse(readFileSync(new URL('./fixtures.json', import.meta.url)))) {
  const r = runPipeline(f);
  console.log(f.id, 'CER', r.evaluation.cer, 'WER', r.evaluation.wer, 'PDF', r.pdf.score);
}
