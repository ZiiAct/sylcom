import { Link } from 'react-router-dom';
import type { NewsItem } from '@/data/content';

interface NewsRowCardProps {
  item?: NewsItem;
  compact?: boolean;
}

export function NewsRowCard({ item, compact = false }: NewsRowCardProps) {
  if (!item) {
    return (
      <div className={`news-row-card ${compact ? 'is-compact' : ''}`}>
        <div className="news-row-img-wrap" />
        <div className="news-row-body">
          <h3 className="news-row-title">Coming Soon</h3>
          <p className="news-row-desc" style={{ color: '#000000', fontFamily: 'var(--font-inter)' }}>
            .....
          </p>
        </div>
      </div>
    );
  }

  return (
    <Link to={`/news/${item.slug}`} className={`news-row-card ${compact ? 'is-compact' : ''}`}>
      <div className="news-row-img-wrap">
        <img src={item.image} alt={item.title} className="news-row-img" />
      </div>
      <div className="news-row-body">
        <h3 className="news-row-title">{item.title}</h3>
        <p className="news-row-desc">{item.summary}</p>
      </div>
    </Link>
  );
}
