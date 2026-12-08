import { useState, type FormEvent } from 'react';
import { SiteLayout } from '@/components/SiteLayout';
import { ActivityCard } from '@/components/ActivityCard';
import { ACTIVITIES } from '@/data/content';
import arrowPrevSvg from '@/assets/svg/arrow-prev.svg';
import arrowNextSvg from '@/assets/svg/arrow-next.svg';

const TOTAL_SLOTS = 9;
const PAGES = [1, 2, 3];

export function KegiatanPage() {
  const [queryInput, setQueryInput] = useState('');
  const [appliedQuery, setAppliedQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAppliedQuery(queryInput.trim().toLowerCase());
    setCurrentPage(1);
  };

  const filteredActivities = appliedQuery
    ? ACTIVITIES.filter(
        (item) =>
          item.title.toLowerCase().includes(appliedQuery) ||
          item.cardDesc.toLowerCase().includes(appliedQuery) ||
          item.date.toLowerCase().includes(appliedQuery)
      )
    : ACTIVITIES;

  const placeholderCount =
    appliedQuery || currentPage > 1
      ? appliedQuery
        ? 0
        : TOTAL_SLOTS
      : Math.max(0, TOTAL_SLOTS - filteredActivities.length);

  const visibleActivities = currentPage === 1 ? filteredActivities : [];

  return (
    <SiteLayout>
      {/* Full-bleed Hero */}
      <section className="fullbleed-hero">
        <p className="hero-welcome-small is-regular">Ayo Daftar di Kegiatan</p>
        <h1 className="hero-brand-big">SYLCOM</h1>
        <p className="hero-subtitle">Strategic Youth Leadership Community</p>
        <div className="kegiatan-hero-desc">
          <p>
            Melalui berbagai kegiatan SYLCOM, mari bersama-sama membuka peluang, memperluas
            wawasan, dan membangun kolaborasi yang membawa dampak nyata.
          </p>
          <p>Yuk, mulai langkahmu dan jadilah bagian dari perubahan!</p>
        </div>
      </section>

      {/* Search + Cards Grid + Pagination */}
      <section className="kegiatan-content-section">
        <form className="search-bar-row" onSubmit={handleSearch}>
          <input
            type="text"
            className="search-input"
            placeholder="Cari Kegiatan"
            value={queryInput}
            onChange={(e) => {
              setQueryInput(e.target.value);
              if (e.target.value.trim() === '') {
                setAppliedQuery('');
              }
            }}
            aria-label="Cari Kegiatan"
          />
          <button type="submit" className="search-submit-btn">
            Cari
          </button>
        </form>

        <div className="kegiatan-grid-wrap">
          {visibleActivities.length === 0 && placeholderCount === 0 ? (
            <div className="empty-search-state">
              Tidak ditemukan kegiatan yang sesuai dengan kata kunci &ldquo;{appliedQuery}&rdquo;.
            </div>
          ) : (
            <div className="activity-grid-3" style={{ marginTop: 0 }}>
              {visibleActivities.map((activity) => (
                <ActivityCard key={activity.id} activity={activity} variant="kegiatan" />
              ))}
              {Array.from({ length: placeholderCount }).map((_, idx) => (
                <ActivityCard key={`soon-${currentPage}-${idx}`} variant="kegiatan" />
              ))}
            </div>
          )}
        </div>

        {/* Pagination */}
        <nav className="pagination-bar" aria-label="Navigasi halaman kegiatan">
          <button
            type="button"
            className="pagination-nav-btn"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
          >
            <img src={arrowPrevSvg} alt="" className="pagination-arrow-icon is-left" />
            <span>Sebelumnya</span>
          </button>

          {PAGES.map((page) => (
            <button
              key={page}
              type="button"
              className={`pagination-num-btn ${currentPage === page ? 'is-active' : ''}`}
              onClick={() => setCurrentPage(page)}
              aria-current={currentPage === page ? 'page' : undefined}
            >
              {page}
            </button>
          ))}

          <button
            type="button"
            className="pagination-nav-btn"
            disabled={currentPage === PAGES.length}
            onClick={() => setCurrentPage((p) => Math.min(PAGES.length, p + 1))}
          >
            <span>Berikutnya</span>
            <img src={arrowNextSvg} alt="" className="pagination-arrow-icon" />
          </button>
        </nav>
      </section>
    </SiteLayout>
  );
}
