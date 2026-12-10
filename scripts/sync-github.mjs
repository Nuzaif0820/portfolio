import { writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { GITHUB_USERNAME, buildGitHubSnapshot } from '../src/utils/githubMapper.js';

const USERNAME = process.env.GITHUB_USERNAME || GITHUB_USERNAME;
const __dirname = dirname(fileURLToPath(import.meta.url));
const OUTPUT_PATH = resolve(__dirname, '..', 'src', 'data', 'githubSnapshot.json');

const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': `${USERNAME}-portfolio-sync`,
  ...(process.env.GITHUB_TOKEN
    ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
    : {}),
};

async function fetchJson(url) {
  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`GitHub API ${res.status} for ${url}`);
  }
  return res.json();
}

async function main() {
  const [user, reposRaw, eventsRaw] = await Promise.all([
    fetchJson(`https://api.github.com/users/${USERNAME}`),
    fetchJson(
      `https://api.github.com/users/${USERNAME}/repos?sort=pushed&direction=desc&per_page=8`
    ),
    fetchJson(`https://api.github.com/users/${USERNAME}/events/public?per_page=15`),
  ]);

  const snapshot = buildGitHubSnapshot({ user, reposRaw, eventsRaw, username: USERNAME });
  writeFileSync(OUTPUT_PATH, `${JSON.stringify(snapshot, null, 2)}\n`, 'utf8');
  console.log(
    `Synced ${snapshot.repos.length} repos and ${snapshot.events.length} events to ${OUTPUT_PATH}`
  );
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
