import { BADGES, getBadge } from '../data/badges';

interface BadgeDisplayProps {
  earnedBadges: string[];
}

export function BadgeDisplay({ earnedBadges }: BadgeDisplayProps) {
  return (
    <div className="badges">
      <h3 className="badges-title">Badges</h3>
      <div className="badge-grid">
        {BADGES.map((badge) => {
          const earned = earnedBadges.includes(badge.id);
          return (
            <div
              key={badge.id}
              className={`badge ${earned ? 'badge-earned' : 'badge-locked'}`}
              title={badge.description}
            >
              <span className="badge-icon">{earned ? badge.icon : '?'}</span>
              <span className="badge-name">{earned ? badge.name : '???'}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface NewBadgesProps {
  badgeIds: string[];
}

export function NewBadges({ badgeIds }: NewBadgesProps) {
  if (badgeIds.length === 0) return null;

  return (
    <div className="new-badges">
      <h3>New Badge{badgeIds.length > 1 ? 's' : ''} Earned!</h3>
      <div className="new-badge-list">
        {badgeIds.map((id) => {
          const badge = getBadge(id);
          if (!badge) return null;
          return (
            <div key={id} className="new-badge">
              <span className="new-badge-icon">{badge.icon}</span>
              <div>
                <div className="new-badge-name">{badge.name}</div>
                <div className="new-badge-desc">{badge.description}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
