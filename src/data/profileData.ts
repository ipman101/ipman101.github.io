export interface Publication {
  id: string;
  title: string;
  authors: string;
  journal: string;
  year: number;
  volumeIssuePages: string;
  doi?: string;
  doiUrl?: string;
  role: 'First Author' | 'Co-Author' | 'In Preparation';
  category: 'DFT Mechanisms' | 'Molecular Dynamics';
  topics: string[];
  systemName: string;
  systemFormula: string;
  methods: string[];
  originalAbstractLabel: string;
  originalAbstractParagraphs: string[];
  bibtex: string;
  acsCitation: string;
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  location: string;
  details: string;
  highlight?: string;
}

export interface SkillGroup {
  id: string;
  label: string;
  tagline: string;
  tools: {
    name: string;
    role: string;
    usageNote: string;
  }[];
}

export interface PhotoItem {
  id: string;
  src: string;
  title: string;
  caption: string;
  contextTag: string;
  location: string;
  aspectClass: string;
}

export const PROFILE = {
  name: 'Shivam Rawat',
  honorificTitle: 'Dr. Shivam Rawat',
  headline: 'Computational Chemist & Molecular Simulation Researcher',
  subheadline:
    'Ph.D. in Chemistry from IIT Roorkee (2019–2026) researching quantum-chemical mechanisms and molecular dynamics simulations of aqueous CO₂ absorption and clathrate hydrates.',
  location: 'Rishikesh, Uttarakhand, India',
  institution: 'Indian Institute of Technology Roorkee',
  department: 'Department of Chemistry',
  email: 'srawat@cy.iitr.ac.in',
  phone: '+91-8126224638',
  thesisTitle: 'Modelling of CO₂ Absorption by Aqueous Amines',
  supervisor: 'Dr. C. N. Ramachandran',
  phdPeriod: 'July 2019 – July 2026',
  availability:
    'Researcher & Educator · Molecular Dynamics Simulations, GROMACS & LAMMPS',
  courseraUrl: 'https://coursera.org/share/5a9da601ceed25fa471377ea572ffd97',
  personalLife: {
    personality: 'Critical thinker with a grounded, realistic personality.',
    family: {
      son: 'Vashishth',
      wife: 'Priya',
      wifeInstagramHandle: '@iampriyagusain_rawat',
      wifeInstagramUrl: 'https://www.instagram.com/iampriyagusain_rawat/',
      note: 'Proud father of a beautiful son, Vashishth, and husband of my loving, beautiful wife, Priya.',
    },
    music: ['Guitar', 'Singing', 'Flute'],
    gymPRs: [
      { lift: 'Squats', weight: '125 kg' },
      { lift: 'Bench Press', weight: '110 kg' },
      { lift: 'Deadlift', weight: '150 kg' },
    ],
  },
  careerGoal: {
    heading: 'What I Want to Be · Researcher & Educator',
    summary:
      'I want to build my career as a researcher and educator—advancing free science education while conducting research in Molecular Dynamics (MD) simulations, especially exploring the role of AI in MD.',
    dreamJob:
      'Contributing to core molecular simulation ecosystems like GROMACS and LAMMPS is my dream job.',
  },
  metrics: [
    { label: 'Peer-Reviewed Papers', value: '4', detail: '3 First-Author · 1 Co-Author' },
    { label: 'CSIR-UGC NET-JRF', value: 'AIR 35', detail: '2018 (AIR 41 in 2017)' },
    { label: 'Doctoral Research', value: '7 Yrs', detail: 'IIT Roorkee (2019–2026)' },
    { label: 'Core Toolchains', value: '6+', detail: 'Gaussian · ORCA · GROMACS · CP2K' },
  ],
};

