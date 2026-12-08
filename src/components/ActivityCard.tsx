import { Link } from 'react-router-dom';
import type { ActivityItem } from '@/data/content';

interface ActivityCardProps {
  activity?: ActivityItem;
  variant?: 'home' | 'kegiatan';
}

export function ActivityCard({ activity, variant = 'home' }: ActivityCardProps) {
  if (!activity) {
    return (
      <div className="activity-card-col">
        <div className="activity-card">
          <div className="activity-card-image-wrap" />
          <h3 className="activity-card-title">Coming Soon</h3>
          <p
            className="activity-card-desc is-black"
            style={{ fontSize: 'calc(20 * var(--u))', fontFamily: 'var(--font-inter)' }}
          >
            ....
          </p>
          <div className="activity-card-date-row">
            <span className="activity-card-date-dot" aria-hidden="true" />
            <span className="activity-card-date">-</span>
          </div>
        </div>
        <button
          type="button"
          className="btn-orange-outline activity-learn-more-btn"
          disabled
          style={{ opacity: 0.75, cursor: 'default' }}
        >
          Learn More
        </button>
      </div>
    );
  }

  const desc = variant === 'home' ? activity.homeCardDesc : activity.cardDesc;
  const fontSize =
    variant === 'home' ? activity.homeCardFontSize : activity.kegiatanCardFontSize;
  const isMeethink = activity.cardImageVariant === 'meethink';
  const cropClass =
    activity.cardImageVariant === 'sylpro'
      ? 'crop-sylpro'
      : activity.cardImageVariant === 'books-date'
        ? 'crop-books'
        : '';

  return (
    <div className="activity-card-col">
      <Link to={`/kegiatan/${activity.slug}`} className="activity-card">
        <div className="activity-card-image-wrap">
          <img
            src={activity.cardImage}
            alt={activity.title}
            className={`activity-card-image ${cropClass}`}
          />
        </div>
        <h3 className="activity-card-title">{activity.title}</h3>
        <p
          className={`activity-card-desc ${isMeethink ? 'is-black' : ''}`}
          style={{ fontSize: `calc(${fontSize} * var(--u))` }}
        >
          {desc}
        </p>
        <div className="activity-card-date-row">
          <span className="activity-card-date-dot" aria-hidden="true" />
          <span className="activity-card-date">{activity.date}</span>
        </div>
      </Link>

      <Link
        to={`/kegiatan/${activity.slug}`}
        className="btn-orange-outline activity-learn-more-btn"
      >
        Learn More
      </Link>
    </div>
  );
}
