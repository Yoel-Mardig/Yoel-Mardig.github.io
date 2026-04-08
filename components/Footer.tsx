import { personal } from '@/data/personal'

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: 'var(--bg)',
        borderTop: '1px solid var(--border)',
        paddingTop: '32px',
        paddingBottom: '32px',
      }}
    >
      <div
        className="mx-auto px-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
        style={{ maxWidth: 'var(--max-width)' }}
      >
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          © {new Date().getFullYear()} {personal.name}
        </p>
        <div className="flex items-center gap-5">
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm transition-colors"
            style={{ color: 'var(--text-muted)' }}
          >
            LinkedIn ↗
          </a>
          <a
            href={personal.cvPath}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm transition-colors"
            style={{ color: 'var(--text-muted)' }}
          >
            CV ↗
          </a>
        </div>
      </div>
    </footer>
  )
}
