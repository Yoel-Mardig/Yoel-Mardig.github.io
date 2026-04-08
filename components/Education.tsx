export default function Education() {
  const badges = [
    'Golden Key Honour Society',
    'SAIMechE Student Chapter',
    'Engineers for the Future',
  ]

  return (
    <section
      id="education"
      style={{
        paddingTop: 'var(--space-section)',
        paddingBottom: 'var(--space-section)',
        backgroundColor: 'var(--surface-subtle)',
      }}
    >
      <div className="mx-auto px-6 w-full" style={{ maxWidth: 'var(--max-width)' }}>

        <h2
          className="accent-bar font-sans font-bold mb-8"
          style={{
            fontSize: 'clamp(22px, 2.8vw, 30px)',
            letterSpacing: '-0.02em',
            color: 'var(--text-primary)',
          }}
        >
          Education
        </h2>

        <div
          className="rounded-xl p-6 card-hover"
          style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderLeft: '3px solid var(--accent)',
          }}
        >
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
            <div>
              <h3 className="font-semibold text-base mb-0.5" style={{ color: 'var(--text-primary)' }}>
                BSc Engineering in Mechanical Engineering
              </h3>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                University of Cape Town, South Africa
              </p>
            </div>
            <div className="flex-shrink-0 sm:text-right">
              <p className="text-sm font-bold" style={{ color: 'var(--accent)' }}>
                82% GPA · Dean's List
              </p>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                With Honours · 2022–2025
              </p>
            </div>
          </div>

          <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--text-secondary)' }}>
            Core areas: Thermodynamics, Fluid Mechanics, Solid Mechanics, Machine Design,
            Control Systems, Manufacturing Sciences, Numerical Methods.
          </p>
          <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--text-secondary)' }}>
            Thesis: <em>Thermodynamic Modelling and Parametric Analysis of a Supercritical CO₂
            Recuperated Brayton Power Cycle.</em>
          </p>

          <div className="flex flex-wrap gap-2">
            {badges.map((b) => (
              <span
                key={b}
                className="text-xs rounded-full px-3 py-1 font-medium"
                style={{ background: 'var(--accent-light)', color: 'var(--accent)' }}
              >
                {b}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
