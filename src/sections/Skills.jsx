import { motion } from 'framer-motion';
import { BrainCircuit, Code2, Layers, Sparkles } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { skillGroups } from '../data/skills';

const iconMap = {
  Code2,
  BrainCircuit,
  Sparkles,
  Layers,
};

export default function Skills() {
  return (
    <section id="skills" className="no-print border-b border-slate-800/70 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="02 // Skills"
          title="Technical stack grouped by domain"
          description="Languages, machine learning frameworks, generative AI tooling, and engineering utilities used across internships and shipped projects."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((group, idx) => {
            const Icon = iconMap[group.icon] || Code2;
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="rounded-2xl border border-slate-800 bg-[#0b1324]/85 p-6 transition hover:border-blue-500/35"
              >
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {group.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400 sm:text-sm">
                      {group.description}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-slate-800 bg-slate-900/90 px-3 py-1.5 font-mono text-xs text-slate-200 transition hover:border-blue-500/40 hover:text-blue-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
