<template>
  <div class="about-page nav-margin-mobile" v-if="!pending && About">
    <PageHeader
      :title="locale === 'ar' ? About.name : About.englishName"
      :bg-image="apiBase + About.image1"
      :home-label="locale === 'ar' ? 'الرئيسية' : 'HOME'"
      :current-label="locale === 'ar' ? About.name : About.englishName"
    />

    <div class="content-sections">
      <section class="content-section" v-if="About.description1">
        <div class="container">
          <div class="section-grid">
            <div class="image-column" v-if="About.image1">
              <div class="about-image-stack">
                <NuxtImg
                  loading="lazy"
                  format="webp"
                  :src="apiBase + About.image1"
                  :alt="About.englishName"
                  class="main-image"
                />
              </div>
            </div>
            <div class="text-column">
              <div class="about-content">
                <div
                  class="content-html desc"
                  v-html="
                    locale === 'ar'
                      ? About.description1
                      : About.englishDescription1
                  "
                ></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="values-section py-5 bg-light">
        <div class="container">
          <div class="row g-4">
            <div v-for="val in values?.items" :key="val.id" class="col-md-2">
              <div
                class="value-card text-center p-4 bg-white shadow-sm rounded"
              >
                <NuxtImg
                  :src="`${apiBase}${val.image1}`"
                  :alt="isArabic ? val.name : val.englishName"
                  format="webp"
                  loading="lazy"
                />
                <h4>{{ locale === "ar" ? val.name : val.englishName }}</h4>
                <p
                  class="text-muted small"
                  v-html="
                    locale === 'ar' ? val.description1 : val.englishDescription1
                  "
                ></p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
const {
  public: { apiBase, api },
} = useRuntimeConfig();

const { locale } = useI18n();

// Fetching Data for Page ID 6 (About Us)
const { data: About, pending } = await useGetSiteApi().GetAll(
  `${api.Blocks}/6`
);

const { data: values } = useGetSiteApi().GetAll(`${api.Blocks}?categoryId=4`);

// SEO Meta
useSeoMeta({
  title: computed(() =>
    locale.value === "ar" ? About.value?.name : About.value?.englishName
  ),
  description: computed(() =>
    locale.value === "ar"
      ? About.value?.description1
      : About.value?.englishDescription1
  ),
});
</script>

<style lang="scss" scoped>
.about-page {
  background: #fff;
}

.content-sections {
  padding: 60px 0;
}

.section-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: center;

  @media (max-width: 991px) {
    grid-template-columns: 1fr;
  }
}

.image-column {
  .about-image-stack {
    position: relative;
    .main-image {
      width: 100%;
      height: 450px;
      object-fit: cover;
      border-radius: 15px;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
    }

    &::after {
      content: "";
      position: absolute;
      bottom: -20px;
      inset-inline-end: -20px;
      width: 100px;
      height: 100px;
      background-color: $main;
      opacity: 0.1;
      border-radius: 15px;
      z-index: -1;
    }
  }
}

.content-html {
  :deep(p) {
    font-size: 1.1rem;
    line-height: 1.8;
    color: #555;
    margin-bottom: 1.5rem;
  }
}

.value-card {
  transition: transform 0.3s ease;
  border-bottom: 3px solid transparent;
  &:hover {
    transform: translateY(-10px);
    border-color: $main;
  }
  img{
    width: 100px;
    height: 100px;
    object-fit: contain;
  }
  h4 {
    color: $main;
    font-weight: 700;
    margin-top: 10px;
  }
}
</style>
