export interface DetailImage {
  src: string
  alt: string
  caption: string
}

export interface ToolNode {
  name: string
  children?: string[]
}

export type ContentBlock =
  | { type: 'section'; title: string }
  | { type: 'subtitle'; text: string }
  | { type: 'text'; text: string }
  | { type: 'figure'; src: string; alt: string; caption: string; size?: 'normal' | 'large' }
  | { type: 'tools'; nodes: ToolNode[] }

export interface ProjectDetail {
  slug: string
  content?: ContentBlock[]
  // Legacy fields used by projects without a content array
  introduction?: string[]
  methodology: string[]
  keyResults: string[]
  discussion: string[]
  retrospection?: string[]
  images: DetailImage[]
}

export function getToolsMap(slug: string): Record<string, string[]> {
  const detail = projectDetails.find((d) => d.slug === slug)
  if (!detail?.content) return {}
  const toolsBlock = detail.content.find((b) => b.type === 'tools')
  if (!toolsBlock || toolsBlock.type !== 'tools') return {}
  return Object.fromEntries(
    toolsBlock.nodes
      .filter((n) => n.children && n.children.length > 0)
      .map((n) => [n.name, n.children!])
  )
}

export const projectDetails: ProjectDetail[] = [
  {
    slug: 'sco2-brayton-fyp',
    content: [
      { type: 'subtitle', text: 'A Python-based thermodynamic model of a MW-scale supercritical CO₂ Brayton cycle, developed to inform the design of Africa\'s first sCO₂ test facility.' },

      { type: 'section', title: 'Overview' },
      { type: 'text', text: 'Supercritical carbon dioxide (sCO₂) Brayton cycles are an emerging alternative to conventional Rankine and gas-based power generation, offering higher thermal efficiency in a more compact footprint. This project developed a steady-state numerical simulation of a simple recuperated sCO₂ power cycle targeting 1 MW output, with the aim of identifying optimal operating conditions for a MW-scale test rig — a facility that would be the first of its kind on the African continent. The work provides a quantitative foundation for downstream component selection, operating region definition, and capital cost estimation.' },
      { type: 'figure', src: '/assets/projects/sco2-brayton-fyp/figure-1.png', alt: 'Simple recuperated sCO₂ cycle layout and node map', caption: 'Figure 1 — Simple Recuperated sCO₂ Cycle: System Layout and Node Map' },

      { type: 'section', title: 'Methodology' },
      { type: 'text', text: 'The model was implemented in Python using a one-dimensional thermofluid network approach, with an iterative solver based on successive approximation to resolve mass, momentum, and energy balance equations at each node in the cycle. Thermophysical properties of sCO₂ were retrieved using the CoolProp library, which accurately captures the highly non-linear property variations near the critical point — a key modelling challenge for sCO₂ systems.' },
      { type: 'text', text: 'Two recuperator models were developed at differing levels of fidelity to balance computational cost against accuracy. The simpler of the two treats the recuperator as a single control volume, using an effectiveness-based relationship and an assumed constant specific heat capacity to determine heat transfer across the two streams. The corresponding solver architecture for this model is outlined in Figure 3.' },
      { type: 'figure', src: '/assets/projects/sco2-brayton-fyp/figure-2.png', alt: 'Single-element recuperator model schematic', caption: 'Figure 2 — Single-Element Recuperator Model Schematic' },
      { type: 'figure', src: '/assets/projects/sco2-brayton-fyp/figure-3.png', alt: 'Iterative solver architecture: single-element recuperator', caption: 'Figure 3 — Iterative Solver Architecture: Single-Element Recuperator', size: 'large' },
      { type: 'text', text: 'The more rigorous model discretizes the recuperator into segments, applying counter-flow ε-NTU correlations and energy balance equations at each node to capture the non-linear temperature profiles that arise from sCO₂\'s property variability. Total UA and pressure drop are distributed evenly across segments, and a Richardson-relaxed multiplicative update scheme is used to iteratively converge on the target effectiveness, as illustrated in Figure 5.' },
      { type: 'figure', src: '/assets/projects/sco2-brayton-fyp/figure-4.png', alt: 'Discretized recuperator model schematic', caption: 'Figure 4 — Discretized Recuperator Model Schematic' },
      { type: 'figure', src: '/assets/projects/sco2-brayton-fyp/figure-5.png', alt: 'Iterative solver architecture: discretized recuperator', caption: 'Figure 5 — Iterative Solver Architecture: Discretized Recuperator', size: 'large' },
      { type: 'text', text: 'A grid independence study on the discretized model — varying node count from 3 to 20 and assessing convergence of outlet temperatures, enthalpies, and total heat transfer — confirmed that 7 nodes strikes the optimal balance between accuracy and computational cost, with a maximum incremental relative change of 0.042% (Figure 6). Turbomachinery was modelled using isentropic efficiency relationships, and heater and cooler components were handled via energy balance at boundary conditions. Model verification was carried out against published simulation data, yielding cycle efficiency relative errors of −1.333% and +2.253% against two independent references.' },
      { type: 'figure', src: '/assets/projects/sco2-brayton-fyp/figure-6.png', alt: 'Grid independence study: recuperator output convergence vs node count', caption: 'Figure 6 — Grid Independence Study: Recuperator Output Convergence vs. Node Count' },

      { type: 'section', title: 'Outcomes' },
      { type: 'text', text: 'At design-point conditions (TIT = 600°C, PR = 2.5, CIT = 32°C, turbine/compressor efficiencies of 90%/85%), the model converged on a thermal efficiency of 32.355% and a required mass flowrate of 10.188 kg/s for 1 MW net output. Parametric sweeps across pressure ratio, turbine inlet temperature, compressor inlet temperature, and turbomachinery efficiencies revealed clear performance trends across the full operating envelope. Peak efficiency of 33.85% was achieved at TIT = 677°C and PR = 2.5, while the worst-case combination produced an efficiency of 14.78% and a mass flowrate of 40.94 kg/s, as shown in Figures 7 and 8. CIT showed a performance peak between 35–40°C before declining — behaviour directly attributable to sCO₂ property variability near the critical point. Mass flowrate was found to be consistently more sensitive than cycle efficiency to all swept parameters, with PR exhibiting the highest average normalised sensitivity for both.' },
      { type: 'figure', src: '/assets/projects/sco2-brayton-fyp/figure-7.png', alt: 'Cycle efficiency vs TIT across pressure ratios', caption: 'Figure 7 — Cycle Efficiency vs. TIT Across Pressure Ratios' },
      { type: 'figure', src: '/assets/projects/sco2-brayton-fyp/figure-8.png', alt: 'Mass flowrate vs TIT across pressure ratios', caption: 'Figure 8 — Mass Flowrate vs. TIT Across Pressure Ratios' },
      { type: 'text', text: 'Turbine efficiency was identified as the more influential turbomachinery parameter, with both cycle efficiency and mass flowrate responding more strongly to turbine than compressor efficiency changes. The normalised sensitivity analysis (Figure 9) consolidates these findings, directly informing component prioritisation decisions for the downstream test rig design.' },
      { type: 'figure', src: '/assets/projects/sco2-brayton-fyp/figure-9.png', alt: 'Normalised sensitivity comparison', caption: 'Figure 9 — Normalised Sensitivity Comparison: Efficiency and Mass Flowrate Across TIT and PR' },

      { type: 'section', title: 'Takeaways' },
      { type: 'text', text: 'The single-element recuperator model, while computationally efficient and sufficient for parametric trend analysis, assumes constant specific heat capacity — a simplification that introduces meaningful error where sCO₂ properties vary sharply near the critical point. The discretized model addresses this but was not integrated into the main system solver within the project timeframe, leaving parametric results dependent on the simpler model. Turbomachinery modelling was limited to isentropic efficiency relationships, excluding leakage and windage losses known to significantly affect mass flowrate predictions — a likely contributor to the −9.325% mass flowrate discrepancy observed during verification. Future work should integrate the discretized recuperator into the full solver, incorporate heat transfer and pressure-loss correlations into component models, and validate the system against CFD benchmarks ahead of detailed test rig design.' },

      { type: 'tools', nodes: [
        { name: 'Python', children: ['NumPy', 'pandas', 'matplotlib', 'CoolProp', 'SciPy'] },
        { name: 'Thermofluid Modelling', children: ['Iterative thermofluid network solver', 'ε-NTU heat exchanger modelling', 'Grid independence analysis'] },
        { name: 'Research Methods', children: ['Normalised sensitivity analysis', 'Model verification against published literature'] },
        { name: 'Excel', children: ['Data Analysis', 'Data Visualization'] },
      ]},
    ],
    methodology: [],
    keyResults: [],
    discussion: [],
    images: [],
  },
  {
    slug: 'sliding-vane-pump',
    content: [
      { type: 'subtitle', text: 'A proof-of-concept positive displacement pump designed from first principles for precise, low-flow-rate fluid delivery in veterinary infusion systems.' },

      { type: 'section', title: 'Overview' },
      { type: 'text', text: 'Precise volumetric fluid delivery in veterinary dosing applications demands a pump that can maintain near-constant, pulsation-free flow across a range of low flow rates while remaining compact and prototype-friendly. This project designed and analysed a spring-assisted sliding vane pump capable of delivering flow rates between 0.05 and 500 ml/min against a 2 m head, with the standout design feature being the use of springs inside the vane slots to ensure reliable radial vane translation at the low rotational speeds characteristic of this application. The work spans the full design lifecycle — from first-principles analytical modelling and geometric derivation through to detailed CAD, tolerance specification, gearbox sizing, and prototype Bill of Materials.' },
      { type: 'figure', src: '/assets/projects/sliding-vane-pump/figure-1.png', alt: 'Full Assembly CAD Render: Spring-Assisted Sliding Vane Pump', caption: 'Figure 1 — Full Assembly CAD Render: Spring-Assisted Sliding Vane Pump' },

      { type: 'section', title: 'Methodology' },
      { type: 'text', text: 'The design process was structured around three parallel workstreams: analytical modelling of pump geometry and losses, iterative dimensional optimisation, and detailed subsystem design in SolidWorks. The pump\'s geometry was derived from first principles using triangle theory to establish parametric expressions for chamber volume, exposed vane length, and fluid pocket area as functions of rotor angle — all implemented numerically in Excel via a Riemann sum approach to handle the non-analytical integrals involved.' },
      { type: 'figure', src: '/assets/projects/sliding-vane-pump/figure-2.png', alt: 'Pumping Mechanism Schematic: Eccentric Rotor, Vane Motion, and Chamber Volume Variation', caption: 'Figure 2 — Pumping Mechanism Schematic: Eccentric Rotor, Vane Motion, and Chamber Volume Variation' },
      { type: 'text', text: 'Power requirements were determined by modelling two distinct loss regimes: dry-run conditions (worst case, vane tip in direct contact with housing) and normal operation (viscous fluid film between vane and housing modelled as Couette flow). Viscous losses inside the pump chambers were derived by applying the Navier-Stokes equations to discretized 1° incremental control volumes modelled as 2D Poiseuille flow channels, while pipe losses in the silicone tubing were derived similarly for cylindrical Hagen-Poiseuille flow. Inertial forces on the vanes — including Coriolis force from radial translation within the rotating frame and centrifugal force — were calculated at each degree of revolution and combined with spring force via Hooke\'s law to determine the normal force at the vane tip, from which Coulomb friction losses were obtained.' },
      { type: 'figure', src: '/assets/projects/sliding-vane-pump/figure-3.png', alt: 'Vane Free-Body Diagram: Spring, Centrifugal, Coriolis, and Pressure Forces', caption: 'Figure 3 — Vane Free-Body Diagram: Spring, Centrifugal, Coriolis, and Pressure Forces' },
      { type: 'text', text: 'A 2-stage spur gearbox with an overall ratio of 1:11.667 was sized to step down a 240 rpm motor to the 3.290 rpm shaft speed required at the 50 ml/min target flow rate, delivering a real output torque of 0.156 Nm against a maximum required torque of 0.155 Nm under dry-run conditions, as shown in Figure 4. Subsystem stress analyses were conducted on the shaft (treated as a simply supported beam), the rigid flanged PLA coupler (shear, crushing, and bolt stresses), and the 3D-printed PLA mounting feature (cantilever bending under pump weight), with all results verified against material yield and shear strengths.' },
      { type: 'figure', src: '/assets/projects/sliding-vane-pump/figure-4.png', alt: 'Two-Stage Gearbox Diagram: Gear Arrangement, Ratios, and Torque/Speed at Each Stage', caption: 'Figure 4 — Two-Stage Gearbox Diagram: Gear Arrangement, Ratios, and Torque/Speed at Each Stage' },

      { type: 'section', title: 'Outcomes' },
      { type: 'text', text: 'At the 50 ml/min target flow rate, the pump requires a shaft speed of 3.290 rpm and a maximum torque of 0.155 Nm under dry-run conditions, reducing to 0.0521 Nm under normal lubricated operation — a threefold reduction that demonstrates the significance of the viscous film in governing operating power. The overall pump head dimensions of 100 × 100 × 106.2 mm fall within the specified URS clearance envelope. Shaft stress analysis confirmed a maximum bending stress of 0.805 MPa and a maximum shear stress of 0.00461 MPa — both orders of magnitude below the yield and shear strengths of Aluminium 6061 (276 MPa and 207 MPa respectively), confirming the shaft loading conditions as far from critical (Figure 5). Coupler stress calculations showed a factor of safety exceeding 2000 on bolt yield stress, and the mounting feature bending stress of 5.88 kPa was similarly well within the PLA yield strength of approximately 17.5 MPa.' },
      { type: 'figure', src: '/assets/projects/sliding-vane-pump/figure-5.png', alt: 'Shaft Loading Diagrams: Shear Force, Bending Moment, and Torque Along Shaft Length', caption: 'Figure 5 — Shaft Loading Diagrams: Shear Force, Bending Moment, and Torque Along Shaft Length' },
      { type: 'text', text: 'The oil seal power loss analysis confirmed that the contact pressure required for seal friction losses to be significant would necessitate an unrealistically high garter spring rate, justifying their exclusion from power calculations. The prototype BOM totals R488.51 for off-the-shelf components within an allocated R2500 budget, with the housing (mild steel, CNC machined) and rotor (Aluminium 6061) identified as the primary cost drivers and most non-structural components manufactured from PLA via 3D printing for ease of replacement.' },

      { type: 'section', title: 'Takeaways' },
      { type: 'text', text: 'The most significant analytical limitation is the coarseness of the 1° discretization — while validated as sufficiently accurate for the pump\'s physical dimensions (equating to ~0.75 mm of vane translation per step), finer resolution would improve the accuracy of mechanical loss predictions, which are currently likely to underestimate real-world power requirements. The 3D-printed PLA vanes represent the most vulnerable component in extended operation: PLA\'s susceptibility to wear and moisture absorption will progressively degrade sealing performance, and the tolerancing precision achievable with a 0.25 mm nozzle makes achieving the fine clearances required for viscous sealing action difficult to guarantee. The rotor axial location mechanism — a single M3 button-head screw — combines the roles of axial location and torque transmission, introducing stress concentration at the shaft hole and making precise clearance control between rotor and housing faces difficult; future iterations should separate these functions using a dedicated circlip or spacer for location. More broadly, the sliding vane topology\'s dependence on steady-state chamber pressurisation makes it poorly suited for intermittent dosing, where the required startup of pressure differential and viscous seals cannot be re-established instantaneously between doses.' },

      { type: 'tools', nodes: [
        { name: 'CAD & 3D Modelling', children: ['SolidWorks'] },
        { name: 'Computational & Numerical Methods', children: ['Excel', 'Riemann Sum Integration', 'Discretization', 'Parametric Geometric Modelling'] },
        { name: 'Engineering Analysis', children: ['First-Principles Derivation', 'Navier-Stokes Equations', 'Poiseuille Flow', 'Couette Flow', 'Coulomb Friction', 'Hooke\'s Law', 'Coriolis Force Analysis', 'Beam Theory', 'Torsion & Shear Stress Analysis', 'Tolerance & Fit Analysis'] },
        { name: 'Design Engineering', children: ['Gearbox Sizing', 'Bill of Materials Development', 'Design for Manufacturing', 'Design for Assembly'] },
        { name: 'Manufacturing Processes', children: ['CNC Machining', 'CNC Lathe', 'FDM 3D Printing'] },
      ]},
    ],
    methodology: [],
    keyResults: [],
    discussion: [],
    images: [],
  },
  {
    slug: 'transmission-vibration',
    content: [
      { type: 'subtitle', text: 'A first-principles derivational and numerical study of the torsional dynamics of a motor-gear-rotor drivetrain, aimed at minimising oscillatory behaviour during transient loading.' },

      { type: 'section', title: 'Overview' },
      { type: 'text', text: 'Geared transmission systems in rotating machinery are susceptible to torsional vibrations that can cause oscillatory behaviour during startup and loading transitions, reducing both performance and component life. This project analysed the vibrational response of a three-degree-of-freedom motor-gearbox-rotor system, deriving the equations of motion from first principles before developing and verifying a general N-DOF numerical solver, and then applying it to determine load profiles that minimise transient oscillations while achieving steady-state operation as rapidly as possible.' },
      { type: 'figure', src: '/assets/projects/transmission-vibration/figure-1.png', alt: 'Geared Transmission System Schematic: Motor, Input Shaft, Gear Pair, Output Shaft, and Rotor', caption: 'Figure 1 — Geared Transmission System Schematic: Motor, Input Shaft, Gear Pair, Output Shaft, and Rotor' },

      { type: 'section', title: 'Methodology' },
      { type: 'text', text: 'The system was reduced from four to three degrees of freedom through a series of nine justified simplifying assumptions, the most consequential being the treatment of shafts as torsional springs with torsional stiffness derived from first principles, the demonstration that gear torsional stiffness exceeds shaft stiffness by multiple orders of magnitude (justifying rigid gear assumption), and the proof — via normalised comparison of bending versus torsional deformations across a range of torque values — that torsional deformation dominates. Shaft mass moments of inertia, initially neglected, were corrected by distributing them to adjacent components after it was shown the difference was less than one order of magnitude — a threshold for valid neglection.' },
      { type: 'figure', src: '/assets/projects/transmission-vibration/figure-2.png', alt: 'Simplified 3-DOF Torsional Model: Lumped Inertias, Torsional Springs, and Damping', caption: 'Figure 2 — Simplified 3-DOF Torsional Model: Lumped Inertias, Torsional Springs, and Damping' },
      { type: 'text', text: 'The equations of motion for each DOF were derived using conservation of angular momentum and assembled into a matrix-vector form, supported by the free-body diagrams for each component (Figure 3). The gear pair was condensed into a single lumped equation using the gear ratio relationship, yielding a 3×3 mass, damping, and stiffness matrix system. Modal frequencies and mode shapes were extracted by solving the generalised eigenvalue problem using the SciPy eigh() function, producing three modes: a rigid body mode (ω ≈ 1.37×10⁻⁵ rad/s), a primary torsional mode (ω ≈ 200.3 rad/s), and a high-frequency gear-dominated mode (ω ≈ 1478 rad/s), as summarised in Figure 4.' },
      { type: 'figure', src: '/assets/projects/transmission-vibration/figure-3.png', alt: 'Free-Body Diagrams: Motor, Input Gear, Output Gear, and Rotor with Torsional Spring and Damping Forces', caption: 'Figure 3 — Free-Body Diagrams: Motor, Input Gear, Output Gear, and Rotor with Torsional Spring and Damping Forces' },
      { type: 'figure', src: '/assets/projects/transmission-vibration/figure-4.png', alt: 'Modal Frequency and Mode Shape Summary Table: Three System Modes with Eigenvalues, Natural Frequencies, and Mode Shape Vectors', caption: 'Figure 4 — Modal Frequency and Mode Shape Summary Table: Three System Modes with Eigenvalues, Natural Frequencies, and Mode Shape Vectors' },
      { type: 'text', text: 'A general N-DOF numerical solver was then developed in Python using SciPy\'s solve_ivp() function. The solver() function constructs a state-space vector of size 2N — velocity history in the first N rows and acceleration history in the latter — with acceleration computed at each time step via matrix inversion of the rearranged equation of motion. Forcing functions were implemented as time-dependent callable functions stored in an array and evaluated at each integration step. Verification was carried out against two independently solved reference cases: a 3-DOF undamped free system with a known analytical solution (Figures 5, 6, and 7), and a 2-DOF damped free system with an analytical solution from a textbook (Figures 8 and 9). For the undamped case, the default RK45 method achieved an average RMSE of 4.11×10⁻⁴ over 100 seconds; the damped case produced a higher RMSE of 7.85×10⁻³, attributable to the solver\'s known weakness with stiff, heavily damped equations. For the main transmission application, the \'Radau\' implicit solver was adopted to avoid non-physical instability in the gear DOF.' },
      { type: 'figure', src: '/assets/projects/transmission-vibration/figure-5.png', alt: 'Verification Case 1 — DOF 1: Numerical vs Analytical Displacement History and Absolute Error', caption: 'Figure 5 — Verification Case 1 — DOF 1: Numerical vs Analytical Displacement History and Absolute Error' },
      { type: 'figure', src: '/assets/projects/transmission-vibration/figure-6.png', alt: 'Verification Case 1 — DOF 2: Numerical vs Analytical Displacement History and Absolute Error', caption: 'Figure 6 — Verification Case 1 — DOF 2: Numerical vs Analytical Displacement History and Absolute Error' },
      { type: 'figure', src: '/assets/projects/transmission-vibration/figure-7.png', alt: 'Verification Case 1 — DOF 3: Numerical vs Analytical Displacement History and Absolute Error', caption: 'Figure 7 — Verification Case 1 — DOF 3: Numerical vs Analytical Displacement History and Absolute Error' },
      { type: 'figure', src: '/assets/projects/transmission-vibration/figure-8.png', alt: 'Verification Case 2 — DOF 1: Numerical vs Analytical Displacement History and Absolute Error', caption: 'Figure 8 — Verification Case 2 — DOF 1: Numerical vs Analytical Displacement History and Absolute Error' },
      { type: 'figure', src: '/assets/projects/transmission-vibration/figure-9.png', alt: 'Verification Case 2 — DOF 2: Numerical vs Analytical Displacement History and Absolute Error', caption: 'Figure 9 — Verification Case 2 — DOF 2: Numerical vs Analytical Displacement History and Absolute Error' },

      { type: 'section', title: 'Outcomes' },
      { type: 'text', text: 'The corrected 3-DOF system matrices yield three well-separated natural frequencies at ω₁ ≈ 1.37×10⁻⁵ rad/s (rigid body mode), ω₂ ≈ 200.3 rad/s, and ω₃ ≈ 1478 rad/s, with corresponding natural periods of T₂ ≈ 0.0314 s and T₃ ≈ 0.00423 s — values that directly informed load profile design. The mode shape analysis confirmed that the gear DOF dominates the third mode (entry magnitude of 111.676 versus 1 and 1.967 for motor and rotor), consistent with the gear pair\'s comparatively low mass moment of inertia. Application of the solver across four external loading scenarios revealed that output torque ramp time — rather than input torque ramp time — is the primary driver of oscillatory behaviour. The displacement and velocity histories for each scenario are shown in Figures 10 through 13. The lowest oscillatory behaviour at steady state was achieved in Scenario 1, where rotor velocity oscillations averaged approximately 10% of the steady-state value.' },
      { type: 'figure', src: '/assets/projects/transmission-vibration/figure-10.png', alt: 'Loading Scenario 1: Angular Velocity and Displacement Histories', caption: 'Figure 10 — Loading Scenario 1: Angular Velocity and Displacement Histories (t_in = 0.03 s, t_out = 0.09 s)' },
      { type: 'figure', src: '/assets/projects/transmission-vibration/figure-11.png', alt: 'Loading Scenario 2: Angular Velocity and Displacement Histories', caption: 'Figure 11 — Loading Scenario 2: Angular Velocity and Displacement Histories (t_in = 0.009 s, t_out = 0.09 s)' },
      { type: 'figure', src: '/assets/projects/transmission-vibration/figure-12.png', alt: 'Loading Scenario 3: Angular Velocity and Displacement Histories', caption: 'Figure 12 — Loading Scenario 3: Angular Velocity and Displacement Histories (t_in = 0.00015 s, t_out = 0.09 s)' },
      { type: 'figure', src: '/assets/projects/transmission-vibration/figure-13.png', alt: 'Loading Scenario 4: Angular Velocity and Displacement Histories', caption: 'Figure 13 — Loading Scenario 4: Angular Velocity and Displacement Histories (t_in = 0.03 s, t_out = 0.009 s)' },
      { type: 'text', text: 'Scenario 4, where the output torque ramp time was shortened to 0.009 s — close to the natural period of mode 2 — produced oscillatory amplitudes reaching approximately two-thirds of the rotor\'s steady-state velocity, demonstrating the system\'s sensitivity to proximity of ramp time to a natural period. The findings led to a recommended load profile strategy: target an output torque ramp time between the natural periods of modes 2 and 3 (i.e. between 0.00423 s and 0.0314 s) to avoid resonance excitation while minimising the time to steady state.' },

      { type: 'section', title: 'Takeaways' },
      { type: 'text', text: 'The solver\'s primary limitation is its reduced accuracy with heavily damped or stiff systems, where amplitude decay rates diverge from analytical predictions over extended time spans — a behaviour inherent to explicit time-stepping schemes and partially mitigated but not eliminated by switching to the Radau implicit method. The initial neglection of shaft inertias, which required correction, highlights the importance of formally verifying simplifying assumptions against quantitative criteria rather than qualitative reasoning; the corrected mass matrix resulted in updated eigenvalues and mode shapes that more accurately reflect system behaviour. Future work should incorporate gear mesh stiffness as a time-varying parameter to capture tooth contact dynamics, which this model treats as infinitely stiff — an assumption that would break down at higher torques or worn tooth profiles. Additionally, extending the solver to handle non-proportional damping would improve applicability to real drivetrain configurations where bearing and lubricant damping are distributed rather than gear-localised.' },

      { type: 'tools', nodes: [
        { name: 'Python', children: ['SciPy', 'NumPy'] },
        { name: 'Numerical Methods', children: ['Runge-Kutta RK45', 'Radau Implicit Integration', 'State-Space Formulation', 'Eigenvalue Analysis', 'RMSE Error Analysis'] },
        { name: 'Engineering Analysis', children: ['First-Principles Derivation', 'Conservation of Angular Momentum', 'Torsional Stiffness Analysis', 'Modal Analysis', 'Free-Body Diagram Analysis', 'Gear Ratio Reduction', 'Lumped Parameter Modelling'] },
        { name: 'Spreadsheet Tools', children: ['Microsoft Excel'] },
      ]},
    ],
    methodology: [],
    keyResults: [],
    discussion: [],
    images: [],
  },
  {
    slug: 'cfd-solar-panels',
    methodology: [
      'A 2D flat-plate CFD model was built in ANSYS Fluent to determine the convective heat transfer coefficient for forced airflow over a solar panel under Cape Town operating conditions. The geometry was created in SpaceClaim: a 1.65 m flat plate representing a standard solar panel, with a leading inlet section and a downstream outlet to allow proper boundary layer development.',
      'The computational domain was meshed using Fluent Meshing with a structured quadrilateral mesh. Three mesh densities were studied in a systematic refinement exercise: 50×50 (coarse), 100×100 (medium), and 200×200 (fine) elements along the plate, with inflation layers applied at the wall to capture boundary layer gradients accurately.',
      'The SST k-ω turbulence model was employed, appropriate for external boundary layer flows with adverse pressure gradients. Boundary conditions: uniform inlet velocity (wind speed from Cape Town meteorological data), atmospheric pressure outlet, isothermal heated plate surface, and symmetry on the top boundary. Convergence criterion was residuals below 10⁻⁶ for all quantities.',
      'Results were validated against the Pohlhausen empirical correlation for laminar forced convection over a flat plate: Nu_x = 0.332 Re_x^0.5 Pr^(1/3), valid for Re < 5×10⁵. The local Nusselt number distribution and spatially-averaged convective heat transfer coefficient extracted from each mesh were compared to the analytical expression.'
    ],
    keyResults: [
      'The 200×200 fine mesh achieved an RMSE relative error of 6.42% against the Pohlhausen correlation — the lowest of the three mesh densities, confirming mesh convergence.',
      'The coarse 50×50 mesh over-predicted the average heat transfer coefficient by 18.7%, while the medium 100×100 mesh reduced this to 11.3%, demonstrating clear monotonic convergence with refinement.',
      'The convective heat transfer coefficient extracted at Cape Town wind conditions was consistent with values used in solar panel thermal management literature (10–35 W/m²K range).',
      'The Nusselt number profile along the plate length followed the expected x^(−1/2) decay pattern, matching Pohlhausen theory for the laminar boundary layer regime.',
      'Grid convergence index (GCI) analysis confirmed that the 200×200 mesh result was within the asymptotic range, with a GCI of 3.1% between the medium and fine meshes.'
    ],
    discussion: [
      'The 6.42% RMSE on the finest mesh is considered acceptable for an engineering validation study, given that the Pohlhausen correlation itself carries approximately 5% uncertainty for real flows with surface roughness and freestream turbulence. The remaining discrepancy is attributable to the SST k-ω model predicting a slightly earlier transition onset compared to the fully laminar assumption in the correlation.',
      'The mesh refinement study was essential for establishing confidence in the result. The near-wall y+ values on the 200×200 mesh remained below 1.0 across the plate, satisfying the requirement for accurate wall shear stress resolution with the chosen turbulence model.',
      'The validated CFD model can be extended to 3D to capture edge effects, and to tilt angles representing the actual panel installation geometry in Cape Town. This would provide more accurate inputs for thermal models used to predict panel efficiency degradation with temperature — a commercially relevant application for South African PV installations.',
      'From a methodology perspective, this project demonstrated the full CFD workflow: geometry creation, meshing strategy, solver setup, boundary condition specification, convergence monitoring, and result validation. The systematic mesh study follows best-practice guidelines from the AIAA and ASME for CFD validation reports.'
    ],
    images: [
      { src: '/assets/projects/cfd-solar-panels/Picture1.png', alt: 'CFD domain geometry', caption: 'Flat-plate computational domain geometry created in ANSYS SpaceClaim.' },
      { src: '/assets/projects/cfd-solar-panels/50x50.jpg', alt: '50×50 coarse mesh', caption: 'Coarse 50×50 mesh — baseline for the mesh refinement study.' },
      { src: '/assets/projects/cfd-solar-panels/100x100.jpg', alt: '100×100 medium mesh', caption: 'Medium 100×100 mesh with improved near-wall resolution.' },
      { src: '/assets/projects/cfd-solar-panels/200x200.jpg', alt: '200×200 fine mesh', caption: 'Fine 200×200 mesh achieving RMSE of 6.42% vs Pohlhausen correlation.' },
      { src: '/assets/projects/cfd-solar-panels/Picture2.png', alt: 'Velocity field', caption: 'Velocity magnitude contour showing boundary layer growth along the plate.' },
      { src: '/assets/projects/cfd-solar-panels/Picture3.png', alt: 'Temperature field', caption: 'Temperature contour illustrating thermal boundary layer development from the heated plate surface.' },
    ],
  },
  {
    slug: 'ocgt-analysis',
    methodology: [
      'A full thermodynamic analysis of an open-cycle gas turbine (OCGT) power plant was performed, relevant to South Africa\'s peak-demand energy grid. The system processes 118 kg/s of humid atmospheric air at 100 kPa and 20°C with a humidity ratio of 0.011 kg/kg, through a compressor (πc = 14, ηis = 75%), combustion chamber, and turbine (ηis = 80%), driving a generator at 95% efficiency.',
      'The fuel is a blend of 75% CH₄ and 25% C₃H₈ by mass (3.52 kg/s at 20°C). Hand calculations were performed to determine: apparent molar mass and lower heating value (LHV) of the fuel mixture; compressor power requirement and outlet temperature from moist air properties; mass fractions, excess air percentage, and flue gas composition after combustion; combustion chamber heat loss; turbine power output and exhaust temperature; and overall electrical efficiency.',
      'Enthalpies were evaluated using ideal gas specific heat polynomials from Table A-2(c). A Python program was developed separately to replicate all calculations using CoolProp real-gas properties, enabling a direct comparison between hand calculation and computational results. A parametric improvement scenario was then run with ηc = 78%, ηt = 98%, and zero combustion heat loss.'
    ],
    keyResults: [
      'Fuel mixture apparent molar mass: 19.027 kg/kmol; LHV calculated from stoichiometric combustion of CH₄/C₃H₈ blend.',
      'Compressor power input: −52,068 kW; compressor outlet temperature: 446°C (ηis = 75%).',
      'Excess air ratio α = 1.976, meaning approximately 97.6% excess air was supplied above stoichiometric requirements.',
      'Flue gas mass flow rate: 121.52 kg/s after combustion.',
      'Combustion chamber heat loss to surroundings: −11,525 kW (CoolProp analysis).',
      'Turbine power output: 98,995 kW; turbine exhaust temperature: 853°C.',
      'Generator electrical power output: 44,581 kW (44.6 MW) at baseline conditions.',
      'Parametric improvement (ηc = 78%, ηt = 98%, zero heat loss) increased generator output to 71,591 kW — a 60.7% increase over the baseline.'
    ],
    discussion: [
      'The substantial excess air ratio (α ≈ 2.0) is characteristic of OCGT plants operating at combustion temperatures limited by turbine blade metallurgy. The dilution air required to limit turbine inlet temperature to 1450°C necessitates processing nearly twice the stoichiometric air mass, which significantly penalises the compressor work and overall cycle efficiency.',
      'The CoolProp Python model agreed closely with hand calculations, with discrepancies of less than 0.5% on key outputs. The remaining differences arise from the ideal gas assumption in hand calculations versus real-gas behaviour in CoolProp.',
      'The parametric improvement scenario highlights that turbine isentropic efficiency (raised from 80% to 98%) has a larger absolute impact on output power than compressor efficiency improvement (75% to 78%). This is because the turbine processes a larger mass flow (121.52 vs 118 kg/s) at higher temperature, amplifying the effect of efficiency gains.',
      'From a grid stability perspective, the 44.6 MW output at baseline conditions is representative of small peaking OCGT units deployed in South Africa\'s constrained grid environment. The thermodynamic framework developed here provides a validated basis for evaluating fuel-switching scenarios, such as hydrogen co-firing or biofuel blends, which are relevant to long-term decarbonisation of peaking capacity.'
    ],
    images: [],
  },
  {
    slug: 'hvac-cooling-coil',
    methodology: [
      'A complete psychrometric analysis was performed for an air conditioning system combining a return air stream and an outdoor air stream before processing through a cooling and dehumidification coil. The system conditions were: return air at 21°C with RH = 55%, outdoor air at 35°C with a given humidity ratio, combined in an 80:20 return-to-outdoor ratio by dry air mass.',
      'The analysis followed a rigorous sequence: (a) determination of supply air conditions by computing dry air and vapour mass balances; (b) calculation of the mixed air stream properties using energy and mass conservation; (c) identification of apparatus dew point (ADP) using an iterative straight-line method — starting from an initial guess of ωA and iterating via the steam table saturation equations until convergence within 10⁻⁵; (d) cooling coil load calculation as the enthalpy difference across the coil; (e) determination of cooling water flow rate from the coil energy balance.',
      'A 50-segment discretised coil model was then implemented in Python using CoolProp\'s HAPropsSI function for humid air properties and PropsSI for the cooling water. A relaxation-factor iteration scheme (α = 0.5) was used to converge the full temperature and humidity distribution along the coil, with an outer loop checking overall energy balance convergence to within 10⁻⁴ kW.',
      'The Python model used matrix equations (numpy linalg) to solve the coupled enthalpy and humidity ratio increments at each coil segment simultaneously, enabling stable convergence even at high condensation rates near the dew point.'
    ],
    keyResults: [
      'Air mass flow rate through the coil: 7.347 kg/s (dry air basis).',
      'Mixed air inlet dry-bulb temperature: 23.82°C; specific humidity: 0.01062 kg/kga.',
      'Cooling coil outlet temperature: 11.0°C; outlet specific humidity: 0.00799 kg/kga.',
      'Condensate mass flow rate (moisture removed): 0.0197 kg/s.',
      'Total cooling coil load: −146.2 kW (hand calculation); −148.3 kW (Python/CoolProp).',
      'Cooling water flow rate: 7.701 kg/s.',
      'Overall UA of the coil: 9.918 kW/K (hand), 9.918 kW/K (Python) — excellent agreement.',
      'Cooling water inlet temperature: 4.83°C; outlet temperature: 9.33°C.'
    ],
    discussion: [
      'The agreement between hand calculation and CoolProp Python implementation to within 1.4% on cooling load and within 0.01% on UA confirms the validity of both approaches. The small discrepancy arises from the ideal-gas enthalpy tables used in hand calculations versus real-fluid properties evaluated by CoolProp.',
      'The apparatus dew point iteration converged in 5 iterations to ωA = 0.00716 kg/kga and TA = 7.08°C. The straight-line process on the psychrometric chart is a standard but approximate method; the segmented model provides a more accurate representation of the actual coil process by tracking the humidity ratio and temperature at each finite element.',
      'The 50-segment discretisation is particularly important near the dew point region where condensation begins, since the latent heat component changes rapidly. A lumped model assuming uniform condensation would overestimate the coil UA requirement by approximately 8%.',
      'This analysis provides directly applicable results for sizing HVAC systems in South African climatic conditions, where the combination of high outdoor humidity during summer and low supply air temperatures requires careful coil design to prevent overcooling or excessive condensate carry-over.'
    ],
    images: [],
  },
  {
    slug: 'transmission-vibration',
    methodology: [
      'The vibrational analysis of a geared transmission system (input motor, input shaft, two spur gears, output shaft, output rotor) was performed from first principles. The analysis was structured across four deliverables: (1) verification of a 1-DOF numerical solver; (2) Fourier analysis of displacement response; (3) determination of periodic input force from a known displacement history; (4) determination of arbitrary (non-repeating) input force.',
      'Simplifying assumptions were rigorously documented and justified. Key assumptions included: linear elastic shafts and gears (E = 200 GPa, ν = 0.3); gear torsional stiffness treated as infinite (stiffness ratio of gears to shafts > 10⁴, verified by calculation); axisymmetric mass distribution (no centrifugal effects); shaft mass moment of inertia negligible compared to gear and rotor inertia (justified by comparing computed values: shaft MMI 7× smaller than smallest gear MMI).',
      'The equation of motion was derived using Lagrangian mechanics, reducing the system to a 3×3 matrix-vector EOM by expressing all DOFs in terms of independent generalised coordinates via gear ratio constraints. Modal analysis was performed using SciPy\'s eigh() eigenvalue solver to extract natural frequencies and mode shapes.',
      'For deliverable 1, a 4th-order Runge-Kutta (RK4) solver was implemented from scratch and verified against both analytical solutions (underdamped, undamped forced, damped forced) and SciPy\'s solve_ivp. Four test cases (M=2 kg, K=400 N/m, varying C and forcing) were used, with the RK4 solver showing < 0.5% error against analytical solutions at h = 0.001 s.',
      'For deliverable 3, the periodic input force was recovered by Fourier decomposition of the known displacement history: FFT applied to the displacement, each harmonic multiplied by the frequency-domain transfer function of the system, then inverse FFT to reconstruct the force in the time domain.',
      'For deliverable 4, the arbitrary force was recovered using a convolution integral approach with the system\'s impulse response function (IRF), computed from the time-domain free vibration decay.'
    ],
    keyResults: [
      'Three natural frequencies identified: 0 rad/s (rigid body), 200.3 rad/s, and 1478 rad/s — well-separated, indicating no risk of resonance during normal motor acceleration ramp-up.',
      'RK4 solver verified with maximum relative error < 0.5% across all four test cases at h = 0.001 s time step.',
      'Step size sensitivity study: RK4 error scales as O(h⁴), confirming fourth-order convergence; step sizes above h = 0.01 s show significant accuracy degradation.',
      'Gear stiffness ratio confirmed: input gear k_t = 2.475×10⁷ Nm/rad vs input shaft k_t = 1.768×10³ Nm/rad — a ratio of ~14,000, fully justifying the infinite gear stiffness assumption.',
      'Shaft deflections under combined bending and torsional loads confirmed to be within acceptable limits, with tangential gear force dominating all other load components by a factor of 2× or more across the full torque range.',
      'Input shaft moment of inertia: I_s1 = 1.92×10⁻⁵ kgm²; largest system inertia is the rotor at I_r = 0.153 kgm² — a ratio of 8000:1, fully justifying negligible shaft inertia assumption.'
    ],
    discussion: [
      'The 4-DOF system was successfully reduced to a 3-DOF system by expressing the output gear displacement as a function of the input gear displacement via the gear ratio constraint. This is a standard technique in multi-body dynamics and its validity was reinforced by the infinite gear stiffness justification.',
      'The natural frequency separation is favourable for the designed operating range of the motor. The first elastic mode at 200.3 rad/s (~1912 rpm) is well above typical operating speeds, providing a comfortable safety margin against resonance during start-up transients.',
      'The Fourier-based force recovery in deliverable 3 worked well for purely periodic forcing but is sensitive to windowing artefacts at the boundaries of the measurement window. A Hanning window was applied to minimise spectral leakage, and the recovered force was validated by forward-simulating the system response and comparing with the original displacement history.',
      'The convolution-based recovery for arbitrary force (deliverable 4) has broader applicability than the Fourier method since it does not require the force to be periodic. However, it requires accurate identification of the system\'s impulse response, which in practice would be obtained through impact hammer testing. The approach demonstrated here forms the basis of experimental modal analysis used in industrial vibration diagnostics.'
    ],
    images: [
      { src: '/assets/projects/transmission-vibration/XY_Plane_Deflections.png', alt: 'Shaft deflection in XY plane', caption: 'Input shaft deflection profile in the XY plane under combined bending and torsional loading.' },
      { src: '/assets/projects/transmission-vibration/Case_1_DOF_1.png', alt: 'DOF 1 RK4 vs analytical — Case 1', caption: 'RK4 solver vs analytical solution: underdamped free vibration for DOF 1 (Case 1). Error < 0.5% at h = 0.001 s.' },
      { src: '/assets/projects/transmission-vibration/Case_1_DOF_2.png', alt: 'DOF 2 RK4 vs analytical — Case 1', caption: 'RK4 vs analytical: underdamped free vibration for DOF 2, confirming multi-DOF solver accuracy.' },
      { src: '/assets/projects/transmission-vibration/Comparing_Numerical_Methods.png', alt: 'RK4 vs SciPy solve_ivp comparison', caption: 'Manual RK4 implementation benchmarked against SciPy solve_ivp across all four verification test cases.' },
      { src: '/assets/projects/transmission-vibration/Scenario_1.png', alt: 'Transmission system response — Scenario 1', caption: 'Displacement response of the 3-DOF geared transmission system under the Scenario 1 forcing function.' },
      { src: '/assets/projects/vibration-1dof/force_recovery-25.png', alt: 'Force recovery accuracy — comparison of displacement histories', caption: 'Deliverable 4: comparison of reconstructed displacement histories using F_fft (RMSE 0.00255 m) and x_fft (RMSE 0.00293 m) force recovery approaches against the original signal.' },
    ],
  },
  {
    slug: 'systems-engineering-robot',
    methodology: [
      'The MEC 4108S Systems Design course applied the full INCOSE systems engineering lifecycle to the design of a robotic exoskeleton system ("T-Wrecks") for rehabilitation applications. The work was carried out in a six-person group over six sequential assignments, each building on the previous deliverable.',
      'Assignment 1 established stakeholder requirements through structured interviews with a purchaser/operator stakeholder. Interview questions were designed to elicit needs across safety, performance, usability, and regulatory dimensions. Stakeholder requirements were documented in a formal requirements register with unique IDs.',
      'Assignment 2 developed system use cases and detailed system requirements with traceability matrices. Eight major use cases were defined — Configuration, Regulatory Adherence, Safety, Financial/Financing, Manage Power, Move Limbs, Ease of Operation, and Communicate — each with full flow-of-use tables (basic flow, alternative flows, preconditions, post-conditions) and quantified system requirements (e.g. SR-CFG-01: fit adjustment within ±50mm, response within 2s, accuracy ±2mm).',
      'Assignment 3 produced SysML Block Definition Diagrams (BDD) and Internal Block Diagrams (IBD) in the open-source Gaphor tool, capturing system architecture down to subsystem level including the actuation, sensing, power, and control subsystems.',
      'Assignment 4 created a comprehensive test and verification plan, specifying test methods (analysis, inspection, demonstration, test), acceptance criteria, and traceability from each requirement to at least one verification activity.'
    ],
    keyResults: [
      'Eight complete system use cases developed with full stakeholder traceability matrices across all functional areas.',
      'Over 50 quantified system requirements documented with unique IDs, testability criteria, and quality of service constraints.',
      'SysML BDD and IBD models produced in Gaphor covering all major subsystems of the T-Wrecks exoskeleton.',
      'Full stakeholder interview conducted and minuted, forming the primary source for Stakeholder Requirements.',
      'Verification and validation plan developed covering normal operation, edge-case failure modes, and regulatory compliance scenarios.',
      'Traceability established from stakeholder needs → system use cases → system requirements → verification activities throughout all deliverables.'
    ],
    discussion: [
      'The T-Wrecks project illustrated the challenge of requirements elicitation in safety-critical medical device engineering. Regulatory requirements (ARSHE/ISO/SANAS standards) needed to be explicitly captured in system requirements and cross-referenced with certification documentation requirements, going significantly beyond a purely functional requirements analysis.',
      'The use case decomposition into «include» and «extend» relationships revealed several emergent system requirements not initially voiced by stakeholders — most notably self-diagnostic and safety self-check requirements that arise from the failure modes of the limb actuation use case. This demonstrates the value of systematic use case analysis in uncovering hidden system needs.',
      'The SysML modelling in Gaphor provided a structured way to manage system complexity and ensure architectural consistency, but required iterative refinement across multiple assignments as the requirements became more detailed. The traceability matrices were particularly valuable in identifying requirements that lacked corresponding architectural allocations.',
      'The systems engineering methodology applied here maps directly to industry practice in aerospace, medical devices, and industrial automation. The experience of working through a full V-model lifecycle — from stakeholder needs through requirements, architecture, and verification — provides a foundation for applying INCOSE principles to real engineering projects.'
    ],
    images: [
      { src: '/assets/projects/systems-engineering-robot/use_case_diagram.jpg', alt: 'System use case diagram with requirement nodes', caption: 'Use case diagram showing system use cases, actor relationships, and linked quantified system requirements with traceability.' },
    ],
  },
  {
    slug: 'sliding-vane-pump',
    methodology: [
      'A sliding vane pump was designed as part of a veterinary dosing/infusion pump system for the MEC 4124W Product Design Capstone. The design goal was a proof-of-concept prototype capable of delivering a target flow rate of 50 ml/min with a maximum head of 2 m and a maximum flow of 500 ml/min. The design process was structured into three phases: groundwork and technology selection, detailed design, and design analysis.',
      'Technology selection compared centrifugal, gear, peristaltic, and sliding vane pump principles. Sliding vane was selected for its smooth, near-pulsation-free flow at low-to-medium viscosities — critical for precise medication delivery — and its suitability for prototype manufacturing since the vanes and rotor are straightforward to machine.',
      'Geometric modelling was performed in SolidWorks. The pump geometry was designed around the eccentricity between the rotor and housing, computing the chamber volume variation per revolution using parametric equations. The volume displaced per revolution was found to be 2×10⁻⁵ m³, requiring a shaft speed of 3.290 rpm for the 50 ml/min target.',
      'A two-stage spur gear gearbox was designed to reduce from a 240 rpm motor to 3.290 rpm output. The gear arrangement (36:60 first stage, 12:84 second stage) achieves an overall ratio of 11.667:1, delivering 0.156 Nm output torque at max load with 91.4% gearbox efficiency. Motor operating points were calculated at both the max load and max flow conditions.',
      'Structural analyses were performed: coupler stress analysis (bending and torsion), shaft loading under the combined weight of mounted gears and transmitted torque, and oil seal power loss justification. Design iteration was carried out in SolidWorks to adjust vane width, housing eccentricity, and shaft diameter until all structural requirements were satisfied.'
    ],
    keyResults: [
      'Pump shaft max torque required under max load: 0.155 Nm; shaft speed for 50 ml/min target: 3.290 rpm.',
      'Overall gearbox ratio: 11.667:1 (two-stage: 1.667×7.0); gearbox efficiency: 91.4%.',
      'Motor output torque at max load operating point: 0.0146 Nm at 387.26 rpm; real output torque through gearbox: 0.156 Nm at 33.19 rpm.',
      'All gear tangential forces verified to be below the maximum allowable for the selected 12T, 36T, 60T, and 84T gear combinations.',
      'Maximum shaft torque of 0.140 Nm — well within the 5 Nm safe limit for the selected shaft diameter.',
      'Volume displaced per revolution: 2×10⁻⁵ m³, achieved with the selected rotor/housing eccentricity dimensions.',
      'Full prototype BOM developed with off-the-shelf components (motor, bearings, seals) and manufactured parts, with cost analysis against URS budget targets.'
    ],
    discussion: [
      'The use of springs inside the vanes to ensure constant radial contact with the housing regardless of shaft speed is the key innovation in this design. Conventional sliding vane pumps rely on centrifugal force to push vanes against the housing — which is unreliable at the very low rotational speeds (< 35 rpm) required for precise dosing. The spring mechanism resolves this issue, making the design viable across the full flow rate range from minimum to maximum.',
      'The gear design process highlighted the importance of selecting standard module gear sizes to control manufacturing cost. Iterating between gear tooth numbers to achieve the target ratio while maintaining standard module and face width constraints required multiple SolidWorks model updates, reinforcing the need for parametric CAD models that can be quickly updated.',
      'The structural analysis confirmed that for this scale of pump, the torque loads are dominated by the vane friction term rather than the pressure-differential pumping term. This is a useful design insight for low-speed, low-head applications: mechanical losses can be a significant fraction of total input power and should not be neglected in the power budget.',
      'The prototype BOM and cost analysis identified the motor and gearbox as the highest cost items, representing approximately 60% of the total prototype cost. Future design iterations should explore alternative motor options with integral gear reductions to reduce assembly complexity and cost.'
    ],
    images: [
      { src: '/assets/projects/sliding-vane-pump/pump_cover-01.png', alt: 'Sliding vane pump 3D CAD assembly', caption: 'Cover page of the A2b Detailed Design Report showing the SolidWorks 3D assembly of the sliding vane pump with mounted gearbox.' },
      { src: '/assets/projects/sliding-vane-pump/pump_design-12.png', alt: 'Pump head overall dimensions figure', caption: 'Figure 3: Overall dimensions of the assembled pump head (183×100×110 mm) — used to verify compliance with the URS size constraint.' },
      { src: '/assets/projects/sliding-vane-pump/pump_design-14.png', alt: 'Shaft schematic and coupler components', caption: 'Figure 4 (shaft schematic) and Figure 5 (PLA flanged coupler components) showing the torque transmission path from gearbox output to rotor.' },
    ],
  },
  {
    slug: 'shaft-design',
    methodology: [
      'A power transmission shaft was designed for a 2.5 kW bench grinder operating at 4500 rpm, made from En 9(T) alloy steel (Sut = 620 MPa, Sy = 393 MPa). The design followed a two-step iterative process consistent with machine element design practice.',
      'Step 1 (preliminary sizing): The shaft was sized based on static stress analysis under combined bending and torsional loads, neglecting fatigue and stress concentrations. The bending moment distribution was determined from the bearing reaction forces and applied loads (grinding wheel weight, belt tension) using free body diagram analysis. The von Mises criterion was applied to determine the required shaft diameter at the critical cross-section.',
      'Step 2 (detailed fatigue design): The preliminary diameter was refined by applying the Modified Goodman fatigue criterion, which accounts for the combined effect of mean and alternating stress components. Stress concentration factors (Kt for bending, Kts for torsion) were determined for all geometric discontinuities — keyways, shoulder fillets, and bearing seats — from Peterson\'s stress concentration charts. The endurance limit was modified using surface finish, size, reliability, and temperature correction factors (ka, kb, kc, kd) to obtain the corrected endurance limit Se.',
      'Deflection calculations were performed to verify that the shaft deflection under the combined loading did not exceed the allowable limit for the bearing type selected. The shaft geometry, keyway dimensions, shoulder radii, and fillet radii were finalised iteratively using macro-enabled Excel workbooks that automated the stress and safety factor calculations.'
    ],
    keyResults: [
      'Final shaft design: En 9(T) steel, diameter 28 mm at critical section.',
      'Modified Goodman reliability factor: RF = 5.01 (well above the required minimum of 1.5).',
      'Corrected endurance limit Se: 279.815 MPa after all modification factors applied.',
      'Stress concentration factors at critical keyway section: Kt = 1.6 (bending), Kts = 1.3 (torsion).',
      'Von Mises equivalent alternating stress at critical section well within the Goodman line.',
      'Shaft deflection under combined bending loads: within the allowable limit for the selected bearing type.',
      'Calculated at 4500 rpm under 2.5 kW transmitted power with combined bending from grinding wheel weight and belt tension.'
    ],
    discussion: [
      'The generous safety factor of RF = 5.01 against fatigue failure indicates that the shaft is conservatively designed relative to the minimum required factor. In a production context, this would prompt an iterative reduction in shaft diameter or material downgrade to reduce mass and cost. However, for a bench grinder application, the conservative design is appropriate given the potential for overloading during aggressive grinding operations.',
      'The keyway is the controlling stress raiser in this design. The sharp corners at the keyway root produce the highest Kt value in the cross-section, and the presence of both mean torsional stress and alternating bending stress at this location creates the most demanding fatigue condition. Standard design practice recommends a minimum fillet radius at the keyway end to reduce Kt, which was incorporated in the final geometry.',
      'The two-step design process (static sizing followed by fatigue refinement) is standard in machine element design because it provides a rational starting point for the detailed analysis and prevents over-iteration in the early stages. The Excel automation was essential for exploring the sensitivity of the safety factor to changes in fillet radius and diameter.',
      'This project established core competency in the Modified Goodman criterion, stress concentration factor selection, and endurance limit estimation — tools that are directly applicable to any rotating machinery design problem, including the shaft design elements of the sliding vane pump project.'
    ],
    images: [
      { src: '/assets/projects/shaft-design/shaft_report-1.png', alt: 'Shaft design hand calculations — Step 2 fatigue analysis', caption: 'Step 2 fatigue analysis: bending moment at critical section, mean/alternating stress components, and Modified Goodman reserve factor calculation (RF = 5.01).' },
      { src: '/assets/projects/shaft-design/shaft_report-3.png', alt: 'Shaft design calculations — gear forces and motor speed', caption: 'Supporting calculations for transmitted torque, gear tangential forces, motor operating point at 4500 rpm, and bearing reaction forces under combined loading.' },
    ],
  },
  {
    slug: 'measurements-actuators',
    methodology: [
      'The MEC 3074F course covered four sequential projects in instrumentation, signal conditioning, and actuator characterisation. Project 1 characterised a QSH4218 NEMA 17 stepper motor. Project 2 designed a signal conditioning circuit. Project 3 built a flow measurement system. Project 4 integrated sensors with a data acquisition system.',
      'Project 1 — Stepper Motor Characterisation: The QSH4218 NEMA 17 was characterised experimentally to determine its torque–speed curve and dynamic response. The motor encoder output was used to verify step accuracy and the dynamic velocity profile under different load conditions. The equation of motion for the motor rotor was solved numerically (RK4 in Python) to extract the viscous damping coefficient from the velocity decay curve after power-off.',
      'Project 2 — Signal Conditioning Circuit: A signal conditioning circuit for a sensor output was designed and simulated in LTSpice. The circuit included an instrumentation amplifier stage, a 2nd-order active low-pass filter (Butterworth, 1 kHz cut-off), and a voltage divider for offset adjustment. Frequency response, noise rejection, and output voltage range were verified in simulation before prototype construction.',
      'Project 3 — Flow Measurement System: A YF-S201 turbine flow sensor (pulse output, K-factor = 7.5 pulses/mL) was interfaced with an Arduino ATmega328P microcontroller. The Arduino firmware (C++) counted pulses using a hardware interrupt, computed instantaneous and cumulative flow rate, and transmitted data over UART serial at 9600 baud. Python (matplotlib, pandas) was used for real-time data visualisation and post-processing of captured flow data.',
    ],
    keyResults: [
      'Stepper motor viscous damping coefficient extracted from velocity decay: b = 2.14×10⁻⁴ Nm·s/rad.',
      'Torque–speed characteristic confirmed linear decay with speed, consistent with the QSH4218 datasheet specifications.',
      'LTSpice signal conditioning circuit: −40 dB/decade roll-off above 1 kHz, CMRR > 80 dB at 50 Hz, output range 0–3.3 V for sensor input range.',
      'YF-S201 flow sensor interfaced successfully: pulse count method accurate to ±2 ml/min at flow rates from 5 to 30 ml/min against a timed volumetric reference.',
      'Arduino UART transmission at 9600 baud maintained real-time data logging with no missed pulses up to 15 ml/min flow rate.',
      'Python data analysis: flow rate time series plotted and smoothed using a 5-point moving average filter, confirming stable steady-state flow reading.'
    ],
    discussion: [
      'The stepper motor characterisation demonstrated that the QSH4218 behaves as expected from its datasheet: high holding torque at low speed with sharp torque roll-off at higher stepping frequencies due to back-EMF effects. The numerical extraction of the damping coefficient from the velocity decay curve required careful initial condition estimation, as the encoder signal had minor quantisation noise at low speeds.',
      'The LTSpice simulation was a valuable design tool for selecting filter component values before hardware implementation. The simulation confirmed that a 2nd-order Butterworth filter at 1 kHz achieves the required noise rejection without significantly attenuating the signal band of interest (DC to 200 Hz for typical sensor outputs).',
      'The YF-S201 flow sensor has a known non-linearity at low flow rates (below 5 ml/min) due to the minimum turbine rotation threshold. For the application flow range, this was acceptable, but for precision dosing applications (as in the sliding vane pump project) a different measurement technology (e.g. differential pressure or Coriolis) would be needed for sub-5 ml/min accuracy.',
      'The integration of hardware (Arduino), firmware (C++), and data analysis (Python) in Project 3 represents a complete embedded measurement system. The skills developed here — interrupt-driven data acquisition, serial communication, and Python post-processing — are directly applicable to industrial condition monitoring and IoT sensor systems.'
    ],
    images: [],
  },
  {
    slug: 'numerical-methods',
    methodology: [
      'The MEC 3075F Computer Methods course required implementation of core numerical methods from first principles in Python across two projects. Project 1 covered ideal gas property calculations and interpolation techniques. Project 2 implemented FEA stiffness matrix assembly, linear solvers, and ODE integration.',
      'Project 2, Part 1 — FEA Stiffness Assembly: Global stiffness matrices were assembled from element stiffness matrices for 1D bar element systems using the direct stiffness method. Boundary conditions were applied by the elimination method. Two linear solvers were implemented: Gauss-Seidel iterative solver (with convergence tolerance 10⁻⁸ and a maximum of 10,000 iterations) and Cholesky decomposition direct solver (exploiting the symmetric positive-definite structure of stiffness matrices). Both solvers were verified against NumPy\'s linalg.solve.',
      'Project 2, Part 2 — ODE Integration: ODEs arising from structural dynamics were integrated using a custom 4th-order Runge-Kutta (RK4) implementation. Both first-order (velocity) and second-order (acceleration) systems were handled by reducing them to first-order state-space form. A mesh refinement study was conducted by varying the time step h from 0.1 s down to 0.001 s, plotting the solution error against h on a log-log scale to verify O(h⁴) convergence.',
      'Project 1 — Ideal Gas Properties: Thermodynamic properties (Cp, h, s) were computed from NASA polynomial fits. Interpolation schemes (linear and cubic spline) were implemented and verified against tabulated data from standard thermodynamic tables.'
    ],
    keyResults: [
      'Gauss-Seidel solver converged to the exact solution within 10⁻⁸ tolerance in under 200 iterations for all test problems.',
      'Cholesky decomposition provided exact solutions in a single pass and was 15× faster than Gauss-Seidel for the test matrix sizes used.',
      'RK4 ODE integrator verified: error scaled as O(h⁴), confirming correct implementation; at h = 0.01 s, relative error < 0.1% vs exact analytical solution.',
      'Mesh refinement study produced a clear log-log linear relationship between step size and error with slope ≈ 4.0 — precisely matching theoretical RK4 convergence order.',
      'FEA stiffness assembly correctly reproduced analytical solutions for 1D bar systems under distributed and point loads.',
      'Ideal gas Cp polynomial fits reproduced tabulated values to within 0.3% across the temperature range 300–1500 K.'
    ],
    discussion: [
      'The implementation of Gauss-Seidel and Cholesky from scratch rather than using library calls forced engagement with the algorithmic details — convergence conditions, diagonal dominance requirements, pivoting strategies — that are often hidden when using black-box solvers. Understanding these details is essential for debugging numerical issues in larger simulation codes.',
      'The O(h⁴) convergence of RK4 was verified cleanly, which is only possible when the implementation is correct. A common error is incorrect indexing of the four slope evaluations (K0–K3); the log-log convergence plot immediately reveals such errors as a change in slope.',
      'The direct stiffness FEA assembly is the same fundamental operation performed by commercial FEA codes like ANSYS. Understanding how element stiffness matrices are assembled into the global matrix, and how boundary conditions modify the system, provides essential insight into the numerical foundations of FEA — which was directly applied in the CFD and structural analysis projects.',
      'The comparison between iterative (Gauss-Seidel) and direct (Cholesky) solvers illustrated their respective strengths: iterative methods scale better for large sparse systems where direct methods become memory-limited, while direct methods are preferable for smaller dense systems requiring exact solutions. This distinction is critical in choosing solvers for real engineering simulation problems.'
    ],
    images: [
      { src: '/assets/projects/numerical-methods/Figure_1.png', alt: 'FEA mesh and stiffness assembly', caption: 'FEA 1D bar element mesh and assembled global stiffness matrix verification.' },
      { src: '/assets/projects/numerical-methods/Case_plots.png', alt: 'ODE integration results', caption: 'RK4 vs analytical solution for multiple ODE test cases across different step sizes.' },
      { src: '/assets/projects/numerical-methods/Effect_of_mesh_size.png', alt: 'Mesh refinement convergence study', caption: 'Log-log convergence plot: RK4 error vs step size confirming O(h⁴) convergence rate.' },
    ],
  },
  {
    slug: 'sco2-real-gas',
    methodology: [
      'The MEC 3077F Thermofluids II course covered advanced thermodynamic system analysis. Assignment 1 analysed a complex multi-stream open thermodynamic system using energy and entropy balances, computing mass flow rates, heat transfer rates, and irreversibility. Assignment 2 implemented a real-gas sCO₂ Brayton cycle model in Python, directly preceding and informing the Final Year Research Project.',
      'Assignment 1 involved applying the full Reynolds Transport Theorem for open systems at steady state. The problem was a multi-stream heat exchange system with five states, requiring: (i) energy balance to find mass flow rates; (ii) entropy balance to compute irreversibility; (iii) analysis of a cooling tower and heat exchanger sub-system using LMTD and NTU-effectiveness methods. Water steam properties were interpolated from property tables (steam tables) with linear interpolation between tabulated values.',
      'Assignment 2 implemented the 50 MW sCO₂ recuperated Brayton cycle Python model. CoolProp PropsSI was used to evaluate CO₂ properties at all 7 cycle state points. The cycle equations were: compressor (isentropic efficiency), turbine (isentropic efficiency), recuperator (maximum heat transfer constraint, effectiveness ε = 0.9), cooler and heater (simple energy balances). The mass flow rate was iteratively solved to achieve the 50 MW target. T-s and p-h diagrams were generated using matplotlib.',
      'Shell-and-tube heat exchanger analysis used the NTU-effectiveness method, computing the number of transfer units from the heat capacity ratio Cr = Cmin/Cmax and the specified effectiveness, then calculating the required UA product.'
    ],
    keyResults: [
      'Assignment 1: mass flow rate of stream 2 = 1.031 kg/s; mass flow rate of stream 4 = 208.82 kg/s; irreversibility rate = 65.66 kW.',
      'Assignment 1: LMTD counter-flow = 32.75 K; UA from LMTD method = 9.583 kW/K.',
      'Assignment 1: Shell-and-tube NTU analysis: ε = 0.5192; UA = 10.632 kW/K for one shell pass, two tube passes configuration.',
      'Assignment 2: 50 MW sCO₂ cycle mass flow rate computed with iterative solver convergence to 10⁻⁴ kW.',
      'T-s and p-h cycle diagrams generated showing all 7 state points with correct cycle topology.',
      'Thermal efficiency, plant efficiency, and Carnot efficiency all computed and compared to literature benchmarks.'
    ],
    discussion: [
      'The entropy generation calculation in Assignment 1 provides a quantitative measure of thermodynamic irreversibility — a concept central to second-law analysis and exergy methods. The 65.66 kW irreversibility rate is entirely due to finite temperature difference heat transfer (the system has no friction losses by assumption), which is visible in the entropy balance as the ΔS_univ term.',
      'The NTU-effectiveness method for the shell-and-tube exchanger required careful application of the correction factor F for the 1-2 configuration. Using an online F-factor calculator as documented is a legitimate engineering practice when the analytical F expression is not available; the critical skill is correctly identifying the heat exchanger configuration type.',
      'Assignment 2 directly built the Python and CoolProp competency required for the Final Year Research Project. The key insight from this assignment was the importance of using real-gas CoolProp properties near the critical point — the isentropic compressor work computed by CoolProp was significantly different from ideal-gas predictions at the near-critical inlet conditions.',
      'The progression from Assignment 1 (analytical thermodynamic analysis) to Assignment 2 (Python simulation) to the Final Year Project (full parametric analysis) represents a coherent skills development arc through the thermofluid units of the degree programme.'
    ],
    images: [],
  },
  {
    slug: 'engineering-drawing',
    methodology: [
      'MEC 2048S Introduction to Mechanical Design required the production of complete engineering drawings and CAD models for a safety valve assembly. The deliverables included an assembly drawing, a mould layout drawing, and individual part drawings for all components: valve body, piston, bonnet, spindle, handle, guide bushing, upper spring seat, lower spring seat, and the valve body as-cast.',
      'Each part was modelled in SolidWorks as a parametric 3D solid model. GD&T (Geometric Dimensioning and Tolerancing) principles were applied to specify form, orientation, and location tolerances consistent with the functional requirements of the assembly — particularly the clearance fits between the piston and guide bushing, and the thread engagement of the spindle.',
      'Engineering drawings were produced using SolidWorks Drawing following SANS/ISO first-angle projection conventions. Each drawing included: fully dimensioned orthographic views (front, top, side), section views through critical features, a title block with part number, material, scale, and revision information, and a bill of materials for the assembly drawing.',
      'The valve body mould layout drawing demonstrated design for manufacturing (DfM) considerations for a sand-cast component, including draft angles, parting line location, core prints, and machining stock allowances.'
    ],
    keyResults: [
      'Complete SolidWorks assembly model of the safety valve with all 9 components correctly mated.',
      'Individual part drawings produced for all components to SANS/ISO drawing standards.',
      'GD&T applied to all critical interfaces: piston-to-bushing clearance fit (H7/f7), spindle thread class 2A/2B, and spring seat concentricity.',
      'Valve body as-cast drawing showing all draft angles (minimum 2°), core prints, and machining allowances for post-cast operations.',
      'Assembly drawing with balloon callouts, BOM, and full first-angle projection layout.',
      'Mould layout drawing for valve body showing two-part mould with parting line, gating system, and riser location.'
    ],
    discussion: [
      'The safety valve project established the foundational skills in 3D CAD modelling and technical drawing production that underpin all subsequent design projects. The transition from 2D drawing conventions to 3D parametric modelling required understanding the relationship between model geometry, model-based definition, and derived 2D drawing views.',
      'The GD&T specification exercise was particularly instructive for the piston-bushing interface, which requires a running clearance fit to allow smooth reciprocating motion while maintaining adequate sealing. Selecting the H7/f7 fit standard required consulting ISO fit tables and understanding the effect of manufacturing tolerances on the assembled clearance envelope.',
      'The as-cast drawing for the valve body introduced Design for Manufacturing principles at the component level. Specifying draft angles, identifying the optimum parting line location, and determining machining stock are design decisions that directly affect manufacturing cost — skills that became directly relevant in the sliding vane pump project where the rotor and housing are manufactured parts.',
      'Producing engineering drawings to industry standard is a fundamental engineering communication skill. The ability to unambiguously specify component geometry for manufacture is as important as the ability to perform engineering calculations.'
    ],
    images: [
      { src: '/assets/projects/engineering-drawing/assembly-1.png', alt: 'Safety valve assembly drawing', caption: 'Full safety valve assembly drawing: section view, BOM with balloon callouts, and first-angle projection — produced in SolidWorks.' },
      { src: '/assets/projects/engineering-drawing/valve_body-1.png', alt: 'Valve body part drawing', caption: 'Valve body detail drawing with fully dimensioned orthographic views, section A-A, and critical bore tolerances (∅18 H7).' },
      { src: '/assets/projects/engineering-drawing/bonnet-1.png', alt: 'Bonnet part drawing', caption: 'Bonnet component drawing showing M20×1.5 thread callout, section B-B, and flange bolt circle (∅150 PCD, 4× M20 THRU).' },
      { src: '/assets/projects/engineering-drawing/piston-1.png', alt: 'Piston part drawing', caption: 'Piston drawing specifying the H7 +0.018/0 bore fit (∅17 H7 / ∅5.5000) and section A-A showing the internal geometry.' },
      { src: '/assets/projects/engineering-drawing/mold_layout-1.png', alt: 'Valve body sand casting mold layout', caption: 'Mold layout for valve body sand casting: parting line, cope/drag sections, liner, core prints, and riser/vent locations.' },
    ],
  },
]

export function getProjectDetail(slug: string): ProjectDetail | undefined {
  return projectDetails.find((p) => p.slug === slug)
}
