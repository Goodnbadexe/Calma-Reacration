import { useParams } from 'react-router-dom'
import { useLanguage } from '@/contexts/LanguageContext'
import { getProjectBySlug } from '@/data/projects.data'
import { resolveProjectImages, resolveProjectPdf } from '@/utils/projectAssets'
import Container from '@/components/ui/Container'
import Section from '@/components/ui/Section'
import ProjectHero from '@/components/project/ProjectHero'
import ProjectGallery from '@/components/project/ProjectGallery'
import ProjectCTA from '@/components/project/ProjectCTA'
import NotFound from '@/pages/NotFound'

export default function ProjectPage() {
  const { slug } = useParams()
  const { language } = useLanguage()
  const project = slug ? getProjectBySlug(slug) : undefined
  if (!project) return <NotFound />

  const isArabic = language === 'ar'
  const title = isArabic ? project.nameAR : project.nameEN
  const subtitle = isArabic ? project.locationAR : project.locationEN
  const images = resolveProjectImages(project.assets.imagesGlob)
  const brochures = project.assets.pdfs

  return (
    <main className="min-h-screen bg-white">
      <ProjectHero title={title} subtitle={subtitle} image={images[0] ?? ''} />
      {images.length > 1 && <ProjectGallery images={images.slice(1)} />}
      {brochures.length > 0 && (
        <Section ariaLabel={isArabic ? 'الملفات' : 'Brochures'} className="bg-slate-50">
          <Container>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {brochures.map((pdf) => (
                <li key={pdf.path}>
                  <a
                    href={resolveProjectPdf(pdf.path)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-5 py-4 text-slate-800 hover:border-slate-400"
                  >
                    <span>{isArabic ? pdf.labelAR : pdf.labelEN}</span>
                    <span aria-hidden="true">↓</span>
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      )}
      <ProjectCTA text={isArabic ? 'سجّل اهتمامك بهذا المشروع' : 'Register your interest in this project'} />
    </main>
  )
}
