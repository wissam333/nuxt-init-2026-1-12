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
          :dir="isArabic ? 'rtl' : 'ltr'"
        >
          <swiper-slide
            v-for="(service, index) in services"
            :key="index"
            class="pb-5 px-2 pt-5"
          >
            <div
              class="service-card h-100 d-flex flex-column justify-content-between"
              :style="getCardVariables(index)"
              :class="getCardClass(index)"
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

              <div class="card-footer-custom">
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
const pending = ref(false);
const loaded = ref([]);
const swiperKey = ref(0);

// Watch for locale changes
watch(locale, () => {
  swiperKey.value++;
});

const services = ref([
  {
    name: "مستحضرات صيدلانية",
    englishName: "Pharmaceuticals",
    description1: "استيراد وتوزيع الأدوية والمستلزمات الطبية عالية الجودة",
    englishDescription1:
      "Import and distribution of quality pharmaceuticals and medical supplies",
    image: "/photos/icon4.png",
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

// 3. Image Loading Logic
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

// 4. Style Logic
// We return a class for specific overrides (like outline border logic)
const getCardClass = (index) => {
  const pattern = index % 4;
  if (pattern === 0 || pattern === 2) return "card-outline";
  return "card-filled";
};

// We return CSS Variables for colors. This makes the SCSS much cleaner.
const getCardVariables = (index) => {
  const pattern = index % 4;
  const lime = "#c1d82f";
  const grey = "#7a7a7a";
  const white = "#ffffff";

  // 0 & 2: Outline (White BG, Lime Text)
  if (pattern === 0 || pattern === 2) {
    return {
      "--card-bg": white,
      "--card-border": `2px solid rgba(${lime}, 0.5)`,
      "--text-title": lime,
      "--text-desc": grey,
      "--badge-bg": white, // Badge is white
      "--badge-text": lime,
      "--badge-border": `2px solid rgba(${lime}, 0.5)`,
      "--icon-filter": "sepia(100%) hue-rotate(40deg) saturate(500%)", // Lime filter
    };
  }
  // 1: Filled Grey
  if (pattern === 1) {
    return {
      "--card-bg": grey,
      "--card-border": `2px solid ${grey}`,
      "--text-title": white,
      "--text-desc": white,
      "--badge-bg": white,
      "--badge-text": grey,
      "--badge-border": "none",
      "--icon-filter": "brightness(0) invert(1)", // White filter
    };
  }
  // 3: Filled Green
  if (pattern === 3) {
    return {
      "--card-bg": lime,
      "--card-border": `2px solid ${lime}`,
      "--text-title": white,
      "--text-desc": white,
      "--badge-bg": white,
      "--badge-text": lime,
      "--badge-border": "none",
      "--icon-filter": "brightness(0) invert(1)", // White filter
    };
  }
};

// 5. Lifecycle
onMounted(() => {
  register();
  AOS.init({ duration: 800, once: true });

  const swiperEl = containerRef.value;
  if (swiperEl) {
    Object.assign(swiperEl, {
      slidesPerView: 1,
      spaceBetween: 20,
      pagination: { clickable: true, dynamicBullets: true },
      autoplay: { delay: 3000, disableOnInteraction: false },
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

.services-component {
  position: relative;
  overflow: hidden;
}

// --- MAIN CARD STYLE ---
.service-card {
  border-radius: 25px;
  padding: 2rem;
  position: relative;
  transition: all 0.4s ease;
  min-height: 350px;

  // Dynamic Variables applied via style binding
  background-color: var(--card-bg);
  border: var(--card-border);

  // IMPORTANT: Remove radius at the badge corner so the badge sits flush
  // Logical property: Bottom Right in LTR, Bottom Left in RTL
  border-end-end-radius: 0;
  overflow: visible; // Must be visible for hover effects and badge tricks

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
    .service-icon {
      transform: scale(1.1) rotate(5deg);
    }
  }
}

.card-content {
  .service-title {
    font-weight: 700;
    font-size: 1.4rem;
    margin-bottom: 1rem;
    line-height: 1.3;
    color: var(--text-title);
  }
  .service-desc {
    font-size: 0.9rem;
    line-height: 1.6;
    opacity: 0.9;
    color: var(--text-desc);
  }
}

// --- FOOTER LAYOUT ---
.card-footer-custom {
  display: flex;
  align-items: flex-end;
  justify-content: space-between; // Keeps icon left/right and badge right/left
  margin-top: 1.5rem;
  position: relative; // Badge is absolute relative to card, not footer
}

// --- ICON ---
.icon-wrapper {
  position: relative;
  width: 60px;
  height: 60px;
  z-index: 5;

  .service-icon {
    width: 100%;
    height: 100%;
    object-fit: contain;
    transition: all 0.5s ease;
    opacity: 0;
    filter: var(--icon-filter); // Apply dynamic filter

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

// --- THE BADGE (Visual Match) ---
$badge-size: 70px;
$curve-radius: 35px;

.number-badge {
  position: absolute;
  bottom: -2px; // Pull it down slightly to cover borders
  inset-inline-end: -2px; // "Right" in LTR, "Left" in RTL
  width: $badge-size;
  height: $badge-size;
  background: var(--badge-bg);
  color: var(--badge-text);

  // Rounded corner facing the inside of the card
  // Logical property: Top-Left in LTR, Top-Right in RTL
  border-start-start-radius: $curve-radius;

  // Outline style support
  border-top: var(--badge-border);
  border-inline-start: var(--badge-border); // Left border in LTR

  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 1.5rem;
  z-index: 10;
  box-shadow: -5px -5px 10px rgba(0, 0, 0, 0.02); // Subtle depth

  span {
    padding-top: 10px;
    padding-inline-start: 10px;
  }

  // --- THE INVERTED CURVE MAGIC ---
  // This creates the "scoop" filling the corner above the badge
  &::before {
    content: "";
    position: absolute;
    top: -30px; // Height of the curve connector
    inset-inline-end: 0;
    width: 30px;
    height: 30px;
    background: transparent;
    // The curve shape
    border-end-end-radius: 20px;
    // The fill color (using box-shadow hack)
    box-shadow: 10px 10px 0 0 var(--card-bg);
    z-index: 1;
  }

  // This creates the "scoop" filling the corner to the side of the badge
  &::after {
    content: "";
    position: absolute;
    bottom: 0;
    inset-inline-end: 100%; // Position immediately to the side
    width: 30px;
    height: 30px;
    background: transparent;
    border-end-end-radius: 20px;
    box-shadow: 10px 10px 0 0 var(--card-bg);
    z-index: 1;
  }
}

// --- FIX FOR OUTLINE STYLE ---
// The box-shadow hack uses background color. For outlines, the shadow
// covers the card border. We need to manually fix visual glitches.
.card-outline {
  .number-badge::before,
  .number-badge::after {
    // For outline cards, the 'shadow' is white, which hides the green border.
    // This creates a clean "cut" look.
    box-shadow: 10px 10px 0 0 white;
  }
}

// --- RTL Specific Shadow Flip ---
// Box shadow X-offset doesn't flip automatically with logical properties.
// We need to invert the shadow direction for RTL.
:deep([dir="rtl"]) .number-badge::before,
:deep([dir="rtl"]) .number-badge::after {
  box-shadow: -10px 10px 0 0 var(--card-bg);
}
:deep([dir="rtl"]) .card-outline .number-badge::before,
:deep([dir="rtl"]) .card-outline .number-badge::after {
  box-shadow: -10px 10px 0 0 white;
}

// --- Swiper Pagination ---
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

// --- Animations ---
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
