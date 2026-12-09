<script setup>

import { 
  YandexMap,
  YandexMapDefaultSchemeLayer,
  YandexMapDefaultFeaturesLayer,
  YandexMapDefaultMarker
} from 'vue-yandex-maps'

const siteStore = useSiteStore()
const { settingsData } = storeToRefs(siteStore)
usePageSeo({seo: computed(() => settingsData?.value?.seo)})

// Настройки начального экрана карты
const mapSettings = {
  location: {
    center: [30.338065, 59.931733],
    zoom: 16,
  },
}
</script>

<template>
  <div class="contacts" itemscope itemtype="http://schema.org/Organization">
    <meta itemprop="name" content="Газпром-медиа холдинг" />
    <div class="contacts__header">
      <Text 
        tag="h1"
        :variant="[$typographyVariant.T_H1_55_MOB, $typographyVariant.T_H1_150]"
        :font="$font.MAREGRAPHE_REGULAR"
      >{{ $t('contacts.title') }}</Text>
    </div>
    <div itemprop="address" itemscope itemtype="https://schema.org/PostalAddress">
      <meta itemprop="postalCode" content="191023" />
      <meta itemprop="addressLocality" content="Санкт-Петербург" />
      <meta itemprop="streetAddress" content="пл. Островского, д. 2А, литера А" />
    </div>
    <div class="contacts__content">
      <div class="contacts__content-item">
        <div class="contacts__content-name">
          <Text tag="p"
            :font="$font.TTSMALLS_REGULAR"
            :variant="[$typographyVariant.T_SMALL_16_MOB, $typographyVariant.T_SMALL_20]"
          >{{ $t('contacts.address') }}</Text>
        </div>
        <Text tag="p"
          :font="$font.TTSMALLS_REGULAR"
          :variant="[$typographyVariant.T_BIG_24_MOB, $typographyVariant.T_BIG_36]"
        >{{ settingsData?.address }}</Text>
      </div>
      <div class="contacts__content-item">
        <div class="contacts__content-name">
          <Text tag="p"
            :font="$font.TTSMALLS_REGULAR"
            :variant="[$typographyVariant.T_SMALL_16_MOB, $typographyVariant.T_SMALL_20]"
          >{{ $t('contacts.phone') }}</Text>
        </div>
        <Text tag="a" itemprop="telephone" :href="`tel:${settingsData.phone_one}`"
          class="contacts__content-name"
          :font="$font.TTSMALLS_REGULAR"
          :variant="[$typographyVariant.T_BIG_24_MOB, $typographyVariant.T_BIG_36]"
        >{{ settingsData?.phone_one }}</Text>
        <div class="contacts__content-name contacts__content-name--top">
          <Text tag="p"
            :font="$font.TTSMALLS_REGULAR"
            :variant="[$typographyVariant.T_SMALL_16_MOB, $typographyVariant.T_SMALL_20]"
          >{{ $t('contacts.fax') }}</Text>
        </div>
        <Text tag="p" itemprop="faxNumber"
          :font="$font.TTSMALLS_REGULAR"
          :variant="[$typographyVariant.T_BIG_24_MOB, $typographyVariant.T_BIG_36]"
        >{{ settingsData?.fax }}</Text>
      </div>
      <div class="contacts__content-item">
        <div class="contacts__content-name">
          <Text tag="p"
            :font="$font.TTSMALLS_REGULAR"
            :variant="[$typographyVariant.T_SMALL_16_MOB, $typographyVariant.T_SMALL_20]"
          >E-mail</Text>
        </div>
        <Text tag="a" itemprop="email" :href="`mailto:${settingsData.email}`"
          :font="$font.TTSMALLS_REGULAR"
          :variant="[$typographyVariant.T_BIG_24_MOB, $typographyVariant.T_BIG_36]"
        >{{ settingsData?.email }}</Text>
        <div class="contacts__content-name contacts__content-name--top">
          <Text tag="p"
            :font="$font.TTSMALLS_REGULAR"
            :variant="[$typographyVariant.T_SMALL_16_MOB, $typographyVariant.T_SMALL_20]"
          >{{ $t('contacts.press_service') }}</Text>
        </div>
        <Text tag="a" itemprop="email" :href="`mailto:${settingsData.press_service}`"
          :variant="[$typographyVariant.T_BIG_24_MOB, $typographyVariant.T_BIG_36]"
          :font="$font.TTSMALLS_REGULAR"
        >{{ settingsData?.press_service }}</Text>
      </div>
    </div>
    <div class="contacts__content contacts__content--soc">
      <div class="contacts__content-item">
        <Text tag="p"
          class="contacts__content-name-header"
          :font="$font.TTSMALLS_REGULAR"
          :variant="[$typographyVariant.T_SMALL_16_MOB, $typographyVariant.T_SMALL_20]"
        >{{ $t('contacts.linksTitle') }}</Text>
      </div>
      <div class="contacts__content-item">
        <div class="contacts__content-name-soc">
          <Text 
            tag="a" 
            :href="`${settingsData.social_telegram}`"
            :font="$font.TTSMALLS_REGULAR"
            traget="_blank"
            :variant="[$typographyVariant.T_BIG_24_MOB, $typographyVariant.T_BIG_36]"
          >Telegram</Text>
        </div>
        <div class="contacts__content-name-soc">
          <Text 
            tag="a" 
            traget="_blank"
            :href="`${settingsData.social_vkontakte}`"
            :font="$font.TTSMALLS_REGULAR"
            :variant="[$typographyVariant.T_BIG_24_MOB, $typographyVariant.T_BIG_36]"
          >VK</Text>
        </div>
        <div class="contacts__content-name-soc">
          <Text 
            tag="a" 
            traget="_blank"
            :href="`${settingsData.social_odnoklassniki}`"
            :font="$font.TTSMALLS_REGULAR"
            :variant="[$typographyVariant.T_BIG_24_MOB, $typographyVariant.T_BIG_36]"
          >Одноклассники</Text>
        </div>
      </div>
      <div class="contacts__content-item">
        <div class="contacts__content-name-soc">
          <Text 
            tag="a" 
            traget="_blank"
            :href="`${settingsData.social_yappy}`"
            :font="$font.TTSMALLS_REGULAR"
            :variant="[$typographyVariant.T_BIG_24_MOB, $typographyVariant.T_BIG_36]"
          >Yappy</Text>
        </div>
        <div class="contacts__content-name-soc">
          <Text 
            tag="a"
            traget="_blank"
            :href="`${settingsData.social_rutube}`"
            :font="$font.TTSMALLS_REGULAR"
            :variant="[$typographyVariant.T_BIG_24_MOB, $typographyVariant.T_BIG_36]"
          >Rutube</Text>
        </div>
      </div>
    </div>
    <div class="contacts__map">
      <Map :adress="settingsData?.address" />
    </div>
  </div>
