import type { GitHubUser } from '../types';

interface ProfileCardProps {
  user: GitHubUser;
  isPinned: boolean;
  onTogglePin: () => void;
}

export default function ProfileCard({ user, isPinned, onTogglePin }: ProfileCardProps) {
  return (
    <section className="panel profile-card">
      <img src={user.avatar_url} alt={`${user.login} avatar`} />
      <div>
        <div className="profile-title-row">
          <h2>{user.name ?? user.login}</h2>
          <button className="pin-btn" onClick={onTogglePin}>
            {isPinned ? 'Unpin' : 'Pin'}
          </button>
        </div>
        <a href={user.html_url} target="_blank" rel="noreferrer">
          @{user.login}
        </a>
        <p>{user.bio || 'No bio available.'}</p>
        <div className="profile-meta">
          <span>{user.location || 'Unknown location'}</span>
          <span>{user.followers} followers</span>
          <span>{user.following} following</span>
          <span>{user.public_repos} public repos</span>
        </div>
      </div>
    </section>
  );
}
