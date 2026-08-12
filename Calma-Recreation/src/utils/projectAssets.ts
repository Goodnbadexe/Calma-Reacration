// Resolve project image globs and PDF paths to built asset URLs.

const imageModules = import.meta.glob(
  '/src/assets/Images/Projects/**/*.{png,jpg,jpeg,webp}',
  { eager: true, import: 'default' }
) as Record<string, string>

const pdfModules = import.meta.glob(
  '/src/assets/Images/Projects/**/*.pdf',
  { eager: true, import: 'default', query: '?url' }
) as Record<string, string>

export function resolveProjectImages(glob: string): string[] {
  const dir = glob.split('*')[0]
  return Object.entries(imageModules)
    .filter(([path]) => path.startsWith(dir))
    .map(([, url]) => url)
    .sort()
}

export function resolveProjectPdf(path: string): string {
  return pdfModules[path] ?? path
}