</template>

<style lang="scss">
  .contacts__header {
    margin-top: em(90);
    margin-bottom: em(260);
    @include mq('desktop') {
      margin-bottom: em(275);
    }
  }

  .contacts__content {
    @include mq('desktop') {
      display: flex;
      flex-wrap: wrap;
    }
    &--soc {
      margin-top: em(60);
      @include mq('desktop') {
        position: relative;
        margin-top: em(120);
        padding-top: em(120);
        border-top: 1px solid  var(--color-GRAY_LINE);ackground-color: var(--color-GRAY_LINE);
      }
    }
  }
  .contacts__content-name-soc {
    margin-bottom: em(5);
  }

  .contacts__content-name-header {
    margin-bottom: em(20);
    @include mq('desktop') {
      margin-bottom: em(0);
    }
  }

  .contacts__content-item {
    @include mq('desktop') {
      width: calc(100% / 3);
    }
  }

  .contacts__content-name {
    margin-top: em(60);
    margin-bottom: em(20);
    @include mq('desktop') {
      margin-bottom: em(25);
      margin-top: em(0);
    }
    &--top {
      @include mq('desktop') {
        margin-top: em(126);
      }
    }
  }
  .contacts__map {
    margin-top:em(60);
    @include mq('desktop') {
      margin-top: em(100);
    }
  }

  .map-wrapper {
    width: 100%;
    height: em(300);
    filter: grayscale(1) invert(90%) brightness(200%)brightness(200%);
    -ms-filter: grayscale(1) invert(90%) brightness(200%);
    -webkit-filter: grayscale(1) invert(90%) brightness(200%);
    -moz-filter: grayscale(1) invert(90%) brightness(200%);
    -o-filter: grayscale(1) invert(90%) brightness(200%);
    opacity: .7;
    @include mq('desktop') {
      width: 100%;
      height: em(900);
    }
  }
</style>