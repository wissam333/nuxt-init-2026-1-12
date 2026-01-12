<template>
  <div class="home nav-margin">
    <div class="slider">
      <div v-if="pending" class="text-center text-white loader">
        <ElementsSpinner></ElementsSpinner>
      </div>

      <div v-else class="slider-content">
        <swiper-container
          v-if="images.length"
          style="direction: ltr"
          ref="containerRef"
          :pagination="{ clickable: true }"
          :autoplay="{ delay: 3000 }"
          effect="fade"
          :loop="true"
          :speed="600"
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

        <!-- Animated text overlay -->
        <div class="hero-overlay" ref="overlayRef">
          <div class="text-content" :class="{ 'animate': shouldAnimate }">
            <!-- Dynamic text based on locale -->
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
  <div></div>
</template>

<script setup>
const {
  public: { apiBase },
} = useRuntimeConfig();

const mainSlider = useMainSlider();
const { locale } = useI18n();

const mobile = ref(false);

// Text content
const englishText = ref('Welcome Home');
const englishSubtitle = ref('Discover elegance in every detail');
const arabicText = ref('أهلاً بك في المنزل');
const arabicSubtitle = ref('اكتشف الأناقة في كل تفصيل');

// Animation control
const shouldAnimate = ref(false);
const observer = ref(null);

const images = computed(() => {
  if (!mainSlider.value) return [];
  return mobile.value
    ? mainSlider.value[0]?.blockPhotos || []
    : mainSlider.value[0]?.blockPhotos || [];
});

const pending = computed(() => !mainSlider.value);

// track which image indexes have loaded
const loaded = ref([]);

// re-initialize the loaded array whenever images changes.
watch(
  images,
  (newImages) => {
    loaded.value = new Array(newImages.length).fill(false);
  },
  { immediate: true }
);

// mark index loaded
const markLoaded = (idx) => {
  if (idx >= 0 && idx < loaded.value.length) {
    loaded.value[idx] = true;
  }
};

// Get animation style based on element index
const getAnimationStyle = (index) => {
  const delay = index * 0.3; // 300ms delay between elements
  
  // Different settings for Arabic vs English
  const isArabic = locale.value === 'ar';
  
  if (isArabic) {
    // Arabic: slide from right with less blur
    return {
      '--animation-delay': `${delay}s`,
      '--start-x': '50px',
      '--start-y': '0px',
      '--blur-start': '10px',
    };
  } else {
    // English: slide from bottom with more blur
    return {
      '--animation-delay': `${delay}s`,
      '--start-x': '0px',
      '--start-y': '40px',
      '--blur-start': '15px',
    };
  }
};

// Setup Intersection Observer
const setupObserver = () => {
  if (!overlayRef.value || observer.value) return;
  
  observer.value = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !shouldAnimate.value) {
          shouldAnimate.value = true;
          // Once animated, we can stop observing
          observer.value?.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.2, // Trigger when 20% of element is visible
      rootMargin: '50px'
    }
  );
  
  observer.value.observe(overlayRef.value);
};

// Reset animation when locale changes
watch(locale, () => {
  // Reset animation to restart with new locale
  shouldAnimate.value = false;
  setTimeout(() => {
    shouldAnimate.value = true;
  }, 100);
});

// Detect mobile
const checkWindowSize = () => {
  mobile.value = window.matchMedia("(max-width: 1250px)").matches;
};

// Lifecycle hooks
if (process.client) {
  onBeforeMount(checkWindowSize);
  onMounted(() => {
    window.addEventListener("resize", checkWindowSize);
    
    // Small delay to ensure DOM is ready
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
    --swiper-pagination-color: #69acdf;
    --swiper-pagination-bullet-inactive-color: #ffffff;
    --swiper-pagination-bullet-inactive-opacity: 0.6;
    --swiper-pagination-bullet-size: 10px;
    --swiper-pagination-bullet-horizontal-gap: 6px;
    
    /* Moved pagination up slightly to make room for text */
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
    
    .text-content {
      display: flex;
      flex-direction: column;
      align-items: center;
    }
  }

  /* Base text styles - Hidden by default */
  .hero-title {
    font-size: 3rem;
    font-weight: 700;
    letter-spacing: 2px;
    text-transform: uppercase;
    margin: 0;
    line-height: 1.2;
    opacity: 0; /* Hidden initially */
    transform: translate(var(--start-x, 0), var(--start-y, 40px));
    filter: blur(var(--blur-start, 15px));
    
    &.english-text {
      letter-spacing: 2px;
      font-family: 'Montserrat', 'Helvetica Neue', Arial, sans-serif;
    }
    
    &.arabic-text {
      letter-spacing: 0;
      font-family: 'Cairo', 'Amiri', 'Arial', sans-serif;
      text-transform: none;
      font-weight: 600;
    }
  }

  .hero-subtitle {
    font-size: 1.2rem;
    font-weight: 400;
    margin-top: 10px;
    letter-spacing: 0.5px;
    opacity: 0; /* Hidden initially */
    transform: translate(var(--start-x, 0), var(--start-y, 40px));
    filter: blur(var(--blur-start, 15px));
    
    &.english-subtitle {
      letter-spacing: 0.5px;
      font-family: 'Montserrat', 'Helvetica Neue', Arial, sans-serif;
    }
    
    &.arabic-subtitle {
      letter-spacing: 0;
      font-family: 'Cairo', 'Amiri', 'Arial', sans-serif;
      font-weight: 400;
    }
  }

  /* Animation when triggered */
  .text-content.animate {
    .hero-title,
    .hero-subtitle {
      animation: textReveal 1.2s cubic-bezier(0.215, 0.610, 0.355, 1) forwards;
      animation-delay: var(--animation-delay, 0s);
    }
  }

  /* Animation keyframes */
  @keyframes textReveal {
    0% {
      opacity: 0;
      transform: translate(var(--start-x, 0), var(--start-y, 40px));
      filter: blur(var(--blur-start, 15px));
    }
    100% {
      opacity: 1;
      transform: translate(0, 0);
      filter: blur(0);
    }
  }

  /* Slider Wrapper */
  .image-wrapper {
    width: 100%;
    height: 90vh;
    max-height: 90vh;
    aspect-ratio: 21 / 9;
    position: relative;
    overflow: hidden;
  }

  /* Responsive Adjustments */
  @media (max-width: 768px) {
    .image-wrapper {
      height: 55vh;
      max-height: 55vh;
      aspect-ratio: 16 / 9;
    }
    
    /* Adjust text size for mobile */
    .hero-overlay {
      bottom: 70px;
      .hero-title {
        font-size: 1.8rem;
      }
      .hero-subtitle {
        font-size: 0.9rem;
      }
    }
    
    /* Adjust animation for mobile */
    .hero-title,
    .hero-subtitle {
      --start-y: 20px;
      --blur-start: 8px;
      
      &.arabic-text,
      &.arabic-subtitle {
        --start-x: 30px;
        --start-y: 0px;
      }
    }
  }

  .image-rendered {
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0;
    transition: opacity 0.5s ease;
  }
  
  .fade-in { opacity: 1; }

  .skeleton-item {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(to right, #d1d1d1 0%, #e8e8e8 20%, #d1d1d1 40%);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite linear;
    transition: opacity 0.4s ease;
    z-index: 2;
  }

  @keyframes shimmer {
    0% { background-position: -200% 0; }
    100% { background-position: 200% 0; }
  }

  .image-wrapper .fade-in + .skeleton-item {
    opacity: 0;
    pointer-events: none;
  }
}
</style>