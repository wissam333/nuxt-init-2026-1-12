<template>
  <div class="innovation-page nav-margin-mobile">
    <PageHeader
      :title="
        isArabic ? 'الابتكار و الصحة الرقمية' : 'Innovation & Digital Health'
      "
      :bg-image="'/images/digital-health-banner.jpg'"
      :home-label="isArabic ? 'الرئيسية' : 'HOME'"
      :current-label="isArabic ? 'الابتكار الرقمي' : 'Digital Innovation'"
    />

    <section class="digital-health-section py-5">
      <div class="container">
        <div v-if="loading" class="text-center py-5">
          <div class="spinner-border text-primary" role="status"></div>
        </div>

        <div v-else-if="mainItem" :dir="isArabic ? 'rtl' : 'ltr'">
          <div class="row align-items-center g-5 mb-5">
            <div class="col-lg-6 order-2 order-lg-1">
              <div class="image-composition">
                <div class="main-img-wrapper shadow-lg">
                  <NuxtImg
                    :src="`${apiBase}${mainItem.image1}`"
                    :alt="getText(mainItem, 'name')"
                    class="img-fluid"
                    loading="lazy"
                    format="webp"
                  />
                </div>
                <div class="floating-badge">
                  <div class="icon-box pulse-animation">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="35"
                      height="35"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <polyline
                        points="22 12 18 12 15 21 9 3 6 12 2 12"
                      ></polyline>
                    </svg>
                  </div>
                </div>
                <div class="decor-box"></div>
              </div>
            </div>

            <div class="col-lg-6 order-1 order-lg-2">
              <div
                class="content-wrapper"
                :class="isArabic ? 'pe-lg-5' : 'ps-lg-5'"
              >
                <div class="badge-accent mb-3">
                  {{
                    isArabic ? "مستقبل الرعاية الصحية" : "Future of Healthcare"
                  }}
                </div>
                <h2 class="main-title mb-4">{{ getText(mainItem, "name") }}</h2>

                <div
                  class="description mb-4"
                  v-html="getText(mainItem, 'description', 1)"
                ></div>

                <div class="d-flex gap-3">
                  <NuxtLink to="/contact" class="btn-main">
                    {{ isArabic ? "طلب استشارة" : "Request Consultation" }}
                  </NuxtLink>
                  <NuxtLink
                    v-if="mainItem.pageUrl"
                    :to="mainItem.pageUrl"
                    class="btn-outline"
                  >
                    {{ isArabic ? "المزيد" : "Learn More" }}
                  </NuxtLink>
                </div>
              </div>
            </div>
          </div>

          <div
            v-if="hasExtraContent"
            class="extra-content mt-5 pt-5 border-top"
          >
            <div class="row g-4">
              <div class="col-lg-8">
                <div
                  v-if="getText(mainItem, 'description', 2)"
                  class="description mb-4"
                  v-html="getText(mainItem, 'description', 2)"
                ></div>
                <div
                  v-if="getText(mainItem, 'description', 3)"
                  class="description mb-4"
                  v-html="getText(mainItem, 'description', 3)"
                ></div>
                <div
                  v-if="getText(mainItem, 'description', 4)"
                  class="description mb-4"
                  v-html="getText(mainItem, 'description', 4)"
                ></div>
              </div>
              <div v-if="mainItem.image2" class="col-lg-4">
                <NuxtImg
                  :src="`${apiBase}${mainItem.image2}`"
                  class="img-fluid rounded-4 shadow-sm"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const { locale } = useI18n();
const {
  public: { apiBase, api },
} = useRuntimeConfig();
const isArabic = computed(() => locale.value === "ar");

// Fetching from Category 5
const { data, pending: loading } = await useGetSiteApi().GetAll(
  `${api.Blocks}?categoryId=5`
);

// Target ID 14
const mainItem = computed(() => data.value?.items?.find((i) => i.id === 14));

// Helper to check for extra content
const hasExtraContent = computed(() => {
  if (!mainItem.value) return false;
  return (
    mainItem.value.description2 ||
    mainItem.value.englishDescription2 ||
    mainItem.value.image2
  );
});

