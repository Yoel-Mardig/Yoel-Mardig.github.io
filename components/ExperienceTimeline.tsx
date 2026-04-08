import { experience } from '@/data/timeline'

export default function ExperienceTimeline() {
  return (
    <section
      id="experience"
      style={{
        paddingTop: 'var(--space-section)',
        paddingBottom: 'var(--space-section)',
        backgroundColor: 'var(--bg)',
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
          Experience
        </h2>

        <div className="flex flex-col gap-6">
          {experience.map((entry, i) => (
            <div key={i} className="relative pl-10">
              {/* Line segment to next entry */}
              {i < experience.length - 1 && (
                <div
                  className="absolute"
                  style={{
                    left: '7px',
                    top: '16px',
                    width: '1px',
                    bottom: '-24px',
                    background: 'var(--border)',
                  }}
                />
              )}

              {/* Dot */}
              <div
                className="absolute rounded-full"
                style={{
                  left: 0,
                  top: '4px',
                  width: '15px',
                  height: '15px',
                  background: entry.current ? 'var(--accent)' : 'var(--surface)',
                  border: `2px solid ${entry.current ? 'var(--accent)' : 'var(--border)'}`,
                  zIndex: 1,
                }}
              />

              <div
                className="rounded-xl p-5 card-hover"
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderLeft: entry.current ? '3px solid var(--accent)' : '1px solid var(--border)',
                }}
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-3">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3
                        className="font-semibold text-sm"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {entry.role}
                      </h3>
                      {entry.current && (
                        <span
                          className="text-xs rounded-full px-2 py-0.5 font-semibold"
                          style={{ background: 'var(--accent-light)', color: 'var(--accent)' }}
                        >
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                      {entry.company} · {entry.location}
                    </p>
                  </div>
                  <p className="text-xs flex-shrink-0" style={{ color: 'var(--text-muted)' }}>
                    {entry.period}
                  </p>
                </div>

                <ul className="flex flex-col gap-1 pl-4" style={{ listStyleType: 'disc' }}>
                  {entry.bullets.map((b, j) => (
                    <li key={j} className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
