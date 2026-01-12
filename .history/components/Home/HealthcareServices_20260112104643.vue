<template>
  <div class="services-component py-5">
    <div class="slider-container cont">
      <ClientOnly>
        <div v-if="pending" class="row">
          <div class="col-md-3" v-for="n in 4" :key="n">
            <div class="skeleton-card"></div>
          </div>
        </div>

        <div v-else class="slider-content">
          <swiper-container
            init="false"
            ref="target"
            :key="swiperKey"
            :dir="$i18n.locale === 'ar' ? 'rtl' : 'ltr'"
            class="service-swiper"
            slides-per-view="1"
            space-between="20"
            :pagination="{ clickable: true, dynamicBullets: true }"
            :autoplay="{ delay: 3000, disableOnInteraction: false }"
            :breakpoints="{
              640: { slidesPerView: 1, spaceBetween: 20 },
              768: { slidesPerView: 2, spaceBetween: 30 },
              1024: { slidesPerView: 3, spaceBetween: 30 },
              1320: { slidesPerView: 4, spaceBetween: 30 },
            }"
          >
            <swiper-slide
              v-for="(service, index) in services?.items"
              :key="index"
              class="pb-5 px-2 pt-5"
            >
              <div
                class="service-card h-100 d-flex flex-column justify-content-between v-hide-fade-up"
                :class="[getCardStyle(index), { 'v-show-reveal': isVisible }]"
                :style="{
                  transitionDelay: isVisible ? `${index * 0.1}s` : '0s',
                }"
              >
                <div class="card-content">
                  <h3 class="service-title">
                    {{ isArabic ? service.name : service.englishName }}
                  </h3>
                  <div
                    class="service-desc"
                    v-html="
                      isArabic
                        ? service.description1
                        : service.englishDescription1
                    "
                  ></div>
                </div>

                <div
                  class="card-footer-custom d-flex align-items-end mt-4"
                  :class="
                    locale === 'ar'
                      ? 'justify-content-end'
                      : 'justify-content-start'
                  "
                >
                  <div class="icon-wrapper">
                    <div class="skeleton-icon" v-show="!loaded[index]"></div>
                    <img
                      :src="apiBase + service.image1"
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
      </ClientOnly>
    </div>
  </div>
</template>

<script setup>
import { register } from "swiper/element/bundle";

const { locale } = useI18n();
const {
  public: { apiBase, api },
} = useRuntimeConfig();

// 1. Scroll Reveal Logic (Trigger when 15% of the slider is visible)
const { target, isVisible } = useScrollReveal(0.15);

// 2. Data Fetching
const { data: services, pending: apiLoading } = useGetSiteApi().GetAll(
  `${api.Blocks}?categoryId=2`
);

const isArabic = computed(() => locale.value === "ar");
const pending = ref(false);
const loaded = ref([]);
const swiperKey = ref(0);

// Force swiper refresh on locale change to fix RTL/LTR layout
watch(locale, () => {
  swiperKey.value++;
});

// Initialize image loading tracking array
watch(
  services,
  (newData) => {
    if (newData?.items) {
      loaded.value = new Array(newData.items.length).fill(false);
    }
  },
  { immediate: true }
);

const markLoaded = (idx) => {
  loaded.value[idx] = true;
};

// Style Logic for alternating card colors
const getCardStyle = (index) => {
  const pattern = index % 4;
  if (pattern === 0 || pattern === 2) return "style-outline";
  if (pattern === 1) return "style-filled-grey";
  if (pattern === 3) return "style-filled-green";
  return "style-outline";
};

onMounted(() => {
  register();
});
</script>

<style lang="scss" scoped>
$color-lime: #c1d82f;
$color-grey: #7a7a7a;
$color-white: #ffffff;

.services-component {
  position: relative;
  overflow: hidden;
}

.slider-content {
  padding: 10px;
}

