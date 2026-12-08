import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { SiteLayout } from '@/components/SiteLayout';
import { RegistrationSuccessModal } from '@/components/RegistrationSuccessModal';
import { ACTIVITIES } from '@/data/content';
import { useAuth } from '@/context/auth-context';
import { supabase } from '@/lib/supabase';
import arrowBackSvg from '@/assets/svg/arrow-back.svg';
import nextPanjangSvg from '@/assets/svg/next-panjang.svg';
import calendarSvg from '@/assets/svg/calendar.svg';
import mapPinSvg from '@/assets/svg/map-pin.svg';

export function KegiatanDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { user, profile } = useAuth();
  const activity = ACTIVITIES.find((item) => item.slug === slug);

  const [slideIdx, setSlideIdx] = useState(0);
  const [registered, setRegistered] = useState(false);
  const [registering, setRegistering] = useState(false);
  const [regError, setRegError] = useState<string | null>(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    setSlideIdx(0);
    setRegError(null);
    setRegistered(false);
    setShowModal(false);

    if (!user || !activity) return;

    let active = true;
    supabase
      .from('event_registrations')
      .select('id')
      .eq('user_id', user.id)
      .eq('event_slug', activity.slug)
      .maybeSingle()
      .then(({ data }) => {
        if (active && data) {
          setRegistered(true);
        }
      });

    return () => {
      active = false;
    };
  }, [user, activity]);

  if (!activity) {
    return <Navigate to="/kegiatan" replace />;
  }

  const accountName =
    profile?.full_name ||
    (typeof user?.user_metadata?.full_name === 'string' && user.user_metadata.full_name) ||
    user?.email?.split('@')[0] ||
    'Anggota SYLCOM';

  const totalSlides = activity.galleryImages.length;
  const activeSlide = activity.galleryImages[slideIdx % totalSlides];

  const handlePrevSlide = () => {
    setSlideIdx((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const handleNextSlide = () => {
    setSlideIdx((prev) => (prev + 1) % totalSlides);
  };

  const handleRegisterEvent = async () => {
    if (!user) {
      navigate('/daftar');
      return;
    }

    if (registered) {
      setShowModal(true);
      return;
    }

    setRegistering(true);
    setRegError(null);

    const { error } = await supabase.from('event_registrations').insert({
      user_id: user.id,
      event_slug: activity.slug,
      event_title: activity.title,
    });

    setRegistering(false);

    if (error) {
      if (error.code === '23505') {
        setRegistered(true);
        setShowModal(true);
      } else {
        setRegError(`Gagal mendaftar: ${error.message}`);
      }
      return;
    }

    setRegistered(true);
    setShowModal(true);
  };

  return (
    <SiteLayout>
      {/* Back Link */}
      <div className="back-link-row">
        <Link to="/kegiatan" className="back-link">
          <img src={arrowBackSvg} alt="" className="back-arrow-icon" />
          <span>Kembali ke Daftar Kegiatan</span>
        </Link>
      </div>

      {/* Hero Box */}
      <section className="kegiatan-detail-hero-wrap">
        <div className="kegiatan-detail-hero">
          <h1 className="kegiatan-detail-hero-title">{activity.bannerTitle}</h1>
          <p className="kegiatan-detail-hero-subtitle">{activity.bannerSubtitle}</p>
          <p className="kegiatan-detail-hero-desc">{activity.bannerDesc}</p>
        </div>
      </section>

      {/* Main Two-Column Content */}
      <section className="kegiatan-detail-body">
        <div className="kegiatan-detail-left">
          {/* Interactive Photo Carousel */}
          <div className="kegiatan-carousel-box">
            <button
              type="button"
              className="carousel-side-btn"
              onClick={handlePrevSlide}
              aria-label="Foto sebelumnya"
            >
              <img src={nextPanjangSvg} alt="" className="carousel-side-svg" />
            </button>

            <div className="carousel-photo-stage">
              <img
                src={activeSlide}
                alt={`${activity.title} foto ${slideIdx + 1}`}
                className="carousel-photo-img"
              />
            </div>

            <button
              type="button"
              className="carousel-side-btn"
              onClick={handleNextSlide}
              aria-label="Foto berikutnya"
            >
              <img src={nextPanjangSvg} alt="" className="carousel-side-svg is-right" />
            </button>
          </div>

          {/* Detail Kegiatan Card */}
          <article className="kegiatan-info-panel">
            <h2 className="kegiatan-panel-heading">Detail Kegiatan</h2>
            <div className="kegiatan-panel-text">
              {activity.detailParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </article>

          {/* Jadwal & Kontak Card */}
          <article className="kegiatan-info-panel is-schedule">
            <h2 className="kegiatan-panel-heading">Jadwal &amp; Kontak</h2>
            <div className="kegiatan-schedule-text">
              <p>{activity.detailDate}</p>
              <p>{activity.time}</p>
              <div className="kegiatan-schedule-contact">
                <p>📞 Admin SYLCOM: {activity.adminPhone}</p>
                <p>
                  📲 Instagram:{' '}
                  <a
                    href={activity.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="kegiatan-schedule-link"
                  >
                    {activity.instagramHandle}
                  </a>
                </p>
              </div>
            </div>
          </article>
        </div>

        {/* Right Info Sidebar Card */}
        <aside className="kegiatan-sidebar-card">
          <h2 className="sidebar-event-title">{activity.title}</h2>

          <div className="sidebar-meta-box">
            <div className="sidebar-meta-content">
              <div className="sidebar-meta-row">
                <img src={calendarSvg} alt="" className="sidebar-meta-icon" />
                <div>
                  <p className="sidebar-meta-label">Jadwal Event</p>
                  <p className="sidebar-meta-value">{activity.detailDate}</p>
                  <p className="sidebar-meta-value">{activity.time}</p>
                </div>
              </div>

              <div className="sidebar-meta-row">
                <img src={mapPinSvg} alt="" className="sidebar-meta-icon" />
                <div>
                  <p className="sidebar-meta-label">Lokasi</p>
                  {activity.locationLines.map((line) => (
                    <p key={line} className="sidebar-meta-value">
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            </div>

            <div className="sidebar-deadline-bar">{activity.registrationDeadline}</div>
          </div>

          <button
            type="button"
            className={`${registered ? 'btn-orange-solid' : 'btn-orange-outline'} sidebar-register-btn`}
            onClick={handleRegisterEvent}
            disabled={registering}
          >
            {registering
              ? 'Mendaftar...'
              : registered
                ? 'Sudah Terdaftar ✓'
                : 'Daftar Sekarang'}
          </button>

          {regError && <p className="sidebar-reg-error">{regError}</p>}
        </aside>
      </section>

      <RegistrationSuccessModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        accountName={accountName}
        accountEmail={user?.email}
        eventTitle={activity.title}
        eventDate={activity.detailDate}
        eventTime={activity.time}
        locationLines={activity.locationLines}
      />
    </SiteLayout>
  );
}
