export const GITHUB_USERNAME = 'Nuzaif0820';

export function summarizeGitHubEvent(event, username = GITHUB_USERNAME) {
  const repoName = event.repo?.name || `${username}/unknown`;
  const repoUrl = `https://github.com/${repoName}`;
  const base = {
    id: event.id,
    type: event.type,
    repoName,
    repoUrl,
    createdAt: event.created_at,
  };

  switch (event.type) {
    case 'PushEvent': {
      const commits = Array.isArray(event.payload?.commits) ? event.payload.commits : [];
      const count = event.payload?.size ?? commits.length;
      const latestMsg = commits.at(-1)?.message?.split('\n')[0] || '';
      const branch = (event.payload?.ref || '').replace('refs/heads/', '') || 'main';
      const action =
        count > 0
          ? `Pushed ${count} commit${count === 1 ? '' : 's'} to ${branch}`
          : `Pushed update to ${branch}`;
      return {
        ...base,
        action,
        detail: latestMsg || `Updated ${repoName.split('/')[1] || repoName} on ${branch}`,
      };
    }
    case 'CreateEvent': {
      const refType = event.payload?.ref_type || 'repository';
      const ref = event.payload?.ref ? ` (${event.payload.ref})` : '';
      return {
        ...base,
        action: `Created ${refType}${ref}`,
        detail: event.payload?.description || 'Initialized on GitHub',
      };
    }
    case 'PullRequestEvent':
      return {
        ...base,
        action: `${event.payload?.action || 'Updated'} pull request`,
        detail: event.payload?.pull_request?.title || '',
      };
    case 'ReleaseEvent':
      return {
        ...base,
        action: `Published release ${event.payload?.release?.tag_name || ''}`.trim(),
        detail: event.payload?.release?.name || '',
      };
    case 'IssuesEvent':
      return {
        ...base,
        action: `${event.payload?.action || 'Updated'} issue`,
        detail: event.payload?.issue?.title || '',
      };
    default:
      return {
        ...base,
        action: (event.type || 'Activity').replace(/Event$/, ''),
        detail: '',
      };
  }
}

export function normalizeGitHubRepo(repo) {
  return {
    id: repo.id,
    name: repo.name,
    fullName: repo.full_name,
    description: repo.description || 'Repository on GitHub.',
    htmlUrl: repo.html_url,
    homepage: repo.homepage || null,
    language: repo.language || 'Code',
    stars: repo.stargazers_count ?? 0,
    forks: repo.forks_count ?? 0,
    pushedAt: repo.pushed_at,
    updatedAt: repo.updated_at,
    topics: Array.isArray(repo.topics) ? repo.topics.slice(0, 4) : [],
  };
}

export function buildGitHubSnapshot({ user, reposRaw, eventsRaw, username = GITHUB_USERNAME }) {
  const repos = (Array.isArray(reposRaw) ? reposRaw : [])
    .filter((repo) => !repo.fork)
    .slice(0, 6)
    .map(normalizeGitHubRepo);

  const events = (Array.isArray(eventsRaw) ? eventsRaw : [])
    .filter((ev) => ev.type !== 'WatchEvent')
    .slice(0, 8)
    .map((ev) => summarizeGitHubEvent(ev, username));

  return {
    username: user?.login || username,
    profileUrl: user?.html_url || `https://github.com/${username}`,
    publicRepos: user?.public_repos ?? repos.length,
    followers: user?.followers ?? 0,
    syncedAt: new Date().toISOString(),
    repos,
    events,
  };
}

export function formatRelativeTime(isoString) {
  if (!isoString) return 'Recently';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return 'Recently';

  const diffSeconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (diffSeconds < 60) return 'Just now';

  const diffMinutes = Math.floor(diffSeconds / 60);
  if (diffMinutes < 60) return `${diffMinutes}m ago`;

  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours}h ago`;

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 30) return `${diffDays}d ago`;

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
