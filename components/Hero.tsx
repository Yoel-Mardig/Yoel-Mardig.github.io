import { personal } from '@/data/personal'

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        paddingTop: 'clamp(88px, 12vw, 120px)',
        paddingBottom: 'var(--space-section)',
        backgroundColor: 'var(--bg)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div className="mx-auto px-6 w-full" style={{ maxWidth: 'var(--max-width)' }}>
        <div className="flex flex-col md:flex-row md:items-center gap-10">

          {/* Headshot placeholder */}
          <div className="flex-shrink-0">
            <div
              className="rounded-2xl"
              style={{
                width: '180px',
                height: '210px',
                background: 'var(--surface-subtle)',
                border: '1px solid var(--border)',
              }}
            />
          </div>

          {/* Text */}
          <div className="flex flex-col" style={{ maxWidth: '580px' }}>

            <p
              className="text-xs font-semibold tracking-widest uppercase mb-3"
              style={{ color: 'var(--accent)' }}
            >
              {personal.eyebrow}
            </p>

            <h1
              className="font-sans font-bold mb-2"
              style={{
                fontSize: 'clamp(38px, 5.5vw, 58px)',
                lineHeight: 1.05,
                color: 'var(--text-primary)',
                letterSpacing: '-0.025em',
              }}
            >
              {personal.name}
            </h1>

            <p className="text-sm mb-5" style={{ color: 'var(--text-muted)' }}>
              {personal.location}
            </p>

            <p
              className="text-sm leading-relaxed mb-7"
              style={{ color: 'var(--text-secondary)', maxWidth: '520px' }}
            >
              {personal.bio}
            </p>

            <div className="flex items-center gap-3 flex-wrap">
              <a
                href={personal.cvPath}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full px-6 py-2.5 text-sm font-semibold transition-colors duration-150"
                style={{ background: 'var(--accent)', color: '#ffffff' }}
              >
                Download CV ↗
              </a>
              <a
                href="/contact"
                className="rounded-full px-6 py-2.5 text-sm font-medium transition-colors duration-150"
                style={{
                  background: 'transparent',
                  color: 'var(--text-primary)',
                  border: '1.5px solid var(--border)',
                }}
              >
                Get in touch
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
