import type { ImageMetadata } from 'astro';

// Text in [brackets] is a placeholder: it is shown greyed out until you replace it.
// Find the remaining ones with:  grep -rn '\[' src/data
// Empty strings ('') hide the item instead.

export const profile = {
  name: 'Hodaka Mori',
  initials: 'HM',
  /** To show a photo, put it in src/assets/ and import it here, e.g.
   *  import photo from '../assets/photo.jpg';  then  photo: photo as ImageMetadata | undefined */
  photo: undefined as ImageMetadata | undefined,
  position: 'Researcher / Engineering Manager',
  /** One line each under the position in the sidebar. */
  affiliation: ['Preferred Networks, Inc.'],
  /** Empty hides the location line. */
  location: '',
  bio: [
    'I work on molecular simulation of polymers and interfaces, combining universal machine-learning interatomic potentials with molecular dynamics, and on software for seeing and interacting with simulations: a molecular viewer that runs in notebooks, browsers and editors, and real-time interactive molecular dynamics.',
    'I joined Preferred Networks in 2023 after thirteen years in industry: adhesive research at Toagosei and materials engineering at DENSO, during which I received my Ph.D. in engineering science from Osaka University (2019) for molecular dynamics studies of resin–metal interfaces. Since 2020 I have also worked as an independent technical consultant.',
  ],
  /** Sidebar links. A link with an empty href is not shown. */
  links: [
    { label: 'GitHub', href: 'https://github.com/hodakamori', icon: 'github' },
    { label: 'ORCID', href: 'https://orcid.org/0009-0006-2647-576X', icon: 'orcid' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/hodaka-mori-146b61ba/', icon: 'linkedin' },
    { label: 'Google Scholar', href: '', icon: 'scholar' },
    { label: 'Email', href: '', icon: 'mail' },
  ],
  research: [
    {
      title: 'Reactive simulations with machine-learning potentials',
      text: 'Polymerization and reactions in condensed phases with universal machine-learning interatomic potentials: time-dependent bond boosting, a PFP/MM hybrid for large systems, and topology reconstruction.',
    },
    {
      title: 'Resin–metal interfaces and adhesion',
      text: 'All-atom molecular dynamics of how resins fill nano-pores on metal surfaces and how the interface relaxes, from my doctoral work.',
    },
    {
      title: 'Real-time interactive molecular dynamics',
      text: 'Pulling on atoms of a running simulation. Input becomes a bias force, so the dynamics stay physical.',
    },
    {
      title: 'Molecular visualization that works everywhere',
      text: 'One Rust parser core for WebAssembly and Python, so a file reads the same in a notebook, a browser or an editor.',
    },
  ],
};

/** Business name for consulting work. Empty leaves it out of the text. */
const businessName = 'Tech Office Mori';
const through = businessName ? `, through ${businessName}` : '';
const Through = businessName ? `Through ${businessName}, I` : 'I';

export const business = {
  name: businessName,
  /** Shows the "Available for projects" box in the sidebar. */
  available: true,
  /** Address the "Get in touch" buttons write to. Empty hides those buttons. */
  email: '',
  summary: `Scientific software and molecular simulation${through}.`,
  pitch: `${Through} take on projects in scientific software and molecular simulation for companies and research groups.`,
  intro: `${Through} help companies and research groups build software for molecular simulation: from a one-off visualization to a maintained tool.`,
  services: [
    {
      icon: 'code',
      title: 'Scientific software',
      text: 'Fast, tested tools for simulation data: parsers, analysis pipelines and apps in Rust, Python and TypeScript.',
    },
    {
      icon: 'eye',
      title: 'Molecular visualization',
      text: 'Interactive viewers and figures for the web, Jupyter and VS Code, built on megane.',
    },
    {
      icon: 'atom',
      title: 'Simulation & interactive MD',
      text: 'MD workflows and hands-on, real-time simulations for research, teaching and outreach.',
    },
  ],
  steps: [
    { title: 'Get in touch', text: 'Tell me about your data, your goal and your timeline.' },
    { title: 'Scope', text: 'We agree on deliverables, schedule and cost.' },
    { title: 'Build & hand over', text: 'Tested, documented code, with support afterwards if you need it.' },
  ],
};
