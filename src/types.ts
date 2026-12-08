export interface GitHubUser {
  login: string;
  avatar_url: string;
  html_url: string;
  name: string | null;
  bio: string | null;
  location: string | null;
  followers: number;
  following: number;
  public_repos: number;
}

export interface GitHubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
}

export interface ApiError {
  message: string;
  status?: number;
  rateLimitRemaining?: number;
  rateLimitReset?: number;
}

export type RepoSort = 'stars' | 'forks' | 'updated';

export interface ContributionDay {
  date: string;
  count: number;
  level: number;
}
