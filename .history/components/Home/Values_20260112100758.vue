<template>
  <section class="core-values py-5">
    <div class="cont">
      <div
        ref="headerRef"
        class="text-center mb-5 v-hide-fade-down"
        :class="{ 'v-show-reveal': headerVisible }"
      >
        <h2 class="section-title">
          {{ isArabic ? "قيمنا الجوهرية" : "Our Core Values" }}
        </h2>
      </div>

      <div
        ref="gridRef"
        class="row g-4 justify-content-center"
        :dir="isArabic ? 'rtl' : 'ltr'"
      >
        <div
          v-for="(item, index) in data?.items"
          :key="item.id"
          class="col-6 col-md-4 col-lg-2-4 v-hide-fade-up"
          :class="{ 'v-show-reveal': gridVisible }"
          :style="{ transitionDelay: `${index * 0.1 + 0.2}s` }"
        >
          <div class="value-card">
            <div class="icon-wrapper mb-3">
              <NuxtImg
                :src="`${apiBase}${item.image1}`"
                :alt="isArabic ? item.name : item.englishName"
                format="webp"
                loading="lazy"
                width="80"
                height="80"
                sizes="sm:60px md:80px"
                fit="contain"
                background="transparent"
                placeholder
              />
            </div>
            <h3 class="value-name">
              {{ isArabic ? item.name : item.englishName }}
            </h3>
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
const { target: headerRef, isVisible: headerVisible } = useScrollReveal(0.1);
const { target: gridRef, isVisible: gridVisible } = useScrollReveal(0.1);

// 2. Data Fetching
const { data, pending } = useGetSiteApi().GetAll(`${api.Blocks}?categoryId=4`);

const isArabic = computed(() => locale.value === "ar");
</script>

<style lang="scss" scoped>
$text-dark: #333;
$transition-speed: 0.4s;

.core-values {
  background-color: #fafdec;
  overflow: hidden;
}

.section-title {
  font-weight: 800;
  color: $main;
  font-size: 2.2rem;
  margin-bottom: 10px;
}

/* Custom Grid for 5 items in a row on Desktop */
@media (min-width: 992px) {
  .col-lg-2-4 {
    flex: 0 0 auto;
    width: 20%;
  }
}

.value-card {
  background: #ffffff;
  border-radius: 20px;
  padding: 30px 20px;
  text-align: center;
  height: 100%;
  border: 1px solid #eee;
  // Combine reveal transition with hover transition
  transition: transform $transition-speed ease,
    box-shadow $transition-speed ease, border-color $transition-speed ease,
    opacity 1.2s ease,
    // Reveal duration
    transform 1.2s ease; // Reveal duration
  cursor: default;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.08);
    border-color: $main;

    .icon-wrapper {
      transform: scale(1.1);
    }

    .value-name {
      color: $main;
    }
  }

  .icon-wrapper {
    width: 80px;
    height: 80px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: transform $transition-speed ease;

    img {
      max-width: 60px; // Standardized icon size
      height: auto;
      object-fit: contain;
    }
  }

  .value-name {
    font-size: 1.1rem;
    font-weight: 700;
    color: $text-dark;
    margin: 0;
    transition: color $transition-speed ease;
  }
}

/* Mobile Adjustments */
@media (max-width: 576px) {
  .section-title {
    font-size: 1.8rem;
  }
  .value-card {
    padding: 20px 10px;
    border-radius: 15px;

    .icon-wrapper {
      width: 60px;
      height: 60px;
      img {
        max-width: 45px;
      }
    }

    .value-name {
      font-size: 0.95rem;
    }
  }
}
</style>
