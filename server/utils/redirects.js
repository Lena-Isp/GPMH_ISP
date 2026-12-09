import { defineCachedFunction } from 'nitropack/runtime'

export const getRedirects = defineCachedFunction(
  async () => {
    const config = useRuntimeConfig()
    return await $fetch('/redirects', {
      baseURL: `${config.public.baseUrl}/api`,
    })
  },
  {
    name: 'redirects',
    maxAge: 60 * 5,
    getKey: () => 'all',
  },
)