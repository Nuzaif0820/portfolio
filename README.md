# Mohammed Nuzaif — Portfolio Website

Personal portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Features

- **Live GitHub Sync (`04 // Live GitHub Updates`)**: Fetches latest public repositories and recent activity from `github.com/Nuzaif0820` via the GitHub REST API, caches results in `localStorage`, auto-refreshes every 5 minutes while the page is visible, and falls back to `src/data/githubSnapshot.json`.
- **Scheduled Snapshot Workflow**: `.github/workflows/sync-github.yml` runs every 6 hours to refresh `src/data/githubSnapshot.json` automatically on GitHub.

## Structure

- `public/images/` — Project banner & logo assets
- `scripts/sync-github.mjs` — Refreshes `src/data/githubSnapshot.json` from GitHub
- `src/services/github.js` — Client-side GitHub API fetcher & cache manager
- `src/utils/githubMapper.js` — Shared repository & event normalization helpers
- `src/data/` — Profile, skills, projects, experience, education, certifications, and GitHub snapshot data
- `src/components/` — `Navbar`, `Hero`, `ProjectCard`, `ResumeModal`, `SectionHeading`, `Footer`
- `src/sections/` — `About`, `Skills`, `Projects`, `GitHubActivity`, `Experience`, `Education`, `Contact`

## Local Development

```powershell
npm.cmd install
npm.cmd run sync:github
npm.cmd run dev
```

## Production Build

```powershell
npm.cmd run build
npm.cmd run preview
```
