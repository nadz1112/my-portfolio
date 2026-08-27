import { Octokit } from '@octokit/rest';
import { Project } from '@/types';

const octokit = new Octokit({
  auth: process.env.GITHUB_TOKEN, // Optional: set in .env.local for higher rate limits
});

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  topics: string[];
  updated_at: string | null;
  fork: boolean;
}

/**
 * Fetch public repositories from a GitHub user
 */
export async function fetchGitHubRepos(username: string): Promise<GitHubRepo[]> {
  try {
    const { data } = await octokit.repos.listForUser({
      username,
      type: 'owner',
      sort: 'updated',
      per_page: 100,
    });

    // Filter out forked repos
    return data.filter((repo) => !repo.fork) as GitHubRepo[];
  } catch (error) {
    console.error('Error fetching GitHub repos:', error);
    return [];
  }
}

/**
 * Map GitHub repo to Project type
 */
export function mapRepoToProject(repo: GitHubRepo): Project {
  const language = repo.language || 'Software';
  const defaultDesc = {
    vi: repo.description || `Dự án mã nguồn mở ${repo.name} phát triển với ${language}.`,
    en: repo.description || `Open-source project ${repo.name} built with ${language}.`,
    ja: repo.description || `${language}で構築されたオープンソースプロジェクト${repo.name}。`,
  };

  return {
    id: String(repo.id),
    title: repo.name
      .replace(/-/g, ' ')
      .replace(/\b\w/g, (c) => c.toUpperCase()),
    description: defaultDesc,
    tags: repo.topics && repo.topics.length > 0 ? repo.topics : (repo.language ? [repo.language] : ['Project']),
    githubUrl: repo.html_url,
    liveUrl: repo.homepage || undefined,
    featured: false,
    year: new Date(repo.updated_at || Date.now()).getFullYear(),
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    language: repo.language || undefined,
  };
}
