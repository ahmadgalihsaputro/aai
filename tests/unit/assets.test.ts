import { afterEach, expect, test } from 'vitest';
import { mkdtemp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';
import { syncAssets } from '../../scripts/sync-assets.mjs';

const tempRoots: string[] = [];
const ids = ['front-panel', 'side-left', 'side-right', 'roof-panel', 'rear-panel', 'floor-assy'];

async function fixture() {
  const root = await mkdtemp(join(tmpdir(), 'aai-asset-test-'));
  tempRoots.push(root);
  const source = join(root, 'assets');
  const output = join(root, 'public');
  for (const folder of ['brand', 'components', 'vehicle', 'models']) {
    await mkdir(join(source, folder), { recursive: true });
  }
  const image = sharp({ create: { width: 8, height: 8, channels: 4, background: { r: 40, g: 90, b: 170, alpha: 0.5 } } });
  await writeFile(join(source, 'brand/aai_logo.png'), await image.png().toBuffer());
  const webp = await sharp({ create: { width: 8, height: 8, channels: 3, background: '#607080' } }).webp().toBuffer();
  for (const id of ids) await writeFile(join(source, 'components', `${id}.webp`), webp);
  for (const poster of ['body', 'body-mobile', 'exploded']) {
    await writeFile(join(source, 'vehicle', `${poster}.webp`), webp);
  }
  const manifest = {
    schemaVersion: 1, modelId: 'demo-mpv-v1', modelKind: 'proxy', displayName: 'MPV konseptual',
    verification: 'illustrative', posterUrl: '/assets/vehicle/body.webp',
    parts: ids.map((id, index) => ({ id, nodeNames: [`PART_${index}`], offset: [index / 10, 0, 1] })),
  };
  const catalog = {
    schemaVersion: 1,
    parts: ids.map((id) => ({ id, name: id, imagePath: `/assets/components/${id}.webp`, verification: 'illustrative', assetStatus: 'ready' })),
  };
  async function save() {
    await writeFile(join(source, 'models/manifest.json'), JSON.stringify(manifest));
    await writeFile(join(source, 'components/catalog.json'), JSON.stringify(catalog));
  }
  await save();
  return { source, output, manifest, catalog, save };
}

afterEach(async () => {
  for (const root of tempRoots.splice(0)) await rm(root, { recursive: true });
});

test('rejects asset path traversal', async () => {
  const setup = await fixture();
  setup.catalog.parts[0].imagePath = '/assets/components/../secret.webp';
  await setup.save();
  await expect(syncAssets(setup.source, setup.output)).rejects.toThrow(/path/i);
});

test('rejects missing required group', async () => {
  const setup = await fixture();
  setup.manifest.parts.pop();
  await setup.save();
  await expect(syncAssets(setup.source, setup.output)).rejects.toThrow(/floor-assy/);
});

test('rejects duplicate mesh node', async () => {
  const setup = await fixture();
  setup.manifest.parts[1].nodeNames = setup.manifest.parts[0].nodeNames;
  await setup.save();
  await expect(syncAssets(setup.source, setup.output)).rejects.toThrow(/node/i);
});

test('rejects missing component images', async () => {
  const setup = await fixture();
  await rm(join(setup.source, 'components/roof-panel.webp'));
  await expect(syncAssets(setup.source, setup.output)).rejects.toThrow(/roof-panel.webp/);
});

test('rejects non-finite part offsets', async () => {
  const setup = await fixture();
  setup.manifest.parts[0].offset = [Number.MAX_VALUE, 0, 1];
  await setup.save();
  await expect(syncAssets(setup.source, setup.output)).rejects.toThrow(/offset/i);
});

test('copies only approved runtime media', async () => {
  const setup = await fixture();
  await writeFile(join(setup.source, 'asset-register.csv'), 'PRIVATE');
  await syncAssets(setup.source, setup.output);
  expect((await readFile(join(setup.output, 'vehicle/body.webp'))).subarray(0, 4).toString()).toBe('RIFF');
  expect(await readdir(setup.output)).toEqual(['brand', 'components', 'models', 'vehicle']);
  await expect(readFile(join(setup.output, 'asset-register.csv'))).rejects.toThrow();
});
