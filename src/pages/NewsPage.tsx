import { useState, type FormEvent } from 'react';
import { SiteLayout } from '@/components/SiteLayout';
import { NewsRowCard } from '@/components/NewsRowCard';
import { NEWS_ITEMS } from '@/data/content';

export function NewsPage() {
  const [queryInput, setQueryInput] = useState('');
  const [appliedQuery, setAppliedQuery] = useState('');

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setAppliedQuery(queryInput.trim().toLowerCase());
  };

  const filteredNews = appliedQuery
    ? NEWS_ITEMS.filter(
        (item) =>
          item.title.toLowerCase().includes(appliedQuery) ||
          item.summary.toLowerCase().includes(appliedQuery)
      )
    : NEWS_ITEMS;

  const placeholderCount = appliedQuery ? 0 : 3;

  return (
    <SiteLayout>
      <section className="news-list-section">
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
            aria-label="Cari berita atau kegiatan"
          />
          <button type="submit" className="search-submit-btn">
            Cari
          </button>
        </form>

        <div className="news-list-cards">
          {filteredNews.length === 0 && placeholderCount === 0 ? (
            <div className="empty-search-state">
              Tidak ditemukan berita yang sesuai dengan kata kunci &ldquo;{appliedQuery}&rdquo;.
            </div>
          ) : (
            <>
              {filteredNews.map((item) => (
                <NewsRowCard key={item.id} item={item} compact />
              ))}
              {Array.from({ length: placeholderCount }).map((_, idx) => (
                <NewsRowCard key={`news-soon-${idx}`} compact />
              ))}
            </>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}
