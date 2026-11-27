<script setup>
import { globalStyles } from "@/components/tokens/_globalStyles";
import Error from '~/assets/icons/error.svg?skipsvgo'
const { locale } = useI18n();

const props = defineProps({
  error: Object,
});

useHead({
  style: [
    {
      innerHTML: `${globalStyles}`,
      type: "text/css",
    },
  ],
});

const handleClearError = () => {
  clearError({
    redirect: `/${locale.value}`,
  });
};

</script>
<template>
  <NuxtLayout name="default">
    <transition name="fade">
      <div class="tech">
        <div class="tech__block">
          <div class="tech__header">
            <Text
              :variant="[$typographyVariant.T_NORMAL_20_MOB, $typographyVariant.T_NORMAL_30]"
              :font="$font.TTSMALLS_REGULAR"
            >{{ $t('tech.pageError') }}</Text>
          </div>
          <div class="tech__image">
            <Error class="tech__image-svg"/>
          </div>
          <div class="tech__intro">
            <Text
              :variant="[$typographyVariant.T_NORMAL_20_MOB, $typographyVariant.T_NORMAL_30]"
              :font="$font.TTSMALLS_REGULAR"
            >
              <i18n-t keypath="tech.error404text">
                <NuxtLink to="/">{{ $t('tech.error404link') }}</NuxtLink>
              </i18n-t>
            </Text>
          </div>
        </div>
      </div>
    </transition>
  </NuxtLayout>
</template>


<style lang="scss" >

.tech {
  padding-top: em(126);
  padding-bottom: em(112);
  display: flex;
  align-items: center;
  @media screen and (min-width: 1980px) {
    margin-top: em(68);
  }
  @media screen and (max-width: 1050px) {
    margin-top: em(68);
    padding-top: em(80);
    padding-bottom: em(60);
  }
}

.tech__block {
  text-align: center;
  position: relative;
  width: 100%;
  background-color: var(--color-FON);
}

.tech__header {
  position: absolute;
  left: 0;
  max-width: em(163);
  @media screen and (max-width: 1050px) {
    position: static;
    max-width: none;
    padding-bottom: em(60);
  }
}

.tech__image {
  text-align: center;
  display: inline-block;
}

.tech__image-svg {
  width: em(1460);
  height: em(634);
  @media screen and (max-width: 1050px) {
    width: 100%;
    height: auto;
  }
  path {
    transition: all .5s;
  }
  &:hover {
    .svg-path-top path {
      &:nth-child(1){
        d: path("M1295.72 0V388.8H1355.72V445.6H1295.72V519.2L1355.72 539.2V568H1129.32V539.2L1188.52 519.2V445.6H932.523V417.6L1234.12 0H1295.72ZM1013.32 388.8H1188.52V147.2L1013.32 388.8Z"),
      }
      &:nth-child(2){
        d: path("M694.404 576C662.937 576 633.871 569.067 607.204 555.2C580.537 540.8 557.337 521.067 537.604 496C518.404 470.933 503.204 440.533 492.004 404.8C481.337 369.067 476.004 330.133 476.004 288C476.004 245.867 481.604 206.933 492.804 171.2C504.004 135.467 519.204 105.067 538.404 80C557.604 54.9334 580.537 35.4667 607.204 21.6C634.404 7.2 663.471 0 694.404 0C725.871 0 754.937 7.2 781.604 21.6C808.271 35.4667 831.204 54.9334 850.404 80C870.137 105.067 885.337 135.467 896.004 171.2C907.204 206.933 912.804 245.867 912.804 288C912.804 330.133 907.204 369.067 896.004 404.8C885.337 440.533 870.137 470.933 850.404 496C831.204 521.067 808.271 540.8 781.604 555.2C754.937 569.067 725.871 576 694.404 576ZM694.404 523.2C729.604 523.2 756.004 502.667 773.604 461.6C791.204 420.533 800.004 362.667 800.004 288C800.004 213.333 791.204 155.467 773.604 114.4C756.004 73.3333 729.604 52.8 694.404 52.8C659.204 52.8 632.804 73.3333 615.204 114.4C597.604 155.467 588.804 213.333 588.804 288C588.804 362.667 597.604 420.533 615.204 461.6C632.804 502.667 659.204 523.2 694.404 523.2Z"),
      }
      &:nth-child(3){
        d: path("M378.473 0V388.8H438.473V445.6H378.473V519.2L438.473 539.2V568H212.073V539.2L271.273 519.2V445.6H15.2734V417.6L316.873 0H378.473ZM96.0734 388.8H271.273V147.2L96.0734 388.8Z"),
      }
    }
    .svg-path-bottom path {
      &:nth-child(1){
        d: path("M1345.72 58V446.8H1405.72V503.6H1345.72V577.2L1405.72 597.2V626H1179.32V597.2L1238.52 577.2V503.6H982.523V475.6L1284.12 58H1345.72ZM1063.32 446.8H1238.52V205.2L1063.32 446.8Z"),
      }
      &:nth-child(2){
        d: path("M744.404 634C712.937 634 683.871 627.067 657.204 613.2C630.537 598.8 607.337 579.067 587.604 554C568.404 528.933 553.204 498.533 542.004 462.8C531.337 427.067 526.004 388.133 526.004 346C526.004 303.867 531.604 264.933 542.804 229.2C554.004 193.467 569.204 163.067 588.404 138C607.604 112.933 630.537 93.4667 657.204 79.6C684.404 65.2 713.471 58 744.404 58C775.871 58 804.937 65.2 831.604 79.6C858.271 93.4667 881.204 112.933 900.404 138C920.137 163.067 935.337 193.467 946.004 229.2C957.204 264.933 962.804 303.867 962.804 346C962.804 388.133 957.204 427.067 946.004 462.8C935.337 498.533 920.137 528.933 900.404 554C881.204 579.067 858.271 598.8 831.604 613.2C804.937 627.067 775.871 634 744.404 634ZM744.404 581.2C779.604 581.2 806.004 560.667 823.604 519.6C841.204 478.533 850.004 420.667 850.004 346C850.004 271.333 841.204 213.467 823.604 172.4C806.004 131.333 779.604 110.8 744.404 110.8C709.204 110.8 682.804 131.333 665.204 172.4C647.604 213.467 638.804 271.333 638.804 346C638.804 420.667 647.604 478.533 665.204 519.6C682.804 560.667 709.204 581.2 744.404 581.2Z"),
      }
      &:nth-child(3){
        d: path("M428.473 58V446.8H488.473V503.6H428.473V577.2L488.473 597.2V626H262.073V597.2L321.273 577.2V503.6H65.2734V475.6L366.873 58H428.473ZM146.073 446.8H321.273V205.2L146.073 446.8Z"),
      }
    }
  }
}

.tech__intro {
  max-width: em(980);
  margin: em(150) 0 0 auto;
  padding-right: em(100);
  @media screen and (max-width: 1050px) {
    max-width: none;
    padding-right: 0;
    margin: em(60) 0 0 0;
    font-weight: 500;
  }
  a {
    color: var(--color-C_2101);
  }
}
</style>
