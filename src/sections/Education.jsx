import { motion } from 'framer-motion';
import { BadgeCheck, GraduationCap } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { certifications, education } from '../data/experience';

export default function Education() {
  return (
    <section
      id="education"
      className="no-print border-b border-slate-800/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="06 // Education & Certifications"
          title="Academic foundation & credentials"
          description="Undergraduate engineering specialization in Artificial Intelligence & Machine Learning paired with industry-backed certifications."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
              <GraduationCap className="h-4 w-4 text-blue-400" aria-hidden="true" />
              <span>Education</span>
            </div>

            {education.map((edu, idx) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="rounded-2xl border border-slate-800 bg-[#0b1324]/85 p-5"
              >
                <span className="font-mono text-xs text-blue-300">{edu.period}</span>
                <h3 className="mt-1.5 font-display text-base font-bold text-white sm:text-lg">
                  {edu.degree}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-300">
                  {edu.institution}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
                  {edu.detail}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="space-y-4 lg:col-span-7">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-200">
              <BadgeCheck className="h-4 w-4 text-blue-400" aria-hidden="true" />
              <span>Certifications</span>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2">
              {certifications.map((cert, idx) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0b1324]/85 p-4 transition hover:border-blue-500/35"
                >
                  <div>
                    <h3 className="font-display text-sm font-bold text-white">
                      {cert.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {cert.issuer}
                    </p>
                  </div>
                  {cert.date && (
                    <span className="mt-3 inline-block font-mono text-[11px] text-blue-300">
                      {cert.date}
                    </span>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
