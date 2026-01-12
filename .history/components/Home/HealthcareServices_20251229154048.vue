<template>
  <div class="services-component py-5">
    <div class="slider-container container">
      <div v-if="pending" class="row">
        <div class="col-md-3" v-for="n in 4" :key="n">
          <div class="skeleton-card"></div>
        </div>
      </div>

      <div v-else class="slider-content">
        <swiper-container
          ref="containerRef"
          :init="false"
          class="service-swiper"
          :key="swiperKey"
          :dir="$i18n.locale === 'ar' ? 'rtl' : 'ltr'"
        >
          <swiper-slide
            v-for="(service, index) in services"
            :key="index"
            class="pb-5 px-2 pt-5"
          >
            <div
              class="service-card h-100 d-flex flex-column justify-content-between"
              :class="getCardStyle(index)"
              data-aos="fade-up"
              :data-aos-delay="index * 100"
            >
              <div class="card-content">
                <h3 class="service-title">
                  {{ isArabic ? service.name : service.englishName }}
                </h3>
                <p class="service-desc">
                  {{
                    isArabic
                      ? service.description1
                      : service.englishDescription1
                  }}
                </p>
              </div>

              <div
                class="card-footer-custom d-flex align-items-end mt-4"
                :class="
                  $i18n.locale === 'ar'
                    ? 'justify-content-end'
                    : 'justify-content-start'
                "
              >
                <div class="icon-wrapper">
                  <div class="skeleton-icon" v-show="!loaded[index]"></div>
                  <img
                    :src="service.image"
                    :alt="service.englishName"
                    class="service-icon"
                    width="60"
                    height="60"
                    @load="markLoaded(index)"
                    :class="{ 'fade-in': loaded[index] }"
                  />
                </div>

                <div class="number-badge">
                  <div class="circles"></div>
                  <span>{{ (index + 1).toString().padStart(2, "0") }}</span>
                </div>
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
import AOS from "aos";
import "aos/dist/aos.css";

// 1. Setup & Config
const { locale } = useI18n();
const isArabic = computed(() => locale.value === "ar");
const containerRef = ref(null);
const pending = ref(false); // Set to true if fetching data from API
const loaded = ref([]);
const swiperKey = ref(0); // Key to force Swiper re-render

// Watch for locale changes
watch(locale, () => {
  swiperKey.value++; // Increment key to force Swiper to reinitialize
});

const services = ref([
  {
    name: "مستحضرات صيدلانية",
    englishName: "Pharmaceuticals",
    description1: "استيراد وتوزيع الأدوية والمستلزمات الطبية عالية الجودة",
    englishDescription1:
      "Import and distribution of quality pharmaceuticals and medical supplies",
    image: "/photos/icon4.png", // Update path
  },
  {
    name: "مشاريع الرعاية الصحية",
    englishName: "Healthcare Projects",
    description1: "تصميم وتنفيذ العيادات والمستشفيات",
    englishDescription1: "Design & implementation of clinics and hospitals",
    image: "/photos/icon3.png",
  },
  {
    name: "خدمات استشارية",
    englishName: "Consulting Services",
    description1: "استشارات الرعاية الصحية وخبرة الإدارة الطبية",
    englishDescription1: "Healthcare consulting & medical management expertise",
    image: "/photos/icon2.png",
  },
  {
    name: "الرعاية الصحية المنزلية",
    englishName: "Home Healthcare",
    description1: "خدمات رعاية صحية منزلية شاملة للمرضى",
    englishDescription1: "Comprehensive home healthcare services for patients",
    image: "/photos/icon1.png",
  },
  {
    name: "مستحضرات صيدلانية",
    englishName: "Pharmaceuticals",
    description1: "استيراد وتوزيع الأدوية والمستلزمات الطبية عالية الجودة",
    englishDescription1:
      "Import and distribution of quality pharmaceuticals and medical supplies",
    image: "/photos/icon4.png", // Update path
  },
  {
    name: "مشاريع الرعاية الصحية",
    englishName: "Healthcare Projects",
    description1: "تصميم وتنفيذ العيادات والمستشفيات",
    englishDescription1: "Design & implementation of clinics and hospitals",
    image: "/photos/icon3.png",
  },
  {
    name: "خدمات استشارية",
    englishName: "Consulting Services",
    description1: "استشارات الرعاية الصحية وخبرة الإدارة الطبية",
    englishDescription1: "Healthcare consulting & medical management expertise",
    image: "/photos/icon2.png",
  },
  {
    name: "الرعاية الصحية المنزلية",
    englishName: "Home Healthcare",
    description1: "خدمات رعاية صحية منزلية شاملة للمرضى",
    englishDescription1: "Comprehensive home healthcare services for patients",
    image: "/photos/icon1.png",
  },
]);

// 3. Image Loading Logic (from your snippet)
watch(
  services,
  (newVal) => {
    loaded.value = new Array(newVal.length).fill(false);
  },
  { immediate: true }
);

const markLoaded = (idx) => {
  if (idx >= 0 && idx < loaded.value.length) {
    loaded.value[idx] = true;
  }
};

// 4. Style Logic (Green/Grey Pattern)
const getCardStyle = (index) => {
  const pattern = index % 4;
  if (pattern === 0 || pattern === 2) return "style-outline";
  if (pattern === 1) return "style-filled-grey";
  if (pattern === 3) return "style-filled-green";
  return "style-outline";
};

