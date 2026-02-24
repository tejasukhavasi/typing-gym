import { BadgeDisplay } from '../components/Badge';

interface HomeScreenProps {
  earnedBadges: string[];
  onStart: () => void;
}

export function HomeScreen({ earnedBadges, onStart }: HomeScreenProps) {
  return (
    <div className="screen home-screen">
      <div className="home-hero">
        <h1 className="home-title">
          <span className="title-typing">Typing</span>{' '}
          <span className="title-gym">Gym</span>
        </h1>
        <p className="home-subtitle">Practice your typing skills and become a keyboard champion!</p>
        <button className="btn btn-primary btn-large" onClick={onStart}>
          Start Practicing
        </button>
      </div>
      {earnedBadges.length > 0 && <BadgeDisplay earnedBadges={earnedBadges} />}
    </div>
  );
}
