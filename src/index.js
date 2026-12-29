// Arabic DocLab integration layer: one pipeline over the four packages.
import { createRequire } from 'node:module';
import * as rtl from '../packages/rtl/src/index.js';
import * as ocrEval from '../packages/ocr-eval/src/index.js';
import * as normalizer from '../packages/normalizer/src/index.js';
const require = createRequire(import.meta.url);
const pdfPrivacy = require('../packages/pdf-privacy/src/index.js');

export const VERSION = '0.1.0';
export { rtl, ocrEval, normalizer, pdfPrivacy };

/** Synthetic minimal PDF (no metadata/scripts) for demos and benchmarks. */
export function syntheticPdf(text = 'Arabic DocLab') {
  const body = `BT /F1 24 Tf 72 720 Td (${text.replace(/[()\\]/g, '')}) Tj ET`;
  const objs = [
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>',
    `<< /Length ${body.length} >>\nstream\n${body}\nendstream`,
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  ];
  let pdf = '%PDF-1.4\n'; const offsets = [];
  objs.forEach((o, i) => { offsets.push(pdf.length); pdf += `${i + 1} 0 obj\n${o}\nendobj\n`; });
  const xref = pdf.length;
  pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
  offsets.forEach((o) => { pdf += `${String(o).padStart(10, '0')} 00000 n \n`; });
  pdf += `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return Buffer.from(pdf, 'latin1');
}

/**
 * Full pipeline: normalize -> rtl-isolate -> ocr-eval -> pdf-privacy.
 * Input: { reference, hypothesis, pdf?: Buffer } (pdf defaults to synthetic).
 */
export function runPipeline({ reference = '', hypothesis = '', pdf = null } = {}) {
  const normalizedReference = normalizer.searchKey(reference);
  const normalizedHypothesis = normalizer.searchKey(hypothesis);
  const isolated = rtl.isolateNumbers(hypothesis);
  const evaluation = ocrEval.evaluate(reference, hypothesis);
  const pdfReport = pdfPrivacy.checkPdf(pdf ?? syntheticPdf());
  return {
    version: VERSION,
    normalized: { reference: normalizedReference, hypothesis: normalizedHypothesis },
    isolated,
    evaluation: {
      cer: evaluation.cer ?? evaluation.characterErrorRate ?? null,
      wer: evaluation.wer ?? evaluation.wordErrorRate ?? null,
      raw: evaluation,
    },
    pdf: { score: pdfReport.score, grade: pdfReport.grade, findings: pdfReport.findings.length },
    ok: pdfReport.score >= 80,
  };
}
export default { VERSION, rtl, ocrEval, normalizer, pdfPrivacy, syntheticPdf, runPipeline };
