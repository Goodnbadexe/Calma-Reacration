import { Link } from 'react-router-dom'
import { useLanguage } from '@/contexts/LanguageContext'
import Container from '@/components/ui/Container'
import Section from '@/components/ui/Section'
import Heading from '@/components/ui/Heading'

export default function NotFound() {
  const { language } = useLanguage()
  const isArabic = language === 'ar'
  const home = isArabic ? '/ar' : '/'

  return (
    <main className="min-h-screen bg-white">
      <Section ariaLabel={isArabic ? 'الصفحة غير موجودة' : 'Page not found'}>
        <Container>
          <Heading size="3xl" className="text-slate-900">
            {isArabic ? 'الصفحة غير موجودة' : 'Page not found'}
          </Heading>
          <p className="mt-6 text-slate-700 text-lg leading-relaxed max-w-2xl">
            {isArabic
              ? 'المحتوى الذي تبحث عنه غير متوفر أو تم نقله.'
              : 'The content you are looking for is not available or has moved.'}
          </p>
          <Link
            to={home}
            className="mt-8 inline-flex items-center rounded-full bg-slate-900 text-white px-5 py-3 text-sm md:text-base font-medium hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900"
          >
            {isArabic ? 'العودة إلى الرئيسية' : 'Back to home'}
          </Link>
        </Container>
      </Section>
    </main>
  )
}