.service-card {
  border-radius: 25px;
  padding: 2.5rem 2rem;
  position: relative;
  background: $color-white;
  cursor: pointer;
  min-height: 380px;
  border: 2px solid transparent;

  /* Reveal transition (1.2s) vs Hover transition (0.4s) */
  transition: opacity 1.2s ease, transform 1.2s ease, box-shadow 0.4s ease,
    border-color 0.4s ease, background-color 0.4s ease;

  &:hover {
    /* Important: We use !important to override the reveal transform during hover */
    transform: translateY(-12px) !important;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);

    .service-icon {
      transform: scale(1.1) rotate(5deg);
    }
  }
}

.card-content {
  .service-title {
    font-weight: 700;
    font-size: 1.4rem;
    margin-bottom: 1.2rem;
    line-height: 1.3;
  }
  .service-desc {
    font-size: 0.95rem;
    line-height: 1.7;
    opacity: 0.9;
  }
}

.icon-wrapper {
  position: relative;
  width: 65px;
  height: 65px;

  .service-icon {
    width: 100%;
    height: 100%;
    object-fit: contain;
    opacity: 0;
    transition: transform 0.4s ease, opacity 0.5s ease;
    &.fade-in {
      opacity: 1;
    }
  }

  .skeleton-icon {
    position: absolute;
    inset: 0;
    background: #eee;
    border-radius: 50%;
    animation: pulse 1.5s infinite;
  }
}

.number-badge {
  position: absolute;
  bottom: -2px;
  right: -2px;
  width: 70px;
  height: 70px;
  background: $color-white;
  border-top-left-radius: 35px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 1.4rem;
  z-index: 2;

  span {
    position: absolute;
    top: 24px;
    inset-inline-start: 24px;
  }
  .circles {
    position: absolute;
    width: 58px;
    height: 58px;
    border-radius: 50%;
    border-top-right-radius: 0;
    border-bottom-left-radius: 0;
    z-index: -1;
    top: 8px;
    inset-inline-start: 6px;
  }
}

// --- Card Color Variants ---
.style-outline {
  border-color: rgba($color-lime, 0.4);
  .service-title {
    color: $color-lime;
  }
  .service-desc {
    color: $color-grey;
  }
  .number-badge {
    color: $color-lime;
    border-top: 2px solid rgba($color-lime, 0.4);
    border-left: 2px solid rgba($color-lime, 0.4);
    .circles {
      border: 1px solid $color-lime;
    }
  }
  .service-icon {
    filter: sepia(100%) hue-rotate(40deg) saturate(1000%);
  }
}

.style-filled-grey {
  background-color: $color-grey;
  border-color: $color-grey;
  .service-title,
  .service-desc {
    color: $color-white;
  }
  .number-badge {
    color: #fff;
    .circles {
      background-color: $color-grey;
    }
  }
  .service-icon {
    filter: brightness(0) invert(1);
  }
}

.style-filled-green {
  background-color: $color-lime;
  border-color: $color-lime;
  .service-title,
  .service-desc {
    color: $color-white;
  }
  .number-badge {
    color: #fff;
    .circles {
      background-color: $color-lime;
    }
  }
  .service-icon {
    filter: brightness(0) invert(1);
  }
}

// --- Swiper Styling ---
swiper-container {
  width: 100%;
  padding-bottom: 50px;
  &::part(pagination) {
    bottom: 0px;
  }
  &::part(bullet) {
    background: $color-grey;
    transition: all 0.3s;
  }
  &::part(bullet-active) {
    background: $color-lime;
    width: 24px;
    border-radius: 12px;
  }
}

@keyframes pulse {
  0%,
  100% {
    opacity: 0.6;
  }
  50% {
    opacity: 1;
  }
}

.skeleton-card {
  height: 380px;
  background: #f5f5f5;
  border-radius: 25px;
  animation: pulse 1.5s infinite;
}

@media (max-width: 991px) {
  .service-swiper {
    padding: 12px 0px !important;
  }
}
</style>
