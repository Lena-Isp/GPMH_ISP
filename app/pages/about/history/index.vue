<script setup>
const { locale } = useI18n()
//Загрузка данных для видео на главной и блок интро
const aboutStore = useAboutStore()
const { aboutHistoryData } = storeToRefs(aboutStore)
await useAsyncData('aboutHistoryDataInit', () => aboutStore.fetchAboutHistory())

const flatHistory = computed(() => {
  const list = aboutHistoryData.value || []
  
  return list
    .flatMap((group) => 
      (group.history || []).map((item) => ({
        ...item,
        year: group.name,
      }))
    )
    .toReversed()
})

const staticSeo = computed(() => {
  const title = locale.value === 'ru'
    ? 'История — Газпром-Медиа Холдин'
    : 'History — Gazprom Media Holding'

  const description = locale.value === 'ru'
    ? 'История «Газпром-Медиа Холдинга» по годам. Основные вехи развития крупнейшего медиахолдинга России.'
    : 'History of Gazprom-Media Holding, the largest media holding in Russia that has been contributing to the industry formation based on the best media and technology expertise for 25 years.'

  return {
    title,
    description,
    keywords: undefined,
    ogTitle: title,
    ogDescription: description,
    twitterTitle: title
  }
})

usePageSeo({
  fallback: staticSeo
})
</script>

<template>
<div class="history">
	<div class="history__header">
		<Text
			tag="h1"
			:variant="[$typographyVariant.T_H1_55_MOB, $typographyVariant.T_H1_150]"
			:font="$font.MAREGRAPHE_REGULAR"
			:color="$color.WHITE"
			class="reveal-box"
		>{{ $t('history.name') }}</Text>
	</div>

  <div class="container-full">
    <HistoryCard :historyData="flatHistory"/>
  </div>
	<div class="history__button container-full">
		<PaginationPage 
			:text="$t('menu.media')" 
			link="/media"
		/>
	</div>
</div>
</template>

<style lang="scss" scoped>
.history__header {
	max-width: em(1200);
	padding: em(60) 0 em(160);
  @include mq('desktop') {
		padding: em(90) 0 em(233);
  } 
}
.history__button {
	position: relative;
	z-index: 100;
}
</style>