import React from 'react';

interface ChemicalStructure2DProps {
  moleculeId: string;
  className?: string;
}

export const ChemicalStructure2D: React.FC<ChemicalStructure2DProps> = ({
  moleculeId,
  className = 'w-full h-24',
}) => {
  const stroke = 'currentColor';
  const accentN = '#3b82f6';
  const accentO = '#ef4444';

  const renderDiagram = () => {
    switch (moleculeId) {
      case '3a1p':
        // HO - CH2 - CH2 - CH2 - NH2
        return (
          <svg viewBox="0 0 240 80" className={className} role="img" aria-label="3-Amino-1-Propanol skeletal structure">
            <text x="18" y="54" fill={accentO} fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              HO
            </text>
            <polyline
              points="40,48 74,30 108,48 142,30 176,48"
              fill="none"
              stroke={stroke}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text x="180" y="54" fill={accentN} fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              NH₂
            </text>
          </svg>
        );

      case 'heap':
        // HO - CH2 - CH2 - NH - CH2 - CH2 - CH2 - OH
        return (
          <svg viewBox="0 0 260 80" className={className} role="img" aria-label="HEAP skeletal structure">
            <text x="8" y="54" fill={accentO} fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              HO
            </text>
            <polyline
              points="28,48 54,30 80,48 106,30"
              fill="none"
              stroke={stroke}
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text x="97" y="22" fill={accentN} fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              NH
            </text>
            <polyline
              points="106,30 132,48 158,30 184,48 210,30"
              fill="none"
              stroke={stroke}
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text x="214" y="34" fill={accentO} fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              OH
            </text>
          </svg>
        );

      case 'piperazine':
        // 6-membered ring with NH at top and bottom (or left and right)
        return (
          <svg viewBox="0 0 220 90" className={className} role="img" aria-label="Piperazine skeletal structure">
            <polyline
              points="110,16 142,33 142,58 110,75 78,58 78,33 110,16"
              fill="none"
              stroke={stroke}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <rect x="97" y="6" width="26" height="16" rx="4" fill="var(--bg-card)" />
            <text x="110" y="18" textAnchor="middle" fill={accentN} fontSize="12.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              HN
            </text>
            <rect x="97" y="67" width="26" height="16" rx="4" fill="var(--bg-card)" />
            <text x="110" y="79" textAnchor="middle" fill={accentN} fontSize="12.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              NH
            </text>
          </svg>
        );

      case 'dmea':
        // HO - CH2 - CH2 - N(CH3)2
        return (
          <svg viewBox="0 0 240 85" className={className} role="img" aria-label="DMEA skeletal structure">
            <text x="18" y="54" fill={accentO} fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              HO
            </text>
            <polyline
              points="40,48 76,28 112,48 148,28"
              fill="none"
              stroke={stroke}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line x1="158" y1="32" x2="188" y2="50" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
            <line x1="153" y1="18" x2="178" y2="8" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="148" cy="28" r="10" fill="var(--bg-card)" />
            <text x="148" y="33" textAnchor="middle" fill={accentN} fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              N
            </text>
            <text x="183" y="14" fill="var(--text-muted)" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
              CH₃
            </text>
            <text x="192" y="56" fill="var(--text-muted)" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
              CH₃
            </text>
          </svg>
        );

      case '11dmap':
        // CH3 - CH(OH) - CH2 - N(CH3)2
        return (
          <svg viewBox="0 0 250 90" className={className} role="img" aria-label="1,1-DMAP skeletal structure">
            <text x="16" y="38" fill="var(--text-muted)" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
              H₃C
            </text>
            <polyline
              points="40,34 74,52 110,34 146,52"
              fill="none"
              stroke={stroke}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line x1="74" y1="52" x2="74" y2="70" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
            <text x="64" y="83" fill={accentO} fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              OH
            </text>
            <line x1="156" y1="48" x2="186" y2="30" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
            <line x1="156" y1="56" x2="186" y2="72" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="148" cy="52" r="10" fill="var(--bg-card)" />
            <text x="148" y="57" textAnchor="middle" fill={accentN} fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              N
            </text>
            <text x="191" y="34" fill="var(--text-muted)" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
              CH₃
            </text>
            <text x="191" y="76" fill="var(--text-muted)" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
              CH₃
            </text>
          </svg>
        );

      case '33dmap':
        // HO - CH2 - CH2 - CH2 - N(CH3)2
        return (
          <svg viewBox="0 0 255 85" className={className} role="img" aria-label="3,3-DMAP skeletal structure">
            <text x="12" y="54" fill={accentO} fontSize="12.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              HO
            </text>
            <polyline
              points="34,48 64,28 94,48 124,28 154,48"
              fill="none"
              stroke={stroke}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line x1="164" y1="44" x2="194" y2="26" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
            <line x1="164" y1="52" x2="194" y2="68" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="156" cy="48" r="10" fill="var(--bg-card)" />
            <text x="156" y="53" textAnchor="middle" fill={accentN} fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              N
            </text>
            <text x="198" y="30" fill="var(--text-muted)" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
              CH₃
            </text>
            <text x="198" y="72" fill="var(--text-muted)" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
              CH₃
            </text>
          </svg>
        );

      case 'deea':
        // HO - CH2 - CH2 - N(CH2CH3)2
        return (
          <svg viewBox="0 0 255 90" className={className} role="img" aria-label="DEEA skeletal structure">
            <text x="12" y="54" fill={accentO} fontSize="12.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              HO
            </text>
            <polyline
              points="34,48 66,30 98,48 130,30"
              fill="none"
              stroke={stroke}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polyline
              points="140,26 172,12 204,26"
              fill="none"
              stroke={stroke}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <polyline
              points="138,36 172,56 204,42"
              fill="none"
              stroke={stroke}
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="132" cy="31" r="10" fill="var(--bg-card)" />
            <text x="132" y="36" textAnchor="middle" fill={accentN} fontSize="13" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              N
            </text>
            <text x="208" y="29" fill="var(--text-muted)" fontSize="10" fontFamily="JetBrains Mono, monospace">
              Et
            </text>
            <text x="208" y="45" fill="var(--text-muted)" fontSize="10" fontFamily="JetBrains Mono, monospace">
              Et
            </text>
          </svg>
        );

      case 'phenylalanine':
        return (
          <svg viewBox="0 0 245 85" className={className} role="img" aria-label="Phenylalanine skeletal structure">
            <polygon
              points="42,24 64,12 86,24 86,48 64,60 42,48"
              fill="none"
              stroke={stroke}
              strokeWidth="2"
            />
            <circle cx="64" cy="36" r="13" fill="none" stroke={stroke} strokeWidth="1.5" strokeDasharray="3 2" />
            <polyline
              points="86,48 116,32 146,48 176,32"
              fill="none"
              stroke={stroke}
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line x1="146" y1="48" x2="146" y2="66" stroke={stroke} strokeWidth="2.1" />
            <text x="136" y="79" fill={accentN} fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              NH₂
            </text>
            <text x="179" y="36" fill={accentO} fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              COOH
            </text>
          </svg>
        );

      case 'tryptophan':
        return (
          <svg viewBox="0 0 265 90" className={className} role="img" aria-label="Tryptophan skeletal structure">
            <polygon
              points="26,28 46,17 66,28 66,50 46,61 26,50"
              fill="none"
              stroke={stroke}
              strokeWidth="1.9"
            />
            <circle cx="46" cy="39" r="11" fill="none" stroke={stroke} strokeWidth="1.3" strokeDasharray="3 2" />
            <polyline
              points="66,28 92,22 104,39 92,56 66,50"
              fill="none"
              stroke={stroke}
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <rect x="82" y="48" width="20" height="14" rx="3" fill="var(--bg-card)" />
            <text x="92" y="59" textAnchor="middle" fill={accentN} fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              NH
            </text>
            <polyline
              points="104,39 132,39 156,54 184,39"
              fill="none"
              stroke={stroke}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line x1="156" y1="54" x2="156" y2="70" stroke={stroke} strokeWidth="2" />
            <text x="146" y="82" fill={accentN} fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              NH₂
            </text>
            <text x="188" y="43" fill={accentO} fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              COOH
            </text>
          </svg>
        );

      default:
        // CH4 @ 5^12 Clathrate cage icon
        return (
          <svg viewBox="0 0 220 85" className={className} role="img" aria-label="CH4 Clathrate Cage schematic">
            <polygon
              points="110,10 150,30 135,72 85,72 70,30"
              fill="none"
              stroke="var(--accent-teal)"
              strokeWidth="1.8"
              strokeDasharray="4 3"
            />
            <circle cx="110" cy="44" r="14" fill="var(--accent-teal-soft)" stroke="var(--accent-teal)" strokeWidth="1.4" />
            <text x="110" y="48" textAnchor="middle" fill="var(--accent-teal)" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              CH₄
            </text>
            <text x="168" y="46" fill="var(--text-muted)" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
              · (H₂O)₂₀
            </text>
          </svg>
        );
    }
  };

  return <div className="text-[var(--text-primary)]">{renderDiagram()}</div>;
};
