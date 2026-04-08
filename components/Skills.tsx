import { skillCategories, languages } from '@/data/skills'

const DOTS = 5

export default function Skills() {
  return (
    <section
      id="skills"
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
          Skills
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((category) => (
            <div
              key={category.heading}
              className="rounded-xl p-5 card-hover"
              style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
            >
              <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: 'var(--accent)' }}>
                {category.heading}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs rounded-md px-2.5 py-1"
                    style={{
                      background: 'var(--surface-subtle)',
                      color: 'var(--text-secondary)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}

          {/* Languages card — dot indicators */}
          <div
            className="rounded-xl p-5 card-hover"
            style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
          >
            <p className="text-xs font-semibold tracking-widest uppercase mb-3" style={{ color: 'var(--accent)' }}>
              Languages
            </p>
            <div className="flex flex-col gap-4">
              {languages.map((lang) => {
                const filled = Math.round((lang.pct / 100) * DOTS)
                return (
                  <div key={lang.name} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                        {lang.name}
                      </p>
                      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        {lang.level}
                      </p>
                    </div>
                    <div className="flex gap-1.5">
                      {Array.from({ length: DOTS }).map((_, i) => (
                        <div
                          key={i}
                          className="rounded-full"
                          style={{
                            width: '10px',
                            height: '10px',
                            background: i < filled ? 'var(--accent)' : 'var(--surface-subtle)',
                            border: `1.5px solid ${i < filled ? 'var(--accent)' : 'var(--border)'}`,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
