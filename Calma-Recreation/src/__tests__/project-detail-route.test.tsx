import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { LanguageProvider } from '@/contexts/LanguageContext'
import ProjectPage from '@/pages/ProjectPage'
import NotFound from '@/pages/NotFound'

function App({ path }: { path: string }) {
  return (
    <MemoryRouter initialEntries={[path]}>
      <LanguageProvider defaultLanguage={path.startsWith('/ar') ? 'ar' : 'en'}>
        <Routes>
          <Route path="/ar/projects/:slug" element={<ProjectPage />} />
          <Route path="/projects/:slug" element={<ProjectPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </LanguageProvider>
    </MemoryRouter>
  )
}

describe('Project detail route', () => {
  it('renders the Arabic project detail page for a real slug', () => {
    render(<App path="/ar/projects/الصفا-أدوار-sa230" />)
    expect(screen.getByRole('heading', { name: /SA230/i })).toBeInTheDocument()
  })

  it('renders the English project detail page for a real slug', () => {
    render(<App path="/projects/sa230-floors" />)
    expect(screen.getByRole('heading', { name: /SA230/i })).toBeInTheDocument()
  })

  it('renders a 404 page for an unknown slug', () => {
    render(<App path="/ar/projects/dr120" />)
    expect(screen.getByRole('heading', { name: /غير موجودة/i })).toBeInTheDocument()
  })
})
