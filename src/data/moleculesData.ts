import { GENERATED_MOLECULES } from './generatedMolecules';

export type ElementType = 'C' | 'N' | 'O' | 'H';

export interface Atom3D {
  id: string;
  element: ElementType;
  x: number;
  y: number;
  z: number;
  label?: string;
}

export interface Bond3D {
  from: string;
  to: string;
  kind: 'covalent' | 'double' | 'hbond' | 'forming';
  bcpValue?: string;
}

export interface MoleculeModel3D {
  id: string;
  shortTitle: string;
  fullName: string;
  amineClass: string;
  methodTag: string;
  paperRef: string;
  formula: string;
  condensedFormula: string;
  caption: string;
  structuralHighlight: string;
  atoms: Atom3D[];
  bonds: Bond3D[];
}

export interface AmineDFTStudy {
  id: string;
  amineId: string;
  tabTitle: string;
  paperBadge: string;
  title: string;
  doi: string;
  doiUrl: string;
  levelOfTheory: string;
  abstractLabel: string;
  abstractParagraphs: string[];
}

export const ATOM_STYLES: Record<ElementType, { color: string; radius: number; label: string }> = {
  C: { color: '#64748b', radius: 13, label: 'Carbon' },
  N: { color: '#2563eb', radius: 14, label: 'Nitrogen' },
  O: { color: '#ef4444', radius: 14, label: 'Oxygen' },
  H: { color: '#f8fafc', radius: 8.5, label: 'Hydrogen' },
};

function buildHydrateCage(): { atoms: Atom3D[]; bonds: Bond3D[] } {
  const phi = (1 + Math.sqrt(5)) / 2;
  const invPhi = 1 / phi;
  const rawVertices: [number, number, number][] = [
    [1, 1, 1],
    [1, 1, -1],
    [1, -1, 1],
    [1, -1, -1],
    [-1, 1, 1],
    [-1, 1, -1],
    [-1, -1, 1],
    [-1, -1, -1],
    [0, invPhi, phi],
    [0, invPhi, -phi],
    [0, -invPhi, phi],
    [0, -invPhi, -phi],
    [invPhi, phi, 0],
    [invPhi, -phi, 0],
    [-invPhi, phi, 0],
    [-invPhi, -phi, 0],
    [phi, 0, invPhi],
    [phi, 0, -invPhi],
    [-phi, 0, invPhi],
    [-phi, 0, -invPhi],
  ];

  const scale = 1.65;
  const atoms: Atom3D[] = [
    { id: 'CH4_C', element: 'C', x: 0, y: 0, z: 0, label: 'CH₄' },
    { id: 'CH4_H1', element: 'H', x: 0.45, y: 0.45, z: 0.45 },
    { id: 'CH4_H2', element: 'H', x: -0.45, y: -0.45, z: 0.45 },
    { id: 'CH4_H3', element: 'H', x: -0.45, y: 0.45, z: -0.45 },
    { id: 'CH4_H4', element: 'H', x: 0.45, y: -0.45, z: -0.45 },
  ];

  const bonds: Bond3D[] = [
    { from: 'CH4_C', to: 'CH4_H1', kind: 'covalent' },
    { from: 'CH4_C', to: 'CH4_H2', kind: 'covalent' },
    { from: 'CH4_C', to: 'CH4_H3', kind: 'covalent' },
    { from: 'CH4_C', to: 'CH4_H4', kind: 'covalent' },
  ];

  rawVertices.forEach((v, idx) => {
    atoms.push({
      id: `O_${idx}`,
      element: 'O',
      x: v[0] * scale,
      y: v[1] * scale,
      z: v[2] * scale,
    });
  });

  for (let i = 0; i < rawVertices.length; i++) {
    for (let j = i + 1; j < rawVertices.length; j++) {
      const dx = rawVertices[i][0] - rawVertices[j][0];
      const dy = rawVertices[i][1] - rawVertices[j][1];
      const dz = rawVertices[i][2] - rawVertices[j][2];
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (dist < 1.35) {
        bonds.push({
          from: `O_${i}`,
          to: `O_${j}`,
          kind: 'hbond',
          bcpValue: 'Cage O···O',
        });
      }
    }
  }

  return { atoms, bonds };
}

const hydrateCage = buildHydrateCage();

