<template>
  <section class="core-values py-5">
    <div class="cont">
      <div class="text-center mb-5">
        <h2 class="section-title">
          {{ isArabic ? 'قيمنا الجوهرية' : 'Our Core Values' }}
        </h2>
        <div class="title-separator mx-auto"></div>
      </div>

      <div class="row g-4 justify-content-center" :dir="isArabic ? 'rtl' : 'ltr'">
        <div 
          v-for="item in items" 
          :key="item.id" 
          class="col-6 col-md-4 col-lg-2-4"
        >
          <div class="value-card">
            <div class="icon-wrapper mb-3">
              <NuxtImg 
                :src="`${apiBase}/${item.image1}`" 
                :alt="isArabic ? item.name : item.englishName"
                format="webp"
                loading="lazy"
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
const config = useRuntimeConfig();
const apiBase = config.public.apiBase;

const isArabic = computed(() => locale.value === 'ar');

const props = defineProps({
  items: {
    type: Array,
    required: true,
    default: () => []
  }
});
</script>

<style lang="scss" scoped>
$primary-lime: #bada24;
$text-dark: #333;
$transition: all 0.3s ease-in-out;

.core-values {
  background-color: #fcfcfc;

  .cont {
    width: 100%;
    padding-right: 15px;
    padding-left: 15px;
    margin-right: auto;
    margin-left: auto;

    @media (min-width: 576px) { max-width: 540px; }
    @media (min-width: 768px) { max-width: 720px; }
    @media (min-width: 992px) { max-width: 960px; }
    @media (min-width: 1200px) { max-width: 1140px; }
  }
}

.section-title {
  font-weight: 800;
  color: $text-dark;
  font-size: 2.5rem;
  margin-bottom: 10px;
}

.title-separator {
  width: 60px;
  height: 4px;
  background-color: $primary-lime;
  border-radius: 2px;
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
  transition: $transition;
  cursor: default;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.08);
    border-color: $primary-lime;

    .icon-wrapper {
      transform: scale(1.1);
    }
    
    .value-name {
      color: $primary-lime;
    }
  }

  .icon-wrapper {
    width: 80px;
    height: 80px;
    margin: 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: $transition;

    img {
      max-width: 100%;
      height: auto;
      object-fit: contain;
    }
  }

  .value-name {
    font-size: 1.1rem;
    font-weight: 700;
    color: $text-dark;
    margin: 0;
    transition: $transition;
  }
}

/* Mobile Adjustments */
@media (max-width: 576px) {
  .section-title {
    font-size: 1.8rem;
  }
  .value-card {
    padding: 20px 10px;
    
    .icon-wrapper {
      width: 60px;
      height: 60px;
    }
    
    .value-name {
      font-size: 0.95rem;
    }
  }
}
</style>