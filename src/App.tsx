import { useMemo, useState } from 'react';
import { fetchContributions } from './api/contributions';
import { fetchUser, fetchUserRepos } from './api/github';
import ContributionCalendar from './components/ContributionCalendar';
import LanguagePieChart from './components/LanguagePieChart';
import ProfileCard from './components/ProfileCard';
import RepoGrid from './components/RepoGrid';
import RepoToolbar from './components/RepoToolbar';
import SearchBar from './components/SearchBar';
import StatusState from './components/StatusState';
import type { ApiError, ContributionDay, GitHubRepo, GitHubUser, RepoSort } from './types';

function App() {
  const [username, setUsername] = useState('');
  const [token, setToken] = useState('');
  const [activeUsername, setActiveUsername] = useState('');
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [contributions, setContributions] = useState<ContributionDay[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [repoQuery, setRepoQuery] = useState('');
  const [sortBy, setSortBy] = useState<RepoSort>('stars');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (nextUsername?: string) => {
    const lookupUsername = (nextUsername ?? username).trim();
    if (!lookupUsername) return;

    try {
      setLoading(true);
      setError(null);

      const [userResult, reposResult, contributionResult] = await Promise.all([
        fetchUser(lookupUsername, token),
        fetchUserRepos(lookupUsername, token),
        fetchContributions(lookupUsername).catch(() => []),
      ]);

      setUser(userResult);
      setRepos(reposResult);
      setContributions(contributionResult);
      setActiveUsername(lookupUsername);
      setRepoQuery('');
    } catch (err) {
      const apiError = err as ApiError;
      if (apiError.status === 403 && apiError.rateLimitRemaining === 0) {
        const resetAt = apiError.rateLimitReset
          ? new Date(apiError.rateLimitReset * 1000).toLocaleTimeString()
          : 'later';
        setError(`GitHub API rate limit reached. Try again at ${resetAt} or provide a token.`);
      } else if (apiError.status === 404) {
        setError('User not found.');
      } else {
        setError(apiError.message || 'Unable to fetch data right now.');
      }
      setUser(null);
      setRepos([]);
      setContributions([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredAndSortedRepos = useMemo(() => {
    const filtered = repos.filter((repo) => repo.name.toLowerCase().includes(repoQuery.toLowerCase()));

    return filtered.sort((a, b) => {
      if (sortBy === 'stars') return b.stargazers_count - a.stargazers_count;
      if (sortBy === 'forks') return b.forks_count - a.forks_count;
      return new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
    });
  }, [repos, repoQuery, sortBy]);

  const languageCounts = useMemo(() => {
    return repos.reduce<Record<string, number>>((accumulator, repo) => {
      if (!repo.language) return accumulator;
      accumulator[repo.language] = (accumulator[repo.language] ?? 0) + 1;
      return accumulator;
    }, {});
  }, [repos]);

  const isPinned = !!user && favorites.includes(user.login);

  const toggleFavorite = () => {
    if (!user) return;
    setFavorites((current) =>
      current.includes(user.login)
        ? current.filter((item) => item !== user.login)
        : [...current, user.login]
    );
  };

  return (
    <main className="app-shell">
      <SearchBar
        username={username}
        token={token}
        loading={loading}
        onUsernameChange={setUsername}
        onTokenChange={setToken}
        onSubmit={() => handleSearch()}
      />

      {favorites.length > 0 ? (
        <section className="panel favorites-panel">
          <h3>Pinned Profiles (Session)</h3>
          <div className="favorite-list">
            {favorites.map((favorite) => (
              <button key={favorite} onClick={() => handleSearch(favorite)}>
                {favorite}
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {error ? <StatusState title="Request Failed" message={error} /> : null}

      {loading ? <StatusState title="Loading" message="Fetching profile and repositories..." /> : null}

      {!loading && !error && !user ? (
        <StatusState title="Ready" message="Search a GitHub username to load profile details." />
      ) : null}

      {!loading && user ? (
        <>
          <ProfileCard user={user} isPinned={isPinned} onTogglePin={toggleFavorite} />

          <section className="stats-layout">
            <LanguagePieChart languageCounts={languageCounts} />
            <ContributionCalendar contributions={contributions} />
          </section>

          <section className="panel">
            <div className="repo-header-row">
              <h3>Repositories ({filteredAndSortedRepos.length})</h3>
              <small>Viewing: {activeUsername}</small>
            </div>
            <RepoToolbar
              query={repoQuery}
              sortBy={sortBy}
              onQueryChange={setRepoQuery}
              onSortChange={setSortBy}
            />
            <RepoGrid repos={filteredAndSortedRepos} />
          </section>
        </>
      ) : null}
    </main>
  );
}

export default App;
