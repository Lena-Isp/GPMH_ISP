<script setup>
  //Загрузка данных для видео на главной и блок интро
  const aboutStore = useAboutStore()
  const { aboutData } = storeToRefs(aboutStore)
  await useAsyncData('aboutPageDataInit', () => aboutStore.fetchAbout())
  usePageSeo({seo: computed(() => aboutData.value?.seo)})
</script>

<template>
<!--BlockSlider-->
<div class="about">
  <div class="about__header">
    <Text 
      tag="h1"
      :variant="[$typographyVariant.T_H1_55_MOB, $typographyVariant.T_H1_150]"
      :font="$font.MAREGRAPHE_REGULAR"
    >{{ $t('about.name') }}</Text>
  </div>
  <div class="about__slider">
    <AboutSlider :slides="aboutData?.media?.slider " v-if="aboutData?.media?.slider"/>
  </div>

  <div class="about__intro">
    <div class="about__intro-item about__intro-item--left">
      <Text 
        :variant="[$typographyVariant.T_SMALL_16_MOB, $typographyVariant.T_SMALL_20]"
        :font="$font.TTSMALLS_REGULAR"
        :color="$color.GRAY"
      >{{ aboutData?.properties?.teaser }}</Text>
    </div>
    <div class="about__intro-item container-indent-left">
      <span class="about__intro-text" v-html="aboutData?.properties?.description" />
    </div>
  </div>
  <div class="about__navigation container-full">
    <AboutNavigation />
  </div>
  <div class="about__next container-full">
    <PaginationPage 
      :text="$t('menu.media')"
      :link="`/${$i18n.locale}/media`"
    />
  </div>
</div>
</template>

<style lang="scss"  scoped>
.about__intro {
  position: relative;
}

.about__header {
  margin-top: em(64);
  margin-bottom: em(60);
  @include mq('desktop') {
    margin-top: em(80);
    margin-bottom: em(80);
  }
}

.about__slider {
  margin-bottom: em(150);
  @include mq('desktop') {
    margin-bottom: em(102);
  }
}

.about__intro {
  margin-bottom: em(90);
  @include mq('desktop') {
    margin-bottom: em(150);
  }
}

.about__intro-item {
  &--left {
    display: none;
    @include mq('desktop') {
      display: block;
      position: absolute;
      left: 0;
      top: em(248);
      max-width: em(335);
    }
  }
}

.about__intro-text {
  white-space: pre-line;
  font-size: em(24);
    @include mq('desktop') {
      font-size: em(36);
    }
}

</style>
