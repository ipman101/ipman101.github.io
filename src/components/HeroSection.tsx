import React, { useState } from 'react';
import {
  ArrowDownRight,
  Award,
  Check,
  Copy,
  ExternalLink,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/profileData';

export const HeroSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="top" className="pt-10 sm:pt-14 pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Identity & Contact */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-4">
              <div className="relative shrink-0">
                <img
                  src="./images/portrait-headshot.jpg"
                  alt="Shivam Rawat portrait"
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover object-top border-2 border-[var(--accent-teal)] shadow-md"
                />
                <span
                  className="absolute -bottom-1.5 -right-1.5 w-6 h-6 rounded-full bg-[var(--accent-teal)] text-white flex items-center justify-center border-2 border-[var(--bg-primary)]"
                  title="Ph.D. in Chemistry, IIT Roorkee"
                >
                  <GraduationCap className="w-3.5 h-3.5" />
                </span>
              </div>

              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] text-xs font-mono-code font-medium">
                  <Sparkles className="w-3 h-3" />
                  Researcher &amp; Educator
                </div>
                <h1 className="font-serif-display text-3xl sm:text-5xl font-semibold tracking-tight text-[var(--text-primary)]">
                  {PROFILE.name}
                </h1>
                <p className="text-sm font-medium text-[var(--text-secondary)]">
                  {PROFILE.headline} · {PROFILE.institution}
                </p>
              </div>
            </div>

            <p className="text-base text-[var(--text-secondary)] leading-relaxed">
              {PROFILE.subheadline}
            </p>

            {/* Direct Contact Pills */}
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--accent-teal)] text-[var(--text-primary)] font-mono-code cursor-pointer transition shadow-xs"
              >
                <Mail className="w-3.5 h-3.5 text-[var(--accent-teal)]" />
                {PROFILE.email}
                {copiedEmail ? (
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                ) : (
                  <Copy className="w-3 h-3 text-[var(--text-muted)]" />
                )}
              </button>

              <a
                href={`tel:${PROFILE.phone}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--text-secondary)] font-mono-code transition"
              >
                <Phone className="w-3.5 h-3.5 text-[var(--accent-amber)]" />
                {PROFILE.phone}
              </a>

              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                <MapPin className="w-3.5 h-3.5 text-[var(--accent-teal)]" />
                {PROFILE.location}
              </span>
            </div>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#publications"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--accent-teal)] text-white text-sm font-semibold shadow-sm hover:opacity-95 transition"
              >
                Publications &amp; Molecules
                <ArrowDownRight className="w-4 h-4" />
              </a>
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-strong)] text-[var(--text-primary)] text-sm font-medium hover:bg-[var(--bg-secondary)] transition"
              >
                Shivam Explains Project
              </a>
              <a
                href={PROFILE.courseraUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[var(--accent-teal)] hover:underline"
              >
                <Award className="w-3.5 h-3.5" />
                Google Python Cert
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Right Key Academic Metrics Grid */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3 sm:gap-4">
            {PROFILE.metrics.map((m) => (
              <div key={m.label} className="surface-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
                <div className="font-serif-display text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                  {m.value}
                </div>
                <div className="mt-2">
                  <div className="text-xs font-semibold text-[var(--accent-teal)]">{m.label}</div>
                  <div className="text-[11px] text-[var(--text-muted)] mt-0.5">{m.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
