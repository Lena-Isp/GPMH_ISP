import { getRoutes } from './config.mjs'

const baseUrl = (process.env.SEO_AUDIT_BASE_URL || 'http://localhost:5000').replace(/\/$/, '')
const locales = ['ru', 'en']
const timeoutMs = Number(process.env.SEO_AUDIT_TIMEOUT || 15000)
const routes = getRoutes()

const issues = []
const results = []
const seenTitles = new Map()
const seenDescriptions = new Map()

function addIssue(severity, url, check, message) {
  issues.push({ severity, url, check, message })
}

function decodeHtml(value = '') {
  return value
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .trim()
}

function getAttribute(tag, name) {
  const match = tag.match(new RegExp("(?:^|\\s)" + name + "\\s*=\\s*(?:\"([^\"]*)\"|'([^']*)'|([^\\s>]+))", "i"))
  return decodeHtml(match?.[1] ?? match?.[2] ?? match?.[3] ?? '')
}

function getMetaTags(html, key, attribute = 'name') {
  const tags = html.match(/<meta\b[^>]*>/gi) || []
  return tags.filter(item => getAttribute(item, attribute).toLowerCase() === key.toLowerCase())
}

function getMetaContent(html, key, attribute = 'name') {
  const tag = getMetaTags(html, key, attribute)[0]
  return tag ? getAttribute(tag, 'content') : ''
}

function getLinkTags(html, rel) {
  const tags = html.match(/<link\b[^>]*>/gi) || []
  return tags.filter(tag => getAttribute(tag, 'rel').toLowerCase().split(/\s+/).includes(rel))
}

