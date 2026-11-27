export default defineNuxtPlugin((nuxtApp) => {
  const i18n = nuxtApp.$i18n
  const config = useRuntimeConfig()

  const api = $fetch.create({
    baseURL: `${config.public.baseUrl}/api`,
    //baseURL: '/api',
    //baseURL: '/proxy-api',

    onRequest({ options }) {
      const currentLocale = i18n.locale.value || 'ru'

      options.headers = {
        ...options.headers,
        'X-localization': currentLocale
      }
    },
    onResponseError({ response }) {
      if (import.meta.server || import.meta.dev) {
        const env = import.meta.server ? 'SERVER' : 'CLIENT'
        console.error(`[API ERROR ${env}]`, {
          url: response.url,
          status: response.status,
          statusText: response.statusText
        })
      }
    }
  })
  return {
    provide: { api }
  }
})

