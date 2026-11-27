export default defineEventHandler((event) => {
  const config = useRuntimeConfig(event)

  return {
    status: 'OK',
    version: config.appVersion,
    timestamp: new Date().toISOString()
  }
})
