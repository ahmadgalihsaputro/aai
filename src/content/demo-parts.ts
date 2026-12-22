import catalog from '../../assets/components/catalog.json';
import manifest from '../../assets/models/manifest.json';
import type { PartMeta } from '../features/vehicle-showcase/types';

const copy: Record<string, readonly [string, string]> = {
  'front-panel': ['Ilustrasi struktur pada area depan bodi kendaraan.', 'Contoh kelompok pembentukan panel.'],
  'side-left': ['Ilustrasi struktur pada sisi kiri bodi kendaraan.', 'Contoh kelompok stamping dan assembly.'],
  'side-right': ['Ilustrasi struktur pada sisi kanan bodi kendaraan.', 'Contoh kelompok stamping dan assembly.'],
  'roof-panel': ['Ilustrasi panel bagian atas bodi kendaraan.', 'Contoh kelompok pembentukan panel.'],
  'rear-panel': ['Ilustrasi struktur pada area belakang bodi kendaraan.', 'Contoh kelompok pembentukan panel.'],
  'floor-assy': ['Ilustrasi struktur lantai bawah kendaraan.', 'Contoh kelompok penyambungan panel.'],
};

export const demoParts: readonly PartMeta[] = manifest.parts.map(({ id }) => {
  const entry = catalog.parts.find((part) => part.id === id);
  if (!entry) throw new Error(`Metadata komponen hilang: ${id}`);
  return {
    id,
    name: entry.name,
    description: copy[id]?.[0] ?? 'Ilustrasi kategori komponen bodi kendaraan.',
    processHint: copy[id]?.[1] ?? 'Contoh proses pembentukan komponen.',
    imagePath: entry.imagePath,
    verification: entry.verification as PartMeta['verification'],
    assetStatus: entry.assetStatus as PartMeta['assetStatus'],
  };
});
