import type { ImageMetadata } from 'astro';
import meganeImg from '../assets/software/megane.png';
import livemdImg from '../assets/software/livemd.png';
import torchPfImg from '../assets/software/torch-pf.png';

export interface Software {
  name: string;
  tagline: string;
  description: string;
  highlights?: string[];
  tags: string[];
  role: string;
  /** Licence name, shown as a tag on the Software page. */
  license?: string;
  /** Short status shown after the name, e.g. "Private repository". */
  note?: string;
  links: { label: string; href: string }[];
  image?: ImageMetadata;
  imageAlt?: string;
  /** CSS object-position for the thumbnail crop. */
  imagePosition?: string;
  /** Icon shown when there is no image (see components/Icon.astro). */
  icon?: string;
}

export const software: Software[] = [
  {
    name: 'megane',
    tagline: 'Spectacles for atomistic data',
    description:
      'A molecular viewer for structures, MD trajectories, volumetric data and spectra that runs the same way wherever you open a file.',
    highlights: [
      '26 file formats parsed by one Rust core, compiled to WebAssembly and Python',
      'The same viewer in Jupyter, JupyterLab, the web, React and VS Code',
      'Over a million atoms at 60 fps with GPU impostor rendering',
      'Visual pipeline editor, structure builder, and VR/AR viewing',
    ],
    tags: ['Rust', 'WebAssembly', 'TypeScript', 'Three.js', 'Python'],
    role: 'Creator',
    license: 'MIT',
    links: [
      { label: 'GitHub', href: 'https://github.com/megane-labs/megane' },
      { label: 'Docs', href: 'https://megane-labs.github.io/megane/' },
      { label: 'PyPI', href: 'https://pypi.org/project/megane/' },
      { label: 'npm', href: 'https://www.npmjs.com/package/megane-viewer' },
    ],
    image: meganeImg,
    imageAlt: 'megane showing a water droplet next to its visualization pipeline',
  },
  {
    name: 'LiveMD',
    tagline: 'Real-time interactive molecular dynamics',
    description:
      'Infrastructure that connects MD engines to interactive clients, so a running simulation can be pulled, poked and shared from a browser.',
    highlights: [
      'User input becomes a bias force, never overwritten coordinates',
      'Engine-agnostic design: OpenMM today, other engines through the same API',
      'Shared sessions in which several people steer one simulation',
    ],
    tags: ['Python', 'OpenMM', 'WebSocket', 'TypeScript'],
    role: 'Creator',
    license: 'MIT',
    // The source repository is private; link the hosted app instead.
    links: [{ label: 'App', href: 'https://livemd.tech-office-mori.com/' }],
    image: livemdImg,
    imageAlt: 'A gold nanowire being stretched in the LiveMD studio',
    imagePosition: '30% center',
  },
  {
    name: 'megane-rdkit',
    tagline: 'RDKit for the browser',
    description:
      'RDKit compiled to WebAssembly, adding the ETKDG 3D conformer embedding and MMFF94/UFF minimization that the official RDKit.js does not ship.',
    tags: ['C++', 'Emscripten', 'RDKit'],
    role: 'Creator',
    license: 'BSD-3-Clause',
    links: [
      { label: 'GitHub', href: 'https://github.com/hodakamori/megane-rdkit' },
      { label: 'npm', href: 'https://www.npmjs.com/package/megane-rdkit' },
    ],
  },
  {
    name: 'torch-pf',
    tagline: 'Phase-field simulation of polymers in PyTorch',
    description: 'A phase-field library for 2D and 3D polymer systems with GPU-accelerated spectral (FFT) solvers.',
    highlights: [
      'Cahn–Hilliard and Ohta–Kawasaki models in a single solver',
      'Spinodal decomposition, nucleation and block-copolymer microphase separation',
      'Solid walls and wetting through a surface-energy term',
    ],
    tags: ['Python', 'PyTorch', 'Phase field'],
    role: 'Creator',
    links: [{ label: 'GitHub', href: 'https://github.com/hodakamori/torch-pf' }],
    image: torchPfImg,
    imageAlt: 'Lamellar and cylindrical block-copolymer morphologies from an Ohta–Kawasaki simulation',
    imagePosition: 'center',
  },
  {
    name: 'cloud-hpc-template',
    tagline: 'An HPC cluster on AWS in one command',
    description:
      'A Terraform template that builds a Slurm cluster on AWS ParallelCluster, with autoscaling CPU/GPU queues, shared EFS storage and Slurm accounting in RDS.',
    highlights: [
      'Compute scales to zero when idle',
      'Private subnets by default, torn down with one command',
      'LAMMPS build and benchmark scripts to verify the cluster',
    ],
    tags: ['Terraform', 'AWS', 'Slurm', 'HPC'],
    role: 'Creator',
    links: [{ label: 'GitHub', href: 'https://github.com/hodakamori/cloud-hpc-template' }],
    icon: 'server',
  },
  {
    name: 'ml-tutorial',
    tagline: 'Machine learning for chemistry and materials',
    description:
      'Hands-on Jupyter notebooks on 56 topics, from descriptors and regression to Bayesian optimization, SHAP, symbolic regression, generative models, graph neural networks, docking and quantum chemistry.',
    tags: ['Python', 'Jupyter', 'scikit-learn', 'PyTorch', 'RDKit'],
    role: 'Author',
    links: [{ label: 'GitHub', href: 'https://github.com/hodakamori/ml-tutorial' }],
    icon: 'notebook',
  },
];
