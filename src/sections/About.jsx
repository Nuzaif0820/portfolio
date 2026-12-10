import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import { profile } from '../data/profile';

export default function About() {
  return (
    <section id="about" className="no-print border-b border-slate-800/70 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="01 // About"
          title="Engineering applied AI with measurable rigor"
          description="Grounded in computer vision, retrieval-augmented generation, and network security."
        />

        <div className="grid gap-10 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base lg:col-span-7"
          >
            {profile.aboutParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            {profile.highlights.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="rounded-2xl border border-slate-800 bg-[#0b1324]/85 p-5"
              >
                <p className="font-display text-2xl font-bold text-blue-400">
                  {item.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-white">{item.label}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
