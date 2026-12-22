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
    await page.getByRole('checkbox', { name: 'Matikan animasi' }).check();
    await page.getByRole('button', { name: 'Eksplorasi komponen' }).click();
    await expect(page.getByText('100%', { exact: true })).toBeVisible();
    await page.screenshot({ path: 'docs/evidence/gate-1/exploded.png', fullPage: true });
    await page.getByRole('button', { name: 'Panel atap' }).click();
    await expect(page.getByRole('heading', { name: 'Panel atap' })).toBeVisible();
    await expect(page.getByText('Ilustrasi panel bagian atas bodi kendaraan.')).toBeVisible();
    await page.screenshot({ path: 'docs/evidence/gate-1/selected.png', fullPage: true });
  });

  test('slider and assemble restore exact endpoints', async ({ page }) => {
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
    await page.getByRole('button', { name: 'Reset tampilan' }).click();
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
});
