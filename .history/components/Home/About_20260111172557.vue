<template>
  <section class="about-section py-5">
    <div class="cont">
      <div v-if="loading" class="text-center">
        <span><ElementsSpinner></ElementsSpinner></span>
      </div>

      <div
        v-else-if="mainItem"
        class="row align-items-center"
        :dir="isArabic ? 'rtl' : 'ltr'"
      >
        <div
          ref="leftCol"
          class="col-lg-6 mb-4 mb-lg-0 v-hide-flip-right"
          :class="{ 'v-show-flip': leftVisible }"
        >
          <div class="content-wrapper pe-lg-4">
            <h6 class="sub-title text-uppercase mb-2">
              {{
                isArabic
                  ? "خدماتنا الطبية"
                  : "Pan Africa Medical & Health Services"
              }}
            </h6>

            <h2 class="main-title mb-3">
              {{ getText(mainItem, "name") }}
            </h2>

            <div
              class="description mb-4"
              v-html="getText(mainItem, 'description')"
            ></div>

            <div class="row mb-4">
              <div class="col-md-6 mb-3 mb-md-0" v-if="visionItem">
                <h4 class="info-title mb-2">
                  {{ getText(visionItem, "name") }}
                </h4>
                <div
                  class="info-desc sm-text"
                  v-html="getText(visionItem, 'description')"
                ></div>
              </div>

              <div class="col-md-6" v-if="missionItem">
                <h4 class="info-title mb-2">
                  {{ getText(missionItem, "name") }}
                </h4>
                <div
                  class="info-desc sm-text"
                  v-html="getText(missionItem, 'description')"
                ></div>
              </div>
            </div>

            <div class="d-flex">
              <NuxtLink to="/about-us" class="main-btn">
                {{ isArabic ? "اقرأ المزيد" : "Read More" }}
              </NuxtLink>
            </div>
          </div>
        </div>

        <div
          ref="rightCol"
          class="col-lg-6 v-hide-flip-left"
          :class="{ 'v-show-flip': rightVisible }"
        >
          <div class="image-composition">
            <div class="main-img-wrapper">
              <NuxtImg
                loading="lazy"
                format="webp"
                placeholder
                :src="`${apiBase}${mainItem.image1}`"
                :alt="getText(mainItem, 'name')"
                class="img-fluid rounded-4 shadow-sm"
              />
            </div>

            <div class="floating-badge">
              <div class="icon-box pulse-animation">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useIntersectionObserver } from "@vueuse/core";

const { locale } = useI18n();
const {
  public: { apiBase, api },
} = useRuntimeConfig();

// 1. Data Fetching
const { data, pending: loading } = useGetSiteApi().GetAll(
  `${api.Blocks}?categoryId=3`
);

// 2. Refs for Animation
const leftCol = ref(null);
const rightCol = ref(null);
const leftVisible = ref(false);
const rightVisible = ref(false);

// 3. Intersection Observers (Replaces AOS scroll listeners)
useIntersectionObserver(
  leftCol,
  ([{ isIntersecting }]) => {
    if (isIntersecting) leftVisible.value = true;
  },
  { threshold: 0.1 }
);

useIntersectionObserver(
  rightCol,
  ([{ isIntersecting }]) => {
    if (isIntersecting) rightVisible.value = true;
  },
  { threshold: 0.1 }
);

// 4. Computed Properties
const isArabic = computed(() => locale.value === "ar");

const mainItem = computed(() => data.value?.items?.find((i) => i.id === 6));
const visionItem = computed(() => data.value?.items?.find((i) => i.id === 7));
const missionItem = computed(() => data.value?.items?.find((i) => i.id === 8));

// 5. Helper Methods
const getText = (item, type) => {
  if (!item) return "";
  if (type === "name") {
    return isArabic.value ? item.name : item.englishName;
  }
  if (type === "description") {
    return isArabic.value ? item.description1 : item.englishDescription1;
  }
  return "";
};
</script>

<style lang="scss" scoped>
$color-text-dark: #333;
$color-text-gray: #666;
$color-blue-overlay: #158dbd;

/* --- CUSTOM AOS REPLACEMENT STYLES --- */
.v-hide-flip-right,
.v-hide-flip-left {
  opacity: 0;
  transition: transform 0.8s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.8s ease;
  perspective: 1000px; // Enables 3D effect
  will-change: transform, opacity;
}

.v-hide-flip-right {
  transform: rotateY(-100deg);
}

.v-hide-flip-left {
  transform: rotateY(100deg);
}

.v-show-flip {
  opacity: 1 !important;
  transform: rotateY(0deg) !important;
}
/* ------------------------------------- */

.about-section {
  background-color: #fff;
  overflow: hidden;
}

.sub-title {
  color: $main;
  font-weight: 700;
  letter-spacing: 1px;
  font-size: 1.5rem;
}

.main-title {
  font-weight: 700;
  color: $color-text-dark;
  font-size: 2rem;
  line-height: 1.2;
}

.description {
  color: $color-text-gray;
  line-height: 1.6;
  :deep(p) {
    text-align: inherit !important;
    margin-bottom: 0.5rem;
  }
}

.info-title {
  font-weight: 700;
  color: $color-text-gray;
  font-size: 1.25rem;
}

.sm-text {
  font-size: 0.9rem;
  color: $color-text-gray;
  :deep(p) {
    text-align: inherit !important;
  }
}

.main-btn {
  min-width: 200px;
}

.image-composition {
  position: relative;
  .main-img-wrapper {
    position: relative;
    z-index: 1;
    overflow: hidden;
    border-top-left-radius: 30px;
    border-bottom-right-radius: 30px;
    img {
      width: 100%;
      height: auto;
      object-fit: cover;
    }
  }

  .floating-badge {
    position: absolute;
    bottom: -20px;
    left: -20px;
    z-index: 2;
    background: #fff;
    padding: 10px;
    border-radius: 20px;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);

    .icon-box {
      width: 80px;
      height: 80px;
      background: linear-gradient(
        135deg,
        $color-blue-overlay,
        $color-blue-overlay
      );
      border-radius: 15px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
    }
  }
}

[dir="rtl"] {
  .floating-badge {
    left: auto;
    right: -20px;
  }
}
</style>
