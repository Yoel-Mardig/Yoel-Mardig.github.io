export interface ProjectCard {
  slug: string
  title: string
  description: string
  tags: string[]
  category: 'engineering' | 'data'
  coverImage?: string
}

export const selectedProjects: ProjectCard[] = [
  {
    slug: 'sco2-brayton-fyp',
    title: 'Thermodynamic Modelling of Supercritical CO₂ Brayton Cycle',
    description: 'A Python-based steady-state simulation of a MW-scale recuperated sCO₂ power cycle, developed to inform the design of Africa\'s first sCO₂ test facility.',
    tags: ['Python', 'Thermofluid Modelling', 'Research Methods', 'Excel'],
    category: 'engineering',
    coverImage: '/assets/projects/sco2-brayton-fyp/figure-1.png',
  },
  {
    slug: 'sliding-vane-pump',
    title: 'Development of a Spring-Assisted Sliding Vane Pump for Veterinary Dosing Applications',
    description: 'A proof-of-concept positive displacement pump designed from first principles for precise, low-flow-rate fluid delivery in veterinary infusion systems.',
    tags: ['CAD & 3D Modelling', 'Computational & Numerical Methods', 'Engineering Analysis', 'Design Engineering', 'Manufacturing Processes'],
    category: 'engineering',
    coverImage: '/assets/projects/sliding-vane-pump/figure-1.png',
  },
  {
    slug: 'transmission-vibration',
    title: 'Vibrational Analysis of a Geared Transmission System',
    description: 'A first-principles derivational and numerical study of the torsional dynamics of a motor-gear-rotor drivetrain, aimed at minimising oscillatory behaviour during transient loading.',
    tags: ['Python', 'Numerical Methods', 'Engineering Analysis', 'Spreadsheet Tools'],
    category: 'engineering',
    coverImage: '/assets/projects/transmission-vibration/figure-1.png',
  },
]
