<template>
  <section class="compliance-roles-section py-5">
    <div class="cont">
      <div class="text-center mb-5" data-aos="fade-up">
        <h2 class="section-title">
          {{
            isArabic
              ? "أدوار الامتثال والمساءلة"
              : "Compliance Roles & Accountability"
          }}
        </h2>
      </div>

      <div v-if="loading" class="row g-4">
        <div class="col-lg-3 col-md-6" v-for="n in 4" :key="n">
          <div class="skeleton-card"></div>
        </div>
      </div>

      <div v-else class="row g-4 justify-content-center">
        <div
          v-for="(item, index) in data?.items"
          :key="item.id"
          class="col-lg-3 col-md-6 col-sm-12"
          data-aos="fade-up"
          :data-aos-delay="index * 100"
        >
          <div class="role-card h-100">
            <div class="image-container mb-4">
              <div class="skeleton-image" v-show="!loaded[index]"></div>
              <NuxtImg
                loading="lazy"
                format="webp"
                placeholder
                :src="`${apiBase}${item.image1}`"
                :alt="getText(item, 'name')"
                class="img-fluid rounded-4 shadow-sm w-100 role-img"
                :class="{ 'fade-in': loaded[index] }"
                @load="markLoaded(index)"
              />
            </div>

            <div class="text-content" :dir="isArabic ? 'rtl' : 'ltr'">
              <h4 class="role-title mb-3">
                {{ getText(item, "name") }}
              </h4>

              <div
                class="role-description"
                v-html="getText(item, 'description')"
              ></div>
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

// Fetching from Category 7 (Compliance Roles)
const { data, pending: loading } = useGetSiteApi().GetAll(
  `${api.Blocks}?categoryId=7`
);

const isArabic = computed(() => locale.value === "ar");
const loaded = ref([]);

// Initialize loaded array when data arrives
watch(
  data,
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

// Helper to get correct language text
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
// Variables matched to your design/reference
$color-lime: #c1d82f; // The brand green from your image
$color-text-dark: #333333;
$color-text-gray: #666666;
$color-white: #ffffff;

.compliance-roles-section {
  background-color: $color-white;
}

.section-title {
  color: $color-lime;
  font-weight: 700;
  font-size: 2rem;
  margin-bottom: 3rem;
  text-transform: capitalize;
}

.role-card {
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
}

.image-container {
  position: relative;
  border-radius: 1rem;
  overflow: hidden;
  aspect-ratio: 1 / 1; // Keeps images square like the design

  .role-img {
    height: 100%;
    object-fit: cover;
    opacity: 0;
    transition: opacity 0.5s ease;

    &.fade-in {
      opacity: 1;
    }
  }

  .skeleton-image {
    position: absolute;
    inset: 0;
    background-color: #f0f0f0;
    animation: pulse 1.5s infinite;
  }
}

.role-title {
  color: $color-lime;
  font-weight: 700;
  font-size: 1.25rem;
  margin-bottom: 1rem;
}

.role-description {
  color: $color-text-gray;
  font-size: 0.95rem;
  line-height: 1.6;

  // Deep selector to style HTML content from API
  :deep(p) {
    margin-bottom: 0.5rem;
    text-align: inherit !important;
  }
}

// Skeleton Loading for whole card
.skeleton-card {
  height: 400px;
  background: #f8f9fa;
  border-radius: 1rem;
  animation: pulse 1.5s infinite;
}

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

// Responsive adjustments
@media (max-width: 768px) {
  .section-title {
    font-size: 1.75rem;
  }

  .image-container {
    aspect-ratio: 16 / 9; // Wider images on mobile
  }
}
</style>
