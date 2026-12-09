<script setup>
definePageMeta({
  theme: 'light' 
})

const route = useRoute();
const { locale } = useI18n()
const localePath = useLocalePath()

//composables
const { getArticleComponent } = useArticleComponent()

// Загрузка данных для страницы
const partnerStore = usePartnerStore()
const { currentPartners, categoriesWithAssets } = storeToRefs(partnerStore)
const { data: result, error } = await useAsyncData(
  `prtners-${route.params.id}-${locale.value}`, 
  () => partnerStore.fetchPartnersBySlug(route.params.id)
)

const allChannels = computed(() => {
  return categoriesWithAssets.value?.flatMap(category => category.channels || []) || []
})

// Находим объект предыдущего актива по slug
const prevAsset = computed(() => {
  const prevSlug = currentPartners.value?.links?.previous
  return prevSlug ? allChannels.value.find(item => item.slug === prevSlug) : null
})

// Находим объект следующего актива по slug
const nextAsset = computed(() => {
  const nextSlug = currentPartners.value?.links?.next
  return nextSlug ? allChannels.value.find(item => item.slug === nextSlug) : null
})

//для корректного перехода по hash
const scrollToHash = async() => {
  if (!import.meta.client || !route.hash) return
  
  await nextTick()

  const targetId = decodeURIComponent(route.hash.slice(1))
  const target = document.getElementById(targetId)

  if (!target) return

  target.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
 })
}

//редирект для страницы, где нет английской версии
if (result.value?.isRedirect) {
  await navigateTo(localePath('/business'), {
    redirectCode: 308,
    replace: true
  })
}

//редирект для несуществующей новости
if (error.value) {
 throw error
}

onMounted(scrollToHash)

usePageSeo({seo: computed(() => currentPartners?.value?.seo)})
</script>

<template>
<div class="business-page">
  <div class="business-page__preview-bg container-full">

    <!--видео из админки-->
    <video 
      autoplay muted loop playsinline=""
      class="business-page__video"
      v-if="currentPartners?.video"
    >
      <source
        :src="currentPartners?.video"
        type="video/mp4"
      >
      <source
        :src="currentPartners?.video"
        type="video/webm"
      >
    </video>
    <!--END видео из админки-->

    <!--изображение из админки-->
    <img 
      v-if="currentPartners?.image"
      class="business-page__image"
      :src="currentPartners?.image" 
      alt=""
    >
    <!--END изображение из админки-->

    <!--кнопка назад-->
    <ButtonPervious class="business-page__button"
      link="/business"
      :text="$t('partnerId.back')"
    />
    <!--END кнопка назад-->

    <!--Лого-->
    <img 
      class="business-page__logo" 
      :src="currentPartners?.logo" 
      :alt="currentPartners?.logo_alt"
    >

    <!--END Лого-->
  </div>
  <ContainerSplit :visible-bottom="false">
    <template #content>
      <Text 
        :variant="[$typographyVariant.T_SUPER_BIG_27_MOB, $typographyVariant.T_SUPER_BIG_50]"
        :font="$font.TTSMALLS_REGULAR"
      >{{currentPartners?.text}}</Text>
      <!--основные блоки из админки-->
      <component
        v-for="(section, idx) in currentPartners?.sections"
        :key="idx"
        :is="getArticleComponent(section.type)"
        :section-data="section"
      />
    </template>
    <template #sidebar>
      <Text 
        tag="a"
        :variant="[$typographyVariant.T_SMALL_16_MOB, $typographyVariant.T_SMALL_20]"
        :font="$font.TTSMALLS_REGULAR"
        :color="$color.GRAY"
        :href="currentPartners?.link"
        target="_blank"
        class="business-page__site-link"
      >{{ currentPartners?.link }}</Text>
      <SocialList
        :socials="currentPartners?.socials"
        :color="$color.GRAY"
        mode="link"
        :href="currentPartners?.link"
        class="business-page__soc-link"
      />
    </template>
  </ContainerSplit>
  <div class="business-page__channels" v-if="currentPartners?.channels.length > 0">
    <div class="business-page__channels-header">
      <Text 
        :variant="[$typographyVariant.T_H3_40_MOB, $typographyVariant.T_H2_100]"
        :font="$font.MAREGRAPHE_REGULAR"
      >{{ $t('partnerId.chanels') }} </Text>
    </div>
    <div 
      class="business-page__channels-item"
      v-for="item in currentPartners?.channels" :key="item.id"
      :id="item?.slug" 
      v-show="currentPartners?.channels"
    >
      <div class="business-page__channels-logo">
        <picture>
          <source type="image/webp" :srcset="item?.logo_hover_webp">
          <img :src="item?.logo_hover" class="business-page__channels-img" alt="logo">
        </picture>
      </div>
      <div class="business-page__channels-name">
        <Text
          :variant="[$typographyVariant.T_BIG_24_MOB, $typographyVariant.T_BIG_36]"
          :font="$font.TTSMALLS_REGULAR"
        >{{ item.name }}</Text>
      </div>
      <div class="business-page__channels-text">
        <Text 
          :variant="[$typographyVariant.T_SMALL_16_MOB, $typographyVariant.T_SMALL_20]"
          :font="$font.TTSMALLS_REGULAR"
        >{{ item.text }}</Text>
      </div>
    </div>
  </div>
  <div class="business-page__news" >
    <Text 
      :variant="[$typographyVariant.T_H2_50_MOB, $typographyVariant.T_H2_100]"
      :font="$font.MAREGRAPHE_REGULAR"
    >{{ $t('partnerId.news') }}</Text>
    <Links
      :link="`/media?filter%5Bpartner_id%5D%5B0%5D=${currentPartners?.id}`"
      :text="$t('partnerId.allNews') + ` ${currentPartners?.name}`"
      class="business-page__link"
      isRevert
    />
    <div class="business-page__news-block">
      <AssetsNews
        v-for="item in currentPartners?.last_news"
        :key="item.id"
        :date="item.created_at" 
        :text="item.name"
        :slug="item.slug"
      />
    </div>
    <Links
      :link="`/media?filter%5Bpartner_id%5D%5B0%5D=${currentPartners?.id}`"
      :text="$t('partnerId.allNews') + ` ${currentPartners?.name}`"
      class="business-page__link business-page__link--bottom"
      isRevert
    />
  </div>
  <SplitNav
    v-if="prevAsset || nextAsset"
    :textPrev="prevAsset?.name || ''"
    :textNext="nextAsset?.name || ''"
    :logoPrev="prevAsset?.logo_webp || prevAsset?.logo || ''"
    :logoNext="nextAsset?.logo_webp || nextAsset?.logo || ''"
    :linkPrev="prevAsset ? (prevAsset.link || `/business/partner/${prevAsset.slug}`) : ''"
    :linkNext="nextAsset ? (nextAsset.link || `/business/partner/${nextAsset.slug}`) : ''"
    class="business-page__navigation"
  />
