import { Link, Navigate, useParams } from 'react-router-dom';
import { SiteLayout } from '@/components/SiteLayout';
import { NEWS_ITEMS } from '@/data/content';
import arrowBackSvg from '@/assets/svg/arrow-back.svg';

export function NewsDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = NEWS_ITEMS.find((item) => item.slug === slug);

  if (!article) {
    return <Navigate to="/news" replace />;
  }

  const relatedNews = NEWS_ITEMS.filter((item) => item.slug !== article.slug);

  return (
    <SiteLayout>
      {/* Back Link */}
      <div className="back-link-row" style={{ paddingLeft: 'calc(107 * var(--u))' }}>
        <Link to="/news" className="back-link">
          <img src={arrowBackSvg} alt="" className="back-arrow-icon" />
          <span>Kembali ke News &amp; Update</span>
        </Link>
      </div>

      {/* Article Title */}
      <section className="news-detail-header">
        <h1 className="news-detail-title">
          {article.detailTitleLines.map((line) => (
            <span key={line} style={{ display: 'block' }}>
              {line}
            </span>
          ))}
        </h1>
      </section>

      {/* Full-bleed Hero Image */}
      <div className="news-detail-hero-photo">
        <img
          src={article.image}
          alt={article.title}
          className="news-detail-hero-img"
          style={{ objectPosition: article.heroObjectPosition }}
        />
      </div>

      {/* Article Body */}
      <article className="news-detail-article">
        <div
          className="news-detail-body"
          style={{ fontSize: `calc(${article.bodyFontSize} * var(--u))` }}
        >
          {article.bodyParagraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </article>

      <div className="section-divider" />

      {/* Berita Lainnya */}
      <section className="news-related-section">
        <h2 className="news-related-heading">Berita Lainnya</h2>

        <div className="news-related-track">
          {relatedNews.map((item) => (
            <Link key={item.id} to={`/news/${item.slug}`} className="news-related-card">
              <div className="news-related-img-wrap">
                <img src={item.image} alt={item.title} className="news-related-img" />
              </div>
              <h3 className="news-related-title">{item.title}</h3>
              <p className="news-related-desc">{item.relatedSummary}</p>
            </Link>
          ))}

          {[1, 2].map((num) => (
            <div key={`coming-${num}`} className="news-related-card">
              <div className="news-related-img-wrap" />
              <h3 className="news-related-title">Coming Soon</h3>
              <p
                className="news-related-desc"
                style={{ fontSize: 'calc(20 * var(--u))' }}
              >
                .....
              </p>
            </div>
          ))}
        </div>
      </section>
    </SiteLayout>
  );
}
