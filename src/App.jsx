import { useEffect, useRef, useState } from 'react';
import heroLarge from './assets/hero-welding-2088.webp';
import heroSmall from './assets/hero-welding-1100.webp';
import spec3000 from './assets/photos/spec-3000.webp';
import spec1600 from './assets/photos/spec-1600.webp';
import facilityStamping from './assets/photos/facility-stamping.webp';
import facilityWelding from './assets/photos/facility-welding.webp';
import facilityCnc from './assets/photos/facility-cnc.webp';
import facilityDelivery from './assets/photos/facility-delivery.webp';
import robotSpot from './assets/photos/robot-spot.webp';
import newsAward from './assets/photos/news-award.webp';
import newsAnniversary from './assets/photos/news-anniversary.webp';
import contactFactory from './assets/photos/contact-factory.webp';
import askaLogo from './assets/aska-logo.png';
import WeldingSparks from './WeldingSparks.jsx';

const NAV = [
  { id: 'tentang', label: 'Tentang' },
  { id: 'autopart', label: 'Autopart' },
  { id: 'fasilitas', label: 'Fasilitas' },
  { id: 'robot-system', label: 'Robot System' },
  { id: 'berita', label: 'Arsip' },
  { id: 'kontak', label: 'Kontak' },
];

const CHAPTER_NOTES = {
  tentang: 'Dari material menuju komponen',
  autopart: 'Membentuk material',
  fasilitas: 'Melihat alur pabrik',
  'robot-system': 'Menyambung dengan robot',
  berita: 'Rekam jejak',
  kontak: 'Langkah berikutnya',
};

const HERO_SPECS = [
  ['Didirikan', '2012'],
  ['Luas tanah', '54,768 m²'],
  ['Divisi bisnis', '02'],
  ['Transfer press', '3,000 t'],
];

const PROFILE_STATS = [
  ['Didirikan', 'Juli 2012'],
  ['Beroperasi', 'Agustus 2014'],
  ['Luas bangunan', '17,409 m²'],
  ['Modal awal', 'USD 20 juta'],
];

const MILESTONES = [
  ['2012', 'Pendirian perusahaan', 'PT Auto Aska Indonesia didirikan pada Juli 2012 di Suryacipta City of Industry, Karawang.'],
  ['Mei 2014', 'Pembangunan selesai', 'Fasilitas produksi selesai dibangun di lahan seluas 54,768 m².'],
  ['Agu 2014', 'Mulai beroperasi', 'Pabrik mulai beroperasi dengan dua divisi bisnis utama.'],
  ['2022', 'Hari jadi ke-10', 'AAI merayakan sepuluh tahun operasi di Indonesia.'],
  ['2023', 'Penghargaan kualitas dan pengiriman', 'Menerima penghargaan Terbaik Kualitas dan Pengiriman Tahunan 2022.'],
];

const SPECS = [
  ['Mesin 3000 TRF', '3000 ton', 'Transfer Press', spec3000, 'Mesin 3000 ton Transfer Press di area stamping'],
  ['Mesin 1600 TRF', '1600 ton', 'Transfer Press', spec1600, 'Mesin 1600 ton Transfer Press di area stamping'],
  ['Mesin 800 BLK', '800 ton', 'Blanking Line (progresif)'],
  ['Mesin 200 BLK', '200 ton', 'Blanking Line (progresif)'],
  ['Press Area', '100–250 ton', 'Tandem Press, 11 set'],
  ['Robot ARC Welding', '2 set', 'Co2, Plasma, TIG'],
  ['Robot Spot Welding', '5 set', 'Las titik robotik'],
  ['Spot Welding', '32 set', '24 set SSW, 8 set portable'],
];

const FACILITIES = [
  ['01', 'Stamping & Press', 'Mesin 3000 TRF, 1600 TRF, 800 BLK, dan 200 BLK; Press Area dengan Tandem Press 100T–250T sebanyak 11 set.', facilityStamping, 'Lini stamping dan press di pabrik Karawang'],
  ['02', 'Area Welding', 'Co2 Robot ARC Welding (Plasma, TIG) 2 set, Robot Spot Welding 5 set, Spot Welding Portable 8 set, dan Spot Welding (SSW) 24 set.', facilityWelding, 'Sel las robot ARC welding di area welding'],
  ['03', 'Area Mekanik', '100 TN Dies Spotting, CNC machine, milling machine, lathe machine, polishing machine, bending machine, drilling machine, dan shearing machine.', facilityCnc, 'Mesin CNC di area mekanik'],
  ['04', 'Area Pengiriman', 'Area pengiriman dan penyimpanan komponen di Suryacipta City of Industry, Karawang.', facilityDelivery, 'Area pengiriman dan penyimpanan komponen'],
];

