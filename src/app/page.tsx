import Image from 'next/image';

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
      <main id="home" className="hero">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-5 pb-16 pt-12 md:grid-cols-[.8fr_1.2fr] md:items-center md:px-12 md:pt-20">
          <div>
            <span className="eyebrow">AUTO BODY PARTS</span>
            <h1 className="mt-5">Presisi di setiap komponen.</h1>
            <p className="mt-6 text-lg">Manufaktur komponen otomotif dan sistem robotik untuk kebutuhan industri.</p>
          </div>
          <div className="visual-placeholder" aria-label="Ruang visual untuk prototype MPV 3D">
            <p>Visual 3D sedang disiapkan.</p>
            <p>Ilustrasi MPV — kategori komponen ilustratif.</p>
          </div>
        </div>
        <div className="disclosure mx-auto max-w-[1320px] px-5 py-5 md:px-12">
          Prototipe untuk evaluasi internal; bukan situs resmi atau visualisasi produk OEM terverifikasi.
        </div>
      </main>
    </>
  );
}
