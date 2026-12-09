import staticRedirects from '~/constants/redirects.json'

export default defineNuxtRouteMiddleware(async (to) => {
  // Статические редиректы
  const staticRedirect = staticRedirects.find(
    item => item.from === to.fullPath
  )

  if (staticRedirect) {
    return navigateTo(staticRedirect.to, {
      redirectCode: 308,
      replace: true,
    })
  }

  // динамические редиректы
  try {
    const redirects = await $fetch('/api/redirects')

    const targetLink = redirects.find(item => (
      item.from === to.fullPath ||
      item.from + '/' === to.fullPath ||
      item.from?.slice(0, -1) === to.fullPath
    ))

    if (targetLink) {
      return navigateTo(targetLink.to, {
        redirectCode: targetLink.status_code || 308,
        replace: true,
      })
    }
  } catch (error) {
    console.error('[Redirects] Failed to fetch:', error)
  }
})