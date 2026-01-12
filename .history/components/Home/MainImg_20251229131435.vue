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
          :autoplay="{ delay: 5000 }"
          effect="fade"
          :loop="true"
          :speed="1000"
          class="custom-swiper"
        >
          <swiper-slide v-for="(image, idx) in images" :key="image.id">
            <div class="image-wrapper">
              <div class="skeleton-item" v-show="!loaded[idx]"></div>
              <NuxtImg
                :src="`${apiBase}${image.image}`"
                class="image-rendered"
                format="webp"
                width="1920"
                height="1080"
                placeholder
                @load="markLoaded(idx)"
                :class="{ 'fade-in': loaded[idx] }"
              />
            </div>
          </swiper-slide>
        </swiper-container>

        <div v-else class="image-wrapper">
          <div class="skeleton-item"></div>
        </div>

        <div class="hero-overlay" ref="overlayRef">
          <div class="text-content" :class="{ 'animate': shouldAnimate }">
            <template v-if="locale === 'ar'">
              <h2 
                class="hero-title arabic-text"
                :style="getAnimationStyle(0)"
              >
                {{ arabicText }}
              </h2>
              <p 
                class="hero-subtitle arabic-subtitle"
                :style="getAnimationStyle(1)"
              >
                {{ arabicSubtitle }}
              </p>
            </template>
            <template v-else>
              <h2 
                class="hero-title english-text"
                :style="getAnimationStyle(0)"
              >
                {{ englishText }}
              </h2>
              <p 
                class="hero-subtitle english-subtitle"
                :style="getAnimationStyle(1)"
              >
                {{ englishSubtitle }}
              </p>
            </template>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const {
  public: { apiBase },
} = useRuntimeConfig();
const mainSlider = useMainSlider();
const { locale } = useI18n();
const swiperKey = ref(0); // Key to force Swiper re-render

// Watch for locale changes
watch(locale, () => {
  swiperKey.value++; // Increment key to force Swiper to reinitialize
});

const mobile = ref(false);

const englishText = ref('Welcome Home');
const englishSubtitle = ref('Discover elegance in every detail');
const arabicText = ref('أهلاً بك في المنزل');
const arabicSubtitle = ref('اكتشف الأناقة في كل تفصيل');

const shouldAnimate = ref(false);
const observer = ref(null);

const images = computed(() => {
  if (!mainSlider.value) return [];
  return mobile.value
    ? mainSlider.value[0]?.blockPhotos || []
    : mainSlider.value[0]?.blockPhotos || [];
});

const pending = computed(() => !mainSlider.value);
const loaded = ref([]);

watch(
  images,
  (newImages) => {
    loaded.value = new Array(newImages.length).fill(false);
  },
  { immediate: true }
);

const markLoaded = (idx) => {
  if (idx >= 0 && idx < loaded.value.length) {
    loaded.value[idx] = true;
  }
};

const getAnimationStyle = (index) => {
  const delay = index * 0.3;
  const isArabic = locale.value === 'ar';
  
  if (isArabic) {
    return {
      '--animation-delay': `${delay}s`,
      '--start-x': '50px',
      '--start-y': '0px',
      '--blur-start': '10px',
    };
  } else {
    return {
      '--animation-delay': `${delay}s`,
      '--start-x': '0px',
      '--start-y': '40px',
      '--blur-start': '15px',
    };
  }
};

const setupObserver = () => {
  if (!overlayRef.value || observer.value) return;
  
  observer.value = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !shouldAnimate.value) {
          shouldAnimate.value = true;
          observer.value?.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2, rootMargin: '50px' }
  );
  
  observer.value.observe(overlayRef.value);
};

watch(locale, () => {
  shouldAnimate.value = false;
  setTimeout(() => {
    shouldAnimate.value = true;
  }, 100);
});

const checkWindowSize = () => {
  mobile.value = window.matchMedia("(max-width: 1250px)").matches;
};

if (process.client) {
  onBeforeMount(checkWindowSize);
  onMounted(() => {
    window.addEventListener("resize", checkWindowSize);
    setTimeout(() => {
      setupObserver();
    }, 100);
  });
  onUnmounted(() => {
    window.removeEventListener("resize", checkWindowSize);
    if (observer.value) {
      observer.value.disconnect();
    }
  });
}

const containerRef = ref(null);
const overlayRef = ref(null);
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
    --swiper-pagination-bullet-inactive-color: #ffffff;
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

  /* --- Zoom Fade Effect Logic --- */
  .swiper-slide {
    overflow: hidden; // Critical for zoom
  }

  .image-rendered {
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0;
    transition: opacity 0.8s ease, transform 6s ease-out; // Long transform duration for smooth zoom
    transform: scale(1.15); // Start slightly zoomed in
  }
  
  .fade-in { 
    opacity: 1; 
  }

  // When slide is active, zoom to scale 1
  .swiper-slide-active .image-rendered {
    transform: scale(1);
  }

  // Reset scale immediately when slide is not active so it can zoom again
  .swiper-slide:not(.swiper-slide-active) .image-rendered {
    transition: opacity 0.8s ease; 
    transform: scale(1.15);
  }

  .hero-overlay {
    position: absolute;
    bottom: 80px; 
    left: 50%;
    transform: translateX(-50%);
    z-index: 10;
    text-align: center;
    color: #ffffff;
    width: 90%;
    text-shadow: 0 2px 10px rgba(0, 0, 0, 0.5);
    pointer-events: none;
    
    .text-content {
      display: flex;
      flex-direction: column;
      align-items: center;
    }
  }

  .hero-title {
    font-size: 3rem;
    font-weight: 700;
    margin: 0;
    line-height: 1.2;
    opacity: 0;
    transform: translate(var(--start-x, 0), var(--start-y, 40px));
    filter: blur(var(--blur-start, 15px));
    
    &.english-text {
      letter-spacing: 2px;
      font-family: 'Montserrat', sans-serif;
    }
    
    &.arabic-text {
      font-family: 'Cairo', sans-serif;
    }
  }

  .hero-subtitle {
    font-size: 1.2rem;
    margin-top: 10px;
    opacity: 0;
    transform: translate(var(--start-x, 0), var(--start-y, 40px));
    filter: blur(var(--blur-start, 15px));
    
    &.english-subtitle {
      font-family: 'Montserrat', sans-serif;
    }
    
    &.arabic-subtitle {
      font-family: 'Cairo', sans-serif;
    }
  }

  .text-content.animate {
    .hero-title,
    .hero-subtitle {
      animation: textReveal 1.2s cubic-bezier(0.215, 0.610, 0.355, 1) forwards;
      animation-delay: var(--animation-delay, 0s);
    }
  }

  @keyframes textReveal {
    100% {
      opacity: 1;
      transform: translate(0, 0);
      filter: blur(0);
    }
  }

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
      height: 55vh;
      max-height: 55vh;
    }
    .hero-overlay {
      bottom: 70px;
      .hero-title { font-size: 1.8rem; }
      .hero-subtitle { font-size: 0.9rem; }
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