export const AMINE_MOLECULES: MoleculeModel3D[] = [
  {
    id: '3a1p',
    shortTitle: '3A1P',
    fullName: '3-Amino-1-Propanol',
    amineClass: 'Primary Alkanolamine',
    methodTag: 'DFT · PCCP 2024',
    paperRef: 'PCCP 2024 (10.1039/d4cp02207f)',
    formula: 'C₃H₉NO',
    condensedFormula: 'HO–(CH₂)₃–NH₂',
    caption:
      'Primary alkanolamine bearing a terminal –OH group that cooperates with explicit water molecules in aqueous CO₂ absorption.',
    structuralHighlight:
      'Flexible 3-carbon propyl chain allows the terminal –OH arm to stabilize hydrated reaction complexes.',
    atoms: GENERATED_MOLECULES['3a1p'].atoms,
    bonds: GENERATED_MOLECULES['3a1p'].bonds,
  },
  {
    id: 'heap',
    shortTitle: 'HEAP',
    fullName: '3-(2-Hydroxyethylamino)propan-1-ol',
    amineClass: 'Secondary Di-alkanolamine',
    methodTag: 'DFT · J. Mol. Model. 2025',
    paperRef: 'J. Mol. Model. 2025 (10.1007/s00894-025-06584-5)',
    formula: 'C₅H₁₃NO₂',
    condensedFormula: 'HO–(CH₂)₂–NH–(CH₂)₃–OH',
    caption:
      'Asymmetric secondary di-alkanolamine combining a 2-hydroxyethyl and a 3-hydroxypropyl arm around a central –NH– core.',
    structuralHighlight:
      'Asymmetric hydroxyl arms give rise to open vs. intramolecularly hydrogen-bonded conformers.',
    atoms: GENERATED_MOLECULES['heap'].atoms,
    bonds: GENERATED_MOLECULES['heap'].bonds,
  },
  {
    id: 'piperazine',
    shortTitle: 'Piperazine',
    fullName: 'Piperazine (PZ)',
    amineClass: 'Cyclic Diamine',
    methodTag: 'DFT · J. Mol. Liq. 2025',
    paperRef: 'J. Mol. Liq. 2025 (10.1016/j.molliq.2025.129215)',
    formula: 'C₄H₁₀N₂',
    condensedFormula: 'HN(CH₂CH₂)₂NH',
    caption:
      'Six-membered saturated heterocyclic diamine (chair conformer) featuring two cooperative ring nitrogen centers.',
    structuralHighlight:
      'Dual symmetric –NH– sites enable rapid CO₂ capture kinetics and cooperative electronic effects across the ring.',
    atoms: GENERATED_MOLECULES['piperazine'].atoms,
    bonds: GENERATED_MOLECULES['piperazine'].bonds,
  },
  {
    id: 'dmea',
    shortTitle: 'DMEA',
    fullName: 'N,N-Dimethylethanolamine',
    amineClass: 'Tertiary Alkanolamine',
    methodTag: 'Classical MD · GROMACS',
    paperRef: 'Doctoral MD Study (Due for Publishing)',
    formula: 'C₄H₁₁NO',
    condensedFormula: '(CH₃)₂N–(CH₂)₂–OH',
    caption:
      'Compact tertiary alkanolamine combining two N-methyl substituents with an ethanolic hydroxyl tail.',
    structuralHighlight:
      'Serves as the baseline steric architecture for concentration-dependent RDF, contact-pair, and H-bond MD analyses.',
    atoms: GENERATED_MOLECULES['dmea'].atoms,
    bonds: GENERATED_MOLECULES['dmea'].bonds,
  },
  {
    id: '11dmap',
    shortTitle: '1,1-DMAP',
    fullName: '1,1-Dimethylamino-2-propanol',
    amineClass: 'Tertiary Alkanolamine',
    methodTag: 'Classical MD · GROMACS',
    paperRef: 'Doctoral MD Study (Due for Publishing)',
    formula: 'C₅H₁₃NO',
    condensedFormula: '(CH₃)₂N–CH₂–CH(OH)–CH₃',
    caption:
      'Branched tertiary alkanolamine bearing a secondary hydroxyl group adjacent to a terminal methyl substituent.',
    structuralHighlight:
      'Secondary –OH branching modifies local water hydration structure and solute–CO₂ contact probabilities.',
    atoms: GENERATED_MOLECULES['11dmap'].atoms,
    bonds: GENERATED_MOLECULES['11dmap'].bonds,
  },
  {
    id: '33dmap',
    shortTitle: '3,3-DMAP',
    fullName: '3,3-Dimethylamino-1-propanol',
    amineClass: 'Tertiary Alkanolamine',
    methodTag: 'Classical MD · GROMACS',
    paperRef: 'Doctoral MD Study (Due for Publishing)',
    formula: 'C₅H₁₃NO',
    condensedFormula: '(CH₃)₂N–(CH₂)₃–OH',
    caption:
      'Linear propyl-spacer tertiary alkanolamine separating the dimethylamino headgroup from a terminal primary –OH.',
    structuralHighlight:
      'Longer 3-carbon tether contrasts directly against branched 1,1-DMAP in density profiles and H-bond lifetimes.',
    atoms: GENERATED_MOLECULES['33dmap'].atoms,
    bonds: GENERATED_MOLECULES['33dmap'].bonds,
  },
  {
    id: 'deea',
    shortTitle: 'DEEA',
    fullName: 'N,N-Diethylethanolamine',
    amineClass: 'Tertiary Alkanolamine',
    methodTag: 'Classical MD · GROMACS',
    paperRef: 'Doctoral MD Study (Due for Publishing)',
    formula: 'C₆H₁₅NO',
    condensedFormula: '(C₂H₅)₂N–(CH₂)₂–OH',
    caption:
      'Sterically bulky N,N-diethyl alkanolamine investigated across aqueous concentration regimes via classical MD.',
    structuralHighlight:
      'Extended ethyl chains increase hydrophobic micro-domain clustering and alter CO₂ solvation shells.',
    atoms: GENERATED_MOLECULES['deea'].atoms,
    bonds: GENERATED_MOLECULES['deea'].bonds,
  },
];

