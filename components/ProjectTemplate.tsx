import Link from 'next/link'
import { TemplateProject } from '@/data/templateProjects'

interface Props {
  project: TemplateProject
}

const sections = [
  {
    key: 'introduction' as const,
    label: 'Introduction & Purpose',
    hint: 'What is this project about? What problem does it solve? What were the goals?',
  },
  {
    key: 'methodology' as const,
    label: 'Methodology',
    hint: 'What tools, methods, and processes did you use? Walk through your approach.',
  },
  {
    key: 'results' as const,
    label: 'Results & Discussion',
    hint: 'What did you produce? What were the key findings or outcomes?',
  },
  {
    key: 'retrospection' as const,
    label: 'Retrospection',
    hint: 'What went well? What would you improve? What did you learn?',
  },
]

export default function ProjectTemplate({ project }: Props) {
  return (
    <>
      {/* Top bar */}
      <header
        className="fixed top-0 left-0 right-0 z-50 flex items-center px-6"
        style={{
          height: '52px',
          background: 'var(--bg)',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div
          className="mx-auto w-full flex items-center gap-3"
          style={{ maxWidth: 'var(--max-width)' }}
        >
          <Link
            href="/projects"
            className="text-sm transition-colors"
            style={{ color: 'var(--text-muted)', textDecoration: 'none' }}
          >
            ← Projects
          </Link>
          <span style={{ color: 'var(--border)' }}>/</span>
          <span
            className="text-sm"
            style={{
              color: 'var(--text-secondary)',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {project.title}
          </span>
        </div>
      </header>

      <main
        style={{
          paddingTop: '80px',
          paddingBottom: 'var(--space-section)',
          backgroundColor: 'var(--bg)',
          minHeight: '100svh',
        }}
      >
        <div className="mx-auto px-6 w-full" style={{ maxWidth: '760px' }}>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs rounded-md px-2.5 py-1"
                style={{
                  background: 'var(--accent-light)',
                  color: 'var(--accent)',
                  border: '1px solid var(--accent-light)',
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Title */}
          <h1
            className="font-sans font-bold mb-6"
            style={{
              fontSize: 'clamp(26px, 4vw, 40px)',
              letterSpacing: '-0.025em',
              lineHeight: 1.1,
              color: 'var(--text-primary)',
            }}
          >
            {project.title}
          </h1>

          {/* Placeholder image */}
          <div
            className="rounded-xl mb-12"
            style={{
              height: '280px',
              background: 'var(--surface-subtle)',
              border: '1px solid var(--border)',
            }}
          />

          {/* Sections */}
          <div className="flex flex-col gap-12">
            {sections.map(({ key, label, hint }) => (
              <div
                key={key}
                className="pb-10"
                style={{ borderBottom: '1px solid var(--border)' }}
              >
                <h2
                  className="accent-bar font-sans font-bold mb-4"
                  style={{
                    fontSize: 'clamp(16px, 2vw, 20px)',
                    letterSpacing: '-0.01em',
                    color: 'var(--text-primary)',
                  }}
                >
                  {label}
                </h2>
                <p
                  className="text-sm leading-relaxed mb-4"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {project[key]}
                </p>
                {/* Placeholder image slot per section */}
                <div
                  className="rounded-lg flex items-center justify-center"
                  style={{
                    height: '160px',
                    background: 'var(--surface-subtle)',
                    border: '1px dashed var(--border)',
                  }}
                >
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                    Image / figure placeholder — {hint}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Footer nav */}
          <div className="mt-10 pt-6" style={{ borderTop: '1px solid var(--border)' }}>
            <Link
              href="/projects"
              className="text-sm transition-colors"
              style={{ color: 'var(--text-muted)', textDecoration: 'none' }}
            >
              ← Back to all projects
            </Link>
          </div>

        </div>
      </main>
    </>
  )
}
