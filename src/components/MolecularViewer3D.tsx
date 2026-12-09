import React, { useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, Pause, Play, RotateCcw, Sparkles } from 'lucide-react';
import { AMINE_MOLECULES, ATOM_STYLES, Atom3D, Bond3D, MoleculeModel3D } from '../data/moleculesData';
import { ChemicalStructure2D } from './ChemicalStructure2D';

interface ProjectedAtom {
  atom: Atom3D;
  sx: number;
  sy: number;
  sz: number;
  scale: number;
}

function rotatePoint(
  x: number,
  y: number,
  z: number,
  rx: number,
  ry: number,
): [number, number, number] {
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x1 = x * cosY - z * sinY;
  const z1 = x * sinY + z * cosY;

  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const y2 = y * cosX - z1 * sinX;
  const z2 = y * sinX + z1 * cosX;

  return [x1, y2, z2];
}

interface MolecularViewer3DProps {
  models?: MoleculeModel3D[];
  selectedModelId?: string;
  onSelectModel?: (id: string) => void;
  titleLabel?: string;
}

export const MolecularViewer3D: React.FC<MolecularViewer3DProps> = ({
  models = AMINE_MOLECULES,
  selectedModelId,
  onSelectModel,
  titleLabel = 'Molecules Investigated · Pure Amine Structures',
}) => {
  const [internalId, setInternalId] = useState(models[0].id);
  const activeId = selectedModelId ?? internalId;
  const setActiveId = (id: string) => {
    setInternalId(id);
    onSelectModel?.(id);
  };

  const model = models.find((m) => m.id === activeId) ?? models[0];
  const hasNonCovalent = model.bonds.some((b) => b.kind === 'hbond' || b.kind === 'forming');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rotRef = useRef({ rx: 0.32, ry: -0.45 });
  const dragRef = useRef<{ active: boolean; lastX: number; lastY: number }>({
    active: false,
    lastX: 0,
    lastY: 0,
  });

  const [autoRotate, setAutoRotate] = useState(true);
  const [showBCP, setShowBCP] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [zoom, setZoom] = useState(1.0);

  useEffect(() => {
    rotRef.current = { rx: 0.32, ry: -0.45 };
  }, [model.id]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let time = 0;

    const render = () => {
      time += 0.04;
      if (autoRotate && !dragRef.current.active) {
        rotRef.current.ry += 0.006;
      }

      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.max(300, Math.floor(rect.width));
      const height = Math.max(250, Math.floor(rect.height));

      if (canvas.width !== width * dpr || canvas.height !== height * dpr) {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const grad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.45,
        10,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.65,
      );
      grad.addColorStop(0, '#13223b');
      grad.addColorStop(1, '#070c17');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Subtle coordinate circle
      ctx.strokeStyle = 'rgba(45, 212, 191, 0.08)';
      ctx.lineWidth = 1;
      const cx = width / 2;
      const cy = height / 2;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.min(width, height) * 0.39, 0, Math.PI * 2);
      ctx.stroke();

      // Bounding box centering & adaptive scale so compact AND extended molecules fit cleanly
      let minX = Infinity,
        maxX = -Infinity;
      let minY = Infinity,
        maxY = -Infinity;
      let minZ = Infinity,
        maxZ = -Infinity;
      for (const a of model.atoms) {
        if (a.x < minX) minX = a.x;
        if (a.x > maxX) maxX = a.x;
        if (a.y < minY) minY = a.y;
        if (a.y > maxY) maxY = a.y;
        if (a.z < minZ) minZ = a.z;
        if (a.z > maxZ) maxZ = a.z;
      }
      const midX = (minX + maxX) / 2;
      const midY = (minY + maxY) / 2;
      const midZ = (minZ + maxZ) / 2;
      const maxRadius = Math.max(
        2.6,
        Math.hypot(maxX - minX, maxY - minY, maxZ - minZ) * 0.5,
      );

      const camDist = 14.0;
      const baseScale = ((Math.min(width, height) * 0.35) / maxRadius) * zoom;

      const projectedMap = new Map<string, ProjectedAtom>();
      const projectedList: ProjectedAtom[] = model.atoms.map((atom) => {
        const [rx, ry, rz] = rotatePoint(
          atom.x - midX,
          atom.y - midY,
          atom.z - midZ,
          rotRef.current.rx,
          rotRef.current.ry,
        );
        const perspective = camDist / (camDist - rz);
        const sx = cx + rx * baseScale * perspective;
        const sy = cy - ry * baseScale * perspective;
        const item: ProjectedAtom = {
          atom,
          sx,
          sy,
          sz: rz,
          scale: perspective,
        };
        projectedMap.set(atom.id, item);
        return item;
      });

      type RenderItem =
        | { kind: 'bond'; z: number; bond: Bond3D; a: ProjectedAtom; b: ProjectedAtom }
        | { kind: 'atom'; z: number; proj: ProjectedAtom };

      const items: RenderItem[] = [];
      for (const bond of model.bonds) {
        const a = projectedMap.get(bond.from);
        const b = projectedMap.get(bond.to);
        if (a && b) {
          items.push({
            kind: 'bond',
            z: (a.sz + b.sz) / 2,
            bond,
            a,
            b,
          });
        }
      }
      for (const proj of projectedList) {
        items.push({ kind: 'atom', z: proj.sz, proj });
      }
      items.sort((u, v) => u.z - v.z);

      for (const item of items) {
        if (item.kind === 'bond') {
          const { a, b, bond } = item;
          ctx.save();
          if (bond.kind === 'hbond') {
            ctx.setLineDash([5, 5]);
            ctx.strokeStyle = 'rgba(45, 212, 191, 0.85)';
            ctx.lineWidth = 2.0;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          } else if (bond.kind === 'forming') {
            ctx.setLineDash([3, 4]);
            ctx.strokeStyle = 'rgba(251, 191, 36, 0.95)';
            ctx.lineWidth = 2.4;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          } else if (bond.kind === 'double') {
            const dx = b.sx - a.sx;
            const dy = b.sy - a.sy;
            const len = Math.hypot(dx, dy) || 1;
            const nx = (-dy / len) * 2.4;
            const ny = (dx / len) * 2.4;
            ctx.strokeStyle = 'rgba(226, 232, 240, 0.82)';
            ctx.lineWidth = 2.3;
            ctx.beginPath();
            ctx.moveTo(a.sx + nx, a.sy + ny);
            ctx.lineTo(b.sx + nx, b.sy + ny);
            ctx.moveTo(a.sx - nx, a.sy - ny);
            ctx.lineTo(b.sx - nx, b.sy - ny);
            ctx.stroke();
          } else {
            ctx.strokeStyle = 'rgba(203, 213, 225, 0.78)';
            ctx.lineWidth = 3.1 * ((a.scale + b.scale) / 2);
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }

          if (showBCP && (bond.kind === 'hbond' || bond.kind === 'forming')) {
            const mx = (a.sx + b.sx) / 2;
            const my = (a.sy + b.sy) / 2;
            const pulse = 3.2 + Math.sin(time * 2.2) * 1.0;
            ctx.setLineDash([]);
            ctx.beginPath();
            ctx.arc(mx, my, pulse + 2.5, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(45,212,191,0.22)';
            ctx.fill();
            ctx.beginPath();
            ctx.arc(mx, my, 3.0, 0, Math.PI * 2);
            ctx.fillStyle = '#2dd4bf';
            ctx.fill();
          }
          ctx.restore();
        } else {
          const { proj } = item;
          const style = ATOM_STYLES[proj.atom.element];
          const r = style.radius * proj.scale * (zoom * 0.65 + 0.35);

          const sphereGrad = ctx.createRadialGradient(
            proj.sx - r * 0.34,
            proj.sy - r * 0.34,
            r * 0.1,
            proj.sx,
            proj.sy,
            r,
          );
          sphereGrad.addColorStop(0, '#ffffff');
          sphereGrad.addColorStop(0.28, style.color);
          sphereGrad.addColorStop(1, '#090d16');

          ctx.beginPath();
          ctx.arc(proj.sx, proj.sy, r, 0, Math.PI * 2);
          ctx.fillStyle = sphereGrad;
          ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,255,0.25)';
          ctx.lineWidth = 0.8;
          ctx.stroke();

          if (showLabels && proj.atom.label) {
            ctx.font = '600 10.5px "JetBrains Mono", monospace';
            const textW = ctx.measureText(proj.atom.label).width;
            const lx = proj.sx + r + 5;
            const ly = proj.sy - r + 2;
            ctx.fillStyle = 'rgba(8, 13, 23, 0.82)';
            ctx.beginPath();
            ctx.roundRect(lx - 4, ly - 9, textW + 8, 14, 4);
            ctx.fill();
            ctx.fillStyle = '#e2e8f0';
            ctx.fillText(proj.atom.label, lx, ly + 1);
          }
        }
      }

      ctx.restore();
      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(animId);
  }, [model, autoRotate, showBCP, showLabels, zoom]);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragRef.current.active) return;
    const dx = e.clientX - dragRef.current.lastX;
    const dy = e.clientY - dragRef.current.lastY;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastY = e.clientY;
    rotRef.current.ry += dx * 0.01;
    rotRef.current.rx = Math.max(-1.4, Math.min(1.4, rotRef.current.rx + dy * 0.01));
  };

  const handlePointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <div className="surface-card rounded-2xl overflow-hidden flex flex-col">
      {/* Header & Molecule Tabs */}
      <div className="px-4 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-code text-[11px] uppercase tracking-wider text-[var(--accent-teal)] font-semibold">
            {titleLabel}
          </span>
          <span className="font-mono-code text-[11px] text-[var(--text-muted)]">
            Drag to rotate · 3D Structure
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {models.map((item) => {
            const active = item.id === model.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  active
                    ? 'bg-[var(--accent-teal)] text-white shadow-sm'
                    : 'bg-[var(--bg-card)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)]'
                }`}
              >
                {item.shortTitle}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3D Interactive Canvas */}
      <div className="relative h-[285px] sm:h-[310px] w-full select-none">
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="w-full h-full block cursor-grab active:cursor-grabbing touch-none"
          aria-label={`Interactive 3D molecular structure of ${model.fullName}`}
        />

        {/* Top-left overlay */}
        <div className="pointer-events-none absolute top-3 left-3 flex flex-col gap-1">
          <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-950/80 backdrop-blur px-2.5 py-1 text-[11px] font-mono-code text-teal-300 border border-teal-400/30">
            {model.fullName} · {model.formula}
          </span>
          <span className="text-[10.5px] font-mono-code text-slate-300/90 bg-slate-950/65 px-2 py-0.5 rounded w-fit">
            {model.amineClass} · {model.methodTag}
          </span>
        </div>

        {/* Atom Color Legend */}
        <div className="pointer-events-none absolute bottom-3 left-3 flex flex-wrap items-center gap-2.5 rounded-lg bg-slate-950/80 backdrop-blur px-2.5 py-1.5 text-[10.5px] text-slate-200 border border-white/10">
          {(['C', 'N', 'O', 'H'] as const).map((el) => (
            <span key={el} className="inline-flex items-center gap-1">
              <span
                className="w-2.5 h-2.5 rounded-full inline-block border border-white/30"
                style={{ backgroundColor: ATOM_STYLES[el].color }}
              />
              {el}
            </span>
          ))}
          {hasNonCovalent && (
            <span className="inline-flex items-center gap-1 text-teal-300">
              <span className="w-2 h-2 rounded-full bg-teal-400 inline-block" />
              H-Bond Cage
            </span>
          )}
        </div>

        {/* Floating Controls */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          {hasNonCovalent && (
            <button
              type="button"
              onClick={() => setShowBCP((v) => !v)}
              title="Toggle H-bond markers"
              className={`px-2 py-1 rounded-md text-[11px] font-medium flex items-center gap-1 backdrop-blur border cursor-pointer transition ${
                showBCP
                  ? 'bg-teal-500/25 text-teal-200 border-teal-400/40'
                  : 'bg-slate-950/75 text-slate-300 border-white/15'
              }`}
            >
              <Sparkles className="w-3 h-3" />
              HB
            </button>
          )}
          <button
            type="button"
            onClick={() => setShowLabels((v) => !v)}
            title="Toggle Functional Group Labels"
            className="p-1.5 rounded-md bg-slate-950/75 text-slate-200 border border-white/15 hover:bg-slate-900 cursor-pointer"
          >
            {showLabels ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            title={autoRotate ? 'Pause rotation' : 'Resume rotation'}
            className="p-1.5 rounded-md bg-slate-950/75 text-slate-200 border border-white/15 hover:bg-slate-900 cursor-pointer"
          >
            {autoRotate ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => {
              rotRef.current = { rx: 0.32, ry: -0.45 };
              setZoom(1.0);
            }}
            title="Reset orientation"
            className="p-1.5 rounded-md bg-slate-950/75 text-slate-200 border border-white/15 hover:bg-slate-900 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Zoom Slider */}
        <div className="absolute bottom-3 right-3 hidden sm:flex items-center gap-1.5 rounded-md bg-slate-950/80 backdrop-blur px-2 py-1 border border-white/10">
          <span className="text-[10px] font-mono-code text-slate-300">Zoom</span>
          <input
            type="range"
            min={0.7}
            max={1.45}
            step={0.05}
            value={zoom}
            onChange={(e) => setZoom(parseFloat(e.target.value))}
            aria-label="Zoom 3D molecule"
            className="w-16 accent-teal-400 cursor-pointer"
          />
        </div>
      </div>

      {/* Bottom 2D Skeletal Formula + Structural Details */}
      <div className="px-4 py-3 bg-[var(--bg-elevated)] border-t border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
        <div className="sm:col-span-5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-subtle)] px-2 py-1.5 flex items-center justify-center">
          <ChemicalStructure2D moleculeId={model.id} className="w-full h-16" />
        </div>
        <div className="sm:col-span-7 text-xs space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-1">
            <span className="font-mono-code font-semibold text-[var(--accent-teal)]">
              {model.condensedFormula}
            </span>
            <span className="font-mono-code text-[10.5px] text-[var(--text-muted)]">
              {model.paperRef}
            </span>
          </div>
          <p className="text-[var(--text-primary)] leading-snug">{model.caption}</p>
          <p className="text-[var(--text-muted)] text-[11px] leading-snug">
            {model.structuralHighlight}
          </p>
        </div>
      </div>
    </div>
  );
};
