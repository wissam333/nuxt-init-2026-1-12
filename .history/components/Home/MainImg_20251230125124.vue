<template>
  <div class="home nav-margin">
    <div class="slider">
      <div v-if="pending" class="text-center text-white loader">
        <ElementsSpinner></ElementsSpinner>
      </div>

      <div v-else class="slider-content">
        <swiper-container
          v-if="images.length"
          :key="swiperKey"
          :dir="$i18n.locale === 'ar' ? 'rtl' : 'ltr'"
          ref="containerRef"
          :pagination="{ clickable: true }"
          :autoplay="{ delay: 5000, disableOnInteraction: false }"
          effect="fade"
          :loop="true"
          :speed="1000"
          class="custom-swiper"
        >
          <swiper-slide v-for="(item, idx) in images" :key="item.id">
            <div class="image-wrapper">
              <div class="skeleton-item" v-show="!loaded[idx]"></div>

              <NuxtImg
                :src="`${apiBase}${
                  $i18n.locale === 'ar' ? item.image2 : item.image1
                }`"
                class="image-rendered"
                format="webp"
                width="1920"
                height="1080"
                placeholder
                @load="markLoaded(idx)"
                :class="{ 'fade-in': loaded[idx] }"
                alt="Slider Image"
              />
            </div>

            <div class="hero-overlay">
              <div class="text-content">
                <!-- <h2
                  class="hero-title"
                  :class="locale === 'ar' ? 'arabic-text' : 'english-text'"
                >
                  {{ locale === "ar" ? item.name : item.englishName }}
                </h2> -->

                <p
                  v-if="
                    locale === 'ar'
                      ? item.description1
                      : item.englishDescription1
                  "
                  class="hero-subtitle"
                  :class="
                    locale === 'ar' ? 'arabic-subtitle' : 'english-subtitle'
                  "
                  v-html="
                    locale === 'ar'
                      ? item.description1
                      : item.englishDescription1
                  "
                ></p>
                <NuxtLink
                  v-if="item.urlField"
                  :to="item.urlField"
                  class="hero-btn"
                >
                  {{ locale === "ar" ? "اكتشف المزيد" : "Discover More" }}
                </NuxtLink>
              </div>
            </div>
          </swiper-slide>
        </swiper-container>

        <div v-else class="image-wrapper">
          <div class="skeleton-item"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { register } from "swiper/element/bundle";

// 1. Config & State
const {
  public: { apiBase },
} = useRuntimeConfig();
const mainSlider = useMainSlider();
const { locale } = useI18n();
const containerRef = ref(null);
const swiperKey = ref(0);
const loaded = ref([]);

// 2. Computed Data (Simplified logic - No Mobile check)
const images = computed(() => {
  if (!mainSlider.value) return [];
  return mainSlider.value || [];
});

const pending = computed(() => !mainSlider.value);

// 3. Watchers
// Force Swiper re-render when language changes
watch(locale, () => {
  swiperKey.value++;
});

// Reset image loading state when data changes
watch(
  images,
  (newImages) => {
    loaded.value = new Array(newImages.length).fill(false);
  },
  { immediate: true }
);

// 4. Methods
const markLoaded = (idx) => {
  if (idx >= 0 && idx < loaded.value.length) {
    loaded.value[idx] = true;
  }
};

// 5. Lifecycle
onMounted(() => {
  register(); // Register Swiper custom elements
});
</script>

<style lang="scss" scoped>
.home {
  position: relative;

  .slider-content {
    position: relative;
    width: 100%;
    height: 100%;
  }

  /* --- Swiper Customization --- */
  .custom-swiper {
    width: 100%;
    height: 100%;
    --swiper-pagination-color: #000000;
    --swiper-pagination-bullet-inactive-color: #666666;
    --swiper-pagination-bullet-inactive-opacity: 0.6;
    --swiper-pagination-bullet-size: 10px;
    --swiper-pagination-bullet-horizontal-gap: 6px;
    --swiper-pagination-bottom: 40px;

    &::part(pagination) {
      display: flex;
      justify-content: center;
      align-items: center;
    }

    &::part(bullet) {
      transition: all 0.3s ease;
      border-radius: 10px;
    }

    &::part(bullet-active) {
      width: 24px;
      border-radius: 10px;
    }
  }

  .swiper-slide {
    overflow: hidden;
    position: relative;
  }

  /* --- Image Styles --- */
  .image-rendered {
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0;
    transition: opacity 0.8s ease, transform 6s ease-out;
    transform: scale(1.15);
  }

  .fade-in {
    opacity: 1;
  }

  .swiper-slide-active .image-rendered {
    transform: scale(1);
  }

  .swiper-slide:not(.swiper-slide-active) .image-rendered {
    transition: opacity 0.8s ease;
    transform: scale(1.15);
  }

  /* --- Overlay & Text Styles --- */
  /* --- Overlay & Text Styles --- */
  .hero-overlay {
    position: absolute;
    top: 50%;
    /* We align the overlay to the start of the container */
    inset-inline-start: 3%;
    transform: translateY(-50%); /* Only center vertically now */
    z-index: 10;
    width: 80%;
    max-width: 800px;
    pointer-events: none;

    .text-content {
      display: flex;
      flex-direction: column;
      /* Aligns items to the left in LTR and right in RTL */
      align-items: flex-start;
      /* Aligns text lines to the left in LTR and right in RTL */
      text-align: start;
    }

    .hero-btn {
      pointer-events: auto;
    }
  }

  .hero-title {
    font-size: 3.5rem;
    font-weight: 800;
    margin: 0 0 1rem 0;
    line-height: 1.2;
    color: #000000;
    opacity: 0;
    /* Slide in from the start side instead of just up */
    transform: translateX(var(--slide-translate)) translateY(30px);
    transition: all 0.8s ease-out;
    transition-delay: 0.3s;

    &.english-text {
      font-family: "Montserrat", sans-serif;
      letter-spacing: -1px;
    }

    &.arabic-text {
      font-family: "Cairo", sans-serif;
    }
  }

  /* --- Animation Logic --- */
  /* Logic to handle the starting position of the animation based on direction */
  [dir="ltr"] .hero-title,
  [dir="ltr"] .hero-subtitle,
  [dir="ltr"] .hero-btn {
    --slide-translate: -50px;
  }
  [dir="rtl"] .hero-title,
  [dir="rtl"] .hero-subtitle,
  [dir="rtl"] .hero-btn {
    --slide-translate: 50px;
  }

  .swiper-slide-active {
    .hero-title,
    .hero-subtitle,
    .hero-btn {
      opacity: 1;
      transform: translateX(0) translateY(0);
    }
  }

  .hero-title {
    font-size: 3.5rem;
    font-weight: 800;
    margin: 0 0 1rem 0;
    line-height: 1.2;
    color: #000000;
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.8s ease-out;
    transition-delay: 0.3s;

    &.english-text {
      font-family: "Montserrat", sans-serif;
      letter-spacing: -1px;
    }

    &.arabic-text {
      font-family: "Cairo", sans-serif;
    }
  }

  .hero-subtitle {
    font-size: 2.2rem;
    max-width: 50%;
    margin: 0 0 1rem 0;
    color: #000000;
    font-weight: 500;
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.8s ease-out;
    transition-delay: 0.5s;

    &.english-subtitle {
      font-family: "Montserrat", sans-serif;
    }

    &.arabic-subtitle {
      font-family: "Cairo", sans-serif;
    }
  }

  /* Button Styles */
  .hero-btn {
    display: inline-block;
    padding: 12px 36px;
    background-color: $main;
    color: #ffffff;
    text-decoration: none;
    font-weight: 600;
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.3s ease, opacity 0.8s ease-out, transform 0.8s ease-out;
    transition-delay: 0.7s;

    &:hover {
      background-color: #333333;
      transform: translateY(30px) scale(1.05);
    }
  }

  /* --- Animation Triggers based on Swiper Classes --- */
  .swiper-slide-active {
    .hero-title,
    .hero-subtitle,
    .hero-btn {
      opacity: 1;
      transform: translateY(0);
    }

    .hero-btn:hover {
      transform: scale(1.05);
    }
  }

  /* --- Responsive Styles --- */
  /* Keeps the aspect ratio consistent but adjusts for smaller screens */
  .image-wrapper {
    width: 100%;
    height: 80vh;
    max-height: 80vh;
    aspect-ratio: 21 / 9;
    position: relative;
    overflow: hidden;
  }

  @media (max-width: 768px) {
    .image-wrapper {
      height: 60vh;
      max-height: 60vh;
    }
    .hero-overlay {
      width: 90%;
      .hero-title {
        font-size: 2rem;
      }
      .hero-subtitle {
        font-size: 1rem;
      }
    }
  }

  /* --- Skeleton Loading --- */
  .skeleton-item {
    position: absolute;
    inset: 0;
    background: linear-gradient(to right, #d1d1d1 0%, #e8e8e8 20%, #d1d1d1 40%);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite linear;
    z-index: 2;
  }

  @keyframes shimmer {
    0% {
      background-position: -200% 0;
    }
    100% {
      background-position: 200% 0;
    }
  }
}
</style>