</div>
</template>

<style lang="scss" scoped>
  .business-page__preview-bg {
    position: relative;
    min-height: em(540);
    background-color: rgba($color: #121419, $alpha: .9);
    @include mq('desktop') {
      min-height: em(700);
    }
  }
  .business-page__site-link {
    display: block;
    margin-top: em(60);
    margin-bottom: em(20);
    @include mq('desktop') {
      margin-top: 0;
      margin-bottom: em(30);
    }
  }

  .business-page__button {
    padding-top: em(24);
    padding-left: em(10);
    position: relative;
    z-index: 1;
    @include mq('desktop') {
      padding-top: em(40);
      padding-left: em(30);
    }
  }

  .business-page__video {
    width: 100%;
    height: 100%;
    object-fit: cover;
    position: absolute;
    left: 0;
    top: 0;
    will-change: transform;
    z-index: 0;
  }

  .business-page__image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    position: absolute;
    left: 0;
    top: 0;
    will-change: transform;
    z-index: 0;
  }

  .business-page__logo {
    position: absolute;
    left: 0;
    bottom: em(-20);
    width: em(170);
    height: em(170);
    z-index: 1;
    @include mq('desktop') {
      width: em(350);
      height: em(350);
      bottom: em(-50);
    }
  }

  .business-page__channels {
    @include mq('desktop') {
      margin-top: em(100);
    }
  }

  .business-page__channels-header {
    margin-top: em(60);
    margin-bottom: em(60);
    @include mq('desktop') {
      margin-top: em(213);
      margin-bottom: em(160);
    }
  }

  .business-page__channels-text {
    padding: em(15) 0;
    @include mq('desktop') {
      padding: em(30) 0;
      margin-right: em(230);
    }
  }

  .business-page__channels-item {
    position: relative;
    padding: em(15) 0;
    border-top: 1px solid var(--color-GRAY_LINE);
    @include mq('desktop') {
      padding: em(30) 0;
    }
    &:last-child {
      @include mq('desktop') {
        border-bottom: 1px solid var(--color-GRAY_LINE);
      }
    }
  }

  .business-page__channels-logo {
    width: em(200);
    @include mq('desktop') {
      max-width: em(200);
      max-height: em(200);
      overflow: hidden;
      position: absolute;
      top: 0;
      right: 0;
      padding: em(30) 0;
    }
  }

  .business-page__channels-img {
    width: 100%;
    height: 100%;
  }

  .business-page__news {
    margin-top: em(60);
    padding-top: em(60);
    position: relative;
    @include mq('desktop') {
      display: flex;
      justify-content: space-between;
      margin-top: em(213);
      padding-top: 0;
      flex-wrap: wrap;
    }
    &::before {
      content: "";
      position: absolute;
      width: calc(100% + em(20));
      left: em(-10);
      top: 0;
      display: block;
      height: 1px;
      background-color: var(--color-GRAY_LINE);
      overflow: hidden;
      @include mq('desktop') {
        display: none;
      }
    }
  }
  .business-page__news-block {
    width: 100%;
    margin-top: em(60);
    @include mq('desktop') {
      margin-top: em(160);
    }
  }

  .business-page__link {
    display: none;
    @include mq('desktop') {
      display: flex;
    }
    &--bottom {
      display: flex;
      margin-top: em(60);
      @include mq('desktop') {
        margin-top: em(0);
        display: none;
      }
    }
  }

  .business-page__navigation {
    margin-top: em(80);
    @include mq('desktop') {
      margin-top: em(200);
    }

  }
</style>