// 5. Lifecycle & Swiper Init
onMounted(() => {
  // Register Swiper Custom Elements
  register();

  // Initialize AOS
  AOS.init({ duration: 800, once: true });

  // Initialize Swiper Parameters manually
  // This is safer than props for complex breakpoints in Web Components
  const swiperEl = containerRef.value;
  if (swiperEl) {
    Object.assign(swiperEl, {
      slidesPerView: 1,
      spaceBetween: 20,
      pagination: {
        clickable: true,
        dynamicBullets: true,
      },
      autoplay: {
        delay: 3000,
        disableOnInteraction: false,
      },
      breakpoints: {
        640: { slidesPerView: 1, spaceBetween: 20 },
        768: { slidesPerView: 2, spaceBetween: 30 },
        1024: { slidesPerView: 3, spaceBetween: 30 },
        1200: { slidesPerView: 4, spaceBetween: 30 },
      },
    });

    swiperEl.initialize();
  }
});
</script>

<style lang="scss" scoped>
// Variables
$color-lime: #c1d82f;
$color-grey: #7a7a7a;
$color-white: #ffffff;

.services-component {
  position: relative;
  overflow: hidden;
}

// --- Card General Styles ---
.service-card {
  border-radius: 25px;
  padding: 2rem;
  position: relative;
  transition: all 0.4s ease;
  background: $color-white;
  cursor: pointer;
  min-height: 350px;
  border: 2px solid transparent; // Reserve border space

  // Hover Effect
  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);

    .service-icon {
      transform: scale(1.1) rotate(5deg);
    }
    .number-badge{
          box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
    }
  }
}

.card-content {
  .service-title {
    font-weight: 700;
    font-size: 1.4rem;
    margin-bottom: 1rem;
    line-height: 1.3;
  }
  .service-desc {
    font-size: 0.9rem;
    line-height: 1.6;
    opacity: 0.9;
  }
}

// --- Icon & Loading ---
.icon-wrapper {
  position: relative;
  width: 60px;
  height: 60px;

  .service-icon {
    width: 100%;
    height: 100%;
    object-fit: contain;
    opacity: 0;
    transition: opacity 0.5s ease, transform 0.4s ease;

    &.fade-in {
      opacity: 1;
    }
  }

  .skeleton-icon {
    position: absolute;
    inset: 0;
    background: #e0e0e0;
    border-radius: 50%;
    animation: pulse 1.5s infinite;
  }
}

// --- Number Badge (The cutout look) ---
.number-badge {
  position: absolute;
  bottom: -2px;
  right: -2px;
  width: 65px;
  height: 65px;
  background: $color-white;
  border-top-left-radius: 35px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 1.3rem;
  z-index: 2;

  span {
    position: absolute;
    top: 21px;
    inset-inline-start: 21px;
  }
  .circles {
    position: absolute;
    width: 55px;
    height: 55px;
    border-radius: 50%;
    border-top-right-radius: 0;
    border-bottom-left-radius: 0;
    z-index: -1;
    top: 9px;
    inset-inline-start: 9px;
  }
  // Pseudo-element to fill the corner gap visually if needed
  &::before {
    content: "";
    position: absolute;
    top: -15px;
    inset-inline-start: -15px;
    right: 0;
    bottom: 0;
    z-index: -1;
    // border-radius adjustment logic happens in variants
  }
}

// --- VARIANTS (Matches Image) ---

// 1. Outline (Green Text, White BG)
.style-outline {
  border-color: rgba($color-lime, 0.5);

  .service-title {
    color: $color-lime;
  }
  .service-desc {
    color: $color-grey;
  }

  .number-badge {
    color: $color-lime;
    border-top: 2px solid rgba($color-lime, 0.5);
    border-left: 2px solid rgba($color-lime, 0.5);
    border-bottom-right-radius: 23px;
    .circles {
      border: 1px solid $color-lime;
    }
  }

  // Tint Icon Green (CSS Filter trick)
  .service-icon {
    filter: sepia(100%) hue-rotate(40deg) saturate(1000%);
  }
}

// 2. Filled Grey
.style-filled-grey {
  background-color: $color-grey;
  border-color: $color-grey;

  .service-title,
  .service-desc {
    color: $color-white;
  }

  .number-badge {
    color: #fff;
    background: $color-white;
    border-bottom-right-radius: 23px;
    .circles {
      background-color: $color-grey;
    }
  }

  .service-icon {
    filter: brightness(0) invert(1);
  } // White icon
}

// 3. Filled Green
.style-filled-green {
  background-color: $color-lime;
  border-color: $color-lime;

  .service-title,
  .service-desc {
    color: $color-white;
  }

  .number-badge {
    color: #fff;
    background: $color-white;
    border-bottom-right-radius: 23px;
    .circles {
      background-color: $color-lime;
    }
  }

  .service-icon {
    filter: brightness(0) invert(1);
  } // White icon
}

// --- Swiper Styling ---

swiper-container {
  width: 100%;

  &::part(pagination) {
    bottom: 0px;
  }

  &::part(bullet) {
    background: $color-grey;
    opacity: 0.4;
    transition: all 0.3s;
  }

  &::part(bullet-active) {
    background: $color-lime;
    opacity: 1;
    width: 20px;
    border-radius: 10px;
  }
}

// --- Keyframes ---
@keyframes pulse {
  0% {
    opacity: 0.6;
  }
  50% {
    opacity: 1;
  }
  100% {
    opacity: 0.6;
  }
}

.skeleton-card {
  height: 350px;
  background: #f0f0f0;
  border-radius: 25px;
  animation: pulse 1.5s infinite;
}
</style>
