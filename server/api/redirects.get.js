import { getRedirects } from '../utils/redirects'

export default defineEventHandler(async () => {
  return await getRedirects()
})