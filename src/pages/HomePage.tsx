import { Link } from 'react-router-dom';
import { SiteLayout } from '@/components/SiteLayout';
import { ActivityCard } from '@/components/ActivityCard';
import { NewsRowCard } from '@/components/NewsRowCard';
import { ACTIVITIES, NEWS_ITEMS } from '@/data/content';

export function HomePage() {
  return (
    <SiteLayout>
      {/* Hero Banner */}
      <section className="home-hero-section">
        <div className="home-hero-card">
          <p className="hero-welcome-small">Selamat Datang di</p>
          <h1 className="hero-brand-big">SYLCOM</h1>
          <p className="hero-subtitle">Strategic Youth Leadership Community</p>
          <p className="hero-desc">
            Empowering young generations to become impactful leaders through collaboration,
            innovation, and meaningful action.
          </p>
        </div>
      </section>

      {/* About Us Preview */}
      <section className="home-about-section">
        <h2 className="home-about-title">About Us</h2>
        <p className="home-about-text">
          SYLCOM (Strategic Youth Leadership Community) merupakan komunitas pemuda yang dibentuk
          dan dinaungi langsung oleh lembaga Sinergi Indonesia Jaya, sebagai ruang untuk bertumbuh
          dan belajar bersama, dengan tujuan melahirkan pemimpin muda yang berdampak bagi
          masyarakat luas di berbagai sektor Pentahelix : pemerintahan, bisnis, akademisi,
          komunitas, dan media. serta memperkuat kapasitas intelektual (IQ), emosional (EQ), dan
          spiritual (SQ) para anggotanya
        </p>
        <Link to="/about" className="btn-orange-solid home-about-btn">
          Learn More
        </Link>
      </section>

      <div className="section-divider" />

      {/* Program & Aktifitas Kami */}
      <section className="home-programs-section">
        <h2 className="section-heading-orange">Program &amp; Aktifitas Kami</h2>
        <p className="section-subheading">
          Jelajahi berbagai program dan aktivitas SYLCOM yang dirancang untuk mengembangkan
          potensi, memperluas wawasan, serta membangun jiwa kepemimpinan generasi muda melalui
          pengalaman dan kolaborasi.
        </p>

        <div className="activity-grid-3">
          {ACTIVITIES.map((activity) => (
            <ActivityCard key={activity.id} activity={activity} variant="home" />
          ))}
        </div>

        <Link to="/kegiatan" className="btn-orange-solid home-big-orange-btn">
          Kegiatan Lainnya
        </Link>
      </section>

      <div className="section-divider" />

      {/* News & Updates */}
      <section className="home-news-section">
        <h2 className="section-heading-orange is-inter">News &amp; Updates</h2>
        <p className="section-subheading is-inter">
          Temukan berbagai informasi dan kabar terbaru seputar SYLCOM, mulai dari pengumuman,
          kegiatan komunitas, hingga perkembangan program yang sedang berlangsung.
        </p>

        <div className="news-row-list">
          {NEWS_ITEMS.map((item) => (
            <NewsRowCard key={item.id} item={item} />
          ))}
        </div>

        <Link to="/news" className="btn-orange-solid home-big-orange-btn">
          Berita Lainnya
        </Link>
      </section>

      <div className="section-divider" />

      {/* Ayo Daftarkan Akunmu */}
      <section className="home-cta-section">
        <h2 className="section-heading-orange">Ayo Daftarkan Akunmu</h2>
        <p className="home-cta-desc">
          Bergabunglah bersama SYLCOM dan jadilah bagian dari komunitas yang mendorong
          pengembangan potensi, kreativitas, serta jiwa kepemimpinan generasi muda. Buat akunmu
          untuk mendapatkan akses ke berbagai informasi dan program SYLCOM.
        </p>

        <div className="home-cta-buttons">
          <Link to="/daftar" className="btn-navy-solid home-cta-btn">
            Daftar
          </Link>
          <Link to="/masuk" className="btn-navy-outline home-cta-btn">
            Masuk
          </Link>
        </div>
      </section>
    </SiteLayout>
  );
}
