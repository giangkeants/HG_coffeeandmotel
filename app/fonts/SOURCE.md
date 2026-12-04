# Local Lora font assets

Vendored on 2026-12-03 from the official [Google Fonts repository](https://github.com/google/fonts/tree/169b5d65c6764a0faf1a1753f187c64d5b8ab44f/ofl/lora), pinned to commit `169b5d65c6764a0faf1a1753f187c64d5b8ab44f`.

Family: **Lora**, version **3.008**, designed by Cyreal. Both WOFF2 files contain the complete variable TrueType font with the `wght` axis spanning **400–700**. Normal and true italic are separate files.

| Local file | Original source | Bytes |
| --- | --- | ---: |
| `Lora-Variable.woff2` | [Lora\[wght\].ttf](https://raw.githubusercontent.com/google/fonts/169b5d65c6764a0faf1a1753f187c64d5b8ab44f/ofl/lora/Lora%5Bwght%5D.ttf) | 90,424 |
| `Lora-Italic-Variable.woff2` | [Lora-Italic\[wght\].ttf](https://raw.githubusercontent.com/google/fonts/169b5d65c6764a0faf1a1753f187c64d5b8ab44f/ofl/lora/Lora-Italic%5Bwght%5D.ttf) | 97,428 |

Combined transfer size is **187,852 bytes / 183.4 KiB**, **56.7% smaller** than the 433,428-byte source TTF pair. The fonts are losslessly compressed without subsetting, glyph transformations, metadata removal or variation instancing. All original glyphs and layout features remain available. Load these local files with `next/font/local`; no external font download is required during a build or a page visit.

## Compression

Conversion used `fonttools==4.69.1` and `brotli==1.2.1`, installed only in a temporary directory. The project has no new dependencies. After downloading the two pinned source files as `Lora-Variable.ttf` and `Lora-Italic-Variable.ttf`, reproduce the conversion with:

```sh
python3 -m pip install --target /tmp/hg-font-tools fonttools==4.69.1 brotli==1.2.1
PYTHONPATH=/tmp/hg-font-tools python3 - <<'PY'
from pathlib import Path
from fontTools.ttLib.woff2 import compress
for name in ['Lora-Variable', 'Lora-Italic-Variable']:
    source = Path('app/fonts') / (name + '.ttf')
    compress(source, source.with_suffix('.woff2'), transform_tables=set())
PY
```

All 19 font tables survive compression. Their decoded bytes match the sources, except for the `head` checksum and WOFF2 lossless-compression flag. No additional WOFF metadata or private data was added. The original TTFs were removed from the project after verification to avoid shipping duplicate assets.

## License

The upstream [SIL Open Font License 1.1](https://raw.githubusercontent.com/google/fonts/169b5d65c6764a0faf1a1753f187c64d5b8ab44f/ofl/lora/OFL.txt) is included verbatim in [OFL.txt](./OFL.txt), including the copyright notice and reserved font name. Retain it when redistributing these files. Font names, copyright and license metadata are unchanged; see the [OFL guidance on unchanged WOFF/WOFF2 compression](https://openfontlicense.org/ofl-faq/#2-2-can-i-make-and-use-woff-web-open-font-format-versions-of-ofl-fonts).

## Coverage verification

The existing Next.js bundled fontkit parser and temporary fontTools installation verified the originals and compressed files. Their complete character maps are identical (779 entries reported by fontkit; 778 in the Unicode cmap selected by fontTools). Both passed checks for:

- All 95 printable Basic Latin characters.
- All 144 Vietnamese vowel/tone forms and `đ`/`Đ` (146 characters total).
- Eight combining marks needed for decomposed Vietnamese text.
- All 122 distinct Latin codepoints in the 32 active application/content source files checked at vendoring time.
- Vietnamese heading samples in NFC and NFD, with identical glyph selection and positioning and no missing glyphs after shaping.

The `fvar` metadata independently confirmed `wght: 400–700` in both files. Glyph inventory/order, `GSUB`, `GPOS`, `GDEF`, `fvar`, `gvar`, `cmap` and font names are preserved. Instantiated outlines, metrics and shaping tables also matched at weights 400, 550 and 700. Final line spacing and visual appearance must still be checked in the rendered website.

## SHA-256

```text
329f117280347b897ad73f2dc16388d75395c0ff0bf5aa34a7af08625724aeb2  Lora-Variable.woff2
7ac88a954494438409f623682be8fb425248e4ca1d24d84c24279a9458054ce7  Lora-Italic-Variable.woff2
1d9a970809ac804b582a6ce7f0ebc4e7fefcbfd7ff6299cad35ee656a21be716  OFL.txt
```

Original source hashes (TTFs are not retained in the project):

```text
822a6621ccbe8d97d20ac88c1c41f5615c9c2c202eaa75f272cd452aac6475a7  Lora-Variable.ttf
22d8d8854b53807aa664ca34f2031a9ed57a1d0dea296b8b96cdd3aad937a2b3  Lora-Italic-Variable.ttf
```
