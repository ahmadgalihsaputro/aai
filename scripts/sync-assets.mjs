import { mkdir, readFile } from 'node:fs/promises';
import sharp from 'sharp';

const input = new URL('../assets/brand/aai_logo.png', import.meta.url);
const output = new URL('../public/assets/brand/aai_logo.png', import.meta.url);
const file = await readFile(input);
if (file.byteLength > 10_000_000 || file.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') {
  throw new Error('Logo harus PNG sah dengan ukuran maksimal 10 MB');
}
const metadata = await sharp(file).metadata();
if (!metadata.hasAlpha || !metadata.width || !metadata.height) {
  throw new Error('Logo harus memiliki kanal transparansi dan dimensi sah');
}
await mkdir(new URL('../public/assets/brand/', import.meta.url), { recursive: true });
await sharp(file).resize(256, 256, { fit: 'inside', withoutEnlargement: true }).png().toFile(output.pathname);
