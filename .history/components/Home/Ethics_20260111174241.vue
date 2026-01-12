<template>
  <section class="ethics-section py-5">
    <div class="cont">
      <div v-if="loading" class="text-center py-5">
        <div class="spinner-border text-primary" role="status">
          <span class="visually-hidden">
            <ElementsSpinner></ElementsSpinner>
          </span>
        </div>
      </div>

      <div
        v-else-if="item"
        ref="target"
        class="ethics-card shadow rounded-4 overflow-hidden v-hide-fade-up"
        :class="{ 'v-show-reveal': isVisible }"
        :dir="isArabic ? 'rtl' : 'ltr'"
      >
        <div class="row g-0">
          <div class="col-lg-3 position-relative image">
            <div class="image-wrapper h-100">
              <NuxtImg
                loading="lazy"
                format="webp"
                placeholder
                :src="`${apiBase}${item.image1}`"
                :alt="getText(item, 'name')"
                class="img-fluid w-100 h-100 object-fit-cover"
              />
            </div>
          </div>

          <div class="col-lg-9">
            <div class="content-box h-100 d-flex flex-column">
              <h2 class="main-title mb-4">
                {{ getText(item, "name") }}
              </h2>

              <div
                class="description"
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

// 1. Scroll Reveal Logic
// Observing the whole card; it will fade up smoothly when 10% visible
const { target, isVisible } = useScrollReveal(0.1);

// 2. Fetching from Category 6
const { data, pending: loading } = useGetSiteApi().GetAll(
  `${api.Blocks}?categoryId=6`
);

const isArabic = computed(() => locale.value === "ar");

// Target ID 15
const item = computed(() => data.value?.items?.find((i) => i.id === 15));

const getText = (item, type) => {
  if (!item) return "";
  if (type === "name") return isArabic.value ? item.name : item.englishName;
  if (type === "description")
    return isArabic.value ? item.description1 : item.englishDescription1;
  return "";
};
</script>

<style lang="scss" scoped>
$color-brand-green: #a4d026;
$color-text-white: #ffffff;

.ethics-section {
  background-color: #fff;
  // Ensure the fade-up doesn't create a scrollbar during animation
  overflow: hidden;
}

.ethics-card {
  background-color: $color-brand-green;
  color: $color-text-white;
  // This ensures the box-shadow doesn't get cut off during the slide
  margin: 10px;
}

.image-wrapper {
  min-height: 400px;
  position: relative;

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(to right, rgba(0, 0, 0, 0.1), transparent);
    pointer-events: none;
  }
}

.content-box {
  padding: 3.5rem;

  @media (max-width: 768px) {
    padding: 2.5rem 1.5rem;
  }
}

.main-title {
  font-weight: 700;
  font-size: 2.2rem;
  line-height: 1.2;
  color: $color-text-white;
  border-bottom: 2px solid rgba(255, 255, 255, 0.3);
  padding-bottom: 1rem;
  margin-bottom: 1.5rem;
}

.description {
  color: rgba(255, 255, 255, 0.95);
  font-size: 1.05rem;
  line-height: 1.7;

  :deep(p) {
    margin-bottom: 1rem;
    text-align: inherit !important;
  }

  :deep(strong) {
    font-size: 1.3rem;
    font-weight: 700;
    color: #fff;
    display: block;
    margin-bottom: 0.5rem;
  }
}

@media (max-width: 991px) {
  .image {
    display: none;
  }
  .main-title {
    font-size: 1.8rem;
  }
}
</style>
