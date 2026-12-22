import { chromium } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
import sharp from 'sharp';

const parts = ['front-panel', 'side-left', 'side-right', 'roof-panel', 'rear-panel', 'floor-assy'];
const browser = await chromium.launch({
  channel: 'chrome',
  args: ['--enable-webgl', '--use-gl=angle', '--use-angle=swiftshader'],
});
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
try {
  await page.goto('http://127.0.0.1:3000/', { waitUntil: 'domcontentloaded' });
  await page.locator('.load-status').getByText('Tampilan 3D siap', { exact: false }).waitFor({ timeout: 30000 });
  const canvas = page.locator('.canvas-frame canvas');
  await canvas.waitFor();
  await mkdir('assets/vehicle', { recursive: true });
  await mkdir('assets/components', { recursive: true });
  async function capture(path, width) {
    const buffer = await canvas.screenshot();
    await sharp(buffer).resize(width).webp({ quality: 83 }).toFile(path);
  }
  await capture('assets/vehicle/body.webp', 1280);
  await page.getByRole('checkbox', { name: 'Matikan animasi' }).check();
  await page.getByRole('button', { name: 'Eksplorasi komponen' }).click();
  await page.getByText('100%', { exact: true }).waitFor({ timeout: 10000 });
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  await capture('assets/vehicle/exploded.webp', 1280);
  for (const id of parts) {
    await page.locator('.part-button').nth(parts.indexOf(id)).click();
    await capture(`assets/components/${id}.webp`, 640);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'Satukan kembali' }).click();
  await page.getByText('0%', { exact: true }).waitFor({ timeout: 10000 });
  await capture('assets/vehicle/body-mobile.webp', 640);
} finally {
  await browser.close();
}
