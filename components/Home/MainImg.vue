<template>
  <div class="home nav-margin">
    <div class="slider">
      <div v-if="pending" class="loader-placeholder">
        <ElementsSpinner />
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
              <div v-if="!loaded[idx]" class="skeleton-item"></div>

              <NuxtImg
                :src="`${apiBase}${
                  $i18n.locale === 'ar' ? item.image2 : item.image1
                }`"
                class="image-rendered"
                :class="{ 'is-loaded': loaded[idx] }"
                format="webp"
                placeholder
                :preload="idx === 0"
                :loading="idx === 0 ? 'eager' : 'lazy'"
                :fetch-priority="idx === 0 ? 'high' : 'low'"
                alt="Slider Image"
                @load="markLoaded(idx)"
                sizes="sm:100vw md:100vw lg:1920px"
                width="1920"
                height="1080"
              />
            </div>

            <div class="hero-overlay">
              <div class="text-content">
                <div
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
                ></div>
                <NuxtLink
                  v-if="item.urlField"
                  :to="item.urlField"
                  class="main-btn px-4"
                >
                  {{ locale === "ar" ? "اكتشف المزيد" : "Discover More" }}
                </NuxtLink>
              </div>
            </div>
          </swiper-slide>
        </swiper-container>
      </div>
    </div>
  </div>
</template>

<script setup>
import { register } from "swiper/element/bundle";

const {
  public: { apiBase },
} = useRuntimeConfig();
const mainSlider = useMainSlider();
const { locale } = useI18n();

const swiperKey = ref(0);
const loaded = ref([]);

const images = computed(() => mainSlider.value || []);
const pending = computed(() => !mainSlider.value);

// Performance: Only mark first slide as loaded immediately for LCP
const markLoaded = (idx) => {
  loaded.value[idx] = true;
};

watch(locale, () => {
  swiperKey.value++;
});

// Sync loaded array size with images
watch(
  images,
  (newVal) => {
    if (newVal.length) {
      loaded.value = new Array(newVal.length).fill(false);
    }
  },
  { immediate: true }
);

onMounted(() => {
  register();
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
    --swiper-pagination-color: #b8d91a;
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
    transform: scale(1.15);
    transition: opacity 0.5s ease-in-out;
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

  .hero-overlay {
    position: absolute;
    top: 50%;
    inset-inline-start: 3%;
    transform: translateY(-50%);
    z-index: 10;
    width: 80%;
    max-width: 800px;
    .text-content {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      text-align: start;
    }
  }

  .hero-title {
    font-size: 3.5rem;
    font-weight: 800;
    margin: 0 0 1rem 0;
    line-height: 1.2;
    color: #000000;
    opacity: 0;
    transform: translateX(var(--slide-translate)) translateY(30px);
    transition: all 0.8s ease-out;
    transition-delay: 0.4s;

    &.english-text {
      letter-spacing: -1px;
    }
  }

  /* --- Animation Logic --- */
  /* Logic to handle the starting position of the animation based on direction */
  [dir="ltr"] .hero-title,
  [dir="ltr"] .text-content {
    --slide-translate: -50px;
  }
  [dir="rtl"] .hero-title,
  [dir="rtl"] .text-content {
    --slide-translate: 50px;
  }

  .swiper-slide-active {
    .hero-title,
    .text-content {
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
      letter-spacing: -1px;
    }
  }

  .text-content {
    font-size: 2.2rem;
    max-width: 50%;
    margin: 0 0 1rem 0;
    color: #000000;
    font-weight: 500;
    opacity: 0;
    transform: translateY(45px);
    transition: all 1s ease-out;
    transition-delay: 0.8s;
  }

  /* --- Animation Triggers based on Swiper Classes --- */
  .swiper-slide-active {
    .hero-title,
    .text-content {
      opacity: 1;
      transform: translateY(0);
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
      .text-content {
        font-size: 1.2rem;
      }
      .hero-subtitle {
        margin-bottom: 0px;
      }
      .main-btn {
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

.image-rendered.is-loaded {
  opacity: 1;
}
.loader-placeholder {
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #000;
}
</style>
