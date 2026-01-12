<template>
  <div class="home nav-margin">
    <div class="slider">
      <div v-if="pending" class="text-center loader">
        <ElementsSpinner></ElementsSpinner>
      </div>

      <div v-else class="slider-content">
        <swiper-container
          v-if="sliderItems.length"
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
          <swiper-slide v-for="(item, idx) in sliderItems" :key="item.id">
            <div class="image-wrapper">
              <div class="skeleton-item" v-show="!loaded[idx]"></div>
              <NuxtImg
                :src="`${apiBase}${item.image1}`"
                class="image-rendered"
                format="webp"
                width="1920"
                height="1080"
                @load="markLoaded(idx)"
                :class="{ 'fade-in': loaded[idx] }"
              />

              <div class="slide-overlay">
                <div class="content-container">
                  <h2 class="hero-title">
                    {{ locale === "ar" ? item.name : item.englishName }}
                  </h2>
                  <p class="hero-subtitle">
                    {{
                      locale === "ar"
                        ? item.description1 || "اكتشف المزيد"
                        : item.englishDescription1 || "Discover More"
                    }}
                  </p>
                  <NuxtLink :to="item.pageUrl || '#'" class="slider-btn">
                    {{ locale === "ar" ? "عرض التفاصيل" : "View Details" }}
                  </NuxtLink>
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
const {
  public: { apiBase },
} = useRuntimeConfig();
const { locale } = useI18n();
const swiperKey = ref(0);

// Use your existing composable to get API data
const mainSlider = useMainSlider();

const sliderItems = computed(() => {
  // Based on your JSON structure: mainSlider.value.items
  return mainSlider.value?.items || [];
});

const pending = computed(() => !mainSlider.value);
const loaded = ref([]);

watch(
  sliderItems,
  (newVal) => {
    loaded.value = new Array(newVal.length).fill(false);
  },
  { immediate: true }
);

const markLoaded = (idx) => {
  loaded.value[idx] = true;
};

// Re-render swiper on language change to fix RTL/LTR direction
watch(locale, () => {
  swiperKey.value++;
});

const containerRef = ref(null);
</script>

<style lang="scss" scoped>
.home {
  position: relative;

  .slider-content {
    position: relative;
    width: 100%;
    height: 80vh;
  }

  .custom-swiper {
    width: 100%;
    height: 100%;
    --swiper-pagination-color: #000;
    --swiper-pagination-bullet-inactive-color: #999;
  }

  .image-wrapper {
    position: relative;
    width: 100%;
    height: 80vh;
    overflow: hidden;
  }

  .image-rendered {
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0;
    transition: opacity 0.8s ease, transform 6s ease-out;
    transform: scale(1.1);
  }

  .fade-in {
    opacity: 1;
  }

  .swiper-slide-active .image-rendered {
    transform: scale(1);
  }

  /* --- Content Styling --- */
  .slide-overlay {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center; /* Center Vertically */
    justify-content: flex-start; /* Start Horizontally */
    padding: 0 10%;
    z-index: 10;
    pointer-events: none;
  }

  .content-container {
    max-width: 600px;
    pointer-events: auto; /* Allow button clicks */
    text-align: start;
    color: #000000; /* Text Color Black */
  }

  .hero-title {
    font-size: clamp(2rem, 5vw, 3.5rem);
    font-weight: 800;
    margin-bottom: 1rem;
    line-height: 1.1;
  }

  .hero-subtitle {
    font-size: 1.2rem;
    margin-bottom: 2rem;
  }

  .slider-btn {
    display: inline-block;
    padding: 12px 30px;
    background-color: #000;
    color: #fff;
    text-decoration: none;
    border-radius: 4px;
    font-weight: 600;
    transition: 0.3s ease;

    &:hover {
      background-color: #333;
      transform: translateY(-2px);
    }
  }

  /* Skeleton */
  .skeleton-item {
    position: absolute;
    inset: 0;
    background: #eee;
    z-index: 1;
  }

  @media (max-width: 768px) {
    .slider-content,
    .image-wrapper {
      height: 60vh;
    }
    .slide-overlay {
      padding: 0 5%;
      justify-content: center; /* Center on mobile for better UX */
    }
    .content-container {
      text-align: center;
    }
  }
}

/* Animations for active slide content */
.swiper-slide-active {
  .hero-title {
    animation: fadeInUp 0.8s both 0.3s;
  }
  .hero-subtitle {
    animation: fadeInUp 0.8s both 0.5s;
  }
  .slider-btn {
    animation: fadeInUp 0.8s both 0.7s;
  }
}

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
</style>
