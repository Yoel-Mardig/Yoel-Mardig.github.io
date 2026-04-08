import Link from 'next/link'
import { Project } from '@/data/projects'
import { ProjectDetail as ProjectDetailType, ToolNode } from '@/data/projectDetails'

interface Props {
  project: Project
  detail?: ProjectDetailType
}

export default function ProjectDetail({ project, detail }: Props) {
  return (
    <>
      {/* Top bar */}
      <header
        className="fixed top-0 left-0 right-0 z-50 flex items-center px-6"
        style={{ height: '52px', background: 'var(--bg)', borderBottom: '1px solid var(--border)' }}
      >
        <div className="mx-auto w-full flex items-center gap-3" style={{ maxWidth: 'var(--max-width)' }}>
          <Link href="/projects" className="text-sm" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>
            ← Projects
          </Link>
          <span style={{ color: 'var(--border)' }}>/</span>
          <span className="text-sm" style={{ color: 'var(--text-secondary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {project.title}
          </span>
        </div>
      </header>

      <main style={{ paddingTop: '80px', paddingBottom: 'var(--space-section)', backgroundColor: 'var(--bg)', minHeight: '100svh' }}>
        <div className="mx-auto px-6 w-full" style={{ maxWidth: '760px' }}>

          {/* Title */}
          <h1 className="font-sans font-bold mb-5"
            style={{ fontSize: 'clamp(24px, 4vw, 38px)', letterSpacing: '-0.025em', lineHeight: 1.1, color: 'var(--accent)' }}>
            {project.title}
          </h1>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tags.map((tag) => (
              <span key={tag} className="text-xs rounded-md px-2.5 py-1 font-medium"
                style={{
                  background: 'var(--surface-subtle)',
                  color: 'var(--accent)',
                  border: '1px solid var(--border)',
                }}>
                {tag}
              </span>
            ))}
          </div>

          {detail?.content ? (
            <div className="flex flex-col gap-6">
              {detail.content.map((block, i) => {
                if (block.type === 'subtitle') {
                  return (
                    <p key={i} className="text-base leading-relaxed"
                      style={{ color: 'var(--text-secondary)', fontStyle: 'italic', borderBottom: '1px solid var(--border)', paddingBottom: '24px' }}>
                      {block.text}
                    </p>
                  )
                }
                if (block.type === 'section') {
                  return (
                    <h2 key={i} className="accent-bar font-sans font-bold mt-4"
                      style={{ fontSize: 'clamp(16px, 2vw, 20px)', letterSpacing: '-0.01em', color: 'var(--text-primary)' }}>
                      {block.title}
                    </h2>
                  )
                }
                if (block.type === 'text') {
                  return (
                    <p key={i} className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {block.text}
                    </p>
                  )
                }
                if (block.type === 'figure') {
                  const isLarge = block.size === 'large'
                  return (
                    <figure key={i} className="rounded-xl overflow-hidden my-2"
                      style={{ margin: 0, background: 'var(--surface)', border: '1px solid var(--border)' }}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={block.src} alt={block.alt}
                        style={{ width: '100%', maxHeight: isLarge ? '480px' : '220px', objectFit: 'contain', backgroundColor: '#ffffff', display: 'block', padding: isLarge ? '20px' : '12px' }} />
                      <figcaption className="text-xs leading-relaxed px-4 py-3"
                        style={{ color: 'var(--text-muted)', borderTop: '1px solid var(--border)' }}>
                        {block.caption}
                      </figcaption>
                    </figure>
                  )
                }
                if (block.type === 'tools') {
                  return <ToolTree key={i} nodes={block.nodes} />
                }
                return null
              })}
            </div>
          ) : detail ? (
            <div className="flex flex-col gap-12">
              {detail.introduction && detail.introduction.length > 0 && (
                <Section title="Introduction"><ProseList items={detail.introduction} /></Section>
              )}
              <Section title="Methodology"><ProseList items={detail.methodology} /></Section>
              {detail.images.length > 0 && (
                <Section title="Figures">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {detail.images.map((img, i) => (
                      <figure key={i} className="rounded-xl overflow-hidden"
                        style={{ margin: 0, background: 'var(--surface)', border: '1px solid var(--border)' }}>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={img.src} alt={img.alt}
                          style={{ width: '100%', height: '200px', objectFit: 'contain', backgroundColor: '#ffffff', display: 'block', padding: '12px' }} />
                        <figcaption className="text-xs leading-relaxed px-4 py-3"
                          style={{ color: 'var(--text-muted)', borderTop: '1px solid var(--border)' }}>
                          {img.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </Section>
              )}
              <Section title="Results">
                <ul className="flex flex-col gap-3" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {detail.keyResults.map((r, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="flex-shrink-0 rounded-full mt-1.5" style={{ width: '6px', height: '6px', background: 'var(--accent)' }} />
                      <span className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{r}</span>
                    </li>
                  ))}
                </ul>
              </Section>
              <Section title="Discussion"><ProseList items={detail.discussion} /></Section>
              {detail.retrospection && detail.retrospection.length > 0 && (
                <Section title="Retrospection"><ProseList items={detail.retrospection} /></Section>
              )}
            </div>
          ) : (
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Detailed write-up coming soon.</p>
          )}

          <div className="mt-12 pt-6" style={{ borderTop: '1px solid var(--border)' }}>
            <Link href="/projects" className="text-sm" style={{ color: 'var(--text-muted)', textDecoration: 'none' }}>
              ← Back to all projects
            </Link>
          </div>

        </div>
      </main>
    </>
  )
}

/* ── Tool List ── */
function ToolTree({ nodes }: { nodes: ToolNode[] }) {
  return (
    <div className="rounded-xl p-5 mt-4"
      style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
      <p className="text-xs font-semibold tracking-widest uppercase mb-4" style={{ color: 'var(--accent)' }}>
        Tools &amp; Methods
      </p>
      <ul className="flex flex-col gap-2" style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {nodes.map((node) => (
          <li key={node.name} className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            <span className="font-semibold" style={{ color: 'var(--text-primary)' }}>{node.name}</span>
            {node.children && node.children.length > 0 && (
              <>: {node.children.join(', ')}</>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="accent-bar font-sans font-bold mb-5"
        style={{ fontSize: 'clamp(16px, 2vw, 20px)', letterSpacing: '-0.01em', color: 'var(--text-primary)' }}>
        {title}
      </h2>
      {children}
    </section>
  )
}

function ProseList({ items }: { items: string[] }) {
  return (
    <div className="flex flex-col gap-4">
      {items.map((item, i) => (
        <p key={i} className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)', margin: 0 }}>{item}</p>
      ))}
    </div>
  )
}