const getText = (item, type, index = 1) => {
  if (!item) return "";

  if (type === "name") {
    return isArabic.value ? item.name : item.englishName;
  }

  if (type === "description") {
    const key = isArabic.value
      ? `description${index}`
      : `englishDescription${index}`;
    return item[key] || "";
  }

  return "";
};

useSeoMeta({
  title: computed(() =>
    isArabic.value ? "الابتكار الرقمي" : "Digital Innovation"
  ),
});
</script>

<style lang="scss" scoped>
// Variables - Using $main as defined in your project
$color-text-dark: #1a202c;
$color-text-gray: #4a5568;
$color-blue-overlay: #158dbd;

.digital-health-section {
  background-color: #ffffff;
  position: relative;
}

.badge-accent {
  display: inline-block;
  padding: 5px 15px;
  background: rgba($main, 0.1);
  color: $main;
  border-radius: 50px;
  font-weight: 700;
  font-size: 0.85rem;
  text-transform: uppercase;
}

.main-title {
  font-weight: 800;
  color: $color-text-dark;
  font-size: 2.8rem;
  line-height: 1.2;
}

.description {
  color: $color-text-gray;
  line-height: 1.8;
  font-size: 1.1rem;

  :deep(p) {
    margin-bottom: 1.2rem;
  }

  :deep(strong) {
    color: $main;
    font-size: 1.3rem;
    display: block;
    margin-bottom: 8px;
  }
}

.feature-list {
  li {
    margin-bottom: 10px;
    color: $color-text-dark;
    font-weight: 600;
    display: flex;
    align-items: center;
    i {
      color: $main;
    }
  }
}

/* --- Image Composition --- */
.image-composition {
  position: relative;
  padding: 20px;

  .main-img-wrapper {
    position: relative;
    z-index: 2;
    border-radius: 40px 0 40px 0;
    overflow: hidden;

    img {
      width: 100%;
      height: 550px;
      object-fit: cover;
      transition: transform 0.5s ease;
    }
    &:hover img {
      transform: scale(1.05);
    }
  }

  .floating-badge {
    position: absolute;
    top: 0;
    inset-inline-end: 0;
    z-index: 3;
    background: #fff;
    padding: 12px;
    border-radius: 25px;
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);

    .icon-box {
      width: 80px;
      height: 80px;
      background: $main;
      border-radius: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
    }
  }

  .decor-box {
    position: absolute;
    bottom: 0;
    inset-inline-start: 0;
    width: 200px;
    height: 200px;
    background: rgba($main, 0.05);
    border-radius: 30px;
    z-index: 1;
  }
}

/* --- Buttons --- */
.btn-main {
  background: $main;
  color: white;
  padding: 14px 30px;
  border-radius: 12px;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.3s ease;
  &:hover {
    background: $main;
    transform: translateY(-2px);
  }
}

.btn-outline {
  border: 2px solid $main;
  color: $main;
  padding: 14px 30px;
  border-radius: 12px;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.3s ease;
  &:hover {
    background: $main;
    color: white;
  }
}

/* Animations */
.pulse-animation {
  animation: pulse-blue 2s infinite;
}

@keyframes pulse-blue {
  0% {
    transform: scale(0.95);
    box-shadow: 0 0 0 0 rgba($main, 0.7);
  }
  70% {
    transform: scale(1);
    box-shadow: 0 0 0 15px rgba($main, 0);
  }
  100% {
    transform: scale(0.95);
    box-shadow: 0 0 0 0 rgba($main, 0);
  }
}

@media (max-width: 991px) {
  .main-title {
    font-size: 2.2rem;
  }
  .image-composition .main-img-wrapper img {
    height: 400px;
  }
  .image-composition .floating-badge .icon-box {
    width: 60px;
    height: 60px;
  }
}

.description {
  color: $color-text-gray;
  line-height: 1.8;
  font-size: 1.1rem;

  :deep(p) {
    margin-bottom: 1.2rem;
  }
  :deep(strong) {
    color: $main;
    font-size: 1.3rem;
    display: block;
    margin-bottom: 8px;
  }
}

.extra-content {
  .description {
    font-size: 1rem;
    opacity: 0.9;
  }
}
</style>
