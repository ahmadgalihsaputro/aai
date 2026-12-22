import { mkdir, readFile, realpath, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join, relative, resolve, sep } from 'node:path';
import sharp from 'sharp';

const required = ['front-panel', 'side-left', 'side-right', 'roof-panel', 'rear-panel', 'floor-assy'];
const safeImage = /^\/assets\/components\/([a-z0-9-]+)\.webp$/;
const safePoster = /^\/assets\/vehicle\/(body|body-mobile|exploded)\.webp$/;

/** @param {string} root @param {string} path */
async function inside(root, path) {
  const source = await realpath(root);
  const actual = await realpath(path);
  const relativePath = relative(source, actual);
  if (!relativePath || relativePath === '..' || relativePath.startsWith(`..${sep}`)) {
    throw new Error(`Path aset tidak aman: ${path}`);
  }
  return actual;
}

/** @param {string} source @param {string} localPath @param {'png' | 'webp' | 'glb'} format */
async function validFile(source, localPath, format) {
  const path = join(source, localPath);
  let file;
  try {
    file = await readFile(await inside(source, path));
  } catch (error) {
    if (error instanceof Error && error.message.startsWith('Path aset')) throw error;
    throw new Error(`Aset hilang: ${localPath}`);
  }
  if (!file.byteLength || file.byteLength > 10_000_000) throw new Error(`Ukuran aset tidak sah: ${localPath}`);
  if (format === 'glb') {
    if (file.subarray(0, 4).toString() !== 'glTF') throw new Error(`GLB tidak sah: ${localPath}`);
  } else {
    const metadata = await sharp(file).metadata();
    if (metadata.format !== format || !metadata.width || !metadata.height ||
      (format === 'png' && !metadata.hasAlpha)) throw new Error(`Format aset tidak sah: ${localPath}`);
  }
  return file;
}

/** @param {string} sourceDir @param {string} targetDir */
export async function syncAssets(sourceDir, targetDir) {
  const catalog = JSON.parse(await readFile(await inside(sourceDir, join(sourceDir, 'components/catalog.json')), 'utf8'));
  const manifest = JSON.parse(await readFile(await inside(sourceDir, join(sourceDir, 'models/manifest.json')), 'utf8'));
  if (catalog.schemaVersion !== 1 || !Array.isArray(catalog.parts) ||
      manifest.schemaVersion !== 1 || !Array.isArray(manifest.parts)) throw new Error('Schema aset tidak sah');
  if (!['proxy', 'gltf'].includes(manifest.modelKind) ||
      manifest.verification !== 'illustrative' && manifest.verification !== 'verified-internal') {
    throw new Error('modelKind/verification tidak sah');
  }
  if (manifest.modelKind === 'proxy' && (manifest.highUrl || manifest.lowUrl)) {
    throw new Error('modelKind proxy tidak boleh memiliki GLB');
  }
  const catalogIds = new Set();
  for (const entry of catalog.parts) {
    if (!entry || typeof entry.id !== 'string' || catalogIds.has(entry.id)) throw new Error('ID katalog duplikat/tidak sah');
    catalogIds.add(entry.id);
    if (entry.imagePath !== `/assets/components/${entry.id}.webp` || !safeImage.test(entry.imagePath)) {
      throw new Error(`Path gambar komponen tidak aman: ${entry.id}`);
    }
    if (!['illustrative', 'publicly-listed', 'verified-internal'].includes(entry.verification)) {
      throw new Error(`Status verifikasi tidak sah: ${entry.id}`);
    }
    if (entry.verification !== 'illustrative' && !entry.evidenceId) {
      throw new Error(`Sumber komponen belum dicatat: ${entry.id}`);
    }
  }
  const mapped = new Set();
  const nodes = new Set();
  for (const binding of manifest.parts) {
    if (!binding || !catalogIds.has(binding.id) || mapped.has(binding.id)) throw new Error('ID manifest hilang/duplikat');
    mapped.add(binding.id);
    if (!Array.isArray(binding.nodeNames) || !binding.nodeNames.length) throw new Error(`Node hilang: ${binding.id}`);
    for (const node of binding.nodeNames) {
      if (typeof node !== 'string' || !/^PART_[A-Z0-9_]+$/.test(node) || nodes.has(node)) {
        throw new Error(`Node duplikat/tidak sah: ${node}`);
      }
      nodes.add(node);
    }
    if (!Array.isArray(binding.offset) || binding.offset.length !== 3 ||
      binding.offset.some((value) => !Number.isFinite(value) || Math.abs(value) > 10)) {
      throw new Error(`Offset tidak sah: ${binding.id}`);
    }
  }
  for (const id of required) if (!mapped.has(id)) throw new Error(`Kelompok wajib hilang: ${id}`);
  if (!safePoster.test(manifest.posterUrl)) throw new Error('Path poster tidak aman');
  if (manifest.modelKind === 'gltf' &&
    (!/^\/assets\/models\/[a-z0-9-]+\.glb$/.test(manifest.highUrl) ||
      !/^\/assets\/models\/[a-z0-9-]+\.glb$/.test(manifest.lowUrl))) {
    throw new Error('Path model GLB tidak aman');
  }
  const files = [
    { name: 'brand/aai_logo.png', format: 'png' },
    ...manifest.parts.map(({ id }) => ({ name: `components/${id}.webp`, format: 'webp' })),
    ...['body', 'body-mobile', 'exploded'].map((name) => ({ name: `vehicle/${name}.webp`, format: 'webp' })),
    ...(manifest.modelKind === 'gltf'
      ? [manifest.highUrl, manifest.lowUrl].map((url) => ({ name: url.slice('/assets/'.length), format: 'glb' }))
      : []),
  ];
  const media = await Promise.all(files.map(async ({ name, format }) => ({
    name, format, file: await validFile(sourceDir, name, format),
  })));
  for (const entry of catalog.parts.filter(({ id }) => mapped.has(id))) {
    if (entry.assetStatus !== 'ready') throw new Error(`Aset belum siap: ${entry.id}`);
  }
  for (const { name, format, file } of media) {
    const output = join(targetDir, name);
    await mkdir(dirname(output), { recursive: true });
    if (format === 'png') {
      await sharp(file).resize(256, 256, { fit: 'inside', withoutEnlargement: true }).png().toFile(output);
    } else if (format === 'webp') {
      await sharp(file).resize(name.includes('body-mobile') ? 640 : name.startsWith('vehicle/') ? 1280 : 640,
        undefined, { withoutEnlargement: true }).webp({ quality: 82 }).toFile(output);
    } else {
      await writeFile(output, file);
    }
  }
  await mkdir(join(targetDir, 'models'), { recursive: true });
  await writeFile(join(targetDir, 'models/manifest.json'), JSON.stringify(manifest));
  await writeFile(join(targetDir, 'components/catalog.json'), JSON.stringify(catalog));
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await syncAssets(fileURLToPath(new URL('../assets/', import.meta.url)),
    fileURLToPath(new URL('../public/assets/', import.meta.url)));
}
