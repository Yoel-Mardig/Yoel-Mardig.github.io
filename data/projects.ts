export interface ProjectImage {
  src: string
  alt: string
  caption: string
}

export interface Project {
  slug: string
  title: string
  course: string
  year: string
  description: string
  tags: string[]
  featuredTag: string
  images: ProjectImage[]
  link?: string
  category: 'engineering' | 'data-ai' | 'mixed'
}

export const projects: Project[] = [
  {
    slug: 'sco2-brayton-fyp',
    title: 'Thermodynamic Modelling of Supercritical CO₂ Brayton Cycle',
    course: 'MEC 4128S — Final Year Research Project',
    year: 'Year 4, 2025',
    description:
      'Developed a progressively refined Python thermodynamic model (8 solver versions) of a recuperated sCO₂ Brayton power cycle for MW-scale power generation. Implemented a discretized recuperator model capturing real-gas cp variation near the pseudo-critical point via CoolProp. Conducted a full parametric analysis across pressure ratio, temperature limits, and recuperator effectiveness, with results stored as CSV and analysed via Excel pivot tables.',
    tags: ['Python', 'Thermofluid Modelling', 'Research Methods', 'Excel'],
    featuredTag: 'Python',
    images: [],
    category: 'mixed',
  },
  {
    slug: 'cfd-solar-panels',
    title: 'CFD Validation — Convective Heat Transfer over Solar Panels',
    course: 'MEC 4125F — Thermofluids IV',
    year: 'Year 4, 2025',
    description:
      'Built a 2D flat-plate CFD model in ANSYS Fluent (SpaceClaim geometry, Fluent Meshing) to determine the convective heat transfer coefficient for forced airflow over a solar panel under Cape Town operating conditions. Conducted a three-level mesh refinement study (50×50 to 200×200) and validated against the Pohlhausen empirical correlation (Re < 5×10⁵), achieving an RMSE relative error of 6.42% on the finest mesh.',
    tags: ['ANSYS Fluent', 'CFD', 'Heat Transfer', 'Mesh Refinement', 'Python'],
    featuredTag: 'ANSYS Fluent',
    images: [],
    category: 'engineering',
  },
  {
    slug: 'ocgt-analysis',
    title: 'Open-Cycle Gas Turbine Thermodynamic Analysis',
    course: 'MEC 4125F — Thermofluids IV',
    year: 'Year 4, 2025',
    description:
      'Analysed a 118 kg/s OCGT burning a 75% CH₄ / 25% C₃H₈ fuel blend (1450°C outlet) relevant to South African load-shedding. Computed compressor and turbine work, flue gas composition, combustion heat loss, generator output (44.6 MW nominal), and cycle efficiency via hand calculations and CoolProp-based Python scripts. A parametric improvement scenario yielded a 60.7% power increase.',
    tags: ['Python', 'CoolProp', 'Combustion', 'Thermodynamics', 'Gas Turbines'],
    featuredTag: 'Thermodynamics',
    images: [],
    category: 'mixed',
  },
  {
    slug: 'hvac-cooling-coil',
    title: 'HVAC Cooling Coil — Psychrometric Analysis',
    course: 'MEC 4125F — Thermofluids IV',
    year: 'Year 4, 2025',
    description:
      'Completed a full psychrometric analysis of an air conditioning system combining return and outdoor air streams through a cooling and dehumidification coil. Built a 50-segment discretized coil model in Python with an iterative solver (relaxation factor 0.5, convergence tolerance 10⁻⁴) using CoolProp HAPropsSI for humid air properties, obtaining a cooling load of −148.3 kW and UA of 9.92 kW/K.',
    tags: ['Python', 'CoolProp', 'Psychrometrics', 'HVAC', 'NumPy', 'Iterative Solver'],
    featuredTag: 'Python',
    images: [],
    category: 'mixed',
  },
  {
    slug: 'transmission-vibration',
    title: 'Vibrational Analysis of a Geared Transmission System',
    course: 'MEC 4047F — Mechanical Vibrations',
    year: 'Year 4, 2025',
    description:
      'A first-principles derivational and numerical study of the torsional dynamics of a motor-gear-rotor drivetrain, aimed at minimising oscillatory behaviour during transient loading.',
    tags: ['Python', 'Numerical Methods', 'Engineering Analysis', 'Spreadsheet Tools'],
    featuredTag: 'Python',
    images: [],
    category: 'mixed',
  },
  {
    slug: 'systems-engineering-robot',
    title: 'Robotic Coffee Barista — Systems Engineering',
    course: 'MEC 4108S — Systems Design',
    year: 'Year 4, 2025',
    description:
      'Led the systems engineering lifecycle for a robotic coffee barista system across six group assignments. Conducted stakeholder analysis and interviews, elicited and documented system requirements with full traceability matrices, produced SysML block definition diagrams (BDD) and internal block diagrams (IBD) in Gaphor, and developed a comprehensive validation plan covering normal operation and edge-case scenarios.',
    tags: ['SysML', 'Gaphor', 'Systems Engineering', 'INCOSE', 'Requirements Engineering'],
    featuredTag: 'Systems Engineering',
    images: [],
    category: 'engineering',
  },
  {
    slug: 'sliding-vane-pump',
    title: 'Development of a Spring-Assisted Sliding Vane Pump for Veterinary Dosing Applications',
    course: 'MEC 4124W — Engineering Product Design',
    year: 'Year 4, 2025',
    description:
      'A proof-of-concept positive displacement pump designed from first principles for precise, low-flow-rate fluid delivery in veterinary infusion systems.',
    tags: ['CAD & 3D Modelling', 'Computational & Numerical Methods', 'Engineering Analysis', 'Design Engineering', 'Manufacturing Processes'],
    featuredTag: 'CAD & 3D Modelling',
    images: [],
    category: 'engineering',
  },
  {
    slug: 'shaft-design',
    title: 'Shaft Design — Fatigue and Stress Analysis',
    course: 'MEC 3082S — Machine Element Design',
    year: 'Year 3, 2024',
    description:
      'Designed a mechanical shaft under combined bending, torsion, and axial loading through two iterative steps. Applied stress concentration factor analysis, modified Goodman fatigue criteria, and deflection calculations to finalise shaft geometry, keyway dimensions, shoulder radii, and bearing selections. Automated iterative calculations using macro-enabled Excel workbooks.',
    tags: ['Shaft Design', 'Fatigue Analysis', 'SolidWorks', 'Excel', 'Stress Analysis'],
    featuredTag: 'Shaft Design',
    images: [],
    category: 'engineering',
  },
  {
    slug: 'measurements-actuators',
    title: 'Stepper Motor Characterisation & Flow Measurement System',
    course: 'MEC 3074F — Measurements and Actuators',
    year: 'Year 3, 2024',
    description:
      'Characterised a QSH4218 NEMA 17 stepper motor (torque–speed curves, encoder verification) and built a flow measurement system using a YF-S201 sensor interfaced with an Arduino ATmega328P. Simulated the signal conditioning circuit in LTSpice and analysed captured data in Python to determine damping coefficients from the motor\'s dynamic response.',
    tags: ['Arduino', 'Python', 'LTSpice', 'Signal Processing', 'Embedded Systems', 'matplotlib'],
    featuredTag: 'Arduino',
    images: [],
    category: 'mixed',
  },
  {
    slug: 'numerical-methods',
    title: 'Numerical Methods — FEA Solvers & ODE Integration',
    course: 'MEC 3075F — Computer Methods in Mechanical Engineering',
    year: 'Year 3, 2024',
    description:
      'Implemented core numerical methods from first principles in Python: assembled and solved global FEA stiffness matrices, implemented Gauss-Seidel and Cholesky decomposition linear solvers, integrated ODEs using 4th-order Runge-Kutta (RK4) for both first- and second-order systems, and conducted mesh refinement convergence studies.',
    tags: ['Python', 'NumPy', 'SciPy', 'FEA', 'RK4', 'Numerical Methods', 'Gauss-Seidel'],
    featuredTag: 'Python',
    images: [],
    category: 'data-ai',
  },
  {
    slug: 'sco2-real-gas',
    title: 'sCO₂ Recuperated Brayton Cycle — Real-Gas Model',
    course: 'MEC 3077F — Thermofluids II',
    year: 'Year 3, 2024',
    description:
      'Implemented a full steady-state thermodynamic model of a 50 MW sCO₂ recuperated Brayton cycle in Python using CoolProp for real-gas properties across 7 cycle states. Computed isentropic and actual component work, recuperator heat exchange with max-transfer constraints, mass flow rate, and thermal/plant/Carnot efficiencies, with formatted tabular output and T-s and p-h cycle diagrams.',
    tags: ['Python', 'CoolProp', 'Thermodynamics', 'NumPy', 'matplotlib'],
    featuredTag: 'Python',
    images: [],
    category: 'mixed',
  },
  {
    slug: 'engineering-drawing',
    title: 'Engineering Drawing & CAD Modelling',
    course: 'MEC 2048S — Intro to Mechanical Design',
    year: 'Year 2, 2023',
    description:
      'Produced detailed SolidWorks part models and assemblies with proper GD&T dimensioning, tolerances, and surface finish specifications to industry standards. Deliverables included fully dimensioned engineering drawings following first- and third-angle projection conventions, building foundational competency in 3D CAD modelling and technical drawing production.',
    tags: ['SolidWorks', 'GD&T', 'Engineering Drawing', 'CAD', 'Tolerancing'],
    featuredTag: 'SolidWorks',
    images: [],
    category: 'engineering',
  },
]
