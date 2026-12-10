import { motion } from 'framer-motion';
import { Award, Briefcase, Users } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import {
  internships,
  leadership,
  leadershipInitiative,
} from '../data/experience';

export default function Experience() {
  return (
    <section
      id="experience"
      className="no-print border-b border-slate-800/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="05 // Experience & Leadership"
          title="Internships & Rotaract leadership"
          description="Applied machine learning and cybersecurity engineering experience alongside progressive community and professional-service leadership."
        />

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
              <Briefcase className="h-4 w-4 text-blue-400" aria-hidden="true" />
              <span>Industry Internships</span>
            </div>

            {internships.map((item, idx) => (
              <motion.article
                key={item.role}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="rounded-2xl border border-slate-800 bg-[#0b1324]/85 p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {item.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-medium text-blue-300">
                      {item.organization}
                      {item.location ? ` • ${item.location}` : ''}
                    </p>
                  </div>
                  <span className="rounded-full border border-slate-700 bg-slate-900 px-3 py-1 font-mono text-xs text-slate-300">
                    {item.period}
                  </span>
                </div>

                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-slate-300">
                  {item.highlights.map((point) => (
                    <li key={point} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-slate-800 bg-slate-900/80 px-2.5 py-1 font-mono text-xs text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
              <Users className="h-4 w-4 text-blue-400" aria-hidden="true" />
              <span>Rotaract Leadership &amp; Service</span>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4 }}
              className="rounded-2xl border border-slate-800 bg-[#0b1324]/85 p-6"
            >
              <ol className="relative space-y-6 border-l border-slate-800 pl-5">
                {leadership.map((item) => (
                  <li key={item.role} className="relative">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-blue-400 bg-[#0b1324]"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-white">
                        {item.role}
                      </h3>
                      <span className="font-mono text-xs text-blue-300">
                        {item.period}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-slate-400">
                      {item.organization}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ol>

              <div className="mt-6 rounded-xl border border-blue-500/25 bg-blue-500/10 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-blue-300 uppercase">
                  <Award className="h-4 w-4" aria-hidden="true" />
                  <span>{leadershipInitiative.title}</span>
                </div>
                <p className="mt-1 text-sm text-slate-200">
                  {leadershipInitiative.description}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
