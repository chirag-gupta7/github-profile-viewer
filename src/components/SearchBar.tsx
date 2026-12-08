import { FormEvent } from 'react';

interface SearchBarProps {
  username: string;
  token: string;
  loading: boolean;
  onUsernameChange: (value: string) => void;
  onTokenChange: (value: string) => void;
  onSubmit: () => void;
}

export default function SearchBar({
  username,
  token,
  loading,
  onUsernameChange,
  onTokenChange,
  onSubmit,
}: SearchBarProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <form className="panel search-form" onSubmit={handleSubmit}>
      <h1>GitHub Profile Viewer</h1>
      <p>Search users, inspect repositories, and view contribution insights.</p>
      <div className="search-row">
        <input
          type="text"
          value={username}
          onChange={(event) => onUsernameChange(event.target.value)}
          placeholder="Enter GitHub username"
          aria-label="GitHub username"
        />
        <button type="submit" disabled={loading || !username.trim()}>
          {loading ? 'Searching…' : 'Search'}
        </button>
      </div>
      <label className="token-field">
        Optional Personal Access Token
        <input
          type="password"
          value={token}
          onChange={(event) => onTokenChange(event.target.value)}
          placeholder="ghp_xxxxxxxxx"
          aria-label="GitHub Personal Access Token"
        />
      </label>
    </form>
  );
}
