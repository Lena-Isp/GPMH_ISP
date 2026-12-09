<script setup>
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay } from 'swiper/modules'

const props = defineProps({
  sectionData: {
    type: Object,
    default: null,
  }
})

const modules = [Autoplay]
const swiperInstance = ref(null)

const slides = computed(() => props.sectionData?.config?.slider?.slides || [])

// Реактивный индекс активного слайда
const activeIndex = ref(0)

// Общее количество слайдов — считаем из данных
const countAll = computed(() => {
  return props.sectionData?.config?.slider?.slides?.length || 0
})

const onSwiperInit = (swiper) => {
  swiperInstance.value = swiper
  // Инициализируем индекс при старте
  activeIndex.value = swiper.realIndex
}

// Обновляем индекс при смене слайда
const onSlideChange = (swiper) => {
  activeIndex.value = swiper.realIndex
}

// Переход к предыдущему слайду
const goPrev = () => {
  if (!swiperInstance.value) return
  swiperInstance.value.slidePrev()
}

// Переход к следующему слайду
const goNext = () => {
  if (!swiperInstance.value) return
  swiperInstance.value.slideNext()
}

defineExpose({
  getSwiper: () => swiperInstance.value
})

</script>

<template>
  <div class="article-slider">
      <Swiper
        :modules="modules"
        :slides-per-view="1"
        :autoplay="true"
        :loop="true"
        @swiper="onSwiperInit"
        @slideChange="onSlideChange"
        class="article-slider__block"
      >     
        <SwiperSlide v-for="(slide, idx) in slides" :key="slide.id || idx">
          <div class="article-slider__content">
            <picture>
              <source :srcset="slide?.image_webp" type="image/webp">
              <img :src="slide?.image" :alt="slide?.preview_image" class="article-slider__img" loading="lazy">
            </picture>
          </div>
        </SwiperSlide>
      </Swiper>
      <div 
        v-if="slides.length > 1"
        class="article-slider__pagination" 
        role="tablist"
      >
        <PaginationNumber
          :numbCurrent="activeIndex + 1"
          :numbAll="countAll"
          :prev="goPrev"
          :next="goNext"
        />
      </div>
  </div>
</template>

<style lang="scss" scoped>
.article-slider {
  margin-top: em(60);
  @include mq('desktop') {
    margin-top: em(100);
  }
}
.article-slider__content {
  height: 68vw;
  position: relative;
  @include mq('desktop') {
    height: em(770);
  }
}

.article-slider__img {
  display: block;
  height: 100%;
  width: 100%;
  object-fit: cover;
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
}

.article-slider__pagination {
  text-align: center;
  margin-top: em(30);
  display: flex;
  justify-content: center;
  @include mq('desktop') {
    margin-top: em(60);
    justify-content: flex-start;
  }
}

</style>