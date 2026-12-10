import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import { profile } from '../data/profile';
import {
  certifications,
  education,
  internships,
  leadership,
  leadershipInitiative,
} from '../data/experience';

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm sm:p-6 print:static print:block print:overflow-visible print:bg-white print:p-0"
    >
      <div className="print-only-resume relative my-4 w-full max-w-4xl rounded-2xl border border-slate-700 bg-white text-slate-900 shadow-2xl print:my-0 print:max-w-none print:rounded-none print:border-0 print:shadow-none">
        <div className="no-print sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 rounded-t-2xl border-b border-slate-200 bg-slate-50 px-5 py-3.5">
          <div>
            <h2
              id="resume-modal-title"
              className="font-display text-sm font-bold text-slate-900 sm:text-base"
            >
              Mohammed Nuzaif — Resume
            </h2>
            <p className="text-xs text-slate-600">
              Use Print / Save as PDF to export a clean A4 copy.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white p-2 text-slate-700 transition hover:bg-slate-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="space-y-5 p-6 text-xs leading-relaxed sm:p-8 sm:text-[13px]">
          <header className="border-b-2 border-slate-900 pb-3 text-center">
            <h3 className="font-display text-2xl font-extrabold tracking-tight text-slate-950 uppercase">
              {profile.name}
            </h3>
            <p className="mt-1 font-semibold text-blue-800 uppercase">
              {profile.role}
            </p>
            <p className="mt-1 text-slate-700">
              {profile.location} | {profile.phone} | {profile.email}
            </p>
            <p className="text-slate-700">
              {profile.linkedinHandle} | {profile.githubHandle}
            </p>
          </header>

          <section>
            <h4 className="border-b border-slate-300 pb-1 font-display text-xs font-bold tracking-wider text-slate-900 uppercase">
              Professional Summary
            </h4>
            <p className="mt-1.5 text-slate-800">{profile.summary}</p>
          </section>

          <section>
            <h4 className="border-b border-slate-300 pb-1 font-display text-xs font-bold tracking-wider text-slate-900 uppercase">
              Technical Skills
            </h4>
            <ul className="mt-1.5 space-y-1 text-slate-800">
              <li>
                <strong>Programming:</strong> Python, Java, C
              </li>
              <li>
                <strong>Machine Learning:</strong> Classification, Regression, Anomaly Detection,
                NLP (TF-IDF), Scikit-learn, TensorFlow, Keras
              </li>
              <li>
                <strong>Generative AI:</strong> RAG, LangChain, FAISS, Sentence Transformers
              </li>
              <li>
                <strong>Data &amp; Tools:</strong> NumPy, Pandas, Matplotlib, Streamlit, Scapy,
                MySQL, Git, GitHub
              </li>
            </ul>
          </section>

          <section>
            <h4 className="border-b border-slate-300 pb-1 font-display text-xs font-bold tracking-wider text-slate-900 uppercase">
              Experience
            </h4>
            <div className="mt-2 space-y-3">
              {internships.map((item) => (
                <div key={item.role}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-bold text-slate-900">
                      {item.role} | {item.organization}
                      {item.location !== 'Remote' ? `, ${item.location}` : ''}
                    </p>
                    <span className="font-medium text-slate-600">{item.period}</span>
                  </div>
                  <ul className="mt-1 list-disc space-y-0.5 pl-5 text-slate-800">
                    {item.highlights.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h4 className="border-b border-slate-300 pb-1 font-display text-xs font-bold tracking-wider text-slate-900 uppercase">
              Selected Projects
            </h4>
            <div className="mt-2 space-y-2 text-slate-800">
              <div>
                <p className="font-bold text-slate-900">
                  NETRIX — Intelligent Video Analytics &amp; Object Tracking | Python, YOLO,
                  OpenCV, ByteTrack, Streamlit, SQLite
                </p>
                <p>
                  Built modular detection, multi-object tracking, zone/line analytics, and SQLite
                  event persistence (33/33 automated tests passing).
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-900">
                  DocuMind AI — PDF Question-Answering Assistant | Python, LangChain, FAISS,
                  Sentence Transformers, Groq, Streamlit
                </p>
                <p>
                  Built a multi-PDF RAG assistant with page-level source citations and
                  citation-checking logic (100% Top-1 benchmark retrieval accuracy).
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-900">
                  PRISM (Inkuitive) — Multimodal Personality Assessment | Final-year project |
                  Team of four
                </p>
                <p>
                  Developing a voice-analysis module using Whisper, BERT, and librosa for a
                  Flutter-based application.
                </p>
              </div>
              <div>
                <p className="font-bold text-slate-900">
                  N Mart — Billing &amp; Inventory System | React, Node.js, Supabase, Capacitor
                </p>
                <p>
                  Developing a billing and inventory management application for wholesale and retail
                  operations with a mobile-oriented delivery layer.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h4 className="border-b border-slate-300 pb-1 font-display text-xs font-bold tracking-wider text-slate-900 uppercase">
              Education
            </h4>
            <div className="mt-1.5 space-y-1.5 text-slate-800">
              {education.map((edu) => (
                <div
                  key={edu.degree}
                  className="flex flex-wrap items-baseline justify-between gap-2"
                >
                  <span>
                    <strong>{edu.degree}</strong> | {edu.institution}
                  </span>
                  <span className="text-slate-600">{edu.period}</span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h4 className="border-b border-slate-300 pb-1 font-display text-xs font-bold tracking-wider text-slate-900 uppercase">
              Certifications
            </h4>
            <ul className="mt-1.5 list-disc space-y-0.5 pl-5 text-slate-800">
              {certifications.map((cert) => (
                <li key={cert.title}>
                  <strong>{cert.title}</strong> — {cert.issuer}
                  {cert.date ? ` | ${cert.date}` : ''}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h4 className="border-b border-slate-300 pb-1 font-display text-xs font-bold tracking-wider text-slate-900 uppercase">
              Leadership &amp; Service
            </h4>
            <ul className="mt-1.5 space-y-1 text-slate-800">
              {leadership.map((item) => (
                <li key={item.role}>
                  <strong>{item.role}:</strong> {item.organization} | {item.period}
                </li>
              ))}
              <li>
                <strong>Initiative:</strong> {leadershipInitiative.description}
              </li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
