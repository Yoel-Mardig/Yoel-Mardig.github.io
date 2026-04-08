import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { personal } from '@/data/personal'

export default function ContactPage() {
  return (
    <>
      <Nav />
      <main
        style={{
          paddingTop: 'clamp(120px, 16vw, 160px)',
          paddingBottom: 'var(--space-section)',
          minHeight: '100svh',
          backgroundColor: 'var(--bg)',
        }}
      >
        <div
          className="mx-auto px-6 w-full"
          style={{ maxWidth: '640px' }}
        >
          <p
            className="text-xs font-medium tracking-widest uppercase mb-2"
            style={{ color: 'var(--text-muted)' }}
          >
            Reach out
          </p>
          <h1
            className="font-sans font-bold mb-4"
            style={{
              fontSize: 'clamp(28px, 4vw, 40px)',
              letterSpacing: '-0.02em',
              color: 'var(--text-primary)',
            }}
          >
            Get in touch
          </h1>
          <p
            className="text-sm leading-relaxed mb-12"
            style={{ color: 'var(--text-secondary)' }}
          >
            I am open to internship opportunities in engineering and data analytics. Feel free
            to reach out via email or connect on LinkedIn.
          </p>

          <div className="flex flex-col gap-4">

            {/* Email */}
            <a
              href={`mailto:${personal.email}`}
              className="flex items-center justify-between rounded-xl px-6 py-5 transition-colors"
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                textDecoration: 'none',
              }}
            >
              <div>
                <p
                  className="text-xs font-semibold tracking-widest uppercase mb-1"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Email
                </p>
                <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                  {personal.email}
                </p>
              </div>
              <span style={{ color: 'var(--text-muted)' }}>↗</span>
            </a>

            {/* LinkedIn */}
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl px-6 py-5 transition-colors"
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                textDecoration: 'none',
              }}
            >
              <div>
                <p
                  className="text-xs font-semibold tracking-widest uppercase mb-1"
                  style={{ color: 'var(--text-muted)' }}
                >
                  LinkedIn
                </p>
                <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                  linkedin.com/in/yoel-mardig
                </p>
              </div>
              <span style={{ color: 'var(--text-muted)' }}>↗</span>
            </a>

            {/* CV download */}
            <a
              href={personal.cvPath}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl px-6 py-5 transition-colors"
              style={{
                background: 'var(--accent)',
                border: '1px solid var(--accent)',
                textDecoration: 'none',
              }}
            >
              <div>
                <p
                  className="text-xs font-semibold tracking-widest uppercase mb-1"
                  style={{ color: 'rgba(255,255,255,0.6)' }}
                >
                  Curriculum Vitae
                </p>
                <p className="text-sm font-medium" style={{ color: '#ffffff' }}>
                  Download CV
                </p>
              </div>
              <span style={{ color: 'rgba(255,255,255,0.7)' }}>↓</span>
            </a>

          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
