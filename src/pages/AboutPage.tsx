import { SiteLayout } from '@/components/SiteLayout';
import {
  ABOUT_MISSIONS,
  CORE_VALUES_BOTTOM,
  CORE_VALUES_TOP,
  PENTAHELIX_FOCUS,
} from '@/data/content';

const PENTAHELIX_BADGES = [
  { label: 'P', left: '50.1%', top: '16%' },
  { label: 'P', left: '50%', top: '54%' },
  { label: 'M', left: '14.7%', top: '49%' },
  { label: 'B', left: '85.2%', top: '49%' },
  { label: 'K', left: '26.2%', top: '83.5%' },
  { label: 'A', left: '73.7%', top: '83.5%' },
];

export function AboutPage() {
  return (
    <SiteLayout>
      {/* Full-bleed Hero */}
      <section className="fullbleed-hero">
        <p className="hero-welcome-small is-regular">Mengenal</p>
        <h1 className="hero-brand-big">SYLCOM</h1>
        <p className="hero-subtitle">Strategic Youth Leadership Community</p>
        <p className="hero-desc">
          Empowering young generations to become impactful leaders through collaboration,
          innovation, and meaningful action.
        </p>
      </section>

      {/* Apa itu SYLCOM? */}
      <section className="about-intro-section">
        <h2 className="about-intro-heading">
          Apa itu
          <br />
          SYLCOM?
        </h2>
        <p className="about-intro-text">
          SYLCOM (Strategic Youth Leadership Community) merupakan komunitas pemuda yang dibentuk
          dan dinaungi langsung oleh lembaga Sinergi Indonesia Jaya, sebagai ruang untuk bertumbuh
          dan belajar bersama, dengan tujuan melahirkan pemimpin muda yang berdampak bagi
          masyarakat luas di berbagai sektor Pentahelix : pemerintahan, bisnis, akademisi,
          komunitas, dan media. serta memperkuat kapasitas intelektual (IQ), emosional (EQ), dan
          spiritual (SQ) para anggotanya
        </p>
      </section>

      <div className="section-divider" />

      {/* Visi & Misi SYLCOM */}
      <section className="about-visimisi-section">
        <h2 className="section-heading-orange">Visi &amp; Misi SYLCOM</h2>
        <p className="section-subheading">
          Wadah pembinaan utuh bagi pemuda untuk bertumbuh, berkarya, dan memimpin di lima sektor
          Pentahelix.
        </p>

        <div className="visi-box">
          <h3 className="section-heading-orange">VISI</h3>
          <p className="visi-text">
            Mewujudkan komunitas pemuda sebagai ruang tumbuh dan belajar untuk melahirkan pemimpin
            di lima sektor strategis, yang membawa manfaat nyata bagi umat.
          </p>
        </div>

        <div className="misi-block">
          <h3 className="misi-heading">MISI</h3>

          {ABOUT_MISSIONS.map((mission) => (
            <div key={mission.id} className="misi-row">
              <div className="misi-icon-box">
                {mission.isPentahelix ? (
                  <div className="misi-pentahelix-wrap">
                    <img
                      src={mission.icon}
                      alt="Ikon Pentahelix"
                      style={{
                        width: `calc(${mission.iconWidth} * var(--u))`,
                        height: `calc(${mission.iconHeight} * var(--u))`,
                      }}
                    />
                    {PENTAHELIX_BADGES.map((badge, idx) => (
                      <span
                        key={`${badge.label}-${idx}`}
                        className="misi-pentahelix-letter"
                        style={{ left: badge.left, top: badge.top }}
                      >
                        {badge.label}
                      </span>
                    ))}
                  </div>
                ) : (
                  <img
                    src={mission.icon}
                    alt={`Ikon Misi ${mission.id}`}
                    style={{
                      width: `calc(${mission.iconWidth} * var(--u))`,
                      height: `calc(${mission.iconHeight} * var(--u))`,
                    }}
                  />
                )}
              </div>
              <p className="misi-row-text">{mission.text}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      {/* Nilai - Nilai Utama SYLCOM */}
      <section id="nilai-utama" className="about-values-section">
        <h2 className="about-section-title-multiline">
          Nilai - Nilai Utama
          <br />
          SYLCOM
        </h2>

        <div className="values-row-top">
          {CORE_VALUES_TOP.map((val) => (
            <article key={val.titleLines.join(' ')} className="value-card">
              <div className="value-circle">{val.letter}</div>
              <h3 className="value-title">
                {val.titleLines.map((line) => (
                  <span key={line} style={{ display: 'block' }}>
                    {line}
                  </span>
                ))}
              </h3>
              <p className="value-desc" style={{ maxWidth: `calc(${val.textWidth} * var(--u))` }}>
                {val.description}
              </p>
            </article>
          ))}
        </div>

        <div className="values-row-bottom">
          {CORE_VALUES_BOTTOM.map((val) => (
            <article key={val.titleLines.join(' ')} className="value-card">
              <div className="value-circle">{val.letter}</div>
              <h3 className="value-title">
                {val.titleLines.map((line) => (
                  <span key={line} style={{ display: 'block' }}>
                    {line}
                  </span>
                ))}
              </h3>
              <p className="value-desc" style={{ maxWidth: `calc(${val.textWidth} * var(--u))` }}>
                {val.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <div className="section-divider" />

      {/* Fokus SYLCOM */}
      <section className="about-focus-section">
        <h2 className="about-section-title-multiline">Fokus SYLCOM</h2>

        <div className="focus-grid">
          {PENTAHELIX_FOCUS.map((focus) => (
            <article
              key={focus.letter}
              className={`focus-card ${focus.letter === 'M' ? 'is-centered' : ''}`}
            >
              <div className="focus-card-header">
                <div className="focus-letter-box">{focus.letter}</div>
                <h3 className="focus-card-title">
                  {focus.titleLines.map((line) => (
                    <span key={line} style={{ display: 'block' }}>
                      {line}
                    </span>
                  ))}
                </h3>
              </div>
              <p className="focus-card-desc">{focus.description}</p>
            </article>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
