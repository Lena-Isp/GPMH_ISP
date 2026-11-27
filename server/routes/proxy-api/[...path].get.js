export default defineEventHandler(async (event) => {
  
  //console.log('серверный роут работает, Полный путь:', event.path)

  const config = useRuntimeConfig(event)
  const baseUrl = config.public.baseUrl
  const path = event.path.replace(/^\/proxy-api\/?/, '')
  const targetUrl = `${baseUrl}/api/${path}`
  
  //console.log('Идем на внешний URL:', targetUrl)

  try {
    const data = await $fetch(targetUrl, {
      method: 'GET',
      timeout: 8000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'application/json, text/plain, */*',
        'X-localization': event.headers.get('x-localization') || 'ru' 
      }
    })
    
    return data
  } catch (error) {
    console.error('ОШИБКА ПРОКСИ:', error?.message)
    throw createError({
      statusCode: error?.response?.status || 500,
      statusMessage: error?.response?.statusText || 'Proxy Error',
      data: error?.data
    })
  }
})