const ROBOT_FEATURES = [
  ['Arc Welding System', 'Solusi las busur robotik untuk aplikasi manufaktur.'],
  ['Spot Welding System', 'Solusi las titik robotik untuk lini produksi.'],
  ['Application Experience', 'Pengalaman aplikasi robot system di lingkungan produksi.'],
  ['Non-Auto Industry', 'Penerapan robot system untuk industri di luar otomotif.'],
];

const WELDING_READOUT = [
  ['Robot ARC welding', '2 set'],
  ['Robot spot welding', '5 set'],
  ['Spot welding portable', '8 set'],
  ['Spot welding SSW', '24 set'],
];

const COMPANY_FACTS = [
  ['Penghargaan', 'Terbaik Kualitas & Pengiriman Tahunan 2022', newsAward, 'Penyerahan penghargaan kualitas dan pengiriman tahunan 2022'],
  ['Arsip berita', 'Hari jadi ke-10 AAI, Agustus 2022', newsAnniversary, 'Karyawan PT Auto Aska Indonesia merayakan hari jadi ke-10'],
  ['Arsip karier', 'Quality Assurance (Staff), Februari 2023 — status lowongan tidak terkonfirmasi'],
  ['Luas bangunan', '17,409 m²'],
  ['Pemegang saham', '100% ASKA Corp.'],
  ['Presiden Direktur', 'Suzuki Shinichi'],
];

const Arrow = () => (
  <svg viewBox="0 0 20 20" aria-hidden="true">
    <path d="M5 15 15 5M7 5h8v8" fill="none" stroke="currentColor" strokeWidth="1.5" />
  </svg>
);

function Section({ index, id, label, title, children, className = '' }) {
  return (
    <section className={`section ${className}`} id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap section__grid">
        <header className="section__head" data-reveal>
          <p className="section__meta">
            <span className="tick" aria-hidden="true" />
            <span className="section__num">{index}/07</span>
            <span>{label}</span>
          </p>
          <h2 className="section__title" id={`${id}-title`}>
            {title}
          </h2>
          <p className="section__cue">{CHAPTER_NOTES[id]}</p>
        </header>
        <div className="section__body">{children}</div>
      </div>
    </section>
  );
}

function Milestones() {
  return (
    <figure className="milestones glass" data-reveal>
      <ol className="milestones__list">
        {MILESTONES.map(([year, title, copy]) => (
          <li key={`${year}-${title}`}>
            <span className="milestones__year">{year}</span>
            <span className="milestones__dot" aria-hidden="true" />
            <div>
              <h3>{title}</h3>
              <p>{copy}</p>
            </div>
          </li>
        ))}
      </ol>
      <figcaption className="milestones__cap">
        <span>Perjalanan perusahaan</span>
        <span>2012 — 2023</span>
      </figcaption>
    </figure>
  );
}

