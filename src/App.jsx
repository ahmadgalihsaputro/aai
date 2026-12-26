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
import askaLogo from './assets/aska-logo.png';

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
  ['Luas tanah', '54.768 m²'],
  ['Divisi bisnis', '02'],
  ['Transfer press', '3.000 t'],
];

const PROFILE_STATS = [
  ['Didirikan', 'Juli 2012'],
  ['Beroperasi', 'Agustus 2014'],
  ['Luas bangunan', '17.409 m²'],
  ['Modal awal', 'USD 20 juta'],
];

const MILESTONES = [
  ['2012', 'Pendirian perusahaan', 'PT Auto Aska Indonesia didirikan pada Juli 2012 di Suryacipta City of Industry, Karawang.'],
  ['Mei 2014', 'Pembangunan selesai', 'Fasilitas produksi selesai dibangun di lahan seluas 54.768 m².'],
  ['Agu 2014', 'Mulai beroperasi', 'Pabrik mulai beroperasi dengan dua divisi bisnis utama.'],
  ['2022', 'Hari jadi ke-10', 'AAI merayakan sepuluh tahun operasi di Indonesia.'],
  ['2023', 'Penghargaan kualitas dan pengiriman', 'Menerima penghargaan Terbaik Kualitas dan Pengiriman Tahunan 2022.'],
];

const TRANSFER_PRESSES = [
  ['Mesin 3000 TRF', '3.000 ton', spec3000, 'Mesin 3.000 ton Transfer Press di area stamping'],
  ['Mesin 1600 TRF', '1.600 ton', spec1600, 'Mesin 1.600 ton Transfer Press di area stamping'],
];

const SPECS = [
  ['Mesin 800 BLK', '800 ton', 'Blanking Line (progresif)'],
  ['Mesin 200 BLK', '200 ton', 'Blanking Line (progresif)'],
  ['Press Area', '100–250 ton', 'Tandem Press, 11 set'],
  ['Robot ARC Welding', '2 set', 'CO₂, Plasma, TIG'],
  ['Robot Spot Welding', '5 set', 'Las titik robotik'],
  ['Spot Welding', '32 set', '24 set SSW, 8 set portable'],
];

const FACILITIES = [
  ['01', 'Stamping & Press', 'Lembaran logam dibentuk di area stamping dengan Transfer Press, Blanking Line, dan Tandem Press.', facilityStamping, 'Lini stamping dan press di pabrik Karawang'],
  ['02', 'Area Welding', 'Area penyambungan komponen dilengkapi robot las busur, robot las titik, mesin las titik SSW, dan mesin portabel.', facilityWelding, 'Sel las robot ARC welding di area welding'],
  ['03', 'Area Mekanik', '100 TN Dies Spotting, CNC machine, milling machine, lathe machine, polishing machine, bending machine, drilling machine, dan shearing machine.', facilityCnc, 'Mesin CNC di area mekanik'],
  ['04', 'Area Pengiriman', 'Area pengiriman dan penyimpanan komponen di Suryacipta City of Industry, Karawang.', facilityDelivery, 'Area pengiriman dan penyimpanan komponen'],
];

const ROBOT_FEATURES = [
  ['Arc Welding System', 'Solusi las busur robotik untuk aplikasi manufaktur.'],
  ['Spot Welding System', 'Solusi las titik robotik untuk lini produksi.'],
  ['Pengalaman Aplikasi', 'Pengalaman aplikasi robot system di lingkungan produksi.'],
  ['Industri Non-Otomotif', 'Penerapan robot system untuk industri di luar otomotif.'],
];

const WELDING_READOUT = [
  ['Robot ARC Welding', '2 set'],
  ['Robot Spot Welding', '5 set'],
  ['Spot Welding Portable', '8 set'],
  ['Spot Welding SSW', '24 set'],
];

const COMPANY_FACTS = [
  ['Arsip karier', 'Quality Assurance (Staff), Februari 2023 (arsip)'],
  ['Pemegang saham', '100% Aska Corp.'],
  ['Presiden Direktur', 'Suzuki Shinichi'],
];

