import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
} from 'lucide-react';
import { profile } from '../data/profile';

export default function Hero({ onOpenResume }) {
  return (
    <section
      id="home"
      className="no-print relative overflow-hidden border-b border-slate-800/70 bg-grid-pattern"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 h-96 w-[44rem] -translate-x-1/2 rounded-full bg-blue-600/12 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7"
          >
            <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1.5 text-xs font-medium text-blue-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>{profile.availability}</span>
            </div>

            <h1 className="font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {profile.name}
            </h1>

            <p className="mt-3 font-mono text-sm font-medium tracking-wide text-blue-400 sm:text-base">
              {profile.role}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {profile.tagline}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-blue-400" aria-hidden="true" />
                {profile.location}
              </span>
              <span className="hidden text-slate-700 sm:inline">•</span>
              <span>B.Tech AI &amp; ML (Class of 2027)</span>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
              >
                View Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-blue-500/60 hover:bg-slate-800"
              >
                <Download className="h-4 w-4 text-blue-400" aria-hidden="true" />
                Download Resume
              </button>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-transparent px-4 py-3 text-sm font-medium text-slate-300 transition hover:border-slate-700 hover:bg-slate-900/60 hover:text-white"
              >
                Contact Me
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/60 px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-slate-700 hover:text-white"
              >
                <Github className="h-4 w-4 text-blue-400" aria-hidden="true" />
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/60 px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-slate-700 hover:text-white"
              >
                <Linkedin className="h-4 w-4 text-blue-400" aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/60 px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-slate-700 hover:text-white"
              >
                <Mail className="h-4 w-4 text-blue-400" aria-hidden="true" />
                {profile.email}
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-slate-800 bg-[#0b1324]/90 p-5 shadow-2xl shadow-black/40 backdrop-blur">
              <div className="mb-4 flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-blue-400" aria-hidden="true" />
                  <span className="font-mono text-xs font-medium text-slate-300">
                    engineer_profile.json
                  </span>
                </div>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-blue-500/80" />
                </div>
              </div>

              <div className="space-y-3 font-mono text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                <div>
                  <span className="text-slate-500">focus:</span>{' '}
                  <span className="text-blue-300">
                    ["Computer Vision", "RAG Systems", "Network Anomaly ML"]
                  </span>
                </div>
                <div>
                  <span className="text-slate-500">flagship:</span>{' '}
                  <span className="text-emerald-300">"NETRIX (YOLO + ByteTrack)"</span>
                </div>
                <div>
                  <span className="text-slate-500">rag_benchmark:</span>{' '}
                  <span className="text-slate-200">
                    "DocuMind AI — 100% Top-1 retrieval (24.98 ms)"
                  </span>
                </div>
                <div>
                  <span className="text-slate-500">internship:</span>{' '}
                  <span className="text-slate-200">
                    "MAHE-ISAC Manipal — 361,685 IoT packet records"
                  </span>
                </div>
                <div>
                  <span className="text-slate-500">leadership:</span>{' '}
                  <span className="text-slate-200">
                    "President, Rotaract Club of SUIET"
                  </span>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-800 pt-4">
                <div className="rounded-xl border border-slate-800/80 bg-slate-900/60 p-3">
                  <p className="font-display text-lg font-bold text-white">33 / 33</p>
                  <p className="text-xs text-slate-400">NETRIX tests passing</p>
                </div>
                <div className="rounded-xl border border-slate-800/80 bg-slate-900/60 p-3">
                  <p className="font-display text-lg font-bold text-white">361k+</p>
                  <p className="text-xs text-slate-400">IoT packets modeled</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
