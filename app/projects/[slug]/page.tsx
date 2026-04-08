import { notFound } from 'next/navigation'
import { projects } from '@/data/projects'
import { getProjectDetail } from '@/data/projectDetails'
import { templateProjects, getTemplateProject } from '@/data/templateProjects'
import ProjectDetail from '@/components/ProjectDetail'
import ProjectTemplate from '@/components/ProjectTemplate'

interface Props {
  params: { slug: string }
}

export function generateStaticParams() {
  const realSlugs = projects.map((p) => ({ slug: p.slug }))
  const templateSlugs = templateProjects.map((p) => ({ slug: p.slug }))
  return [...realSlugs, ...templateSlugs]
}

export function generateMetadata({ params }: Props) {
  const real = projects.find((p) => p.slug === params.slug)
  if (real) return { title: `${real.title} — Yoel Mardig`, description: real.description }

  const template = getTemplateProject(params.slug)
  if (template) return { title: `${template.title} — Yoel Mardig` }

  return {}
}

export default function ProjectPage({ params }: Props) {
  // Real project
  const real = projects.find((p) => p.slug === params.slug)
  if (real) {
    const detail = getProjectDetail(params.slug)
    return <ProjectDetail project={real} detail={detail} />
  }

  // Placeholder / template project
  const template = getTemplateProject(params.slug)
  if (template) return <ProjectTemplate project={template} />

  notFound()
}
