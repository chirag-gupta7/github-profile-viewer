import type { ContributionDay } from '../types';

interface ContributionsApiResponse {
  contributions?: Array<{
    date: string;
    count: number;
    level: number;
  }>;
}

export async function fetchContributions(username: string): Promise<ContributionDay[]> {
  const url = `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Unable to fetch contribution calendar data.');
  }

  const data = (await response.json()) as ContributionsApiResponse;
  if (!data.contributions || !Array.isArray(data.contributions)) {
    return [];
  }

  return data.contributions.map((item) => ({
    date: item.date,
    count: item.count,
    level: item.level,
  }));
}
