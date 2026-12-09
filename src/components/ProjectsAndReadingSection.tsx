import React, { useState } from 'react';
import {
  BookMarked,
  Check,
  Copy,
  ExternalLink,
  GraduationCap,
  HeartHandshake,
  Mail,
  Rocket,
  Sparkles,
} from 'lucide-react';
import { LEARNING_AND_BOOKS, ONGOING_PROJECT, PROFILE } from '../data/profileData';

type ShelfFilter = 'all' | 'active' | 'reference';

export const ProjectsSection: React.FC = () => {
  const [selectedExamIdx, setSelectedExamIdx] = useState(0);
  const [selectedSubjectIdx, setSelectedSubjectIdx] = useState(0);
  const [copiedJoinEmail, setCopiedJoinEmail] = useState(false);

  const activeExam = ONGOING_PROJECT.exams[selectedExamIdx];
  const activeSubject = ONGOING_PROJECT.subjects[selectedSubjectIdx];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedJoinEmail(true);
      setTimeout(() => setCopiedJoinEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section
      id="projects"
      className="py-16 sm:py-20 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] text-xs font-mono-code font-medium mb-3">
              <Rocket className="w-3.5 h-3.5" />
              Ongoing Project &amp; Open Student Mentorship
            </div>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold tracking-tight">
              {ONGOING_PROJECT.name} — Free Science Education
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[var(--text-secondary)] max-w-3xl">
              {ONGOING_PROJECT.mission}
            </p>
          </div>

          <a
            href={ONGOING_PROJECT.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--accent-teal)] text-white text-sm font-semibold shadow-sm hover:opacity-95 transition shrink-0 self-start"
          >
            Visit shivamexplains.com
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Interactive Exam & Subject Roadmap */}
          <div className="lg:col-span-7 surface-card rounded-2xl p-5 sm:p-6 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-mono-code uppercase tracking-wider text-[var(--accent-teal)] font-semibold">
                  High School → Postgraduate Exams Covered
                </span>
                <span className="text-[11px] font-mono-code text-[var(--text-muted)]">
                  Click an exam track
                </span>
              </div>

              <div className="flex flex-wrap gap-2">
                {ONGOING_PROJECT.exams.map((exam, idx) => {
                  const active = idx === selectedExamIdx;
                  return (
                    <button
                      key={exam.name}
                      type="button"
                      onClick={() => setSelectedExamIdx(idx)}
                      className={`px-3 py-1.5 rounded-xl text-xs sm:text-sm font-mono-code font-semibold border cursor-pointer transition ${
                        active
                          ? 'bg-[var(--accent-teal)] text-white border-transparent shadow-xs'
                          : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      {exam.name}
                    </button>
                  );
                })}
              </div>

              <div className="rounded-xl p-4 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[var(--text-primary)]">
                    {activeExam.name}
                  </span>
                  <span className="text-xs font-mono-code text-[var(--accent-amber)]">
                    {activeExam.level}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {activeExam.focus}
                </p>
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-[var(--border-subtle)]">
              <span className="text-xs font-mono-code uppercase tracking-wider text-[var(--text-muted)] font-semibold block">
                Subject Expansion Roadmap
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {ONGOING_PROJECT.subjects.map((subj, idx) => {
                  const active = idx === selectedSubjectIdx;
                  return (
                    <button
                      key={subj.name}
                      type="button"
                      onClick={() => setSelectedSubjectIdx(idx)}
                      className={`rounded-xl p-3 text-left border cursor-pointer transition ${
                        active
                          ? 'bg-[var(--bg-card)] border-[var(--accent-teal)] ring-1 ring-[var(--accent-teal)]/30'
                          : 'bg-[var(--bg-elevated)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <div className="text-sm font-semibold text-[var(--text-primary)]">
                        {subj.name}
                      </div>
                      <div
                        className={`text-[10.5px] font-mono-code mt-0.5 ${
                          subj.active ? 'text-[var(--accent-teal)] font-semibold' : 'text-[var(--text-muted)]'
                        }`}
                      >
                        {subj.status}
                      </div>
                    </button>
                  );
                })}
              </div>
              <p className="text-xs text-[var(--text-secondary)]">
                <strong className="text-[var(--text-primary)]">{activeSubject.name}: </strong>
                {activeSubject.note}
              </p>
            </div>
          </div>

          {/* Right: Always Available to Help Students & Join My Projects */}
          <div className="lg:col-span-5 surface-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="w-11 h-11 rounded-xl bg-[var(--accent-amber-soft)] text-[var(--accent-amber)] flex items-center justify-center">
                <HeartHandshake className="w-6 h-6" />
              </div>
              <div className="space-y-2">
                <h3 className="font-serif-display text-2xl font-semibold text-[var(--text-primary)]">
                  Always Available to Help Students &amp; Collaborators
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  Whether you are a high schooler preparing for <strong>IIT-JEE / NEET</strong>, an
                  undergraduate aiming for <strong>IIT-JAM</strong>, or a graduate targeting{' '}
                  <strong>CSIR-NET / GATE</strong>—feel free to reach out for study guidance or
                  conceptual help anytime.
                </p>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  <strong>Want to contribute?</strong> Anyone passionate about Chemistry, Physics,
                  Biology, Mathematics, or educational web tooling is welcome to join my projects!
                </p>
              </div>
            </div>

            <div className="space-y-2.5 pt-4 border-t border-[var(--border-subtle)]">
              <div className="flex flex-wrap gap-2.5">
                <a
                  href={`mailto:${PROFILE.email}?subject=Shivam%20Explains%20%2F%20Student%20Help%20or%20Project%20Collaboration`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--accent-teal)] text-white text-xs sm:text-sm font-semibold hover:opacity-95 transition"
                >
                  <Mail className="w-4 h-4" />
                  Join Project / Ask a Question
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-mono-code text-[var(--text-primary)] cursor-pointer transition"
                >
                  {copiedJoinEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      Copied {PROFILE.email}
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                      Copy {PROFILE.email}
                    </>
                  )}
                </button>
              </div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono-code text-[var(--text-muted)]">
                <GraduationCap className="w-3.5 h-3.5 text-[var(--accent-teal)]" />
                100% Free &amp; Open Access · shivamexplains.com
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export const ReadingSection: React.FC = () => {
  const [shelfFilter, setShelfFilter] = useState<ShelfFilter>('all');

  const filteredBooks = LEARNING_AND_BOOKS.filter((item) => {
    if (shelfFilter === 'active') {
      return item.status === 'Currently Learning' || item.status === 'Currently Reading';
    }
    if (shelfFilter === 'reference') {
      return item.status === 'Favorite Standard Reference';
    }
    return true;
  });

  return (
    <section id="reading" className="py-16 sm:py-20 border-t border-[var(--border-subtle)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-7">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-amber-soft)] text-[var(--accent-amber)] text-xs font-mono-code font-medium mb-3">
              <BookMarked className="w-3.5 h-3.5" />
              Currently Learning &amp; Reading Shelf
            </div>
            <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold tracking-tight">
              DeePMD-kit, Scientific Computing &amp; MD Classics
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
              Tools and foundational books shaping how I bridge molecular simulation physics,
              numerical algorithms, and machine-learning interatomic potentials.
            </p>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] self-start">
            {(
              [
                { id: 'all', label: 'All (4)' },
                { id: 'active', label: 'Learning & Reading' },
                { id: 'reference', label: 'Standard MD Books' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setShelfFilter(opt.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer transition ${
                  shelfFilter === opt.id
                    ? 'bg-[var(--bg-card)] text-[var(--text-primary)] shadow-xs'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredBooks.map((item) => {
            const isActiveLearning =
              item.status === 'Currently Learning' || item.status === 'Currently Reading';
            return (
              <article
                key={item.id}
                className="surface-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono-code font-semibold ${
                        isActiveLearning
                          ? 'bg-[var(--accent-teal-soft)] text-[var(--accent-teal)]'
                          : 'bg-[var(--accent-amber-soft)] text-[var(--accent-amber)]'
                      }`}
                    >
                      <Sparkles className="w-3 h-3" />
                      {item.status}
                    </span>
                    <span className="text-[11px] font-mono-code text-[var(--text-muted)]">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="font-serif-display text-xl font-semibold text-[var(--text-primary)] leading-snug">
                    {item.title}
                  </h3>
                  <div className="text-xs font-medium text-[var(--accent-teal)]">{item.subtitle}</div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--border-subtle)]">
                  {item.topics.map((topic) => (
                    <span
                      key={topic}
                      className="px-2.5 py-0.5 rounded-md bg-[var(--bg-secondary)] text-[var(--text-secondary)] font-mono-code text-[11px]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
