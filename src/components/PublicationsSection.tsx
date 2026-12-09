import React, { useMemo, useState } from 'react';
import { BookOpen, Box, Check, ChevronDown, ChevronUp, Copy, ExternalLink } from 'lucide-react';
import { AMINE_MOLECULES, MoleculeModel3D, OTHER_RESEARCH_MOLECULES } from '../data/moleculesData';
import { PUBLICATIONS, Publication } from '../data/profileData';
import { ChemicalStructure2D } from './ChemicalStructure2D';
import { MolecularViewer3D } from './MolecularViewer3D';

type FilterKind = 'all' | 'DFT Mechanisms' | 'Molecular Dynamics' | 'First Author';

const ALL_MOLECULES = [...AMINE_MOLECULES, ...OTHER_RESEARCH_MOLECULES];

const PUB_MOLECULE_IDS: Record<string, string[]> = {
  'pccp-2024-3a1p': ['3a1p'],
  'jmm-2025-heap': ['heap'],
  'jml-2025-piperazine': ['piperazine'],
  'pccp-2025-hydrates': ['ch4-hydrate', 'phenylalanine', 'tryptophan'],
  'md-prep-tertiary-amines': ['dmea', '11dmap', '33dmap', 'deea'],
};

function getMoleculesForPaper(pubId: string): MoleculeModel3D[] {
  const ids = PUB_MOLECULE_IDS[pubId] ?? [];
  return ids
    .map((id) => ALL_MOLECULES.find((m) => m.id === id))
    .filter((m): m is MoleculeModel3D => Boolean(m));
}

