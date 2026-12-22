import type { PartMeta } from './types';

export function PartDetail({ part }: { part?: PartMeta }) {
  return <section className="part-detail" aria-label="Detail komponen">
    {part ? <>
      {/* Media is generated locally from the same original scene as the canvas. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={part.imagePath} alt={`Ilustrasi ${part.name.toLowerCase()}`} width={640} height={400} />
      <span className="eyebrow">KATEGORI ILUSTRATIF</span>
      <h2>{part.name}</h2>
      <p>{part.description}</p>
      <p>{part.processHint}</p>
      <small>Bukan bukti komponen OEM atau produk aktual Auto Aska Indonesia.</small>
    </> : <>
      <span className="eyebrow">DETAIL KOMPONEN</span>
      <h2>Pilih kategori untuk melihat detail.</h2>
      <p>Enam kelompok bergerak terpisah dari bodi inti pada model konseptual ini.</p>
    </>}
  </section>;
}
