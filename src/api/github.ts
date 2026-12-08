import type { ApiError, GitHubRepo, GitHubUser } from '../types';

const BASE_URL = 'https://api.github.com';

const buildHeaders = (token?: string): HeadersInit => {
  if (!token?.trim()) {
    return { Accept: 'application/vnd.github+json' };
  }

  return {
    Accept: 'application/vnd.github+json',
    Authorization: `Bearer ${token.trim()}`,
  };
};

const toApiError = async (response: Response): Promise<ApiError> => {
  let message = 'Something went wrong while calling GitHub API.';

  try {
    const data = await response.json();
    if (typeof data?.message === 'string') {
      message = data.message;
    }
  } catch {
    message = response.statusText || message;
  }

  const rateLimitRemaining = Number(response.headers.get('x-ratelimit-remaining'));
  const rateLimitReset = Number(response.headers.get('x-ratelimit-reset'));

  return {
    message,
    status: response.status,
    rateLimitRemaining: Number.isNaN(rateLimitRemaining) ? undefined : rateLimitRemaining,
    rateLimitReset: Number.isNaN(rateLimitReset) ? undefined : rateLimitReset,
  };
};

async function request<T>(path: string, token?: string): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, {
    headers: buildHeaders(token),
  });

  if (!response.ok) {
    throw await toApiError(response);
  }

  return response.json() as Promise<T>;
}

export const fetchUser = (username: string, token?: string) =>
  request<GitHubUser>(`/users/${encodeURIComponent(username)}`, token);

export const fetchUserRepos = (username: string, token?: string) =>
  request<GitHubRepo[]>(`/users/${encodeURIComponent(username)}/repos?per_page=100`, token);