function FolderCard({
  as: Tag = 'article',
  image,
  alt,
  title,
  subtitle,
  meta,
  badge,
  className = '',
  objectPosition,
}) {
  const mediaRef = useRef(null);

  function previewPhoto() {
    if (!matchMedia('(hover: none) and (pointer: coarse) and (prefers-reduced-motion: no-preference)').matches) return;

    const media = mediaRef.current;
    if (media.getAnimations().length) return;

    const lift = getComputedStyle(media).getPropertyValue('--folder-photo-lift');
    media.animate(
      [
        { transform: 'none', easing: 'ease-out' },
        { transform: lift, offset: 0.4, easing: 'ease-in-out' },
        { transform: 'none' },
      ],
      { duration: 680 },
    );
  }

  return (
    <Tag className={`folder-card ${className}`} data-reveal onClick={previewPhoto}>
      <div className="folder-card__back" aria-hidden="true" />
      <figure className="folder-card__media" ref={mediaRef}>
        <img
          src={image}
          alt={alt}
          loading="lazy"
          decoding="async"
          style={objectPosition ? { objectPosition } : undefined}
        />
      </figure>
      <div className="folder-card__flap-wrap">
        <div className="folder-card__flap">
          <div className="folder-card__head">
            <h3 className="folder-card__title">{title}</h3>
            {subtitle && <p className="folder-card__sub">{subtitle}</p>}
          </div>
          <div className="folder-card__foot">
            <span className="folder-card__meta">{meta}</span>
            <span className="folder-card__badge">{badge}</span>
          </div>
        </div>
      </div>
    </Tag>
  );
}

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
  const logoCardRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sections = Array.from(document.querySelectorAll('main > section[id]'));
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY || 0;
      headerRef.current?.classList.toggle('is-scrolled', y > 24);

      if (sections.length) {
        const atBottom =
          y + window.innerHeight >= document.documentElement.scrollHeight - 24;
        if (y < 80) {
          setActiveSection(null);
        } else if (atBottom) {
          setActiveSection(sections[sections.length - 1].id);
        } else {
          const marker = window.innerHeight * 0.35;
          let current = null;
          for (const section of sections) {
            if (section.getBoundingClientRect().top <= marker) {
              current = section.id;
            }
          }
          setActiveSection(current);
        }
      }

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
    const card = logoCardRef.current;
    if (!card) return;
    if (
      !window.matchMedia('(hover: hover)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    let frame = 0;
    let lastEvent = null;

    const apply = () => {
      frame = 0;
      const event = lastEvent;
      if (!event) return;
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const nx = x / rect.width - 0.5;
      const ny = y / rect.height - 0.5;
      card.style.setProperty('--rx', `${(-ny * 14).toFixed(2)}deg`);
      card.style.setProperty('--ry', `${(nx * 14).toFixed(2)}deg`);

      const sheen = card.querySelector('.logo-tilt__sheen');
      if (sheen) {
        const sRect = sheen.getBoundingClientRect();
        sheen.style.setProperty('--mx', `${(event.clientX - sRect.left).toFixed(1)}px`);
        sheen.style.setProperty('--my', `${(event.clientY - sRect.top).toFixed(1)}px`);
      }
    };

    const onMove = (event) => {
      lastEvent = event;
      if (frame) return;
      frame = requestAnimationFrame(apply);
    };

    const onEnter = () => {
      card.classList.add('is-tilting');
    };

    const onLeave = () => {
      if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
      lastEvent = null;
      card.classList.remove('is-tilting');
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    };

    card.addEventListener('pointerenter', onEnter);
    card.addEventListener('pointermove', onMove, { passive: true });
    card.addEventListener('pointerleave', onLeave);
    return () => {
      card.removeEventListener('pointerenter', onEnter);
      card.removeEventListener('pointermove', onMove);
      card.removeEventListener('pointerleave', onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const openMenu = () => {
    if (!menuRef.current?.open) menuRef.current?.showModal();
    setMenuOpen(true);
  };

  const closeMenu = () => {
    if (menuRef.current?.open) menuRef.current?.close();
  };

  const handleDialogClick = (event) => {
    if (typeof HTMLDialogElement !== 'undefined' && 'closedBy' in HTMLDialogElement.prototype) {
      return;
    }
    const dialog = menuRef.current;
    if (!dialog || event.target !== dialog || event.detail === 0) return;
    const rect = dialog.getBoundingClientRect();
    const outside =
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom;
    if (outside) closeMenu();
  };

  const totalChapters = String(NAV.length + 1).padStart(2, '0');
  const activeIndex = activeSection ? NAV.findIndex((item) => item.id === activeSection) : -1;
  const activeChapter = activeIndex >= 0 ? String(activeIndex + 2).padStart(2, '0') : null;

  return (
    <>
      <svg className="svg-defs" width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id="folder-flap-clip" clipPathUnits="objectBoundingBox">
            <path d="M 0,0.12 Q 0,0 0.065,0 L 0.42,0 C 0.485,0 0.505,0.155 0.57,0.155 L 0.935,0.155 Q 1,0.155 1,0.275 L 1,0.88 Q 1,1 0.935,1 L 0.065,1 Q 0,1 0,0.88 Z" />
          </clipPath>
        </defs>
      </svg>
      <a className="skip-link" href="#top">
        Lewati ke konten utama
      </a>
      <div className="scroll-progress" aria-hidden="true" />

      <header className="site-header" ref={headerRef}>
        <a className="brand" href="#top" aria-label="PT Auto Aska Indonesia — beranda">
          <img className="brand__logo" src={askaLogo} alt="" width="250" height="256" />
          <span>AUTO ASKA INDONESIA</span>
        </a>

        <nav className="site-nav" aria-label="Navigasi utama">
          {NAV.map((item) => (
            <a key={item.id} href={`#${item.id}`} aria-current={activeSection === item.id ? 'location' : undefined}>
              {item.label}
            </a>
          ))}
        </nav>

        {activeChapter && (
          <span className="site-header__chapter" aria-label={`Bab ${activeChapter} dari ${totalChapters}: ${NAV[activeIndex]?.label}`}>
            {activeChapter}/{totalChapters}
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
        onClick={handleDialogClick}
        {...{ closedby: 'any' }}
      >
        <div className="menu__head">
          <span className="menu__title" id="menu-title">Indeks</span>
          <button className="menu__close" type="button" onClick={closeMenu}>
            Tutup <span aria-hidden="true">×</span>
          </button>
        </div>
        <nav className="menu__nav" aria-label="Navigasi menu">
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
        <section className="hero" aria-labelledby="hero-title">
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
          </div>

          <div className="wrap hero__content">
            <p className="hero__eyebrow">
              <span className="live-dot" aria-hidden="true" />
              <span>01/07</span>
              <span>PT Auto Aska Indonesia / Suryacipta City of Industry, Karawang</span>
            </p>
            <h1 className="hero__title" id="hero-title">
              <span>AUTO BODY PARTS</span>
              <span>
                & <strong className="hero__accent">ROBOT SYSTEM</strong>
              </span>
            </h1>
            <div className="hero__actions">
              <a className="button button--primary" href="#kontak">
                <span>Hubungi kami</span>
                <Arrow />
              </a>
              <a className="button button--ghost" href="#fasilitas">
                <span>Lihat fasilitas</span>
              </a>
            </div>
          </div>

          <dl className="wrap hero__ledger">
            {HERO_SPECS.map(([label, value]) => (
              <div className="hero__ledger-card glass" key={label}>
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
            <div className="process-story__track">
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
            </div>
            <figcaption>
              Diagram alur proses manufaktur secara konseptual (bukan dokumentasi lini pabrik).
            </figcaption>
          </figure>
          <div className="description">
            <div className="description__copy">
              <div className="description__panel glass" data-reveal>
                <p className="lead">
                  PT Auto Aska Indonesia bergerak di bidang manufaktur otomotif
                  sejak 2012 dengan dua divisi bisnis: Autopart Division dan
                  Robot System Division.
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
            Stamping membentuk lembaran logam. Pengelasan menyatukan komponen.
            Berikut kapasitas peralatan di pabrik Suryacipta City of Industry.
          </p>
          <div className="spec-grid">
            {TRANSFER_PRESSES.map(([label, value, img, alt]) => (
              <FolderCard
                key={label}
                image={img}
                alt={alt}
                title={label}
                subtitle="Transfer Press"
                meta="Kapasitas"
                badge={value}
              />
            ))}
          </div>
          <dl className="spec-list glass" aria-label="Kapasitas mesin lainnya">
            {SPECS.map(([label, value, note]) => (
              <div className="spec-list__row" key={label}>
                <dt>{label}<span className="spec-card__note">{note}</span></dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section
          index="04"
          id="fasilitas"
          label="Fasilitas"
          title="Dari stamping hingga pengiriman"
        >
          <div className="facility-grid">
            {FACILITIES.map(([num, title, copy, img, alt]) => (
              <FolderCard
                key={num}
                className="folder-card--facility"
                image={img}
                alt={alt}
                title={title}
                subtitle={copy}
                meta="Area produksi"
                badge={num}
              />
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
              <div className="readout__info">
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
              </div>
              <FolderCard
                as="div"
                className="folder-card--compact"
                image={robotSpot}
                alt="Robot spot welding 5 set di area welding"
                title="Robot Spot Welding"
                subtitle="Lini las titik robotik"
                meta="Area welding"
                badge="5 set"
                objectPosition="center 55%"
              />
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
          <ul className="other-grid">
            <FolderCard
              as="li"
              className="folder-card--award"
              image={newsAward}
              alt="Penyerahan penghargaan kualitas dan pengiriman tahunan 2022"
              title="Penghargaan"
              subtitle="Terbaik Kualitas & Pengiriman Tahunan 2022"
              meta="Arsip penghargaan"
              badge="2022"
              objectPosition="center 24%"
            />
            <FolderCard
              as="li"
              className="folder-card--news"
              image={newsAnniversary}
              alt="Karyawan PT Auto Aska Indonesia merayakan hari jadi ke-10 pada 16 Juli 2022"
              title="Hari jadi ke-10"
              subtitle="Satu dekade PT Auto Aska Indonesia"
              meta="16 Juli 2022"
              badge="10 th"
              objectPosition="center 20%"
            />
            {COMPANY_FACTS.map(([label, value]) => (
              <li className="fact-card glass" key={label}>
                <div className="fact-card__body">
                  <p className="fact-card__label">{label}</p>
                  <p className="fact-card__value">{value}</p>
                </div>
              </li>
            ))}
          </ul>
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
                Untuk informasi produk, kerja sama bisnis, atau informasi
                karier, hubungi tim PT Auto Aska Indonesia.
              </p>
              <div className="contact__actions">
                <a className="button button--primary" href="mailto:info@autoaska.co.id">
                  <span>info@autoaska.co.id</span>
                  <Arrow />
                </a>
              </div>

              <dl className="contact__details">
                <div className="contact__row">
                  <dt>Telepon</dt>
                  <dd>
                    <a className="contact__link" href="tel:+622678637771">
                      0267-863-7771
                    </a>
                  </dd>
                </div>
                <div className="contact__row">
                  <dt>Fax</dt>
                  <dd>0267-868-7770</dd>
                </div>
                <div className="contact__row">
                  <dt>Alamat pabrik</dt>
                  <dd>
                    <address className="contact__address-text">
                      Suryacipta City of Industry, Jl. Surya Utama Kav. 1-44
                      <br />
                      Desa Kutanegara, Kec. Ciampel, Karawang 41363, Jawa Barat
                    </address>
                  </dd>
                </div>
              </dl>

              <div className="contact__map-box">
                <iframe
                  className="contact__map-frame"
                  title="Peta lokasi PT Auto Aska Indonesia di Suryacipta City of Industry, Karawang"
                  src="https://maps.google.com/maps?q=PT%20Auto%20Aska%20Indonesia%2C%20Suryacipta%20City%20of%20Industry%2C%20Jl.%20Surya%20Utama%20Kav.%201-44%2C%20Karawang&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <a
                  className="contact__map-link"
                  href="https://www.google.com/maps/search/?api=1&query=PT+Auto+Aska+Indonesia+Suryacipta+City+of+Industry+Karawang"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Buka di Google Maps</span>
                  <Arrow />
                </a>
              </div>
            </div>

            <div className="contact__aside">
              <div className="logo-tilt-stage">
                <div className="logo-tilt" ref={logoCardRef}>
                  <div className="logo-tilt__wrap">
                    <img
                      className="logo-tilt__img"
                      src={askaLogo}
                      alt="Logo PT Auto Aska Indonesia"
                      width="250"
                      height="256"
                      loading="lazy"
                      decoding="async"
                    />
                    <div
                      className="logo-tilt__sheen"
                      aria-hidden="true"
                      style={{
                        WebkitMaskImage: `url(${askaLogo})`,
                        maskImage: `url(${askaLogo})`,
                      }}
                    />
                  </div>
                </div>
              </div>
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
