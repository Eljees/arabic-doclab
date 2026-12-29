#!/usr/bin/env node
import { runPipeline } from '../src/index.js';
const [reference = 'دواة لمسح المستندات ١٢٣', hypothesis = 'دواة لمسح المستندات 123'] = process.argv.slice(2);
const r = runPipeline({ reference, hypothesis });
console.log(`Arabic DocLab ${r.version}`);
console.log('normalized:', r.normalized);
console.log('isolated  :', r.isolated);
console.log('CER/WER   :', r.evaluation.cer, r.evaluation.wer);
console.log('PDF score :', r.pdf.score, r.pdf.grade, `(${r.pdf.findings} findings)`);
