import bundledSnapshot from '../data/githubSnapshot.json';
import { GITHUB_USERNAME, buildGitHubSnapshot } from '../utils/githubMapper';

const CACHE_KEY = 'nuzaif_portfolio_github_cache_v1';
export const AUTO_REFRESH_MS = 5 * 60 * 1000;

function readCachedSnapshot() {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.repos)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCachedSnapshot(snapshot) {
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(snapshot));
  } catch {
    // Ignore storage quota / private mode errors.
  }
}

export function getInitialGitHubState() {
  const cached = readCachedSnapshot();
  if (cached) {
    return { data: cached, source: 'cache' };
  }
  return { data: bundledSnapshot, source: 'snapshot' };
}

export function isSnapshotStale(snapshot, maxAgeMs = AUTO_REFRESH_MS) {
  if (!snapshot?.syncedAt) return true;
  const syncedMs = new Date(snapshot.syncedAt).getTime();
  if (Number.isNaN(syncedMs)) return true;
  return Date.now() - syncedMs >= maxAgeMs;
}

async function fetchJson(url, signal) {
  const response = await fetch(url, {
    headers: { Accept: 'application/vnd.github+json' },
    signal,
  });
  if (!response.ok) {
    const error = new Error(`GitHub API returned ${response.status}`);
    error.status = response.status;
    throw error;
  }
  return response.json();
}

export async function fetchLiveGitHubUpdates({ force = false, signal } = {}) {
  const cached = readCachedSnapshot();
  if (!force && cached && !isSnapshotStale(cached)) {
    return { data: cached, source: 'cache' };
  }

  const [user, reposRaw, eventsRaw] = await Promise.all([
    fetchJson(`https://api.github.com/users/${GITHUB_USERNAME}`, signal),
    fetchJson(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=pushed&direction=desc&per_page=8`,
      signal
    ),
    fetchJson(
      `https://api.github.com/users/${GITHUB_USERNAME}/events/public?per_page=15`,
      signal
    ),
  ]);

  const snapshot = buildGitHubSnapshot({
    user,
    reposRaw,
    eventsRaw,
    username: GITHUB_USERNAME,
  });

  writeCachedSnapshot(snapshot);
  return { data: snapshot, source: 'live' };
}
