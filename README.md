# Arabic DocLab — مختبر المستند العربي

![CI](https://github.com/Islammohamedashraf/arabic-doclab/actions/workflows/ci.yml/badge.svg)
![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)
![Zero dependencies](https://img.shields.io/badge/dependencies-0-blue.svg)

**The open toolkit for Arabic document intelligence.** Most document tools handle Arabic badly: dots and hamzas lost, numbers flipped by bidi, searchable PDFs in the wrong order, private metadata leaking. Arabic DocLab fixes that layer — offline, zero-dependency, MIT.

## Packages
| Package | What it does |
|---|---|
| `packages/rtl` | Bidi-safe number isolation, Arabic count grammar, searchable-PDF layer ordering, RTL audit |
| `packages/ocr-eval` | Arabic OCR scoring: CER/WER, diacritic-insensitive, line recall |
| `packages/pdf-privacy` | Offline PDF privacy check: metadata, scripts, attachments, hidden text |
| `packages/normalizer` | Egyptian Arabic normalization for search/TTS, number & money to words |

## Quick start
```bash
npm test
node bin/doclab.js "دواة لمسح المستندات ١٢٣" "دواة لمسح المستندات 123"
node benchmarks/run.mjs
```
```js
import { runPipeline } from './src/index.js';
const r = runPipeline({ reference: 'صفحة ١٢٣', hypothesis: 'صفحة 123' });
// r.evaluation.cer, r.isolated, r.pdf.score
```

## بالعربي
أدوات مفتوحة المصدر لمعالجة المستندات العربية: عزل أرقام آمن في واجهات RTL، قياس دقة OCR عربي، فحص خصوصية PDF أوفلاين، وتطبيع نص مصري للبحث والصوت. من غير تبعيات، وبيشتغل أوفلاين بالكامل.

Docs: [architecture](docs/architecture.md) · [roadmap](docs/roadmap.md) · [good first issues](docs/good-first-issues.md)

MIT © Islam Shaaban
