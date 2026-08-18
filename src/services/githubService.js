const CACHE_KEY = 'github-activity-cache-v1';
const CACHE_TTL = 1000 * 60 * 15; // 15 minutes

export async function fetchGithubProfile(username) {
  if (!username) throw new Error('No GitHub username configured.');

  const cached = readCache();
  if (cached) return cached;

  const [userRes, reposRes] = await Promise.all([
    fetch(`https://api.github.com/users/${username}`),
    fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`),
  ]);

  if (userRes.status === 403 || reposRes.status === 403) {
    throw new Error('rate-limited');
  }
  if (!userRes.ok || !reposRes.ok) {
    throw new Error('GitHub data is currently unavailable.');
  }

  const user = await userRes.json();
  const repos = await reposRes.json();

  const data = {
    publicRepos: user.public_repos,
    followers: user.followers,
    profileUrl: user.html_url,
    repos: repos.map((r) => ({
      name: r.name,
      url: r.html_url,
      description: r.description,
      stars: r.stargazers_count,
      language: r.language,
      updatedAt: r.updated_at,
    })),
  };

  writeCache(data);
  return data;
}

function readCache() {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const { timestamp, data } = JSON.parse(raw);
    if (Date.now() - timestamp > CACHE_TTL) return null;
    return data;
  } catch {
    return null;
  }
}

function writeCache(data) {
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), data }));
  } catch {
    // ignore storage errors (private browsing, quota, etc.)
  }
}