export const PublicationsSection: React.FC = () => {
  const [filter, setFilter] = useState<FilterKind>('all');
  const [expandedId, setExpandedId] = useState<string | null>(PUBLICATIONS[0].id);
  const [selectedMolByPaper, setSelectedMolByPaper] = useState<Record<string, string>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return PUBLICATIONS.filter((pub) => {
      if (filter === 'DFT Mechanisms' && pub.category !== 'DFT Mechanisms') return false;
      if (filter === 'Molecular Dynamics' && pub.category !== 'Molecular Dynamics') return false;
      if (filter === 'First Author' && pub.role !== 'First Author') return false;
      return true;
    });
  }, [filter]);

  const handleCopy = async (id: string, text: string, kind: 'bib' | 'acs') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(`${id}-${kind}`);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Fallback ignored in restricted environments
    }
  };

  const renderRoleBadge = (role: Publication['role']) => {
    if (role === 'First Author') {
      return 'bg-[var(--accent-teal-soft)] text-[var(--accent-teal)] border-[var(--accent-teal)]/25';
    }
    if (role === 'Co-Author') {
      return 'bg-blue-500/10 text-[var(--accent-cobalt)] border-blue-500/25';
    }
    return 'bg-[var(--accent-amber-soft)] text-[var(--accent-amber)] border-[var(--accent-amber)]/25';
  };

  return (
    <section id="publications" className="py-16 sm:py-20 border-t border-[var(--border-subtle)]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--accent-amber-soft)] text-[var(--accent-amber)] text-xs font-mono-code font-medium mb-3">
            <BookOpen className="w-3.5 h-3.5" />
            Research Papers &amp; Molecules Investigated
          </div>
          <h2 className="font-serif-display text-3xl sm:text-4xl font-semibold tracking-tight">
            Publications &amp; Investigated Molecular Systems
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl">
            Each publication includes its original abstract alongside the 2D skeletal and interactive
            3D structures of the molecules investigated.
          </p>
        </div>

        {/* Category Filter Chips */}
        <div className="flex flex-wrap gap-2 mb-6">
          {(['all', 'DFT Mechanisms', 'Molecular Dynamics', 'First Author'] as const).map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium border transition cursor-pointer ${
                  active
                    ? 'bg-[var(--accent-teal)] text-white border-transparent'
                    : 'bg-[var(--bg-card)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                }`}
              >
                {f === 'all' ? `All Works (${PUBLICATIONS.length})` : f}
              </button>
            );
          })}
        </div>

        <div className="space-y-5">
          {filtered.map((pub) => {
            const isExpanded = expandedId === pub.id;
            const paperMolecules = getMoleculesForPaper(pub.id);
            const activeMolId =
              selectedMolByPaper[pub.id] ?? (paperMolecules[0]?.id || undefined);

            return (
              <article key={pub.id} className="surface-card rounded-2xl p-5 sm:p-6 transition-all">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-mono-code font-medium border ${renderRoleBadge(
                          pub.role,
                        )}`}
                      >
                        {pub.role}
                      </span>
                      <span className="font-mono-code text-[var(--text-muted)]">
                        {pub.journal} · {pub.year} ({pub.volumeIssuePages})
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-semibold text-[var(--text-primary)] leading-snug">
                      {pub.title}
                    </h3>

                    <p className="text-sm text-[var(--text-secondary)]">
                      {pub.authors} ·{' '}
                      <span className="font-mono-code text-xs text-[var(--accent-teal)]">
                        {pub.systemFormula}
                      </span>
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {pub.methods.map((m) => (
                        <span
                          key={m}
                          className="px-2 py-0.5 rounded-md bg-[var(--bg-secondary)] text-[var(--text-secondary)] font-mono-code text-[11px]"
                        >
                          {m}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap lg:flex-col items-start lg:items-end gap-2 shrink-0">
                    {pub.doiUrl && (
                      <a
                        href={pub.doiUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--accent-teal)] text-white text-xs font-medium hover:opacity-90 transition"
                      >
                        DOI: {pub.doi}
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : pub.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--accent-teal)] text-xs font-medium text-[var(--text-primary)] cursor-pointer transition"
                    >
                      <Box className="w-3.5 h-3.5 text-[var(--accent-teal)]" />
                      {isExpanded ? 'Hide 3D & Abstract' : '3D Molecules, Abstract & Cite'}
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Molecules Investigated Strip (always visible with each paper!) */}
                {paperMolecules.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-[var(--border-subtle)]">
                    <div className="text-[11px] font-mono-code uppercase tracking-wider text-[var(--text-muted)] mb-2.5">
                      Molecules Investigated ({paperMolecules.length}) — Click to inspect 3D structure
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                      {paperMolecules.map((mol) => {
                        const selected = isExpanded && activeMolId === mol.id;
                        return (
                          <button
                            key={mol.id}
                            type="button"
                            onClick={() => {
                              setExpandedId(pub.id);
                              setSelectedMolByPaper((prev) => ({ ...prev, [pub.id]: mol.id }));
                            }}
                            className={`rounded-xl p-2.5 text-left border transition cursor-pointer flex items-center gap-3 ${
                              selected
                                ? 'bg-[var(--bg-elevated)] border-[var(--accent-teal)] ring-1 ring-[var(--accent-teal)]/35'
                                : 'bg-[var(--bg-elevated)]/70 border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                            }`}
                          >
                            <div className="w-24 shrink-0">
                              <ChemicalStructure2D moleculeId={mol.id} className="w-full h-12" />
                            </div>
                            <div className="min-w-0">
                              <div className="text-xs font-semibold text-[var(--text-primary)] truncate">
                                {mol.shortTitle}
                              </div>
                              <div className="text-[10.5px] text-[var(--text-muted)] truncate">
                                {mol.amineClass}
                              </div>
                              <div className="text-[10.5px] font-mono-code text-[var(--accent-teal)] truncate">
                                {mol.formula}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Expanded: Interactive 3D Structure (first) + Verbatim Original Abstract & Citations */}
                {isExpanded && (
                  <div className="mt-5 pt-5 border-t border-[var(--border-subtle)] grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    {paperMolecules.length > 0 && (
                      <div className="lg:col-span-6">
                        <MolecularViewer3D
                          models={paperMolecules}
                          selectedModelId={activeMolId}
                          onSelectModel={(molId) =>
                            setSelectedMolByPaper((prev) => ({ ...prev, [pub.id]: molId }))
                          }
                          titleLabel={`3D Structure · ${pub.systemName}`}
                        />
                      </div>
                    )}

                    <div className="lg:col-span-6 space-y-4">
                      <div className="space-y-2.5">
                        <h4 className="text-xs font-mono-code uppercase tracking-wider text-[var(--accent-teal)]">
                          {pub.originalAbstractLabel}
                        </h4>
                        {pub.originalAbstractParagraphs.map((para) => (
                          <p
                            key={para}
                            className="text-sm text-[var(--text-secondary)] leading-relaxed"
                          >
                            {para}
                          </p>
                        ))}
                      </div>

                      <div className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3">
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="text-[11px] font-mono-code uppercase text-[var(--text-muted)]">
                            BibTeX Citation
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopy(pub.id, pub.bibtex, 'bib')}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-teal)] hover:underline cursor-pointer"
                          >
                            {copiedId === `${pub.id}-bib` ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-500" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                Copy BibTeX
                              </>
                            )}
                          </button>
                        </div>
                        <pre className="font-mono-code text-[11px] text-[var(--text-secondary)] overflow-x-auto whitespace-pre-wrap leading-relaxed">
                          {pub.bibtex}
                        </pre>
                      </div>

                      <div className="rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-[11px] font-mono-code uppercase text-[var(--text-muted)]">
                            ACS Format
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopy(pub.id, pub.acsCitation, 'acs')}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-teal)] hover:underline cursor-pointer"
                          >
                            {copiedId === `${pub.id}-acs` ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-emerald-500" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                Copy ACS
                              </>
                            )}
                          </button>
                        </div>
                        <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                          {pub.acsCitation}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
