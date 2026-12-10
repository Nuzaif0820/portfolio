import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { profile } from '../data/profile';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [senderSubject, setSenderSubject] = useState('');
  const [senderMessage, setSenderMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleComposeSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(
      senderSubject.trim() || `Portfolio Inquiry from ${senderName.trim() || 'Recruiter'}`
    );
    const body = encodeURIComponent(
      `${senderMessage.trim()}\n\n— ${senderName.trim() || 'Sent via portfolio'}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="no-print py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="07 // Contact"
          title="Let’s build something meaningful"
          description="Open to AI/ML, Python development, and software engineering roles or internships. Reach out directly via email, phone, LinkedIn, or GitHub."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="space-y-4 lg:col-span-6"
          >
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-[#0b1324]/85 p-4">
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400">Email</p>
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-sm font-semibold text-white transition hover:text-blue-300"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:border-blue-500/50 hover:text-white"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
            </div>

            <a
              href={`tel:${profile.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-3.5 rounded-2xl border border-slate-800 bg-[#0b1324]/85 p-4 transition hover:border-blue-500/40"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-400">Phone</p>
                <p className="text-sm font-semibold text-white">{profile.phone}</p>
              </div>
            </a>

            <div className="flex items-center gap-3.5 rounded-2xl border border-slate-800 bg-[#0b1324]/85 p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-slate-400">Location</p>
                <p className="text-sm font-semibold text-white">
                  {profile.location}, India
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-[#0b1324]/85 p-4 transition hover:border-blue-500/40"
              >
                <Github className="h-5 w-5 shrink-0 text-blue-400" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">GitHub</p>
                  <p className="truncate text-sm font-semibold text-white">
                    Nuzaif0820
                  </p>
                </div>
              </a>

              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-[#0b1324]/85 p-4 transition hover:border-blue-500/40"
              >
                <Linkedin className="h-5 w-5 shrink-0 text-blue-400" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">LinkedIn</p>
                  <p className="truncate text-sm font-semibold text-white">
                    Mohammed Nuzaif
                  </p>
                </div>
              </a>
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleComposeSubmit}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="rounded-2xl border border-slate-800 bg-[#0b1324]/85 p-6 lg:col-span-6"
          >
            <h3 className="font-display text-lg font-bold text-white">
              Quick Email Draft
            </h3>
            <p className="mt-1 text-xs text-slate-400 sm:text-sm">
              Prepares a pre-filled email in your default mail client directly to{' '}
              <span className="text-slate-200">{profile.email}</span>.
            </p>

            <div className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder="Recruiter or Engineering Lead"
                  className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={senderSubject}
                  onChange={(e) => setSenderSubject(e.target.value)}
                  placeholder="AI/ML Engineering Opportunity"
                  className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block text-xs font-medium text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={senderMessage}
                  onChange={(e) => setSenderMessage(e.target.value)}
                  placeholder="Hi Nuzaif, we'd love to discuss..."
                  className="w-full rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                Open Email Draft
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
