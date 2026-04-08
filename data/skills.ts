export interface SkillCategory {
  heading: string
  skills: string[]
}

export interface Language {
  name: string
  level: string
  pct: number // 0–100
}

export const skillCategories: SkillCategory[] = [
  {
    heading: 'Engineering & Simulation',
    skills: [
      'SolidWorks',
      'ANSYS Fluent',
      'ANSYS SpaceClaim',
      'Fusion 360',
      'FEA (Finite Element Analysis)',
      'CFD',
      'Thermodynamic Cycle Modelling',
      'Shaft & Machine Element Design',
      'Fluid Mechanics',
      'Heat Transfer',
      'Mechanical Testing',
    ],
  },
  {
    heading: 'Programming',
    skills: ['Python', 'JavaScript', 'HTML', 'C / C++', 'Arduino (C)', 'MATLAB', 'VBA (Excel)'],
  },
  {
    heading: 'Data & Scientific Computing',
    skills: [
      'NumPy',
      'SciPy',
      'pandas',
      'matplotlib',
      'CoolProp',
      'Numerical Methods (RK4, Gauss-Seidel)',
      'Parametric Analysis',
      'Data Visualisation',
    ],
  },
  {
    heading: 'Tools & Software',
    skills: [
      'Excel (inc. VBA macros)',
      'LaTeX',
      'Gaphor (SysML)',
      'LTSpice',
      'Jupyter Notebooks',
      'Git',
      'Microsoft Office',
    ],
  },
  {
    heading: 'Testing & Manufacturing',
    skills: [
      'Charpy Impact Testing',
      'Vickers Hardness Testing',
      'Tensile Testing',
      'Spectrometric Analysis',
      'CNC Machining',
      'Lathe Operation',
      '3D Printing / Prototyping',
      'Technical Drawings',
    ],
  },
]

export const languages: Language[] = [
  { name: 'English', level: 'Native', pct: 100 },
  { name: 'Amharic', level: 'Native', pct: 100 },
  { name: 'Arabic', level: 'Basic', pct: 20 },
]
