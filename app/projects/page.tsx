'use client'

import { useState } from 'react'
import Link from 'next/link'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import { selectedProjects } from '@/data/selectedProjects'
import { getToolsMap } from '@/data/projectDetails'

type Tab = 'engineering' | 'data'
type OpenTag = { slug: string; tag: string } | null
type HoverTag = { slug: string; tag: string } | null

export default function ProjectsPage() {
  const [tab, setTab] = useState<Tab>('engineering')
  const [openTag, setOpenTag] = useState<OpenTag>(null)
  const [hoverTag, setHoverTag] = useState<HoverTag>(null)

  function toggleTag(slug: string, tag: string, e: React.MouseEvent) {
    e.preventDefault()
    e.stopPropagation()
    setOpenTag((prev) =>
      prev?.slug === slug && prev?.tag === tag ? null : { slug, tag }
    )
  }

  const filtered = selectedProjects.filter((p) => p.category === tab)

  return (
    <>
      <Nav />
      <main
        style={{
          paddingTop: 'clamp(80px, 10vw, 110px)',
          paddingBottom: 'var(--space-section)',
          minHeight: '100svh',
          backgroundColor: 'var(--bg)',
        }}
      >
        <div className="mx-auto px-6 w-full" style={{ maxWidth: 'var(--max-width)' }}>

          <h1
            className="accent-bar font-sans font-bold mb-8"
            style={{
              fontSize: 'clamp(28px, 4vw, 40px)',
              letterSpacing: '-0.02em',
              color: 'var(--text-primary)',
            }}
          >
            Projects
          </h1>

          {/* Tab toggle */}
          <div
            className="inline-flex rounded-full p-1 mb-8"
            style={{ background: 'var(--surface-subtle)', border: '1px solid var(--border)' }}
          >
            {(['engineering', 'data'] as Tab[]).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className="rounded-full px-5 py-1.5 text-sm font-medium transition-colors duration-150"
                style={{
                  background: tab === t ? 'var(--accent)' : 'transparent',
                  color: tab === t ? '#ffffff' : 'var(--text-secondary)',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                {t === 'engineering' ? 'Academic Engineering' : 'Data & Computation'}
              </button>
            ))}
          </div>

          {/* Project grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {filtered.length === 0 && (
              <div
                className="rounded-xl p-8 flex flex-col items-center justify-center text-center"
                style={{
                  background: 'var(--surface)',
                  border: '1px dashed var(--border)',
                  gridColumn: '1 / -1',
                  minHeight: '180px',
                }}
              >
                <p className="font-semibold text-base mb-1" style={{ color: 'var(--text-primary)' }}>Coming Soon</p>
                <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Data & computation projects are on their way.</p>
              </div>
            )}
            {filtered.map((project) => (
              <Link
                key={project.slug}
                href={`/projects/${project.slug}`}
                style={{ textDecoration: 'none' }}
              >
                <div
                  className="rounded-xl p-6 flex flex-col gap-3 h-full card-hover"
                  style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    cursor: 'pointer',
                  }}
                >
                  {/* Cover image */}
                  <div
                    className="rounded-lg overflow-hidden"
                    style={{
                      height: '150px',
                      background: 'var(--surface-subtle)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    {project.coverImage && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={project.coverImage}
                        alt={project.title}
                        style={{ width: '100%', height: '100%', objectFit: 'contain', backgroundColor: '#ffffff', padding: '8px' }}
                      />
                    )}
                  </div>

                  <h2
                    className="font-semibold text-base leading-snug"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {project.title}
                  </h2>

                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {project.description}
                  </p>

                  <div className="flex flex-col gap-2 mt-auto pt-1">
                    {/* Tags row */}
                    <div className="flex flex-wrap gap-1.5" style={{ alignItems: 'flex-start' }}>
                      {project.tags.map((tag) => {
                        const toolsMap = getToolsMap(project.slug)
                        const children = toolsMap[tag]
                        const hasChildren = children?.length > 0
                        const isOpen = openTag?.slug === project.slug && openTag?.tag === tag
                        const isHovered = hoverTag?.slug === project.slug && hoverTag?.tag === tag

                        if (isOpen && hasChildren) {
                          return (
                            <div
                              key={tag}
                              className="rounded-lg"
                              style={{
                                border: '1px solid var(--border)',
                                overflow: 'hidden',
                                display: 'inline-flex',
                                flexDirection: 'column',
                              }}
                              onClick={(e) => e.stopPropagation()}
                            >
                              <span
                                className="text-xs px-2.5 py-1 font-medium"
                                onClick={(e) => toggleTag(project.slug, tag, e)}
                                style={{
                                  background: 'var(--accent-light)',
                                  color: 'var(--accent)',
                                  cursor: 'pointer',
                                  userSelect: 'none',
                                  borderBottom: '1px solid var(--border)',
                                }}
                              >
                                {tag}
                              </span>
                              <div
                                className="flex flex-wrap gap-1.5 px-2.5 py-2"
                                style={{ background: 'var(--surface-subtle)' }}
                              >
                                {children.map((child) => (
                                  <span
                                    key={child}
                                    className="text-xs px-2.5 py-1 rounded-md"
                                    style={{
                                      background: 'var(--surface)',
                                      color: 'var(--accent)',
                                      border: '1px solid var(--border)',
                                    }}
                                  >
                                    {child}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )
                        }

                        return (
                          <span
                            key={tag}
                            className="text-xs rounded-md px-2.5 py-1"
                            onClick={hasChildren ? (e) => toggleTag(project.slug, tag, e) : undefined}
                            onMouseEnter={hasChildren ? () => setHoverTag({ slug: project.slug, tag }) : undefined}
                            onMouseLeave={hasChildren ? () => setHoverTag(null) : undefined}
                            style={{
                              background: (hasChildren && isHovered) ? 'var(--accent)' : 'var(--surface-subtle)',
                              color: (hasChildren && isHovered) ? '#ffffff' : 'var(--accent)',
                              border: '1px solid var(--border)',
                              cursor: hasChildren ? 'pointer' : 'default',
                              userSelect: 'none',
                              display: 'inline-flex',
                              transition: 'background 150ms, color 150ms',
                            }}
                          >
                            {tag}
                          </span>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </main>
      <Footer />
    </>
  )
}
