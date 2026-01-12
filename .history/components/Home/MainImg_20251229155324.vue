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
                :src="`${apiBase}${item.image1}`"
                class="image-rendered"
                format="webp"
                width="1920"
                height="1080"
                placeholder
                @load="markLoaded(idx)"
                :class="{ 'fade-in': loaded[idx] }"
              />
            </div>

            <div class="hero-overlay">
              <div class="text-content">
                <h2 class="hero-title" :class="locale === 'ar' ? 'arabic-text' : 'english-text'">
                  {{ locale === 'ar' ? item.name : item.englishName }}
                </h2>

                <p class="hero-subtitle" :class="locale === 'ar' ? 'arabic-subtitle' : 'english-subtitle'">
                  {{ locale === 'ar' ? item.description1 : item.englishDescription1 }}
                </p>

                <NuxtLink 
                  v-if="item.urlField" 
                  :to="item.urlField" 
                  class="hero-btn"
                >
                  {{ locale === 'ar' ? 'اكتشف المزيد' : 'Discover More' }}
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
const { public: { apiBase } } = useRuntimeConfig();
const mainSlider = useMainSlider();
const { locale } = useI18n();
const swiperKey = ref(0);

// Force Swiper re-render on locale change
watch(locale, () => {
  swiperKey.value++;
});

const mobile = ref(false);

// Get images from store/API
const images = computed(() => {
  if (!mainSlider.value) return [];
  // Adjust logic based on your exact API response structure
  return mobile.value
    ? mainSlider.value[0]?.items || [] // Assuming API structure has 'items'
    : mainSlider.value[0]?.items || [];
});

const pending = computed(() => !mainSlider.value);
const loaded = ref([]);

// Reset loaded state when images change
watch(images, (newImages) => {
    loaded.value = new Array(newImages.length).fill(false);
  }, { immediate: true }
);

const markLoaded = (idx) => {
  if (idx >= 0 && idx < loaded.value.length) {
    loaded.value[idx] = true;
  }
};

const checkWindowSize = () => {
  mobile.value = window.matchMedia("(max-width: 1250px)").matches;
};

if (process.client) {
  onBeforeMount(checkWindowSize);
  onMounted(() => {
    window.addEventListener("resize", checkWindowSize);
  });
  onUnmounted(() => {
    window.removeEventListener("resize", checkWindowSize);
  });
}

const containerRef = ref(null);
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
    --swiper-pagination-color: #000000; /* Changed to black to match text */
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
  .hero-overlay {
    position: absolute;
    top: 50%;         /* Center Vertically */
    left: 50%;        /* Center Horizontally */
    transform: translate(-50%, -50%); /* Perfect Center alignment */
    z-index: 10;
    text-align: center;
    width: 80%;
    max-width: 800px;
    pointer-events: none; /* Let clicks pass through overlay area excluding buttons */

    .text-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
    
    /* Re-enable pointer events for the button */
    .hero-btn {
      pointer-events: auto; 
    }
  }

  .hero-title {
    font-size: 3.5rem;
    font-weight: 800;
    margin: 0 0 1rem 0;
    line-height: 1.2;
    color: #000000; /* Black Text */
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.8s ease-out;
    transition-delay: 0.3s; /* Delay for title */
    
    &.english-text {
      font-family: 'Montserrat', sans-serif;
      letter-spacing: -1px;
    }
    
    &.arabic-text {
      font-family: 'Cairo', sans-serif;
    }
  }

  .hero-subtitle {
    font-size: 1.2rem;
    margin: 0 0 2rem 0;
    color: #000000; /* Black Text */
    font-weight: 500;
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.8s ease-out;
    transition-delay: 0.5s; /* Delay for subtitle */

    &.english-subtitle {
      font-family: 'Montserrat', sans-serif;
    }
    
    &.arabic-subtitle {
      font-family: 'Cairo', sans-serif;
    }
  }

  /* Button Styles */
  .hero-btn {
    display: inline-block;
    padding: 12px 36px;
    background-color: #000000;
    color: #ffffff;
    text-decoration: none;
    font-weight: 600;
    border-radius: 30px;
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.3s ease, opacity 0.8s ease-out, transform 0.8s ease-out;
    transition-delay: 0.7s; /* Delay for button */

    &:hover {
      background-color: #333333;
      transform: translateY(30px) scale(1.05); /* Keep translation logic on hover */
    }
  }

  /* --- Animation Triggers based on Swiper Classes --- */
  /* When the slide is active, bring opacity to 1 and remove translate */
  .swiper-slide-active {
    .hero-title,
    .hero-subtitle,
    .hero-btn {
      opacity: 1;
      transform: translateY(0);
    }
    
    /* Specific hover fix for button when active */
    .hero-btn:hover {
       transform: scale(1.05);
    }
  }

  /* --- Mobile Responsive --- */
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
      .hero-title { font-size: 2rem; }
      .hero-subtitle { font-size: 1rem; }
    }
  }

  .skeleton-item {
    position: absolute;
    inset: 0;
    background: linear-gradient(to right, #d1d1d1 0%, #e8e8e8 20%, #d1d1d1 40%);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite linear;
    z-index: 2;
  }

  @keyframes shimmer {
    0% { background-position: -200% 0; }
    100% { background-position: 200% 0; }
  }
}
</style>