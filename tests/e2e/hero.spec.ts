import { expect, test } from '@playwright/test';
import { mkdir } from 'node:fs/promises';

test.describe('HTML statis', () => {
  test.use({ javaScriptEnabled: false });

  test('renders the Indonesian hero without JavaScript', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1, name: 'Presisi di setiap komponen.' })).toHaveCount(1);
    await expect(page.getByText('Prototipe internal', { exact: true })).toBeVisible();
    await expect(page.getByRole('img', { name: 'Logo Auto Aska Indonesia' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Eksplorasi komponen' })).toHaveAttribute('href', '#explore');
    await expect(page.locator('main #explore')).toHaveCount(1);
  });

  test('has no dead Gate 2 anchors', async ({ page }) => {
    await page.goto('/');
    const anchors = await page.locator('a[href^="#"]').evaluateAll((links) =>
      links.map((link) => link.getAttribute('href') ?? ''),
    );
    for (const anchor of anchors) {
      await expect(page.locator(`[id="${anchor.slice(1)}"]`)).toHaveCount(1);
    }
  });
});

test.describe('Eksplorasi 3D', () => {
  test.use({ viewport: { width: 1440, height: 900 } });

  test('explores and selects a real component', async ({ page }) => {
    test.setTimeout(45000);
    await mkdir('docs/evidence/gate-1', { recursive: true });
    await page.goto('/');
    await expect(page.locator('canvas')).toBeVisible({ timeout: 20000 });
    await expect(page.locator('.load-status')).toContainText('Tampilan 3D siap');
    await page.screenshot({ path: 'docs/evidence/gate-1/assembled.png', fullPage: true });
    const canvas = page.locator('.canvas-frame canvas');
    await canvas.scrollIntoViewIfNeeded();
    const assembled = await canvas.screenshot();
    await page.getByRole('checkbox', { name: 'Matikan animasi' }).check();
    await page.getByRole('button', { name: 'Eksplorasi komponen' }).click();
    await expect(page.getByText('100%', { exact: true })).toBeVisible();
    await expect.poll(async () => Buffer.compare(await canvas.screenshot(), assembled), { timeout: 10000 }).not.toBe(0);
    await page.screenshot({ path: 'docs/evidence/gate-1/exploded.png', fullPage: true });
    await canvas.scrollIntoViewIfNeeded();
    const frame = await canvas.boundingBox();
    expect(frame).not.toBeNull();
    await page.mouse.click(frame!.x + frame!.width * 0.5, frame!.y + frame!.height * 0.08);
    await expect(page.getByRole('heading', { name: 'Panel atap' })).toBeVisible();
    await expect(page.getByText('Ilustrasi panel bagian atas bodi kendaraan.')).toBeVisible();
    await page.getByRole('button', { name: 'Struktur sisi kiri' }).click();
    await expect(page.getByRole('heading', { name: 'Struktur sisi kiri' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Struktur sisi kiri' })).toHaveAttribute('aria-pressed', 'true');
    await page.screenshot({ path: 'docs/evidence/gate-1/selected.png', fullPage: true });
  });

  test('slider and assemble restore exact endpoints', async ({ page }) => {
    test.setTimeout(60000);
    await page.goto('/');
    await expect(page.locator('.load-status')).toContainText('Tampilan 3D siap', { timeout: 20000 });
    await page.getByRole('checkbox', { name: 'Matikan animasi' }).check();
    const slider = page.getByRole('slider', { name: 'Tingkat pemisahan' });
    await slider.fill('25');
    await expect(page.getByText('25%', { exact: true })).toBeVisible();
    await slider.fill('100');
    await expect(page.getByText('100%', { exact: true })).toBeVisible();
    await page.getByRole('button', { name: 'Satukan kembali' }).click();
    await expect(page.getByText('0%', { exact: true })).toBeVisible();
    await expect(slider).toHaveValue('0');
    for (let cycle = 0; cycle < 10; cycle += 1) {
      await page.getByRole('button', { name: 'Eksplorasi komponen' }).click();
      await expect(slider).toHaveValue('100');
      await page.getByRole('button', { name: 'Satukan kembali' }).click();
      await expect(slider).toHaveValue('0');
      await page.getByRole('button', { name: 'Reset tampilan' }).click();
    }
    await expect(page.locator('canvas')).toHaveCount(1);
  });

  test('keyboard selects list items', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.load-status')).toContainText('Tampilan 3D siap', { timeout: 20000 });
    const part = page.getByRole('button', { name: 'Struktur sisi kiri' });
    await part.focus();
    await page.keyboard.press('Enter');
    await expect(part).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByRole('heading', { name: 'Struktur sisi kiri' })).toBeVisible();
    await page.getByRole('slider', { name: 'Tingkat pemisahan' }).focus();
    await page.keyboard.press('Home');
    await expect(page.getByText('0%', { exact: true })).toBeVisible();
    await page.keyboard.press('ArrowRight');
    await expect(page.getByRole('slider', { name: 'Tingkat pemisahan' })).toHaveValue('1');
  });

  test('reset view restores the original camera after drag', async ({ page }) => {
    test.setTimeout(90000);
    await page.goto('/');
    await expect(page.locator('.load-status')).toContainText('Tampilan 3D siap', { timeout: 20000 });
    const canvas = page.locator('.canvas-frame canvas');
    await canvas.scrollIntoViewIfNeeded();
    const before = await canvas.screenshot();
    const box = await canvas.boundingBox();
    expect(box).not.toBeNull();
    const x = box!.x + box!.width / 2;
    const y = box!.y + box!.height / 2;
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + 160, y, { steps: 4 });
    await page.mouse.up();
    await expect.poll(async () => Buffer.compare(await canvas.screenshot(), before), { timeout: 15000 }).not.toBe(0);
    await page.getByRole('button', { name: 'Reset tampilan' }).click();
    await expect.poll(async () => Buffer.compare(await canvas.screenshot(), before), { timeout: 15000 }).toBe(0);
  });

  test('blocked WebGL keeps information available and permits retry', async ({ page }) => {
    await page.addInitScript(() => {
      const getContext = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, type, ...args) {
        return String(type).startsWith('webgl') ? null : getContext.call(this, type, ...args);
      } as typeof getContext;
    });
    await page.goto('/');
    await expect(page.locator('.load-status')).toContainText('Visual 3D tidak tersedia', { timeout: 15000 });
    await expect(page.getByRole('img', { name: 'Ilustrasi MPV konseptual utuh' })).toBeVisible();
    await page.getByRole('button', { name: 'Panel atap' }).click();
    await expect(page.getByRole('heading', { name: 'Panel atap' })).toBeVisible();
    await expect(page.getByRole('slider', { name: 'Tingkat pemisahan' })).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Coba lagi tampilan 3D' })).toBeVisible();
    await page.getByRole('button', { name: 'Coba lagi tampilan 3D' }).click();
    await expect(page.locator('.load-status')).toContainText('Visual 3D tidak tersedia', { timeout: 15000 });
    await mkdir('docs/evidence/gate-1', { recursive: true });
    await page.screenshot({ path: 'docs/evidence/gate-1/fallback.png', fullPage: true });
  });

  test('reduced motion skips transitions without hiding information', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(page.getByRole('checkbox', { name: 'Matikan animasi' })).toBeChecked();
    await page.getByRole('button', { name: 'Eksplorasi komponen' }).click();
    await expect(page.getByRole('slider', { name: 'Tingkat pemisahan' })).toHaveValue('100');
    await page.getByRole('button', { name: 'Satukan kembali' }).click();
    await expect(page.getByRole('slider', { name: 'Tingkat pemisahan' })).toHaveValue('0');
  });

  test('no external runtime requests', async ({ page }) => {
    const remote: string[] = [];
    page.on('request', (request) => {
      if (/^https?:/.test(request.url()) && !request.url().startsWith('http://127.0.0.1:4173/')) {
        remote.push(request.url());
      }
    });
    await page.goto('/');
    await expect(page.locator('.load-status')).toContainText('Tampilan 3D siap', { timeout: 20000 });
    await page.getByRole('button', { name: 'Panel atap' }).click();
    await expect(page.getByRole('heading', { name: 'Panel atap' })).toBeVisible();
    expect(remote).toEqual([]);
  });

  test('resize while exploded keeps one canvas and progress', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await expect(page.locator('.load-status')).toContainText('Tampilan 3D siap', { timeout: 20000 });
    await page.getByRole('checkbox', { name: 'Matikan animasi' }).check();
    await page.getByRole('button', { name: 'Eksplorasi komponen' }).click();
    await expect(page.getByRole('slider', { name: 'Tingkat pemisahan' })).toHaveValue('100');
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(page.locator('canvas')).toHaveCount(1);
    await expect(page.getByRole('slider', { name: 'Tingkat pemisahan' })).toHaveValue('100');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
    await page.reload();
    await expect(page.locator('.load-status')).toContainText('Tampilan 3D siap', { timeout: 20000 });
    await expect(page.locator('canvas')).toHaveCount(1);
    await expect(page.getByRole('slider', { name: 'Tingkat pemisahan' })).toHaveValue('0');
  });

  test('mobile 320/360/390 has no horizontal overflow', async ({ page }) => {
    for (const width of [320, 360, 390]) {
      await page.setViewportSize({ width, height: 844 });
      await page.goto('/');
      await expect(page.locator('.load-status')).toContainText('Tampilan 3D siap', { timeout: 20000 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth), `overflow at ${width}px`).toBeLessThanOrEqual(width);
      await expect(page.getByRole('button', { name: 'Struktur depan' })).toBeVisible();
      if (width === 390) {
        await mkdir('docs/evidence/gate-1', { recursive: true });
        await page.screenshot({ path: 'docs/evidence/gate-1/mobile.png', fullPage: true });
      }
    }
  });
});
