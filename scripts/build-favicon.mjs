/**
 * Regenerates public/favicon.ico from public/favicon.png (16/32/48px layers).
 * Run: npm run favicon
 */
import fs from 'node:fs';
import sharp from 'sharp';
import pngToIco from 'png-to-ico';

const inputPath = 'public/favicon.png';
const outPath = 'public/favicon.ico';

const input = fs.readFileSync(inputPath);
const sizes = [16, 32, 48];
const buffers = await Promise.all(
  sizes.map((s) =>
    sharp(input)
      .resize(s, s, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png()
      .toBuffer()
  )
);
const buf = await pngToIco(buffers);
fs.writeFileSync(outPath, buf);
console.log(`Wrote ${outPath} (${buf.length} bytes)`);
