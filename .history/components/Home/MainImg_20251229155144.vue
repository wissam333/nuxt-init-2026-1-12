<template>
  <div class="home nav-margin">
    <div class="slider">
      <div v-if="pending" class="text-center loader">
        <ElementsSpinner></ElementsSpinner>
      </div>

      <div v-else class="slider-content">
        <swiper-container
          v-if="slides.length"
          :key="swiperKey"
          :dir="$i18n.locale === 'ar' ? 'rtl' : 'ltr'"
          ref="containerRef"
          :pagination="{ clickable: true }"
          :autoplay="{ delay: 5000 }"
          effect="fade"
          :loop="true"
          :speed="1000"
          class="custom-swiper"
        >
          <swiper-slide v-for="(slide, idx) in slides" :key="slide.id">
            <div class="slide-inner">
              <div class="image-wrapper">
                <div class="skeleton-item" v-show="!loaded[idx]"></div>
                <NuxtImg
                  :src="`${apiBase}${slide.image1}`"
                  class="image-rendered"
                  format="webp"
                  width="1920"
                  height="1080"
                  @load="markLoaded(idx)"
                  :class="{ 'fade-in': loaded[idx] }"
                />
              </div>

              <div class="slide-overlay">
                <div class="container h-100">
                  <div class="content-alignment-wrapper">
                    <div class="text-content animate">
                      <h2 class="hero-title" :class="locale === 'ar' ? 'arabic-text' : 'english-text'">
                        {{ locale === 'ar' ? slide.name : slide.englishName }}
                      </h2>
                      <p class="hero-subtitle" :class="locale === 'ar' ? 'arabic-subtitle' : 'english-subtitle'">
                        {{ locale === 'ar' ? (slide.description1 || '') : (slide.englishDescription1 || '') }}
                      </p>
                      
                      <NuxtLink :to="slide.pageUrl" class="slider-btn">
                        {{ locale === 'ar' ? 'عرض المزيد' : 'View More' }}
                      </NuxtLink>
                    </div>
                  </div>
                </div>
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
const { public: { apiBase } } = useRuntimeConfig();
const mainSlider = useMainSlider(); // Assuming this returns the object containing the "items" array
const { locale } = useI18n();
const swiperKey = ref(0);

// Watch for locale changes to refresh swiper layout
watch(locale, () => {
  swiperKey.value++;
});

const slides = computed(() => {
  return mainSlider.value?.items || [];
});

const pending = computed(() => !mainSlider.value);
const loaded = ref([]);

watch(slides, (newSlides) => {
  loaded.value = new Array(newSlides.length).fill(false);
}, { immediate: true });

const markLoaded = (idx) => {
  if (idx >= 0) loaded.value[idx] = true;
};

const containerRef = ref(null);
</script>

<style lang="scss" scoped>
.home {
  position: relative;

  .slider-content {
    position: relative;
    width: 100%;
  }

  .custom-swiper {
    width: 100%;
    height: 85vh;
    --swiper-pagination-color: #000;
    --swiper-pagination-bullet-inactive-color: #999;
  }

  .slide-inner {
    position: relative;
    width: 100%;
    height: 100%;
  }

  .image-wrapper {
    position: absolute;
    inset: 0;
    z-index: 1;
    overflow: hidden;
  }

  .image-rendered {
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0;
    transition: opacity 0.8s ease, transform 8s ease-out;
    transform: scale(1.1);
  }

  .fade-in { opacity: 1; }

  // Zoom effect on active slide
  .swiper-slide-active .image-rendered {
    transform: scale(1);
  }

  /* --- Content Overlay Styling --- */
  .slide-overlay {
    position: absolute;
    inset: 0;
    z-index: 2;
    display: flex;
    align-items: center; // Vertically center
    pointer-events: none;
  }

  .content-alignment-wrapper {
    display: flex;
    justify-content: flex-start; // Horizontal Start
    width: 100%;
    padding: 0 10%;
  }

  .text-content {
    max-width: 600px;
    color: #000000; // Black text as requested
    pointer-events: auto;
    text-align: start;

    &.animate {
      animation: fadeInUp 1s ease-out forwards;
    }
  }

  .hero-title {
    font-size: clamp(2rem, 5vw, 3.5rem);
    font-weight: 800;
    margin-bottom: 1rem;
    line-height: 1.1;
  }

  .hero-subtitle {
    font-size: 1.25rem;
    margin-bottom: 2rem;
    opacity: 0.8;
  }

  /* --- Button Styling --- */
  .slider-btn {
    display: inline-block;
    padding: 12px 32px;
    background-color: #000;
    color: #fff;
    text-decoration: none;
    border-radius: 4px;
    font-weight: 600;
    transition: all 0.3s ease;

    &:hover {
      background-color: #333;
      transform: translateY(-2px);
    }
  }

  /* --- Utilities --- */
  .arabic-text, .arabic-subtitle { font-family: 'Cairo', sans-serif; }
  .english-text, .english-subtitle { font-family: 'Montserrat', sans-serif; }

  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .skeleton-item {
    position: absolute;
    inset: 0;
    background: #f0f0f0;
    z-index: 2;
  }
}

// Adjustments for Mobile
@media (max-width: 768px) {
  .custom-swiper { height: 60vh; }
  .content-alignment-wrapper { 
    padding: 0 5%; 
    justify-content: center; // Center on mobile for better UX
  }
  .text-content { text-align: center; }
}
</style>