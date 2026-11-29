// Curriculum vitae. Invited talks are taken from publications.ts (type: 'talk', note: 'Invited').
// Text in [brackets] is a placeholder and is shown greyed out. An empty list hides its section.

export interface CvEntry {
  period: string;
  title: string;
  detail?: string;
}

export const cv = {
  updated: 'November 2026',
  /** Path of a PDF version, e.g. '/cv.pdf' with the file in public/. Empty hides the button. */
  pdf: '',
  positions: [
    { period: '[20XX]–present', title: 'Preferred Networks, Inc.', detail: '[Position]' },
    { period: '[20XX]–[20XX]', title: 'DENSO Corporation', detail: '[Position]' },
    { period: '[20XX]–[20XX]', title: 'Toagosei Co., Ltd.', detail: '[Position]' },
  ] as CvEntry[],
  education: [
    {
      period: '2019',
      title: 'Ph.D., Osaka University',
      detail: 'Thesis: Pore Effects and Local Viscoelasticity at Resin-Metal Interfaces Studied by MD Simulation',
    },
  ] as CvEntry[],
  awards: [] as CvEntry[],
  skills: [
    { area: 'Simulation', items: 'Molecular dynamics, machine-learning interatomic potentials, phase-field methods, OpenMM, LAMMPS' },
    { area: 'Machine learning', items: 'PyTorch, scikit-learn, Gaussian processes, graph neural networks, Bayesian optimization' },
    { area: 'Languages', items: 'Python, Rust, TypeScript, C++' },
    { area: 'Web & graphics', items: 'WebAssembly, Three.js / WebGL, React' },
    { area: 'Infrastructure', items: 'AWS, Terraform, Slurm' },
  ],
};
