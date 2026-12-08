import type { RepoSort } from '../types';

interface RepoToolbarProps {
  query: string;
  sortBy: RepoSort;
  onQueryChange: (value: string) => void;
  onSortChange: (value: RepoSort) => void;
}

export default function RepoToolbar({ query, sortBy, onQueryChange, onSortChange }: RepoToolbarProps) {
  return (
    <div className="repo-toolbar">
      <input
        type="text"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder="Filter repositories"
        aria-label="Filter repositories"
      />
      <select
        value={sortBy}
        onChange={(event) => onSortChange(event.target.value as RepoSort)}
        aria-label="Sort repositories"
      >
        <option value="stars">Sort by stars</option>
        <option value="forks">Sort by forks</option>
        <option value="updated">Sort by updated date</option>
      </select>
    </div>
  );
}
