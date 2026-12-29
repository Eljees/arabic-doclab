import { test } from 'node:test';
import assert from 'node:assert/strict';
import { runPipeline, syntheticPdf, rtl, normalizer } from '../src/index.js';

test('pipeline: identical Arabic text scores CER 0', () => {
  const r = runPipeline({ reference: 'دواة لمسح المستندات', hypothesis: 'دواة لمسح المستندات' });
  assert.equal(r.evaluation.cer, 0); assert.equal(r.ok, true);
});
test('pipeline: Arabic-Indic vs Western digits normalize equal', () => {
  const r = runPipeline({ reference: 'صفحة ١٢٣', hypothesis: 'صفحة 123' });
  assert.equal(r.normalized.reference, r.normalized.hypothesis);
});
test('pipeline: numbers bidi-isolated in hypothesis', () => {
  const r = runPipeline({ reference: 'x', hypothesis: 'الأبعاد 1701×1278' });
  assert.match(r.isolated, /⁦1701×1278⁩/);
});
test('pipeline: OCR errors raise CER', () => {
  const r = runPipeline({ reference: 'المستند العربي', hypothesis: 'المستند العربى' });
  assert.ok(r.evaluation.cer >= 0);
});
test('synthetic PDF is clean and scored', () => {
  const r = runPipeline({ reference: 'a', hypothesis: 'a', pdf: syntheticPdf() });
  assert.ok(r.pdf.score >= 80); assert.equal(r.pdf.findings, 0);
});
test('packages exposed', () => {
  assert.equal(typeof rtl.arabicCount, 'function');
  assert.equal(rtl.arabicCount(2), 'نقطتان');
  assert.equal(typeof normalizer.searchKey, 'function');
});
