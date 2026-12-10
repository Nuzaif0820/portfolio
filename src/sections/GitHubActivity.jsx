import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ExternalLink,
  GitBranch,
  GitCommitHorizontal,
  GitFork,
  Github,
  RefreshCw,
  Star,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import {
  AUTO_REFRESH_MS,
  fetchLiveGitHubUpdates,
  getInitialGitHubState,
  isSnapshotStale,
} from '../services/github';
import { formatRelativeTime } from '../utils/githubMapper';

const languageColors = {
  Python: 'bg-blue-400',
  JavaScript: 'bg-amber-400',
  Dart: 'bg-cyan-400',
  'Jupyter Notebook': 'bg-orange-400',
  TypeScript: 'bg-sky-400',
  HTML: 'bg-rose-400',
};

export default function GitHubActivity() {
  const initial = getInitialGitHubState();
  const [snapshot, setSnapshot] = useState(initial.data);
  const [source, setSource] = useState(initial.source);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [autoSync, setAutoSync] = useState(true);

  const syncFromGitHub = useCallback(async ({ force = false, signal } = {}) => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const result = await fetchLiveGitHubUpdates({ force, signal });
      setSnapshot(result.data);
      setSource(result.source);
    } catch (err) {
      if (err.name === 'AbortError') return;
      setErrorMsg(
        err.status === 403 || err.status === 429
          ? 'GitHub API rate limit reached; showing last synced snapshot.'
          : 'Unable to reach GitHub right now; showing last synced snapshot.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    if (isSnapshotStale(snapshot)) {
      syncFromGitHub({ force: false, signal: controller.signal });
    }
    return () => controller.abort();
  }, [syncFromGitHub]);

  useEffect(() => {
    if (!autoSync) return undefined;

    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        syncFromGitHub({ force: true });
      }
    }, AUTO_REFRESH_MS);

    return () => window.clearInterval(timer);
  }, [autoSync, syncFromGitHub]);

  const statusLabel =
    source === 'live'
      ? 'Live from GitHub API'
      : source === 'cache'
        ? 'Cached live sync'
        : 'Bundled snapshot';

  return (
    <section
      id="github-updates"
      className="no-print border-b border-slate-800/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="[&>div]:mb-0">
            <SectionHeading
              eyebrow="04 // Live GitHub Updates"
              title="Latest repositories & recent commits"
              description="Automatically extracts public repositories and activity from github.com/Nuzaif0820 and refreshes every 5 minutes while open."
            />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0b1324] px-3.5 py-2 text-xs text-slate-300">
              <span
                className={`h-2 w-2 rounded-full ${
                  errorMsg
                    ? 'bg-amber-400'
                    : source === 'live'
                      ? 'bg-emerald-400'
                      : 'bg-blue-400'
                }`}
              />
              <span className="font-medium text-slate-200">{statusLabel}</span>
              {snapshot.syncedAt && (
                <span className="text-slate-400">
                  • {formatRelativeTime(snapshot.syncedAt)}
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => setAutoSync((prev) => !prev)}
              aria-pressed={autoSync}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition ${
                autoSync
                  ? 'border-blue-500/40 bg-blue-500/10 text-blue-300'
                  : 'border-slate-800 bg-slate-900/70 text-slate-400 hover:text-slate-200'
              }`}
            >
              <Activity className="h-3.5 w-3.5" aria-hidden="true" />
              Auto-sync: {autoSync ? '5m' : 'Off'}
            </button>

            <button
              type="button"
              onClick={() => syncFromGitHub({ force: true })}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/90 px-3.5 py-2 text-xs font-semibold text-slate-100 transition hover:border-blue-500/60 hover:text-white disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 text-blue-400 ${loading ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              {loading ? 'Syncing…' : 'Refresh'}
            </button>
          </div>
        </div>

        {errorMsg && (
          <p
            role="status"
            className="mb-6 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-2.5 text-xs text-amber-200"
          >
            {errorMsg}
          </p>
        )}

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-7">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
                <Github className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <span>
                  Recently Pushed Repositories ({snapshot.publicRepos} public)
                </span>
              </div>
              <a
                href={snapshot.profileUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-blue-400 transition hover:text-blue-300"
              >
                View all
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {snapshot.repos.map((repo, idx) => {
                const dotColor = languageColors[repo.language] || 'bg-slate-400';
                return (
                  <motion.a
                    key={repo.id}
                    href={repo.htmlUrl}
                    target="_blank"
                    rel="noreferrer"
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.05 }}
                    transition={{ duration: 0.35, delay: idx * 0.04 }}
                    className="group flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0b1324]/85 p-5 transition hover:border-blue-500/45"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="truncate font-display text-base font-bold text-white transition group-hover:text-blue-300">
                          {repo.name}
                        </h3>
                        <ExternalLink
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-500 transition group-hover:text-blue-400"
                          aria-hidden="true"
                        />
                      </div>

                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">
                        {repo.description}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-3 text-xs text-slate-400">
                      <span className="inline-flex items-center gap-1.5 font-mono text-slate-300">
                        <span className={`h-2 w-2 rounded-full ${dotColor}`} />
                        {repo.language}
                      </span>

                      <div className="flex items-center gap-3">
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3.5 w-3.5" aria-hidden="true" />
                          {repo.stars}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GitFork className="h-3.5 w-3.5" aria-hidden="true" />
                          {repo.forks}
                        </span>
                        <span className="font-mono text-[11px] text-blue-300">
                          {formatRelativeTime(repo.pushedAt)}
                        </span>
                      </div>
                    </div>
                  </motion.a>
                );
              })}
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
              <GitBranch className="h-4 w-4 text-blue-400" aria-hidden="true" />
              <span>Recent Public Activity</span>
            </div>

            <div className="rounded-2xl border border-slate-800 bg-[#0b1324]/85 p-5">
              {snapshot.events.length === 0 ? (
                <p className="text-sm text-slate-400">
                  No recent public events returned by GitHub.
                </p>
              ) : (
                <ol className="relative space-y-4 border-l border-slate-800 pl-5">
                  {snapshot.events.map((ev) => (
                    <li key={ev.id} className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[25px] top-1 flex h-2.5 w-2.5 items-center justify-center rounded-full border-2 border-blue-400 bg-[#0b1324]"
                      />
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <a
                          href={ev.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono text-xs font-semibold text-blue-300 transition hover:text-blue-200"
                        >
                          {ev.repoName.replace(`${snapshot.username}/`, '')}
                        </a>
                        <span className="font-mono text-[11px] text-slate-500">
                          {formatRelativeTime(ev.createdAt)}
                        </span>
                      </div>
                      <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-slate-200">
                        <GitCommitHorizontal
                          className="h-3.5 w-3.5 shrink-0 text-slate-400"
                          aria-hidden="true"
                        />
                        {ev.action}
                      </p>
                      {ev.detail && (
                        <p className="mt-0.5 truncate text-xs text-slate-400">
                          {ev.detail}
                        </p>
                      )}
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
