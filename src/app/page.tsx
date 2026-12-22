import Image from 'next/image';
import catalog from '../../assets/components/catalog.json';
import manifest from '../../assets/models/manifest.json';
import { VehicleShowcase } from '../features/vehicle-showcase/vehicle-showcase';
import { demoParts } from '../content/demo-parts';

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#home">Lewati ke konten</a>
      <header className="bg-[var(--hero-bg)] text-[var(--on-dark)]">
        <div className="mx-auto flex max-w-[1320px] items-center justify-between px-5 py-3 md:px-12">
          <Image src="/assets/brand/aai_logo.png" alt="Logo Auto Aska Indonesia" width={72} height={72} priority />
          <span className="text-sm text-[var(--on-dark-muted)]">Prototipe internal</span>
        </div>
      </header>
      <main>
      <section id="home" className="hero">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-5 pb-16 pt-12 md:grid-cols-[.8fr_1.2fr] md:items-center md:px-12 md:pt-20">
          <div>
            <span className="eyebrow">AUTO BODY PARTS</span>
            <h1 className="mt-5">Presisi di setiap komponen.</h1>
            <p className="mt-6 text-lg">Manufaktur komponen otomotif dan sistem robotik untuk kebutuhan industri.</p>
            <a className="hero-link" href="#explore">Eksplorasi komponen</a>
          </div>
          <div className="hero-visual" aria-label="Ilustrasi MPV konseptual">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={manifest.posterUrl} alt="Ilustrasi MPV konseptual" width={1280} height={800} />
          </div>
        </div>
        <div className="disclosure mx-auto max-w-[1320px] px-5 py-5 md:px-12">
          Prototipe untuk evaluasi internal; bukan situs resmi atau visualisasi produk OEM terverifikasi.
        </div>
      </section>
      <VehicleShowcase parts={demoParts} bindings={manifest.parts.map(({ id, nodeNames, offset }) => ({
        id, nodeNames, offset: offset as [number, number, number],
      }))} posterUrl={manifest.posterUrl} />
      </main>
      <footer className="site-footer">
        <p>Auto Aska Indonesia · Prototipe internal untuk evaluasi.</p>
        <p>{catalog.description}</p>
      </footer>
    </>
  );
}
