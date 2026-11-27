
<script setup>
import { Swiper, SwiperSlide } from "swiper/vue";
import { Autoplay, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";

const modules = [Autoplay, EffectFade];

defineProps({
  slides: {
    type: Array,
    default: () => [],
  },
});

const swiperInstance = ref(null);
const currentBullet = ref(0);
const isPaused = ref(false);

const onSwiper = (swiper) => {
  swiperInstance.value = swiper;
};

const handleSlideTo = (index) => {
  if (!swiperInstance.value) return;
  currentBullet.value = index;
  swiperInstance.value.slideTo(index, 500);
};

const slideStop = () => {
  if (!swiperInstance.value) return;
  swiperInstance.value.autoplay.stop();
  isPaused.value = true;
};

const slideStart = () => {
  if (!swiperInstance.value) return;
  swiperInstance.value.autoplay.start();
  isPaused.value = false;
};

const onSlideChange = (swiper) => {
  currentBullet.value = swiper.activeIndex;
};

// Длительность анимации буллета
const bulletAnimationDuration = computed(() => {
  const autoplayDelay = 3000
  const paginationGroup = 1
  const actualGroup =  1

  if (actualGroup < paginationGroup) {
    return autoplayDelay * paginationGroup
  }

  return autoplayDelay
})
</script>

<template>
  <div
    class="about__swiper-block"
    @mouseenter="slideStop"
    @mouseleave="slideStart"
  >
    <Swiper
      ref="mySwiperAbout"
      class="about__swiper-slider"
      :modules="modules"
      :slides-per-view="1"
      :slides-per-group="1"
      :space-between="0"
      :speed="500"
      :loop="false"
      effect="fade"
      :autoplay="{
        delay: 3000,
        disableOnInteraction: false,
        pauseOnMouseEnter: false,
      }"
      @swiper="onSwiper"
      @slide-change="onSlideChange"
    >
      <SwiperSlide
        v-for="(itemPattern, indexPattern) in slides"
        :key="indexPattern"
        class="about__swiper"
      >
        <div class="about__slider-in" @click="handleSlideTo((indexPattern + 1) % slides?.length)" >
          <div class="about__pattern"
            :class="{ 'about__pattern--active': indexPattern === currentBullet }"
          >
            <PatternFon />
          </div>

          <div class="about__slider-title">
            <span class="about__slider-text">
              <Text
                :variant="[$typographyVariant.T_SUPER_BIG_30_MOB, $typographyVariant.T_SUPER_BIG_60]"
                :font="$font.TTSMALLS_REGULAR"
                :color="$color.WHITE"
              >{{ itemPattern.alt }}</Text>
            </span>
          </div>

          <div class="about__slider-number">
            <img :src="itemPattern.src" alt="" fetchpriority="high" />
          </div>
        </div>
      </SwiperSlide>
    </Swiper>

    <div class="about__slider-pagination">
      <PaginationBullet
        v-for="(item, index) in slides"
        :key="item.id ?? index"
        @click="handleSlideTo(index)"
        :isAnimationActive="currentBullet === index"       
        :animationDuration="bulletAnimationDuration"
        :isPaused="isPaused"
      />

    </div>
  </div>
</template>

<style lang="scss" scoped>
@use 'sass:list';
.about__slider-in {
  position: relative;
}

.about__pattern {
  position: relative;
  overflow: hidden;
  svg {
    width: auto;
    height: 155vw;
    max-height: 800px;
    margin-left: -55vw;
  }
  @include mq('desktop') {
    width: 100%;
    height: calc(100vh - em(400));
    min-height: em(500);
    overflow: hidden;
    svg {
      width: 100%;
      height: 100%;
      max-height: none;
      margin-left: auto;
    }
  }
  &--active {
    @for $i from 1 to 40 {
      svg :nth-child(#{$i}) {
        animation: pattern-animate#{$i} 1.3s ease-in-out;
      }
    }
  }
  @for $i from 1 to 40 {
    @keyframes pattern-animate#{$i} {
      50% {
        d: path(list.nth($pathSvg, $i));
        fill: list.nth($fillSvg, $i);
      }
    }
  }
}

.about__slider-title {
  position: absolute;
  left: em(10);
  top: em(40);
  max-width: em(600);
  @include mq('desktop') {
    top: auto;
    bottom: em(50);
    left: em(30);
  }
}

.about__slider-number {
  cursor: pointer;
  position: absolute;
  right: em(10);
  bottom: em(90);
  display: block;
  width: auto;
  @include mq('desktop') {
    right: -7px;
    bottom: -10px;
  }
  img {
    width: auto;
    height: 42vw;
    max-height: 280px;
    display: block;
    @include mq('desktop') {
      height: em(500);
      max-height: none;
      width: auto;
    }
  }
  svg {
    display: inline-block;
    width: auto;
  }
}

.about__slider-pagination {
  display: flex;
  gap: em(10);
  margin-top: em(60);
  @include mq('desktop') {
    margin-top: em(80);
  }
  > * {
    flex: 1 1 0;
    min-width: 0;
  }
}


</style>



