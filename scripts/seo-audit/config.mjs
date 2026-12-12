export const defaultRoutes = [
  '/',
  '/about',
  '/about/career',
  '/about/history',
  '/about/strategy',
  '/business',
  '/media',
  '/contacts'
]

// Добавляйте сюда URL динамических страниц, если нужно проверить конкретные записи.
// Например: SEO_AUDIT_ROUTES="/media/example-news,/business/partner/ntv"
export function getRoutes() {
  const extraRoutes = (process.env.SEO_AUDIT_ROUTES || '')
    .split(',')
    .map(route => route.trim())
    .filter(Boolean)

  return [...new Set([...defaultRoutes, ...extraRoutes])]
}
