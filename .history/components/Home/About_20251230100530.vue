<template>
  <section class="about-section py-5">
    <div class="cont">
      <div v-if="loading" class="text-center">
        <span>Loading...</span>
      </div>

      <div
        v-else-if="mainItem"
        class="row align-items-center"
        :dir="isArabic ? 'rtl' : 'ltr'"
      >
        <div class="col-lg-6 mb-4 mb-lg-0">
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

            <NuxtLink :to="mainItem.pageUrl || '#'" class="btn-custom">
              {{ isArabic ? "اقرأ المزيد" : "Read More" }}
            </NuxtLink>
          </div>
        </div>

        <div class="col-lg-6">
          <div class="image-composition">
            <div class="main-img-wrapper">
              <img
                :src="`${apiBase}/${mainItem.image1}`"
                :alt="getText(mainItem, 'name')"
                class="img-fluid rounded-4 shadow-sm"
              />
            </div>

            <div class="floating-badge">
              <div class="icon-box">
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
// 1. Imports & Config
const { locale } = useI18n();
const config = useRuntimeConfig();
// Adjust this to match your actual API base URL key in nuxt.config.ts
const apiBase = config.public.apiBase || "https://your-api-domain.com";

// 2. Props (Passing the API response structure directly)
const props = defineProps({
  data: {
    type: Object,
    required: true,
    default: () => ({ items: [] }),
  },
  loading: {
    type: Boolean,
    default: false,
  },
});

// 3. Computed Properties
const isArabic = computed(() => locale.value === "ar");

// Filter the specific items based on the IDs provided in the JSON
const mainItem = computed(() => props.data?.items?.find((i) => i.id === 6));
const visionItem = computed(() => props.data?.items?.find((i) => i.id === 7));
const missionItem = computed(() => props.data?.items?.find((i) => i.id === 8));

// 4. Helper Methods
const getText = (item, type) => {
  if (!item) return "";

  if (type === "name") {
    return isArabic.value ? item.name : item.englishName;
  }

  if (type === "description") {
    // The API returns distinct fields like description1 / englishDescription1
    return isArabic.value ? item.description1 : item.englishDescription1;
  }

  return "";
};
</script>

<style lang="scss" scoped>
// Variables based on the image
$color-lime: #bada24; // The bright green
$color-text-dark: #333;
$color-text-gray: #666;
$color-blue-overlay: #158dbd;

.about-section {
  background-color: #fff;
  overflow: hidden;

  // Use the requested class
  .cont {
    width: 100%;
    padding-right: 15px;
    padding-left: 15px;
    margin-right: auto;
    margin-left: auto;

    // Bootstrap container breakpoints logic
    @media (min-width: 576px) {
      max-width: 540px;
    }
    @media (min-width: 768px) {
      max-width: 720px;
    }
    @media (min-width: 992px) {
      max-width: 960px;
    }
    @media (min-width: 1200px) {
      max-width: 1140px;
    }
  }
}

.sub-title {
  color: $color-lime;
  font-weight: 700;
  letter-spacing: 1px;
  font-size: 1.5rem; // Matches "About us" size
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

  // Important: Override inline styles from the WYSIWYG editor in API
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

.btn-custom {
  display: inline-block;
  background-color: $color-lime;
  color: #fff;
  padding: 12px 35px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;
  border: none;
  margin-top: 1rem;

  &:hover {
    background-color: darken($color-lime, 10%);
    color: #fff;
  }
}

// Image Styling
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

  // The little floating box design element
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
        lighten($color-blue-overlay, 20%),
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

// RTL Adjustments
[dir="rtl"] {
  .floating-badge {
    left: auto;
    right: -20px;
  }
}
</style>
