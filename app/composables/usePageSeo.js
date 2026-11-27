export const usePageSeo = ({ seo, fallback = {} }) => {
  const meta = computed(() => {
    const apiSeo = unref(seo) || {}
    const staticSeo = unref(fallback) || {}

    return {
      title: apiSeo.title || staticSeo.title,
      description: apiSeo.description || staticSeo.description,
      keywords: apiSeo.keywords || staticSeo.keywords
    }
  })

  useSeoMeta({
    title: () => meta.value.title,
    description: () => meta.value.description,
    keywords: () => meta.value.keywords,

    ogTitle: () => meta.value.title,
    ogDescription: () => meta.value.description,

    twitterTitle: () => meta.value.title,
    twitterDescription: () => meta.value.description
  })
}