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

    onRequestError({ request, error }) {
      if (import.meta.server || import.meta.dev) {
        const env = import.meta.server ? 'SERVER' : 'CLIENT'
        console.error(`[API ERROR ${env}]`, {
          url: request,
          message: error.message,
          cause: error.cause // Здесь будет код ошибки, например: UNABLE_TO_VERIFY_LEAF_SIGNATURE или CERT_HAS_EXPIRED
        })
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