export const OTHER_RESEARCH_MOLECULES: MoleculeModel3D[] = [
  {
    id: 'ch4-hydrate',
    shortTitle: 'CH₄ @ 5¹² Cage',
    fullName: 'Methane Clathrate Hydrate (5¹² Cage)',
    amineClass: 'Guest–Host Clathrate',
    methodTag: 'Classical MD · PCCP 2025',
    paperRef: 'PCCP 2025 (10.1039/d5cp00972c)',
    formula: 'CH₄ · (H₂O)₂₀',
    condensedFormula: 'Encapsulated Methane Dodecahedron',
    caption:
      'Pentagonal dodecahedral (5¹²) hydrogen-bonded water clathrate cage encapsulating a single methane guest molecule.',
    structuralHighlight:
      'Nucleation kinetics and cage growth are tracked at ~270 K and 500 bar in aqueous amino-acid solutions.',
    atoms: hydrateCage.atoms,
    bonds: hydrateCage.bonds,
  },
  {
    id: 'phenylalanine',
    shortTitle: 'Phenylalanine (Phe)',
    fullName: 'L-Phenylalanine',
    amineClass: 'Aromatic Amino Acid Additive',
    methodTag: 'Classical MD · PCCP 2025',
    paperRef: 'PCCP 2025 (10.1039/d5cp00972c)',
    formula: 'C₉H₁₁NO₂',
    condensedFormula: 'C₆H₅–CH₂–CH(NH₂)–COOH',
    caption:
      'Natural aromatic amino acid bearing a hydrophobic phenyl side chain used as an eco-friendly hydrate kinetic additive.',
    structuralHighlight:
      'Phenyl ring organizes surrounding water molecules and alters methane clustering during hydrate induction.',
    atoms: GENERATED_MOLECULES['phenylalanine'].atoms,
    bonds: GENERATED_MOLECULES['phenylalanine'].bonds,
  },
  {
    id: 'tryptophan',
    shortTitle: 'Tryptophan (Trp)',
    fullName: 'L-Tryptophan',
    amineClass: 'Indole Amino Acid Additive',
    methodTag: 'Classical MD · PCCP 2025',
    paperRef: 'PCCP 2025 (10.1039/d5cp00972c)',
    formula: 'C₁₁H₁₂N₂O₂',
    condensedFormula: 'Indole–CH₂–CH(NH₂)–COOH',
    caption:
      'Bicyclic indole-bearing aromatic amino acid combining extended hydrophobic surface area with an indole N–H hydrogen-bond donor.',
    structuralHighlight:
      'Contrasted directly with Phenylalanine to decouple indole ring size and H-bonding effects on clathrate cage growth.',
    atoms: GENERATED_MOLECULES['tryptophan'].atoms,
    bonds: GENERATED_MOLECULES['tryptophan'].bonds,
  },
];