function getText(html, tagName) {
  const match = html.match(new RegExp('<' + tagName + '\\b[^>]*>([\\s\\S]*?)<\\/' + tagName + '>', 'i'))
  return decodeHtml((match?.[1] || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '))
}

function getCount(html, tagName) {
  return (html.match(new RegExp('<' + tagName + '\\b', 'gi')) || []).length
}

function hasServerRenderedBody(html) {
  const body = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1] || ''
  const visibleText = body
    .replace(/<(script|style|noscript|template)\b[^>]*>[\s\S]*?<\/\1>/gi, '')
    .replace(/<[^>]*>/g, '')
    .replace(/\s+/g, '')
  return visibleText.length > 0
}

async function auditPage(url) {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), timeoutMs)

  try {
    const response = await fetch(url, {
      redirect: 'manual',
      signal: controller.signal,
      headers: { 'user-agent': 'GPMH-SEO-Audit/1.0' }
    })

    const html = await response.text()
    const result = {
      url,
      status: response.status,
      title: getText(html, 'title'),
      description: getMetaContent(html, 'description'),
      h1: getText(html, 'h1'),
      h1Count: getCount(html, 'h1'),
      canonical: getLinkTags(html, 'canonical').map(tag => getAttribute(tag, 'href')),
      hreflang: getLinkTags(html, 'alternate')
        .map(tag => ({ lang: getAttribute(tag, 'hreflang'), href: getAttribute(tag, 'href') }))
        .filter(item => item.lang),
      robots: getMetaContent(html, 'robots'),
      htmlLang: getAttribute((html.match(/<html\b[^>]*>/i) || [''])[0], 'lang'),
      hasBodyText: hasServerRenderedBody(html)
    }

    results.push(result)

    if (response.status >= 300 && response.status < 400) {
      addIssue('warning', url, 'http-status', 'Страница отвечает редиректом. Проверьте, что URL должен быть конечной индексируемой страницей.')
      return
    }

    if (!response.ok) {
      addIssue('error', url, 'http-status', 'HTTP ' + response.status)
      return
    }

    if (!result.title) addIssue('error', url, 'title', 'В SSR HTML отсутствует title.')
    if (getCount(html, 'title') !== 1) addIssue('error', url, 'title-count', 'Ожидался ровно один title.')
    if (!result.description) addIssue('error', url, 'description', 'В SSR HTML отсутствует meta description.')
    if (getMetaTags(html, 'description').length !== 1) addIssue('error', url, 'description-count', 'Ожидался ровно один meta description.')
    if (!result.h1) addIssue('error', url, 'h1', 'В SSR HTML отсутствует H1.')
    if (result.h1Count > 1) addIssue('warning', url, 'h1-count', 'Найдено несколько H1: ' + result.h1Count + '. Проверьте структуру заголовков.')

    if (result.canonical.length !== 1) {
      addIssue('error', url, 'canonical', 'Ожидался ровно один canonical, найдено: ' + result.canonical.length + '.')
    } else {
      try {
        if (!/^https?:\/\//i.test(result.canonical[0])) {
          addIssue('error', url, 'canonical', 'Canonical должен быть абсолютным URL.')
        }
        const canonicalUrl = new URL(result.canonical[0], url)
        const expectedUrl = new URL(url)
        expectedUrl.search = ''
        expectedUrl.hash = ''
        if (!['http:', 'https:'].includes(canonicalUrl.protocol)) {
          addIssue('error', url, 'canonical', 'Canonical должен быть HTTP(S) URL.')
        } else if (canonicalUrl.origin !== expectedUrl.origin || canonicalUrl.pathname.replace(/\/$/, '') !== expectedUrl.pathname.replace(/\/$/, '')) {
          addIssue('warning', url, 'canonical-target', 'Canonical указывает на другой URL: ' + canonicalUrl.href)
        }
      } catch {
        addIssue('error', url, 'canonical', 'Canonical содержит некорректный URL.')
      }
    }

    if (!result.htmlLang) addIssue('warning', url, 'html-lang', 'У HTML отсутствует атрибут lang.')
    if (/(^|[,\s])noindex([,\s]|$)/i.test(result.robots)) {
      addIssue('warning', url, 'robots', 'Страница помечена noindex.')
    }
    if (!result.hasBodyText) addIssue('warning', url, 'ssr-body', 'В body SSR HTML не найден текстовый контент.')

    const locale = new URL(url).pathname.split('/').filter(Boolean)[0]
    const localeLinks = result.hreflang.map(item => item.lang.toLowerCase())
    if (['ru', 'en'].includes(locale) && (!localeLinks.some(lang => lang.startsWith('ru')) || !localeLinks.some(lang => lang.startsWith('en')))) {
      addIssue('warning', url, 'hreflang', 'Не найдены обе языковые альтернативы ru и en в hreflang.')
    }

    if (result.title) {
      const key = result.title.toLowerCase()
      if (seenTitles.has(key)) {
        addIssue('warning', url, 'duplicate-title', 'Title совпадает с ' + seenTitles.get(key))
      } else {
        seenTitles.set(key, url)
      }
    }

    if (result.description) {
      const key = result.description.toLowerCase()
      if (seenDescriptions.has(key)) {
        addIssue('warning', url, 'duplicate-description', 'Description совпадает с ' + seenDescriptions.get(key))
      } else {
        seenDescriptions.set(key, url)
      }
    }
  } catch (error) {
    addIssue('error', url, 'request', error.name === 'AbortError' ? 'Превышено время ожидания запроса.' : error.message)
  } finally {
    clearTimeout(timeout)
  }
}

const urls = locales.flatMap(locale => routes.map(route => {
  const normalizedRoute = route.startsWith('/') ? route : '/' + route
  return baseUrl + '/' + locale + (normalizedRoute === '/' ? '' : normalizedRoute)
}))

console.log('SEO audit:', baseUrl)
console.log('URLs:', urls.length)

for (const url of urls) {
  await auditPage(url)
}

const errors = issues.filter(issue => issue.severity === 'error')
const warnings = issues.filter(issue => issue.severity === 'warning')

console.log('\nSEO audit results')
console.log('Checked:', results.length)
console.log('Errors:', errors.length)
console.log('Warnings:', warnings.length)

for (const issue of issues) {
  console.log('[' + issue.severity.toUpperCase() + '] ' + issue.check + ' — ' + issue.url)
  console.log('  ' + issue.message)
}

if (errors.length) process.exitCode = 1
