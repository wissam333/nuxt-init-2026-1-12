<template>
  <div class="services-component py-5">
    <div class="slider-container cont">
      <ClientOnly>
        <div v-if="pending" class="row">
          <div class="col-md-3" v-for="n in 4" :key="n">
            <div class="skeleton-card"></div>
          </div>
        </div>

        <div v-else ref="target" class="slider-content v-hide-fade-up">
          <swiper-container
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
              :class="{ 'v-show-reveal': isVisible }"
              :style="{ transitionDelay: `${index * 0.15}s` }"
              class="pb-5 px-2 pt-5"
            >
              <div
                class="service-card h-100 d-flex flex-column justify-content-between"
                :class="getCardStyle(index)"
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

// 1. Scroll Reveal Logic
const { target, isVisible } = useScrollReveal(0.15);

// 2. Data Fetching
const { data: services, pending: apiLoading } = useGetSiteApi().GetAll(
  `${api.Blocks}?categoryId=2`
);

const isArabic = computed(() => locale.value === "ar");
const pending = ref(false); // Map this to apiLoading if needed
const loaded = ref([]);
const swiperKey = ref(0);

// Force swiper refresh on locale change
watch(locale, () => {
  swiperKey.value++;
});

// Initialize image loading tracking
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

// Ensure the reveal wrapper doesn't clip the card hover shadows
.slider-content {
  padding: 10px;
}

.service-card {
  border-radius: 25px;
  padding: 2rem;
  position: relative;
  transition: all 0.4s ease;
  background: $color-white;
  cursor: pointer;
  min-height: 350px;
  border: 2px solid transparent;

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
  }
  .service-desc {
    font-size: 0.9rem;
    line-height: 1.6;
    opacity: 0.9;
  }
}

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
    top: 6px;
    inset-inline-start: 4px;
  }
}

// Variants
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
    background: $color-white;
    border-bottom-right-radius: 23px;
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
    background: $color-white;
    border-bottom-right-radius: 23px;
    .circles {
      background-color: $color-lime;
    }
  }
  .service-icon {
    filter: brightness(0) invert(1);
  }
}

swiper-container {
  width: 100%;
  padding-bottom: 40px;
  &::part(pagination) {
    bottom: 0px;
    position: absolute;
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
  height: 350px;
  background: #f0f0f0;
  border-radius: 25px;
  animation: pulse 1.5s infinite;
}
</style>