export const AMINE_DFT_STUDIES: AmineDFTStudy[] = [
  {
    id: '3a1p',
    amineId: '3a1p',
    tabTitle: '1. 3-Amino-1-Propanol (3A1P)',
    paperBadge: 'PCCP 2024 · First Author',
    title: 'Water-Assisted Absorption of CO₂ by 3-Amino-1-Propanol: A Mechanistic Insight',
    doi: '10.1039/d4cp02207f',
    doiUrl: 'https://doi.org/10.1039/d4cp02207f',
    levelOfTheory: 'M06-2X / cc-pVTZ · NBO & QTAIM (BCP)',
    abstractLabel: 'Original Abstract (PCCP 2024)',
    abstractParagraphs: [
      'The mechanism of the proton transfer in the reaction between CO2 and 3-amino-1-propanol with and without water molecules is investigated quantum-mechanically. Studies revealed that water molecules and the hydroxy group of 3-amino-1-propanol explicitly participate in the proton transfer, forming carbamic acid. It is found that water has a high impact on the energetics of CO2 absorption by reducing the barrier for proton transfer. Apart from the water molecules, the hydroxy group of alkanolamine significantly affects the energetics of the reaction. Five cases involving two, three, and four protons are discussed, and it is found that the proton transfer occurs in a concerted manner that depends on the initial configuration of the reaction complex. The present study unequivocally confirms the role of water molecules in the CO2 capturing via amine-based solvents.',
    ],
  },
  {
    id: 'heap',
    amineId: 'heap',
    tabTitle: '2. HEAP Conformers',
    paperBadge: 'J. Mol. Model. 2025 · First Author',
    title:
      'Mechanistic Insights into Competitive Water-Bridged Proton Transfer during CO₂ Absorption via Aqueous 3-(2-Hydroxyethylamino)propan-1-ol',
    doi: '10.1007/s00894-025-06584-5',
    doiUrl: 'https://doi.org/10.1007/s00894-025-06584-5',
    levelOfTheory: 'M06-2X / cc-pVDZ · Gaussian 09 & Multiwfn',
    abstractLabel: 'Original Abstract (J. Mol. Model. 2025)',
    abstractParagraphs: [
      'Context: The dual mechanism of water-bridged proton transfer in the reaction between CO2 and 3-(2-hydroxyethylamino)propan-1-ol (HEAP) is investigated using density functional theory (DFT) calculations. The proton transfer involved in CO2 absorption via HEAP with varying number of water molecules is studied. The change in the energetics of the reaction due to two different hydroxy groups present at different carbon chains of the molecule is discussed. The studies revealed that the hydroxy groups of the alkanol amines are not only involved in the initial binding with CO2 but also govern the energetics of the rate-determining step in the subsequent proton transfer by enhancing the efficiency of the CO2 absorption process.',
      'Method: The geometry optimizations and the calculations of thermochemical properties of the reactants, intermediates, transition states, and products are carried out at M06-2X/cc-pVDZ level of theory using Gaussian 09 software. The bond critical point analyses are carried out using Multiwfn program to get insight into different types of interactions between various species involved.',
    ],
  },
  {
    id: 'piperazine',
    amineId: 'piperazine',
    tabTitle: '3. Piperazine (PZ)',
    paperBadge: 'J. Mol. Liq. 2025 · First Author',
    title: 'Critical Role of Proton Transfer in CO₂ Absorption by Aqueous Piperazine: A Computational Study',
    doi: '10.1016/j.molliq.2025.129215',
    doiUrl: 'https://doi.org/10.1016/j.molliq.2025.129215',
    levelOfTheory: 'DFT · NBO & QTAIM Electronic Analysis',
    abstractLabel: 'Elsevier Restricted Abstract · PDF Excerpt (Page 4)',
    abstractParagraphs: [
      'Note: The Elsevier publisher abstract (DOI: 10.1016/j.molliq.2025.129215) is behind gated publisher access and not available via open bibliographic APIs. Exact unmodified excerpt from your uploaded PDF (Page 4):',
      'In the piperazine study, I also investigated the cooperative effect of two nitrogen sites on CO2 absorption and proton transfer. This combination of reaction pathway, transition-state, IRC, and interaction analyses is directly relevant to computational studies of selectivity and reactivity in organic and metal-organic transformations.',
    ],
  },
];
