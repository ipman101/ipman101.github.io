import React, { useState } from 'react';
import {
  Award,
  Compass,
  Cpu,
  ExternalLink,
  GraduationCap,
} from 'lucide-react';
import { EDUCATION, PROFILE, SKILL_GROUPS } from '../data/profileData';

export const ToolkitSection: React.FC = () => {
  const [activeGroupId, setActiveGroupId] = useState(SKILL_GROUPS[0].id);
  const activeGroup = SKILL_GROUPS.find((g) => g.id === activeGroupId) ?? SKILL_GROUPS[0];

  return (
    <section id="toolkit" className="py-14 sm:py-16 border-t border-[var(--border-subtle)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Skills Matrix */}
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] text-xs font-mono-code font-medium mb-3">
            <Cpu className="w-3.5 h-3.5" />
            Technical Skills &amp; Simulation Stack
          </div>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold tracking-tight">
            Skills &amp; Education
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
            Computational software expertise, academic degrees, fellowships, and career direction.
          </p>

          <div className="mt-6 surface-card rounded-2xl p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap gap-2 border-b border-[var(--border-subtle)] pb-4">
              {SKILL_GROUPS.map((grp) => {
                const active = grp.id === activeGroup.id;
                return (
                  <button
                    key={grp.id}
                    type="button"
                    onClick={() => setActiveGroupId(grp.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border cursor-pointer transition ${
                      active
                        ? 'bg-[var(--accent-teal)] text-white border-transparent'
                        : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    {grp.label}
                  </button>
                );
              })}
            </div>

            <div>
              <p className="text-xs font-mono-code text-[var(--text-muted)] mb-4">
                {activeGroup.tagline}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {activeGroup.tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="rounded-xl p-4 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-[var(--text-primary)]">
                        {tool.name}
                      </h3>
                      <span className="text-[10.5px] font-mono-code px-2 py-0.5 rounded bg-[var(--bg-secondary)] text-[var(--accent-teal)]">
                        {tool.role}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      {tool.usageNote}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Education Timeline & What I Want To Be */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
              <GraduationCap className="w-5 h-5 text-[var(--accent-teal)]" />
              <h3 className="font-serif-display text-2xl font-semibold">
                Education &amp; Academic Honors
              </h3>
            </div>

            <div className="relative pl-6 space-y-5 before:content-[''] before:absolute before:left-[7px] before:top-2 before:bottom-2 before:w-px before:bg-[var(--border-strong)]">
              {EDUCATION.map((ed) => (
                <div key={ed.degree} className="relative surface-card rounded-xl p-4">
                  <span className="w-3.5 h-3.5 rounded-full bg-[var(--accent-teal)] border-2 border-[var(--bg-primary)] absolute -left-[23px] top-5" />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-code text-xs font-semibold text-[var(--accent-teal)]">
                      {ed.period}
                    </span>
                    <span className="text-xs text-[var(--text-muted)]">{ed.location}</span>
                  </div>
                  <h4 className="text-base font-semibold text-[var(--text-primary)] mt-1">
                    {ed.degree}
                  </h4>
                  <div className="text-sm font-medium text-[var(--text-secondary)]">
                    {ed.institution}
                  </div>
                  <p className="text-xs text-[var(--text-muted)] mt-1.5 leading-relaxed">
                    {ed.details}
                  </p>
                  {ed.highlight && (
                    <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[var(--accent-amber-soft)] text-[var(--accent-amber)] text-xs font-medium">
                      <Award className="w-3.5 h-3.5" />
                      {ed.highlight}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="surface-card rounded-2xl p-5 space-y-3 border-[var(--accent-teal)]/35">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono-code uppercase tracking-wider text-[var(--accent-teal)] font-semibold">
                <Compass className="w-3.5 h-3.5" />
                Career Aspiration
              </div>
              <h3 className="font-serif-display text-xl font-semibold text-[var(--text-primary)]">
                {PROFILE.careerGoal.heading}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {PROFILE.careerGoal.summary}
              </p>
              <div className="rounded-xl p-3 bg-[var(--accent-teal-soft)] border border-[var(--accent-teal)]/25 text-xs sm:text-sm text-[var(--text-primary)] font-medium">
                {PROFILE.careerGoal.dreamJob}
              </div>
            </div>

            <div className="surface-card rounded-2xl p-5 space-y-3">
              <span className="text-[11px] font-mono-code uppercase tracking-wider text-[var(--accent-amber)]">
                Verified Credential
              </span>
              <h3 className="text-lg font-semibold">Google IT Automation with Python</h3>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                Completed Python scripting, Git workflow management, configuration automation, and
                Linux troubleshooting certification to complement scientific simulation workflows.
              </p>
              <a
                href={PROFILE.courseraUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--accent-teal)] text-white text-xs font-semibold hover:opacity-90 transition"
              >
                Verify Coursera Certificate
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
