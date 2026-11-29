// Your name as it appears in author lists; it is highlighted automatically.
export const me = 'H. Mori';

export type PubType = 'journal' | 'conference' | 'preprint' | 'manuscript' | 'thesis' | 'article' | 'talk';

/** Order here is the order of the filter buttons on the Publications page. */
export const typeLabels: Record<PubType, string> = {
  journal: 'Journal article',
  preprint: 'Preprint',
  manuscript: 'Manuscript',
  thesis: 'Doctoral thesis',
  article: 'Article (in Japanese)',
  conference: 'Conference paper',
  talk: 'Talk',
};

export interface Publication {
  title: string;
  authors: string[];
  venue: string;
  year: number | string;
  type: PubType;
  /** e.g. "Invited" (an invited talk is also listed in the CV) */
  note?: string;
  /** Shown under "Selected publications" on the top page. */
  selected?: boolean;
  /** The title links to the first entry. */
  links?: { label: string; href: string }[];
}

export const publications: Publication[] = [
  // ---- 2026 ----
  {
    title: 'CoTAR: Topology and Atomic State Reconstruction in Condensed Phases',
    authors: ['H. Mori', 'Y. Miyazaki', 'T. Kikkawa'],
    venue: 'J. Chem. Inf. Model. 66, 12507–12517',
    year: 2026,
    type: 'journal',
    selected: true,
    links: [
      { label: 'DOI', href: 'https://doi.org/10.1021/acs.jcim.6c02184' },
      { label: 'arXiv', href: 'https://arxiv.org/abs/2606.27636' },
    ],
  },
  {
    title:
      'Ready-to-Use Polymerization Simulations Combining Universal Machine Learning Interatomic Potential with Time-Dependent Bond Boosting for Polymer and Interface Design',
    authors: ['H. Mori', 'S. Tonogai', 'Y. Miyazaki', 'A. Hayashi', 'M. Takayanagi'],
    venue: 'J. Phys. Chem. B 130, 2710–2720',
    year: 2026,
    type: 'journal',
    selected: true,
    links: [
      { label: 'DOI', href: 'https://doi.org/10.1021/acs.jpcb.5c08192' },
      { label: 'arXiv', href: 'https://arxiv.org/abs/2511.22874' },
    ],
  },
  {
    title:
      'PFP/MM: A Hybrid Approach Combining a Universal Neural Network Potential with Classical Force Fields for Large-Scale Reactive Simulations',
    authors: ['Y. Miyazaki', 'A. Tomita', 'A. Hayashi', 'S. Takamoto', 'M. Takemoto', 'H. Mori'],
    venue: 'arXiv:2603.16061',
    year: 2026,
    type: 'preprint',
    links: [{ label: 'arXiv', href: 'https://arxiv.org/abs/2603.16061' }],
  },
  {
    title: 'megane: a Rust/WebAssembly molecular viewer for notebooks, browsers, and editors',
    authors: ['H. Mori'],
    venue: 'In preparation',
    year: 2026,
    type: 'manuscript',
    links: [
      { label: 'Code', href: 'https://github.com/megane-labs/megane' },
      { label: 'Docs', href: 'https://megane-labs.github.io/megane/' },
    ],
  },
  // ---- 2025 ----
  {
    title: 'PARC: An Autonomous Self-Reflective Coding Agent for Robust Execution of Long-Horizon Tasks',
    authors: ['Y. Orimo', 'I. Kurata', 'H. Mori', 'R. Okuno', 'R. Sawada', 'D. Okanohara'],
    venue: 'arXiv:2512.03549',
    year: 2025,
    type: 'preprint',
    links: [{ label: 'arXiv', href: 'https://arxiv.org/abs/2512.03549' }],
  },
  // ---- 2022 ----
  {
    title: '分子シミュレーションと機械学習の融合による有機物間の飽和溶解度の半定量予測',
    authors: ['H. Mori'],
    venue: 'Ensemble (Molecular Simulation Society of Japan)',
    year: 2022,
    type: 'article',
    links: [{ label: 'CiNii', href: 'https://cir.nii.ac.jp/crid/1390013474494974080' }],
  },
  // ---- 2019 ----
  {
    title: 'Local viscoelasticity at resin-metal interface analyzed with spatial-decomposition formula for relaxation modulus',
    authors: ['H. Mori', 'N. Matubayasi'],
    venue: 'J. Chem. Phys. 151, 114904',
    year: 2019,
    type: 'journal',
    selected: true,
    links: [{ label: 'DOI', href: 'https://doi.org/10.1063/1.5109599' }],
  },
  {
    title: 'Pore Effects and Local Viscoelasticity at Resin-Metal Interfaces Studied by MD Simulation',
    authors: ['H. Mori'],
    venue: 'Ph.D. thesis, Osaka University',
    year: 2019,
    type: 'thesis',
    links: [{ label: 'DOI', href: 'https://doi.org/10.18910/76211' }],
  },
  // ---- 2018 ----
  {
    title: 'Efficient scheme for calculating work of adhesion between a liquid and polymer-grafted substrate',
    authors: ['M. Uranagase', 'S. Ogata', 'K. Tanaka', 'H. Mori', 'S. Tajima'],
    venue: 'J. Chem. Phys. 149, 064703',
    year: 2018,
    type: 'journal',
    links: [{ label: 'DOI', href: 'https://doi.org/10.1063/1.5028323' }],
  },
  {
    title:
      'Resin filling into nano-sized pore on metal surface analyzed by all-atom molecular dynamics simulation over a variety of resin and pore sizes',
    authors: ['H. Mori', 'N. Matubayasi'],
    venue: 'Polymer 150, 360–370',
    year: 2018,
    type: 'journal',
    selected: true,
    links: [{ label: 'DOI', href: 'https://doi.org/10.1016/j.polymer.2018.06.052' }],
  },
  {
    title: 'MD simulation analysis of resin filling into nano-sized pore formed on metal surface',
    authors: ['H. Mori', 'N. Matubayasi'],
    venue: 'Appl. Surf. Sci. 427, 1084–1091',
    year: 2018,
    type: 'journal',
    links: [{ label: 'DOI', href: 'https://doi.org/10.1016/j.apsusc.2017.08.123' }],
  },
  // ---- 2015 ----
  {
    title: 'タッキファイヤーの表面偏析を利用したタッチパネル用粘着剤の耐発泡性向上',
    authors: ['K. Nakamura', 'H. Mori'],
    venue: 'TREND (Toagosei Group Research Annual Report)',
    year: 2015,
    type: 'article',
    links: [{ label: 'CiNii', href: 'https://cir.nii.ac.jp/crid/1524232505806582912' }],
  },
  // ---- 2014 ----
  {
    title: 'Improvement of Blister Resistance for Optically Clear Pressure-Sensitive Adhesive by Surface Segregation of Tackifier',
    authors: ['K. Nakamura', 'H. Mori'],
    venue: 'J. Adhes. Soc. Jpn. 50, 229–234',
    year: 2014,
    type: 'journal',
    links: [{ label: 'DOI', href: 'https://doi.org/10.11618/adhesion.50.229' }],
  },
  {
    title: 'プラスチック板から発生するガスと粘着剤の発泡の関係',
    authors: ['H. Mori', 'M. Shirasaki'],
    venue: 'TREND (Toagosei Group Research Annual Report)',
    year: 2014,
    type: 'article',
    links: [{ label: 'CiNii', href: 'https://cir.nii.ac.jp/crid/1521417756041065984' }],
  },
];