export const PUBLICATIONS: Publication[] = [
  {
    id: 'pccp-2024-3a1p',
    title: 'Water-Assisted Absorption of CO₂ by 3-Amino-1-Propanol: A Mechanistic Insight',
    authors: 'Rawat, S.; Ramachandran, C. N.',
    journal: 'Physical Chemistry Chemical Physics (PCCP)',
    year: 2024,
    volumeIssuePages: '26, 19845–19853',
    doi: '10.1039/d4cp02207f',
    doiUrl: 'https://doi.org/10.1039/d4cp02207f',
    role: 'First Author',
    category: 'DFT Mechanisms',
    topics: ['CO₂ Capture', 'Alkanolamines', 'Explicit-Water DFT', 'NBO & QTAIM'],
    systemName: '3-Amino-1-Propanol (3A1P)',
    systemFormula: 'HO–(CH₂)₃–NH₂',
    methods: ['M06-2X / cc-pVTZ', 'TS & IRC', 'NBO', 'QTAIM (BCP)'],
    originalAbstractLabel: 'Original Abstract (Physical Chemistry Chemical Physics, 2024)',
    originalAbstractParagraphs: [
      'The mechanism of the proton transfer in the reaction between CO2 and 3-amino-1-propanol with and without water molecules is investigated quantum-mechanically. Studies revealed that water molecules and the hydroxy group of 3-amino-1-propanol explicitly participate in the proton transfer, forming carbamic acid. It is found that water has a high impact on the energetics of CO2 absorption by reducing the barrier for proton transfer. Apart from the water molecules, the hydroxy group of alkanolamine significantly affects the energetics of the reaction. Five cases involving two, three, and four protons are discussed, and it is found that the proton transfer occurs in a concerted manner that depends on the initial configuration of the reaction complex. The present study unequivocally confirms the role of water molecules in the CO2 capturing via amine-based solvents.',
    ],
    bibtex: `@article{rawat2024water,
  title={Water-assisted absorption of CO2 by 3-amino-1-propanol: a mechanistic insight},
  author={Rawat, Shivam and Ramachandran, C. N.},
  journal={Physical Chemistry Chemical Physics},
  volume={26},
  pages={19845--19853},
  year={2024},
  publisher={Royal Society of Chemistry},
  doi={10.1039/d4cp02207f}
}`,
    acsCitation:
      'Rawat, S.; Ramachandran, C. N. Water-Assisted Absorption of CO2 by 3-Amino-1-Propanol: A Mechanistic Insight. Phys. Chem. Chem. Phys. 2024, 26, 19845–19853.',
  },
  {
    id: 'jmm-2025-heap',
    title:
      'Mechanistic Insights into Competitive Water-Bridged Proton Transfer during CO₂ Absorption via Aqueous 3-(2-Hydroxyethylamino)propan-1-ol',
    authors: 'Rawat, S.; Ramachandran, C. N.',
    journal: 'Journal of Molecular Modeling',
    year: 2025,
    volumeIssuePages: '32, 5',
    doi: '10.1007/s00894-025-06584-5',
    doiUrl: 'https://doi.org/10.1007/s00894-025-06584-5',
    role: 'First Author',
    category: 'DFT Mechanisms',
    topics: ['CO₂ Capture', 'HEAP Conformers', 'Competitive Pathways', 'Explicit-Water DFT'],
    systemName: '3-(2-Hydroxyethylamino)propan-1-ol (HEAP)',
    systemFormula: 'HO–(CH₂)₂–NH–(CH₂)₃–OH',
    methods: ['M06-2X / cc-pVDZ', 'Gaussian 09', 'Multiwfn (BCP)'],
    originalAbstractLabel: 'Original Abstract (Journal of Molecular Modeling, 2025)',
    originalAbstractParagraphs: [
      'Context: The dual mechanism of water-bridged proton transfer in the reaction between CO2 and 3-(2-hydroxyethylamino)propan-1-ol (HEAP) is investigated using density functional theory (DFT) calculations. The proton transfer involved in CO2 absorption via HEAP with varying number of water molecules is studied. The change in the energetics of the reaction due to two different hydroxy groups present at different carbon chains of the molecule is discussed. The studies revealed that the hydroxy groups of the alkanol amines are not only involved in the initial binding with CO2 but also govern the energetics of the rate-determining step in the subsequent proton transfer by enhancing the efficiency of the CO2 absorption process.',
      'Method: The geometry optimizations and the calculations of thermochemical properties of the reactants, intermediates, transition states, and products are carried out at M06-2X/cc-pVDZ level of theory using Gaussian 09 software. The bond critical point analyses are carried out using Multiwfn program to get insight into different types of interactions between various species involved.',
    ],
    bibtex: `@article{rawat2025heap,
  title={Mechanistic insights into competitive water-bridged proton transfer during CO2 absorption via aqueous 3-(2-hydroxyethylamino)propan-1-ol},
  author={Rawat, Shivam and Ramachandran, C. N.},
  journal={Journal of Molecular Modeling},
  volume={32},
  pages={5},
  year={2025},
  publisher={Springer},
  doi={10.1007/s00894-025-06584-5}
}`,
    acsCitation:
      'Rawat, S.; Ramachandran, C. N. Mechanistic Insights into Competitive Water-Bridged Proton Transfer during CO2 Absorption via Aqueous 3-(2-Hydroxyethylamino)propan-1-ol. J. Mol. Model. 2025, 32, 5.',
  },
  {
    id: 'jml-2025-piperazine',
    title: 'Critical Role of Proton Transfer in CO₂ Absorption by Aqueous Piperazine: A Computational Study',
    authors: 'Rawat, S.; Ramachandran, C. N.',
    journal: 'Journal of Molecular Liquids',
    year: 2025,
    volumeIssuePages: '445, 129215',
    doi: '10.1016/j.molliq.2025.129215',
    doiUrl: 'https://doi.org/10.1016/j.molliq.2025.129215',
    role: 'First Author',
    category: 'DFT Mechanisms',
    topics: ['CO₂ Capture', 'Cyclic Diamine', 'Cooperative Nitrogen Sites', 'NBO & QTAIM'],
    systemName: 'Aqueous Piperazine (PZ)',
    systemFormula: 'HN(CH₂CH₂)₂NH',
    methods: ['DFT Mechanism', 'TS & IRC Validation', 'NBO', 'QTAIM (BCP)'],
    originalAbstractLabel: 'Original Paper Note & Verbatim PDF Excerpt (Elsevier Restricted Abstract)',
    originalAbstractParagraphs: [
      'Note: The publisher-hosted Elsevier abstract (ScienceDirect, DOI: 10.1016/j.molliq.2025.129215) is not openly exposed through public bibliographic APIs without gated access. Below is the exact unmodified excerpt from your Research Experience document (Page 4):',
      'In the piperazine study, I also investigated the cooperative effect of two nitrogen sites on CO2 absorption and proton transfer. This combination of reaction pathway, transition-state, IRC, and interaction analyses is directly relevant to computational studies of selectivity and reactivity in organic and metal-organic transformations.',
    ],
    bibtex: `@article{rawat2025piperazine,
  title={Critical role of proton transfer in CO2 absorption by aqueous piperazine: A computational study},
  author={Rawat, Shivam and Ramachandran, C. N.},
  journal={Journal of Molecular Liquids},
  volume={445},
  pages={129215},
  year={2025},
  publisher={Elsevier},
  doi={10.1016/j.molliq.2025.129215}
}`,
    acsCitation:
      'Rawat, S.; Ramachandran, C. N. Critical Role of Proton Transfer in CO2 Absorption by Aqueous Piperazine: A Computational Study. J. Mol. Liq. 2025, 445, 129215.',
  },
  {
    id: 'pccp-2025-hydrates',
    title:
      'The Nucleation and Growth of Methane Hydrates in the Presence of Phenylalanine and Tryptophan: A Comparative Molecular Dynamics Simulation Study',
    authors: 'Aashu; Rawat, S.; Ramachandran, C. N.',
    journal: 'Physical Chemistry Chemical Physics (PCCP)',
    year: 2025,
    volumeIssuePages: '27(20), 10591–10605',
    doi: '10.1039/d5cp00972c',
    doiUrl: 'https://doi.org/10.1039/d5cp00972c',
    role: 'Co-Author',
    category: 'Molecular Dynamics',
    topics: ['Gas Hydrates', 'Classical MD', 'Amino Acid Additives', 'Clathrate Cages'],
    systemName: 'CH₄ Hydrate + Phe / Trp',
    systemFormula: 'CH₄ · H₂O + Phenylalanine / Tryptophan',
    methods: ['Classical MD (270 K, 500 bar)', 'F4 Order Parameter', 'RDF & MSD', 'H-Bond Analysis'],
    originalAbstractLabel: 'Original Abstract (Physical Chemistry Chemical Physics, 2025)',
    originalAbstractParagraphs: [
      'A series of nanoscale molecular dynamics simulations are carried out at 270 K and 500 bar to explore the nucleation of hydrates using a mixture of water, methane and amino acids. Different concentrations of phenylalanine and tryptophan are used to study the nucleation and growth of methane hydrates. It is found that both amino acids promote the nucleation and growth of methane hydrates at lower concentrations. The formation of different types of rings, partially and fully formed cages formed between water molecules are analyzed. Hydrogen bond analysis revealed a decrease in the number of hydrogen bonds formed between water molecules in the presence of amino acids. Each molecule of phenylalanine and tryptophan forms five to six hydrogen bonds with water molecules. The formation of hydrate cages is analyzed using the F4 structural order parameter, which indicated the co-existence of the hydrate cages as well as the liquid phase. The analysis of the radial distribution function (RDF) obtained for different concentrations of phenylalanine and tryptophan confirmed the encapsulation of methane molecules inside various water cages. The studies revealed that, at high concentrations of phenylalanine and tryptophan, the amino acids act as an inhibitor delaying both the nucleation and the growth of the hydrates. The formation of the cages and the encapsulation of methane molecules are further supported using the mean square displacement of methane molecules.',
    ],
    bibtex: `@article{aashu2025nucleation,
  title={The nucleation and growth of methane hydrates in the presence of phenylalanine and tryptophan: a comparative molecular dynamics simulation study},
  author={Aashu and Rawat, Shivam and Ramachandran, C. N.},
  journal={Physical Chemistry Chemical Physics},
  volume={27},
  number={20},
  pages={10591--10605},
  year={2025},
  publisher={Royal Society of Chemistry},
  doi={10.1039/d5cp00972c}
}`,
    acsCitation:
      'Aashu; Rawat, S.; Ramachandran, C. N. The Nucleation and Growth of Methane Hydrates in the Presence of Phenylalanine and Tryptophan: A Comparative Molecular Dynamics Simulation Study. Phys. Chem. Chem. Phys. 2025, 27 (20), 10591–10605.',
  },
  {
    id: 'md-prep-tertiary-amines',
    title:
      'Classical MD Simulations of CO₂ Absorption in Aqueous Tertiary Alkanolamines (Due for Publishing)',
    authors: 'Rawat, S.; Ramachandran, C. N.',
    journal: 'Doctoral Molecular Dynamics Research · IIT Roorkee',
    year: 2026,
    volumeIssuePages: 'Due for Publishing',
    role: 'In Preparation',
    category: 'Molecular Dynamics',
    topics: ['Tertiary Alkanolamines', 'Concentration Effects', 'RDF & Contact Pairs', 'H-Bond Networks'],
    systemName: 'DMEA / 1,1-DMAP / 3,3-DMAP / DEEA',
    systemFormula: 'R₂N–(CH₂)ₙ–OH',
    methods: ['GROMACS MD', 'Number-Density Profiles', 'RDF', 'Contact-Pair & H-Bond Analysis'],
    originalAbstractLabel: 'Verbatim Section from Research Statement PDF (Page 4)',
    originalAbstractParagraphs: [
      'In parallel, I conducted classical MD simulations of CO2 absorption in aqueous tertiary alkanolamines: N,N-dimethylethanolamine, 1,1-dimethylamino-2-propanol, 3,3-dimethylamino-1-propanol, and N,N-diethylethanolamine. I examined concentration-dependent behavior using number-density profiles, radial distribution functions, contact-pair analysis, and hydrogen-bond analysis. This work strengthened my ability to relate molecular-scale interactions and solution structure to a chemical process of practical interest. This work is due for publishing.',
    ],
    bibtex: `@unpublished{rawat2026tertiary,
  title={Concentration-dependent classical molecular dynamics of CO2 absorption in aqueous tertiary alkanolamines},
  author={Rawat, Shivam and Ramachandran, C. N.},
  note={Doctoral dissertation work, IIT Roorkee (due for publishing)},
  year={2026}
}`,
    acsCitation:
      'Rawat, S.; Ramachandran, C. N. Classical Molecular Dynamics of CO2 Absorption in Aqueous Tertiary Alkanolamines. Doctoral Research, IIT Roorkee (Due for Publishing).',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'quantum',
    label: 'Quantum Chemistry',
    tagline: 'Ab initio & DFT electronic structure engines',
    tools: [
      {
        name: 'Gaussian 09',
        role: 'Primary DFT Engine',
        usageNote: 'Transition-state optimization, frequency confirmation, IRC paths, and NBO wavefunctions across 3A1P, HEAP & PZ studies.',
      },
      {
        name: 'ORCA',
        role: 'Quantum Chemistry Suite',
        usageNote: 'High-accuracy DFT energetics, single-point refinements, and mechanistic catalysis workflows.',
      },
      {
        name: 'CP2K',
        role: 'Condensed-Phase / AIMD',
        usageNote: 'Periodic DFT and ab initio molecular dynamics modeling in explicit aqueous environments.',
      },
    ],
  },
  {
    id: 'mechanistic',
    label: 'Mechanistic & Wavefunction Analysis',
    tagline: 'Reaction coordinates & topological descriptors',
    tools: [
      {
        name: 'TS & IRC Validation',
        role: 'Pathway Verification',
        usageNote: 'Locating first-order saddle points (single imaginary frequency) and tracing exact reactant-to-product IRC corridors.',
      },
      {
        name: 'NBO Analysis',
        role: 'Orbital Charge Transfer',
        usageNote: 'Quantifying lone-pair → antibonding (n → σ*) donor–acceptor interactions driving proton relays.',
      },
      {
        name: 'QTAIM / BCP',
        role: 'Topological Bonding',
        usageNote: 'Evaluating electron density ρ(r) and Laplacian ∇²ρ(r) at Bond Critical Points along forming/breaking H-bonds.',
      },
    ],
  },
  {
    id: 'simulation',
    label: 'Molecular Simulation',
    tagline: 'Classical trajectories & enhanced sampling',
    tools: [
      {
        name: 'GROMACS',
        role: 'Classical MD Engine',
        usageNote: 'Multi-concentration aqueous tertiary alkanolamine simulations, RDFs, number-density profiles, and H-bond tracking.',
      },
      {
        name: 'LAMMPS',
        role: 'Particle Dynamics',
        usageNote: 'Large-scale condensed-phase molecular simulations and custom force-field evaluation.',
      },
      {
        name: 'PLUMED',
        role: 'Enhanced Sampling',
        usageNote: 'Collective-variable analysis and free-energy surface exploration coupled with MD engines.',
      },
    ],
  },
  {
    id: 'computing',
    label: 'Programming, HPC & Automation',
    tagline: 'Reproducible pipelines & emerging AI workflows',
    tools: [
      {
        name: 'Python Automation',
        role: 'Data & Workflow Scripting',
        usageNote: 'Automated Gaussian/MD log parsing, trajectory metrics, batch job prep, and statistical visualization.',
      },
      {
        name: 'Linux & HPC Admin',
        role: 'Cluster Computing',
        usageNote: 'Scientific software compilation, dependency troubleshooting, and parallel queue management on HPC clusters.',
      },
      {
        name: 'ML & AI for Chemistry',
        role: 'Active Upskilling Focus',
        usageNote: 'Integrating high-throughput DFT automation with machine-learning potentials and reactivity descriptors.',
      },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: '2019 – 2026',
    degree: 'Ph.D. in Chemistry',
    institution: 'Indian Institute of Technology Roorkee (IIT Roorkee)',
    location: 'Roorkee, India',
    details: 'Thesis: "Modelling of CO₂ Absorption by Aqueous Amines" · Supervisor: Dr. C. N. Ramachandran.',
    highlight: '3 First-Author + 1 Co-Author Peer-Reviewed Publications',
  },
  {
    period: '2017 & 2018',
    degree: 'CSIR-UGC NET-JRF Fellowship',
    institution: 'Council of Scientific & Industrial Research (India)',
    location: 'National Qualification',
    details: 'Qualified twice in Chemical Sciences with top national percentile ranks.',
    highlight: 'All India Rank 35 (2018) · All India Rank 41 (2017)',
  },
  {
    period: '2015 – 2017',
    degree: 'Master of Science (M.Sc.) in Chemistry',
    institution: 'Pt. L.M.S. P.G. Autonomous College, Rishikesh',
    location: 'H.N.B. Garhwal University',
    details: 'Graduate training across physical, organic, inorganic, and quantum chemistry foundations.',
  },
  {
    period: '2012 – 2015',
    degree: 'Bachelor of Science (B.Sc.) in PCM',
    institution: 'Pt. L.M.S. P.G. Autonomous College, Rishikesh',
    location: 'H.N.B. Garhwal University',
    details: 'Physics, Chemistry, and Mathematics undergraduate curriculum.',
  },
];

export const PHOTOS: PhotoItem[] = [
  {
    id: 'conference',
    src: './images/conference-ipsc2025.jpg',
    title: 'STTP 2025 & IPSC 2025 Volunteer',
    caption: 'Serving as an organizing volunteer during STTP 2025 & IPSC 2025 beside the Chandrayaan-1 Mission orbital exhibit.',
    contextTag: 'Conference & Outreach',
    location: 'Science Exhibition Gallery, 2025',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'memorial',
    src: './images/memorial-hussainiwala.jpg',
    title: 'National Martyrs Memorial Visit',
    caption: 'Paying tribute at the historic Hussainiwala National Martyrs Memorial honoring Shaheed Sukhdev, Bhagat Singh, and Rajguru.',
    contextTag: 'Travel & Heritage',
    location: 'Hussainiwala, Punjab',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'family',
    src: './images/family-moment.jpg',
    title: 'With My Son Vashishth',
    caption: 'Happy moments with my beautiful son Vashishth—my favorite reason to step away from MD trajectories and code.',
    contextTag: 'Family',
    location: 'Rishikesh, India',
    aspectClass: 'aspect-[3/4]',
  },
];

export const ONGOING_PROJECT = {
  name: 'Shivam Explains',
  url: 'https://shivamexplains.com',
  tagline: 'Free Educational Platform for High School to Postgraduate Science & Competitive Exams',
  mission:
    'I am building Shivam Explains as a completely free educational website to help students from high school through postgraduate levels master concepts and crack competitive exams. I am always available to help students, and anyone interested in teaching, content creation, or building open educational resources is warmly invited to join my projects.',
  exams: [
    {
      name: 'CSIR-NET',
      level: 'Postgraduate / Research Fellowship',
      focus: 'Quantum Chemistry, Spectroscopy, Chemical Kinetics, Thermodynamics & Organometallics',
    },
    {
      name: 'GATE',
      level: 'Postgraduate / Doctoral Admission',
      focus: 'Physical, Organic & Inorganic Chemistry problem solving and conceptual derivations',
    },
    {
      name: 'IIT-JAM',
      level: 'Undergraduate → M.Sc. Entrance',
      focus: 'Core undergraduate Chemistry, numerical practice, and foundational physical principles',
    },
    {
      name: 'IIT-JEE',
      level: 'High School (Main & Advanced)',
      focus: 'Deep conceptual clarity across physical, organic, and inorganic chemistry problem sets',
    },
    {
      name: 'NEET',
      level: 'High School / Pre-Medical',
      focus: 'Clear, structured chemistry notes and high-yield exam practice for medical aspirants',
    },
  ],
  subjects: [
    {
      name: 'Chemistry',
      status: 'Active Now',
      active: true,
      note: 'Currently building comprehensive notes, derivations, and exam-oriented practice sets.',
    },
    {
      name: 'Physics',
      status: 'Planned Next',
      active: false,
      note: 'Expanding into mechanics, thermodynamics, electromagnetism, and quantum foundations.',
    },
    {
      name: 'Mathematics',
      status: 'Planned Next',
      active: false,
      note: 'Calculus, linear algebra, differential equations, and numerical problem solving.',
    },
    {
      name: 'Biology',
      status: 'Planned Next',
      active: false,
      note: 'Molecular biology, biochemistry, and high-yield competitive exam modules.',
    },
  ],
};

export interface ReadingItem {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  status: 'Currently Learning' | 'Currently Reading' | 'Favorite Standard Reference';
  description: string;
  topics: string[];
}

export const LEARNING_AND_BOOKS: ReadingItem[] = [
  {
    id: 'deepmd',
    badge: 'ML Interatomic Potentials',
    title: 'DeePMD-kit (Deep Potential Molecular Dynamics)',
    subtitle: 'DeepModeling Open-Source Framework',
    status: 'Currently Learning',
    description:
      'Learning how to train neural-network Deep Potential (DP) energy and force models from DFT reference datasets and couple them with MD engines like LAMMPS and GROMACS to run ab initio-accuracy dynamics at large scales.',
    topics: ['Deep Potential Models', 'DFT-to-MD Bridging', 'LAMMPS / GROMACS Integration'],
  },
  {
    id: 'numerical-recipes',
    badge: 'Scientific Computing',
    title: 'Numerical Recipes: The Art of Scientific Computing',
    subtitle: 'William H. Press, Saul A. Teukolsky, William T. Vetterling & Brian P. Flannery',
    status: 'Currently Reading',
    description:
      'Currently reading this classic scientific computing reference to sharpen algorithmic intuition in numerical integration, ODE solvers, linear algebra, Fourier methods, and optimization routines.',
    topics: ['ODE Integrators', 'Linear Algebra & Eigenproblems', 'Optimization & FFT'],
  },
  {
    id: 'frenkel-smit',
    badge: 'Standard MD Reference',
    title: 'Understanding Molecular Simulation: From Algorithms to Applications',
    subtitle: 'Daan Frenkel & Berend Smit',
    status: 'Favorite Standard Reference',
    description:
      'A foundational molecular simulation textbook I regularly return to for statistical mechanics rigor, ensemble sampling, free-energy methods, and Monte Carlo / MD algorithm derivations.',
    topics: ['Statistical Mechanics', 'Free-Energy Sampling', 'MD & Monte Carlo'],
  },
  {
    id: 'allen-tildesley',
    badge: 'Standard MD Reference',
    title: 'Computer Simulation of Liquids',
    subtitle: 'Michael P. Allen & Dominic J. Tildesley',
    status: 'Favorite Standard Reference',
    description:
      'Classic liquid-state simulation bible covering periodic boundary conditions, force evaluations, time-correlation functions, radial distribution functions, and trajectory analysis.',
    topics: ['Liquid Structure & RDFs', 'Verlet Integrators', 'Time-Correlation Functions'],
  },
];
