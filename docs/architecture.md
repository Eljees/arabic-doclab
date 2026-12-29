# Architecture
Monorepo-style umbrella. Each package is zero-dependency and usable alone:
- packages/rtl — bidi-safe tokens, Arabic count grammar, PDF layer ordering, RTL audit
- packages/ocr-eval — CER/WER, diacritic-insensitive scoring, line recall
- packages/pdf-privacy — offline PDF metadata/script/attachment/hidden-text checker
- packages/normalizer — Egyptian Arabic normalization for search/TTS, number-to-words
src/index.js is the integration layer: normalize -> rtl-isolate -> ocr-eval -> pdf-privacy.
Design rules: offline-first, no invented text, honest limits, synthetic fixtures only in-repo.
