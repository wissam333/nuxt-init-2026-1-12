<template>
  <section class="digital-health-section py-5">
    <div class="cont">
      <div v-if="loading" class="text-center">
        <span><ElementsSpinner></ElementsSpinner></span>
      </div>

      <div
        v-else-if="mainItem"
        class="row align-items-center row-reverse-mobile"
        :dir="isArabic ? 'rtl' : 'ltr'"
      >
        <div
          ref="imageCol"
          class="col-lg-6 mb-5 mb-lg-0 order-2 order-lg-1 v-hide-slide-left"
          :class="{ 'v-show-reveal': imageVisible }"
        >
          <div class="image-composition">
            <div class="main-img-wrapper">
              <NuxtImg
                :src="`${apiBase}${mainItem.image1}`"
                :alt="getText(mainItem, 'name')"
                loading="lazy"
                format="webp"
                placeholder
                sizes="sm:100vw md:100vw lg:50vw"
                width="800"
                height="500"
                class="img-fluid rounded-4 shadow-sm"
              />
            </div>

            <div
              class="floating-badge v-hide-zoom-in v-delay-2"
              :class="{ 'v-show-reveal': imageVisible }"
            >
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
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                </svg>
              </div>
            </div>
          </div>
        </div>

        <div
          ref="contentCol"
          class="col-lg-6 order-1 order-lg-2 v-hide-slide-right"
          :class="{ 'v-show-reveal': contentVisible }"
        >
          <div class="content-wrapper ps-lg-5">
            <h6 class="sub-title text-uppercase mb-2">
              {{ isArabic ? "الابتكار الرقمي" : "Digital Innovation" }}
            </h6>

            <h2 class="main-title mb-4">
              {{ getText(mainItem, "name") }}
            </h2>

            <div
              class="description mb-5"
              v-html="getText(mainItem, 'description')"
            ></div>

            <div class="d-flex">
              <NuxtLink
                to="/services/innovation-and-digital-health"
                class="main-btn"
              >
                {{ isArabic ? "اكتشف حلولنا" : "Explore Solutions" }}
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const { locale } = useI18n();
const {
  public: { apiBase, api },
} = useRuntimeConfig();

// 1. Scroll Animation Targets
const { target: imageCol, isVisible: imageVisible } = useScrollReveal(0.1);
const { target: contentCol, isVisible: contentVisible } = useScrollReveal(0.1);

// 2. Data Fetching
const { data, pending: loading } = useGetSiteApi().GetAll(
  `${api.Blocks}?categoryId=5`
);

const isArabic = computed(() => locale.value === "ar");
const mainItem = computed(() => data.value?.items?.find((i) => i.id === 14));

const getText = (item, type) => {
  if (!item) return "";
  if (type === "name") return isArabic.value ? item.name : item.englishName;
  if (type === "description")
    return isArabic.value ? item.description1 : item.englishDescription1;
  return "";
};
</script>

<style lang="scss" scoped>
$color-text-dark: #333;
$color-text-gray: #666;
$color-blue-overlay: #158dbd;

.digital-health-section {
  background-color: #f9f9f9;
  overflow: hidden;
}

.sub-title {
  color: $main;
  font-weight: 700;
  letter-spacing: 1px;
  font-size: 1.2rem;
}

.main-title {
  font-weight: 800;
  color: $color-text-dark;
  font-size: 2.2rem;
  line-height: 1.1;
}

.description {
  color: $color-text-gray;
  line-height: 1.8;
  font-size: 1.05rem;

  :deep(p) {
    text-align: inherit !important;
    margin-bottom: 1rem;
  }

  :deep(strong) {
    color: $color-text-dark;
    display: block;
    margin-bottom: 5px;
    font-size: 1.2rem;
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
    border-top-right-radius: 50px;
    border-bottom-left-radius: 50px;

    img {
      width: 100%;
      height: 500px;
      object-fit: cover;
    }
  }

  .floating-badge {
    position: absolute;
    top: -20px;
    right: -20px;
    z-index: 2;
    background: #fff;
    padding: 10px;
    border-radius: 20px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);

    .icon-box {
      width: 70px;
      height: 70px;
      background: $color-blue-overlay;
      border-radius: 15px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
    }
  }
}

/* RTL Adjustments */
[dir="rtl"] {
  .image-composition .floating-badge {
    right: auto;
    left: -20px;
  }
}

@media (max-width: 991px) {
  .main-title {
    font-size: 2rem;
  }
  .image-composition .main-img-wrapper img {
    height: 350px;
  }
  // Ensuring content stays on top of image when stacked on mobile
  .row {
    flex-direction: column;
  }
}
</style>
