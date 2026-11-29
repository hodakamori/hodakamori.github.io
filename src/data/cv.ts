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
    { period: '2024–present', title: 'Engineering Manager', detail: 'Preferred Networks, Inc.' },
    { period: '2023–present', title: 'Researcher', detail: 'Preferred Networks, Inc.' },
    { period: '2020–present', title: 'Technical Consultant (freelance)', detail: 'Tech Office Mori' },
    { period: '2017–2023', title: 'Project Assistant Manager', detail: 'DENSO Corporation' },
    { period: '2015–2016', title: 'Materials Engineer', detail: 'DENSO Corporation' },
    { period: '2010–2015', title: 'Scientific Researcher', detail: 'Toagosei Co., Ltd.' },
  ] as CvEntry[],
  education: [
    { period: '2016–2019', title: 'Ph.D. in Engineering Science', detail: 'Osaka University' },
    { period: '2008–2010', title: "Master's degree in Industrial Strategy Engineering", detail: 'Nagoya Institute of Technology' },
  ] as CvEntry[],
  projects: [
    {
      period: '2016–2023',
      title: 'Collaborator, Post-K Priority Issue 7, Sub-issue (f): High-performance chemicals',
      detail: 'MEXT flagship supercomputer program (ポスト京 重点課題7 サブ課題f『高機能化学品』)',
    },
  ] as CvEntry[],
  awards: [
    {
      period: '2020',
      title: 'Silver medal (24th of 481), SIGNATE Hiroshima Quest 2020 #stayhome, pitch-type prediction',
      detail: 'SIGNATE data science competition',
    },
  ] as CvEntry[],
  patents: [
    { period: '2018', title: '粘着剤組成物およびその用途 (pressure-sensitive adhesive composition and its use)', detail: 'JP 6323041' },
    { period: '2018', title: '粘着付与剤、粘着剤組成物およびその用途 (tackifier, pressure-sensitive adhesive composition and their use)', detail: 'JP 6287331' },
  ] as CvEntry[],
  skills: [
    { area: 'Simulation', items: 'Molecular dynamics, machine-learning interatomic potentials, phase-field methods, OpenMM, LAMMPS' },
    { area: 'Machine learning', items: 'PyTorch, scikit-learn, Gaussian processes, graph neural networks, Bayesian optimization' },
    { area: 'Languages', items: 'Python, Rust, TypeScript, C++' },
    { area: 'Web & graphics', items: 'WebAssembly, Three.js / WebGL, React' },
    { area: 'Infrastructure', items: 'AWS, Terraform, Slurm' },
  ],
};
