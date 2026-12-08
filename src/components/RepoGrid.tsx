import type { GitHubRepo } from '../types';

interface RepoGridProps {
  repos: GitHubRepo[];
}

const languageClass = (language: string | null) => {
  if (!language) return 'tag tag-default';
  const key = language.toLowerCase();
  if (key.includes('typescript')) return 'tag tag-ts';
  if (key.includes('javascript')) return 'tag tag-js';
  if (key.includes('python')) return 'tag tag-python';
  if (key.includes('java')) return 'tag tag-java';
  return 'tag tag-default';
};

export default function RepoGrid({ repos }: RepoGridProps) {
  if (!repos.length) {
    return <p className="empty-repos">No repositories match your filter.</p>;
  }

  return (
    <section className="repo-grid">
      {repos.map((repo) => (
        <article className="panel repo-card" key={repo.id}>
          <h4>
            <a href={repo.html_url} target="_blank" rel="noreferrer">
              {repo.name}
            </a>
          </h4>
          <p>{repo.description || 'No description provided.'}</p>
          <div className="repo-stats">
            <span>★ {repo.stargazers_count}</span>
            <span>⑂ {repo.forks_count}</span>
            <span>Updated {new Date(repo.updated_at).toLocaleDateString()}</span>
          </div>
          <span className={languageClass(repo.language)}>{repo.language ?? 'Unknown'}</span>
        </article>
      ))}
    </section>
  );
}
