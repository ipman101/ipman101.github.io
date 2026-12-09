import React, { useEffect, useState } from 'react';
import {
  Brain,
  Camera,
  ChevronLeft,
  ChevronRight,
  Dumbbell,
  ExternalLink,
  Heart,
  MapPin,
  Maximize2,
  Music,
  X,
} from 'lucide-react';
import { PHOTOS, PROFILE } from '../data/profileData';

export const PhotoGallerySection: React.FC = () => {
  const [slideIdx, setSlideIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activePhoto = PHOTOS[slideIdx] ?? PHOTOS[0];

  const prevSlide = () => setSlideIdx((i) => (i - 1 + PHOTOS.length) % PHOTOS.length);
  const nextSlide = () => setSlideIdx((i) => (i + 1) % PHOTOS.length);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') setSlideIdx((i) => (i + 1) % PHOTOS.length);
      if (e.key === 'ArrowLeft') setSlideIdx((i) => (i - 1 + PHOTOS.length) % PHOTOS.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen]);

  return (
    <section id="gallery" className="py-16 sm:py-20 border-t border-[var(--border-subtle)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] text-xs font-mono-code font-medium mb-3">
            <Camera className="w-3.5 h-3.5" />
            Life Beyond the Lab · Family, Music &amp; Strength
          </div>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold tracking-tight">
            Personal Life, Passions &amp; Photo Reel
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
            Who I am outside computational chemistry—family, music, heavy lifts, and memories captured
            along the journey.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: One-by-One Sliding Photo Carousel */}
          <div className="lg:col-span-6 surface-card rounded-2xl overflow-hidden flex flex-col">
            <div className="px-4 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] flex items-center justify-between gap-2">
              <span className="font-mono-code text-xs text-[var(--accent-teal)] font-semibold">
                {activePhoto.contextTag} · Photo {slideIdx + 1} / {PHOTOS.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs text-[var(--text-secondary)] cursor-pointer transition"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                Expand
              </button>
            </div>

            {/* Slide viewport (object-contain so no image is ever cropped) */}
            <div className="relative h-[380px] sm:h-[420px] w-full bg-slate-950 flex items-center justify-center overflow-hidden">
              <img
                key={activePhoto.id}
                src={activePhoto.src}
                alt={activePhoto.title}
                className="w-full h-full object-contain transition-opacity duration-300"
              />

              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous slide"
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-950/75 text-white border border-white/15 hover:bg-slate-900 cursor-pointer transition"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-slate-950/75 text-white border border-white/15 hover:bg-slate-900 cursor-pointer transition"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Caption + Slide Dots / Thumbnail Strip */}
            <div className="p-4 sm:p-5 bg-[var(--bg-elevated)] border-t border-[var(--border-subtle)] space-y-3 flex-1 flex flex-col justify-between">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-semibold text-[var(--text-primary)]">
                    {activePhoto.title}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-[11px] font-mono-code text-[var(--text-muted)]">
                    <MapPin className="w-3 h-3 text-[var(--accent-teal)]" />
                    {activePhoto.location}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {activePhoto.caption}
                </p>
              </div>

              <div className="flex items-center justify-between gap-3 pt-2 border-t border-[var(--border-subtle)]">
                <div className="flex items-center gap-2">
                  {PHOTOS.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      aria-label={`View photo ${idx + 1}: ${p.title}`}
                      className={`h-2.5 rounded-full transition-all cursor-pointer ${
                        idx === slideIdx
                          ? 'w-8 bg-[var(--accent-teal)]'
                          : 'w-2.5 bg-[var(--border-strong)] hover:bg-[var(--text-muted)]'
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center gap-1.5">
                  {PHOTOS.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      className={`w-10 h-10 rounded-lg overflow-hidden border transition cursor-pointer ${
                        idx === slideIdx
                          ? 'border-[var(--accent-teal)] ring-2 ring-[var(--accent-teal)]/35'
                          : 'border-[var(--border-subtle)] opacity-65 hover:opacity-100'
                      }`}
                      title={p.title}
                    >
                      <img src={p.src} alt={p.title} className="w-full h-full object-cover object-top" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Family, Personality, Music & Gym PRs */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            {/* Family & Mindset */}
            <div className="surface-card rounded-2xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-500/12 text-rose-400 text-xs font-mono-code font-medium">
                  <Heart className="w-3.5 h-3.5" />
                  Family &amp; Life
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] text-xs font-mono-code">
                  <Brain className="w-3.5 h-3.5" />
                  {PROFILE.personalLife.personality}
                </span>
              </div>

              <p className="text-sm sm:text-base text-[var(--text-primary)] leading-relaxed">
                {PROFILE.personalLife.family.note}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={PROFILE.personalLife.family.wifeInstagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-rose-400/50 text-xs font-mono-code text-[var(--text-primary)] transition"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 text-rose-400" aria-hidden="true">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  <span>Priya: {PROFILE.personalLife.family.wifeInstagramHandle}</span>
                  <ExternalLink className="w-3 h-3 text-[var(--text-muted)]" />
                </a>
                <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-mono-code text-[var(--text-secondary)]">
                  Son: <strong className="text-[var(--text-primary)]">{PROFILE.personalLife.family.son}</strong>
                </span>
              </div>
            </div>

            {/* Music & Instruments */}
            <div className="surface-card rounded-2xl p-5 space-y-3">
              <div className="flex items-center gap-2">
                <Music className="w-4 h-4 text-[var(--accent-amber)]" />
                <h3 className="text-base font-semibold text-[var(--text-primary)]">
                  Music &amp; Creative Expression
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                Music keeps me grounded outside research—I love playing guitar, singing, and
                playing the flute.
              </p>
              <div className="flex flex-wrap gap-2">
                {PROFILE.personalLife.music.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-xl bg-[var(--accent-amber-soft)] text-[var(--accent-amber)] border border-[var(--accent-amber)]/25 text-xs font-semibold"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            {/* Gym & Strength PRs */}
            <div className="surface-card rounded-2xl p-5 space-y-4 flex-1 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Dumbbell className="w-4 h-4 text-[var(--accent-teal)]" />
                  <h3 className="text-base font-semibold text-[var(--text-primary)]">
                    Gym &amp; Strength Personal Records
                  </h3>
                </div>
                <span className="font-mono-code text-xs text-[var(--accent-teal)] font-semibold">
                  SBD Total: 385 kg
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {PROFILE.personalLife.gymPRs.map((pr) => (
                  <div
                    key={pr.lift}
                    className="rounded-xl p-3.5 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-center space-y-1"
                  >
                    <div className="font-serif-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                      {pr.weight}
                    </div>
                    <div className="text-[11px] font-mono-code uppercase tracking-wider text-[var(--accent-teal)]">
                      {pr.lift}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-4xl w-full bg-[var(--bg-card)] rounded-2xl overflow-hidden border border-[var(--border-strong)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--border-subtle)]">
              <div>
                <span className="font-mono-code text-xs text-[var(--accent-teal)]">
                  {activePhoto.contextTag} · {slideIdx + 1} / {PHOTOS.length}
                </span>
                <h3 className="text-base font-semibold text-[var(--text-primary)]">
                  {activePhoto.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="p-1.5 rounded-lg hover:bg-[var(--bg-secondary)] text-[var(--text-primary)] cursor-pointer"
                aria-label="Close photo lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-slate-950 flex items-center justify-center max-h-[70vh]">
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                className="max-h-[70vh] w-auto object-contain"
              />
              <button
                type="button"
                onClick={prevSlide}
                className="absolute left-3 p-2 rounded-full bg-slate-950/75 text-white hover:bg-slate-900 cursor-pointer"
                aria-label="Previous photo"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                className="absolute right-3 p-2 rounded-full bg-slate-950/75 text-white hover:bg-slate-900 cursor-pointer"
                aria-label="Next photo"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="px-5 py-3.5 text-sm text-[var(--text-secondary)] flex flex-wrap items-center justify-between gap-2">
              <span>{activePhoto.caption}</span>
              <span className="font-mono-code text-xs text-[var(--text-muted)] inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[var(--accent-teal)]" />
                {activePhoto.location}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
