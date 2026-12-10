import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ChevronDown,
  ChevronUp,
  ExternalLink,
  Github,
  Layers,
  Target,
  TrendingUp,
  UserCheck,
} from 'lucide-react';

export default function ProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(project.featured);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className={`group flex flex-col justify-between rounded-2xl border bg-[#0b1324]/85 p-6 transition hover:border-blue-500/40 ${
        project.featured
          ? 'border-blue-500/35 shadow-xl shadow-blue-950/20 lg:col-span-2'
          : 'border-slate-800'
      }`}
    >
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
            {project.badge}
          </span>
          <span className="font-mono text-xs text-slate-400">{project.status}</span>
        </div>

        {project.image && (
          <div className="mb-5 overflow-hidden rounded-xl border border-slate-800/90 bg-[#070c18] p-2">
            <img
              src={project.image}
              alt={project.imageAlt || project.name}
              loading="lazy"
              className="mx-auto max-h-60 w-full object-contain transition duration-300 group-hover:scale-[1.01]"
            />
          </div>
        )}

        <h3 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
          {project.name}
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
          {project.oneLiner}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-slate-800 bg-slate-900/80 px-2.5 py-1 font-mono text-xs text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-5 space-y-3 border-t border-slate-800/80 pt-4 text-sm">
          <div className="flex gap-2.5">
            <Target
              className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
              aria-hidden="true"
            />
            <p className="text-slate-300">
              <span className="font-semibold text-white">Problem: </span>
              {project.problem}
            </p>
          </div>

          <div className="flex gap-2.5">
            <UserCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
              aria-hidden="true"
            />
            <p className="text-slate-300">
              <span className="font-semibold text-white">Contribution: </span>
              {project.contribution}
            </p>
          </div>

          {expanded && (
            <div className="space-y-3 pt-1">
              <div className="flex gap-2.5">
                <Layers
                  className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                  aria-hidden="true"
                />
                <p className="text-slate-300">
                  <span className="font-semibold text-white">Implementation: </span>
                  {project.implementation}
                </p>
              </div>

              <div className="flex gap-2.5">
                <TrendingUp
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                  aria-hidden="true"
                />
                <p className="text-slate-300">
                  <span className="font-semibold text-white">Measured Results: </span>
                  {project.results}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
        <div className="flex flex-wrap items-center gap-3">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/90 px-3.5 py-2 text-xs font-semibold text-slate-200 transition hover:border-blue-500/60 hover:text-white"
            >
              <Github className="h-3.5 w-3.5 text-blue-400" aria-hidden="true" />
              {project.githubUrl.endsWith('/Nuzaif0820')
                ? 'GitHub Profile'
                : 'Source Code'}
            </a>
          )}

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600/20 px-3.5 py-2 text-xs font-semibold text-blue-300 transition hover:bg-blue-600/30 hover:text-white"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Live Demo
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="inline-flex items-center gap-1 text-xs font-medium text-blue-400 transition hover:text-blue-300"
        >
          {expanded ? (
            <>
              Hide architecture &amp; results
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            </>
          ) : (
            <>
              Architecture &amp; results
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </motion.article>
  );
}
