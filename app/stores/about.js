export const useAboutStore = defineStore('about', () => {
  const { get } = useApi()

  //---------------------------------------------- STATE ---------------------------------------------------------
    const aboutHistoryData = ref(null)  
    const aboutData = ref(null)

  //---------------------------------------------- ACTIONS ---------------------------------------------------------
  async function fetchAboutHistory() {
    if (aboutHistoryData?.value) return aboutHistoryData?.value
    const response = await get('/years-history')
    const payload = response?.data || response
    aboutHistoryData.value = payload
    return payload
  }

  async function fetchAbout() {
    if (aboutData?.value) return aboutData?.value
    const response = await get('/pages/about')
    const payload = response?.data || response
    aboutData.value = payload
    return payload
  }

  //---------------------------------------------- GETTERS ---------------------------------------------------------


  return {
    aboutHistoryData,
    aboutData,
    fetchAboutHistory,
    fetchAbout
  }
})
