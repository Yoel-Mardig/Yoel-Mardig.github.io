import { certifications, societies } from '@/data/certifications'

export default function Certifications() {
  return (
    <section
      id="certifications"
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
          Certifications &amp; Societies
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          <div>
            <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: 'var(--text-muted)' }}>
              Certifications
            </p>
            <div className="flex flex-col gap-3">
              {certifications.map((cert) => (
                <div
                  key={cert.name}
                  className="flex items-start gap-3 pb-3"
                  style={{ borderBottom: '1px solid var(--border)' }}
                >
                  <div style={{
                    width: '7px', height: '7px', borderRadius: '2px',
                    background: cert.inProgress ? 'var(--text-muted)' : 'var(--accent)',
                    marginTop: '5px', flexShrink: 0,
                  }} />
                  <div>
                    <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                      {cert.name}
                      {cert.inProgress && (
                        <span
                          className="ml-2 text-xs rounded-full px-2 py-0.5"
                          style={{ background: 'var(--surface-subtle)', color: 'var(--text-muted)', border: '1px solid var(--border)' }}
                        >
                          In progress
                        </span>
                      )}
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                      {cert.issuedBy} · {cert.year}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: 'var(--text-muted)' }}>
              Societies &amp; Honours
            </p>
            <div className="flex flex-col gap-3">
              {societies.map((s) => (
                <div
                  key={s.name}
                  className="flex items-start gap-3 pb-3"
                  style={{ borderBottom: '1px solid var(--border)' }}
                >
                  <div style={{
                    width: '7px', height: '7px', borderRadius: '2px',
                    background: 'var(--accent)', marginTop: '5px', flexShrink: 0,
                  }} />
                  <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                    {s.name}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
