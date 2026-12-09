import React from 'react';
import { EDUCATION, PROFILE, PUBLICATIONS, SKILL_GROUPS } from '../data/profileData';

export const PrintCVSheet: React.FC = () => {
  return (
    <div className="hidden print-only p-6 text-slate-900 text-xs leading-relaxed">
      <div className="border-b-2 border-slate-800 pb-3 mb-4 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{PROFILE.name}</h1>
          <p className="text-sm font-medium text-slate-700">{PROFILE.headline}</p>
          <p className="text-slate-600 mt-1">
            {PROFILE.email} | {PROFILE.phone} | {PROFILE.location}
          </p>
        </div>
        <div className="text-right text-[11px] text-slate-600">
          <div>{PROFILE.institution}</div>
          <div>Thesis: {PROFILE.thesisTitle}</div>
          <div>Supervisor: {PROFILE.supervisor}</div>
        </div>
      </div>

      <section className="mb-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-teal-800 border-b border-slate-300 pb-1 mb-2">
          Professional Summary
        </h2>
        <p>{PROFILE.subheadline}</p>
      </section>

      <section className="mb-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-teal-800 border-b border-slate-300 pb-1 mb-2">
          Education &amp; Honors
        </h2>
        <ul className="space-y-1.5">
          {EDUCATION.map((ed) => (
            <li key={ed.degree}>
              <strong>
                {ed.degree} ({ed.period})
              </strong>{' '}
              — {ed.institution}, {ed.location}. {ed.details}{' '}
              {ed.highlight ? `[${ed.highlight}]` : ''}
            </li>
          ))}
          <li>
            <strong>Google IT Automation with Python</strong> — Verified Coursera Certificate (
            {PROFILE.courseraUrl})
          </li>
        </ul>
      </section>

      <section className="mb-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-teal-800 border-b border-slate-300 pb-1 mb-2">
          Technical Expertise
        </h2>
        <div className="grid grid-cols-2 gap-2">
          {SKILL_GROUPS.map((g) => (
            <div key={g.id}>
              <strong>{g.label}:</strong> {g.tools.map((t) => t.name).join('; ')}
            </div>
          ))}
        </div>
      </section>

      <section className="mb-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-teal-800 border-b border-slate-300 pb-1 mb-2">
          Publications &amp; Research Outputs
        </h2>
        <ol className="list-decimal pl-4 space-y-1.5">
          {PUBLICATIONS.map((p) => (
            <li key={p.id}>
              {p.acsCitation} {p.doi ? `DOI: ${p.doi}` : ''}
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
};
