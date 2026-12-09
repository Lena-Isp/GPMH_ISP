import { getRequestURL, sendRedirect } from 'h3'
import staticRedirects from '../../app/constants/redirects.json'
import { getRedirects } from '../utils/redirects'

export default defineEventHandler(async (event) => {
  const { pathname } = getRequestURL(event)

  const staticRedirect = staticRedirects.find(
    item => item.from === pathname
  )
  
  if (/\/{2,}/.test(pathname)) {
    return sendRedirect(event, '/404', 301)
  }

  if (staticRedirect) {
    return sendRedirect(event, staticRedirect.to, 308)
  }

  try {
    const redirects = await getRedirects()

    const targetLink = redirects.find(item => (
      item.from === pathname ||
      item.from + '/' === pathname ||
      item.from?.slice(0, -1) === pathname
    ))

    if (targetLink) {
      return sendRedirect(
        event,
        targetLink.to,
        targetLink.status_code || 308,
      )
    }
  } catch (error) {
    console.error('[Redirects] Failed to fetch:', error)
  }
})