export default function App() {
  const menuRef = useRef(null);
  const headerRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(null);
  const [motionPaused, setMotionPaused] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY || 0;
      headerRef.current?.classList.toggle('is-scrolled', y > 24);
      if (reduce.matches || CSS.supports('animation-timeline: scroll()')) return;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? y / scrollable : 0;
      document.documentElement.style.setProperty('--scroll-progress', progress.toFixed(4));
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const sections = document.querySelectorAll('main > section');
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current) setActiveSection(current.target.id || null);
      },
      { rootMargin: '-35% 0px -64% 0px' },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const items = document.querySelectorAll('[data-reveal]');
    if (reduce.matches || !('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }

    document.documentElement.classList.add('has-reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );

    items.forEach((item) => observer.observe(item));
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove('has-reveal');
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const { body } = document;
    const previous = body.style.overflow;
    body.style.overflow = 'hidden';
    return () => {
      body.style.overflow = previous;
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return;
    const onMove = (event) => {
      const card = event.target instanceof Element ? event.target.closest('.glass') : null;
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
      card.style.setProperty('--my', `${event.clientY - rect.top}px`);
    };
    document.addEventListener('pointermove', onMove, { passive: true });
    return () => document.removeEventListener('pointermove', onMove);
  }, []);

  const openMenu = () => {
    if (!menuRef.current?.open) menuRef.current?.showModal();
    setMenuOpen(true);
  };

  const closeMenu = () => {
    if (menuRef.current?.open) menuRef.current?.close();
  };

  return (
    <>
      <a className="skip-link" href="#top">
        Lewati ke konten utama
      </a>
      <div className="scroll-progress" aria-hidden="true" />

      <header className="site-header" ref={headerRef}>
        <a className="brand" href="#top" aria-label="PT Auto Aska Indonesia — beranda">
          <img className="brand__logo" src={askaLogo} alt="" width="250" height="256" />
          <span>AUTO ASKA INDONESIA</span>
        </a>

        <nav className="site-nav" aria-label="Bagian situs">
          {NAV.map((item) => (
            <a key={item.id} href={`#${item.id}`} aria-current={activeSection === item.id ? 'location' : undefined}>
              {item.label}
            </a>
          ))}
        </nav>

        {activeSection && (
          <span className="site-header__chapter" aria-label={`Bab ${String(NAV.findIndex((item) => item.id === activeSection) + 2).padStart(2, '0')} dari 07: ${NAV.find((item) => item.id === activeSection)?.label}`}>
            {String(NAV.findIndex((item) => item.id === activeSection) + 2).padStart(2, '0')}/07
          </span>
        )}

        <button
          className="menu-button"
          type="button"
          aria-label="Buka menu"
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          onClick={openMenu}
        >
          <span />
          <span />
        </button>
      </header>

      <dialog
        className="menu"
        ref={menuRef}
        aria-labelledby="menu-title"
        onClose={() => setMenuOpen(false)}
        {...{ closedby: 'any' }}
      >
        <div className="menu__head">
          <span className="menu__title" id="menu-title">Index</span>
          <button className="menu__close" type="button" onClick={closeMenu}>
            Close <span aria-hidden="true">×</span>
          </button>
        </div>
        <nav className="menu__nav" aria-label="Bagian situs">
          {NAV.map((item, i) => (
            <a key={item.id} href={`#${item.id}`} aria-current={activeSection === item.id ? 'location' : undefined} onClick={closeMenu}>
              <span>{String(i + 2).padStart(2, '0')}</span>
              {item.label}
            </a>
          ))}
        </nav>
        <p className="menu__foot">PT Auto Aska Indonesia / Auto Body Parts &amp; Robot System / Karawang</p>
      </dialog>

      <main id="top">
        <section className={`hero${motionPaused ? ' hero--paused' : ''}`} aria-labelledby="hero-title">
          <div className="hero__media">
            <img
              src={heroLarge}
              srcSet={`${heroSmall} 1100w, ${heroLarge} 2088w`}
              sizes="100vw"
              width="2088"
              height="1512"
              alt="Robot las industri mengelas komponen baja dengan percikan api"
              fetchPriority="high"
              decoding="async"
            />
            <WeldingSparks paused={motionPaused} />
          </div>

          <div className="wrap hero__content">
            <p className="hero__eyebrow">
              <span className="live-dot" aria-hidden="true" />
              <span>01/07</span>
              <span>PT Auto Aska Indonesia / Suryacipta City of Industry, Karawang</span>
            </p>
            <h1 className="hero__title" id="hero-title">
              <span>Auto body parts,</span>
              <span>
                dan <strong className="hero__accent">robot system</strong>
              </span>
            </h1>
            <p className="hero__lede">
              PT Auto Aska Indonesia adalah anak perusahaan Aska Corporation,
              Jepang, yang memproduksi komponen body otomotif dan solusi robot
              system sejak 2012 di Karawang, Jawa Barat.
            </p>
            <div className="hero__actions">
              <a className="button button--primary" href="#kontak">
                <span>Hubungi kami</span>
                <Arrow />
              </a>
              <a className="button button--ghost" href="#fasilitas">
                <span>Lihat fasilitas</span>
              </a>
            </div>
            <button
              className="hero__motion"
              type="button"
              aria-pressed={motionPaused}
              onClick={() => setMotionPaused((paused) => !paused)}
            >
              {motionPaused ? 'Putar animasi' : 'Jeda animasi'}
            </button>
          </div>

          <dl className="wrap hero__ledger glass">
            {HERO_SPECS.map(([label, value]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        <Section
          index="02"
          id="tentang"
          label="Tentang Kami"
          title="Berkeinginan besar, tantangan"
          className="section--center"
        >
          <figure className="process-story" aria-label="Ilustrasi tahapan produksi" data-reveal>
            <div className="process-story__top">
              <span>PETA PROSES / 01—04</span>
              <span>Material → komponen</span>
            </div>
            <span className="process-story__line" aria-hidden="true" />
            <ol className="process-story__steps">
              <li>
                <svg viewBox="0 0 88 88" aria-hidden="true">
                  <path d="M13 28h53l9 30H22zM13 28l10-7h53l-10 7M22 58l10-7h43" />
                  <path d="M30 34h31M32 41h17" className="process-story__fine" />
                </svg>
                <span className="process-story__index">01 / MATERIAL</span>
                <span className="process-story__stage">Lembaran</span>
                <span className="process-story__detail">Awal bentuk</span>
              </li>
              <li>
                <svg viewBox="0 0 88 88" aria-hidden="true">
                  <path d="M14 17h60M21 17v43m46-43v43M14 60h60M30 27h28l-8 13H38zM34 60l4-12h12l4 12" />
                  <path d="M44 28v10M32 68h24" className="process-story__fine" />
                </svg>
                <span className="process-story__index">02 / PRESS</span>
                <span className="process-story__stage">Stamping</span>
                <span className="process-story__detail">Bentuk presisi</span>
              </li>
              <li>
                <svg viewBox="0 0 88 88" aria-hidden="true">
                  <path d="M18 57h50M23 57V43h18v14m5 0V40h19v17M35 24l10 9-8 7M46 17l14 13-9 10M60 30l9-9" />
                  <path d="M36 41l-9-7m13 8 3-12m4 13 10-7" className="process-story__fine" />
                </svg>
                <span className="process-story__index">03 / LAS</span>
                <span className="process-story__stage">Pengelasan</span>
                <span className="process-story__detail">Sambungan kuat</span>
              </li>
              <li>
                <svg viewBox="0 0 88 88" aria-hidden="true">
                  <path d="M12 54l11-25h43l10 25-9 8H22zM23 29l14 19h28M37 48l-15 14m27-33-12 19M76 54H12" />
                  <path d="M24 22h40M30 68h31" className="process-story__fine" />
                </svg>
                <span className="process-story__index">04 / HASIL</span>
                <span className="process-story__stage">Komponen</span>
                <span className="process-story__detail">Siap digunakan</span>
              </li>
            </ol>
            <figcaption>
              Ilustrasi alur produksi, bukan dokumentasi lini pabrik AAI.
            </figcaption>
          </figure>
          <div className="description">
            <div className="description__copy">
              <div className="description__panel glass" data-reveal>
                <p className="lead">
                  PT Auto Aska Indonesia bergerak di bidang manufaktur otomotif
                  sejak 2012 dengan dua divisi bisnis: Auto Mobile Part Division
                  dan Robot System Division.
                </p>
                <p>
                  Perusahaan merupakan anak perusahaan Aska Corporation, Jepang,
                  yang berdiri sejak 1953 di Nagoya. Visi dan misi perusahaan
                  adalah menjadi perusahaan auto body parts dan robot system yang
                  berkualitas, terpercaya, dan terbaik di Indonesia.
                </p>
              </div>
              <dl className="stat-grid">
                {PROFILE_STATS.map(([label, value]) => (
                  <div className="stat-card glass" key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <Milestones />
          </div>
        </Section>

        <Section
          index="03"
          id="autopart"
          label="Autopart Division"
          title="Kapasitas produksi di Karawang"
          className="section--reverse"
        >
          <p className="lead section__lead" data-reveal>
            Kapasitas stamping, press, dan las yang terpasang di pabrik
            Suryacipta City of Industry.
          </p>
          <div className="spec-grid">
            {SPECS.map(([label, value, note, img, alt]) => (
              <article
                className={`spec-card glass${img ? ' spec-card--media' : ''}`}
                key={label}
                data-reveal={img ? '' : undefined}
              >
                {img && (
                  <figure className="spec-card__media">
                    <img src={img} alt={alt} loading="lazy" decoding="async" />
                  </figure>
                )}
                <div className="spec-card__body">
                  <p className="spec-card__label">{label}</p>
                  <p className="spec-card__value">{value}</p>
                  <p className="spec-card__note">{note}</p>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section
          index="04"
          id="fasilitas"
          label="Fasilitas"
          title="Dari stamping hingga pengiriman"
        >
          <div className="facility-grid" data-reveal>
            {FACILITIES.map(([num, title, copy, img, alt]) => (
              <article className="facility-card glass" key={num}>
                <figure className="facility-card__media">
                  <img src={img} alt={alt} loading="lazy" decoding="async" />
                </figure>
                <div className="facility-card__body">
                  <span className="facility-card__num">{num}</span>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section
          index="05"
          id="robot-system"
          label="Robot System Division"
          title="Las robotik dan aplikasi industri"
          className="section--center"
        >
          <p className="lead section__lead" data-reveal>
            Dua produk inti robot system dan pengalaman aplikasi yang mencakup
            industri otomotif serta non-otomotif.
          </p>
          <div className="integrated">
            <div className="feature-grid">
              {ROBOT_FEATURES.map(([title, copy], i) => (
                <article className="feature glass" key={title}>
                  <span className="feature__num">0{i + 1}</span>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </article>
              ))}
            </div>
            <aside className="readout glass" aria-label="Data instalasi las" data-reveal>
              <p className="readout__head">
                <span className="tick" aria-hidden="true" />
                Instalasi las
              </p>
              <dl className="readout__list">
                {WELDING_READOUT.map(([label, value]) => (
                  <div className="readout__row" key={label}>
                    <dt>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
              <figure className="readout__media">
                <img
                  src={robotSpot}
                  alt="Robot spot welding 5 set di area welding"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
            </aside>
          </div>
        </Section>

        <Section
          index="06"
          id="berita"
          label="Arsip & Profil"
          title="Rekam jejak perusahaan"
          className="section--reverse"
        >
          <dl className="other-grid">
            {COMPANY_FACTS.map(([label, value, img, alt], i) => (
              <div
                className={`fact-card glass${i === 0 ? ' fact-card--award' : ''}${i === 1 ? ' fact-card--news' : ''}`}
                key={label}
              >
                {img && (
                  <figure className="fact-card__media">
                    <img src={img} alt={alt} loading="lazy" decoding="async" />
                  </figure>
                )}
                <div className="fact-card__body">
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </Section>

        <Section
          index="07"
          id="kontak"
          label="Kontak"
          title="Hubungi PT Auto Aska Indonesia"
          className="section--contact section--center"
        >
          <div className="contact glass" data-reveal>
            <div className="contact__main">
              <p className="contact__lead">
                Untuk informasi produk, kerja sama bisnis, atau karier, hubungi
                kami di Suryacipta City of Industry, Karawang.
              </p>
              <div className="contact__actions">
                <a className="button button--primary" href="mailto:info@autoaska.co.id">
                  <span>Kirim email</span>
                  <Arrow />
                </a>
                <a className="contact__mail" href="mailto:info@autoaska.co.id">
                  info@autoaska.co.id
                </a>
              </div>
            </div>
            <div className="contact__aside">
              <figure className="contact__media">
                <img
                  src={contactFactory}
                  alt="Gedung pabrik PT Auto Aska Indonesia di Suryacipta City of Industry"
                  loading="lazy"
                  decoding="async"
                />
              </figure>
              <address className="contact__address">
                <span className="contact__label">Alamat pabrik</span>
                Suryacipta City of Industry
                <br />
                Jl. Surya Utama Kav. 1-44, Desa Kutanegara
                <br />
                Kec. Ciampel, Karawang 41363, Jawa Barat
                <br />
                Telp: 0267-863-7771
                <br />
                Fax: 0267-868-7770
              </address>
            </div>
          </div>
        </Section>
      </main>

      <footer className="wrap site-footer">
        <div>
          <span>PT AUTO ASKA INDONESIA</span>
          <span>Auto Body Parts &amp; Robot System / Karawang, Jawa Barat</span>
        </div>
        <div>
          <span>© 2026 PT Auto Aska Indonesia</span>
        </div>
      </footer>
    </>
  );
}
