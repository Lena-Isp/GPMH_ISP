<script setup>
const { locale } = useI18n()
const props = defineProps({
  sectionData: {
    type: Object,
    default: null,
  },
})

const text = computed(() => {
  return props.sectionData?.config?.[`preview_text_${locale.value}`]
})
</script>

<template>
  <div class="article-video" v-if="sectionData">
    <Video 
      :src="sectionData.config.video"
      class="article-video__player"
    />
    <div class="article-video__text" v-if="text">
      <Text
        :variant="[$typographyVariant.T_NORMAL_18_MOB, $typographyVariant.T_NORMAL_24]"
        :font="$font.TTSMALLS_REGULAR"
        :color="$color.GRAY"
      >{{ text }}</Text>
    </div>
  </div>
</template>

<style lang="scss">
.article-video {
  margin-top: em(60);
  @include mq('desktop') {
    margin-top: em(100);
  }
}

.article-video__text {
  margin-top: em(30);
  @include mq('desktop') {
    margin-top: em(40);
  }
}
</style>