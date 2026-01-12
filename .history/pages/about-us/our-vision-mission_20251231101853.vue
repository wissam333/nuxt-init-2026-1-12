<template>
  <div class="about-page nav-margin-mobile" v-if="!pending && About">
    <PageHeader
      :title="locale === 'ar' ? About.name : About.englishName"
      :bg-image="apiBase + About.image1"
      :home-label="locale === 'ar' ? 'الرئيسية' : 'HOME'"
      :current-label="locale === 'ar' ? About.name : About.englishName"
    />

    <div class="content-sections">
      <section
        v-for="(block, index) in contentBlocks"
        :key="block.id"
        class="content-section"
        :class="{ 'bg-light-medical': index % 2 !== 0 }"
      >
        <div class="container">
          <div
            class="section-grid"
            :class="{
              'reverse-layout': index % 2 !== 0,
              'no-image': !block.image,
            }"
          >
            <div class="image-column" v-if="block.image">
              <div class="about-image-stack">
                <NuxtImg
                  loading="lazy"
                  format="webp"
                  :src="apiBase + block.image"
                  :alt="locale === 'ar' ? About.name : About.englishName"
                  class="main-image"
                />
                <div class="image-decor"></div>
              </div>
            </div>

            <div class="text-column">
              <div class="about-content">
                <div class="content-html desc" v-html="block.text"></div>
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

// Fetching Data
const { data: About, pending } = await useGetSiteApi().GetAll(
  `${api.Blocks}/6`
);

const { data: values } = useGetSiteApi().GetAll(`${api.Blocks}?categoryId=4`);

// Computed property to normalize the messy API fields (1,2,3,4) into a clean array
const contentBlocks = computed(() => {
  if (!About.value) return [];

  const blocks = [];
  // We loop 1 to 4 because the API seems to max out at image4/description4
  for (let i = 1; i <= 4; i++) {
    const desc =
      locale.value === "ar"
        ? About.value[`description${i}`]
        : About.value[`englishDescription${i}`];

    const img = About.value[`image${i}`];

    // Only add to the array if there is actual content to show
    if (desc) {
      blocks.push({
        id: i,
        text: desc,
        image: img, // might be null, handled in template
      });
    }
  }
  return blocks;
});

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
// Variables for Medical Theme
$medical-blue: #39d3ee; // Primary Medical Blue
$medical-light: #e3f2fd; // Backgrounds
$medical-accent: #39d3ee; // Hover states

.about-page {
  background: #fff;
  overflow-x: hidden; // Prevent horizontal scroll from decorations
}

.content-sections {
}

.content-section {
  padding: 80px 0;
  position: relative;

  &.bg-light-medical {
    background-color: #f8fbff;
    // Decorative background pattern (CSS Only dots)
    background-image: radial-gradient($medical-light 1px, transparent 1px);
    background-size: 20px 20px;
  }
}

/* --- Layout Grid --- */
.section-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;

  // ZigZag logic: If class 'reverse-layout' is present, swap columns
  &.reverse-layout {
    direction: ltr; // Reset direction for structural swap
    .image-column {
      order: 2;
    }
    .text-column {
      order: 1;
    }
  }

  // RTL Support for ZigZag
  :deep([dir="rtl"]) & {
    &.reverse-layout {
      .image-column {
        order: 1;
      } // Swap logic adjustments for Arabic
      .text-column {
        order: 2;
      }
    }
  }

  // If no image exists, make text full width
  &.no-image {
    grid-template-columns: 1fr;
    max-width: 900px;
    margin: 0 auto;
    text-align: center;
  }

  @media (max-width: 991px) {
    grid-template-columns: 1fr !important;
    gap: 30px;

    .image-column,
    .text-column {
      order: unset !important;
    }
  }
}

/* --- Image Styling --- */
.image-column {
  .about-image-stack {
    position: relative;
    z-index: 1;

    .main-image {
      width: 100%;
      height: 400px;
      object-fit: cover;
      border-radius: 20px;
      position: relative;
      z-index: 2;
    }

    // Medical Plus/Cross Decoration
    .image-decor {
      position: absolute;
      bottom: -20px;
      inset-inline-end: -20px;
      width: 120px;
      height: 120px;
      background-image: radial-gradient($medical-accent 20%, transparent 20%),
        radial-gradient($medical-accent 20%, transparent 20%);
      background-size: 15px 15px;
      opacity: 0.3;
      border-radius: 20px;
      z-index: 1;
    }

    // Abstract circle decoration
    &::before {
      content: "";
      position: absolute;
      top: -15px;
      inset-inline-start: -15px;
      width: 60px;
      height: 60px;
      border: 3px solid $medical-accent;
      border-radius: 50%;
      opacity: 0.5;
      z-index: 1;
    }
  }
}

/* --- Typography --- */
.content-html {
  :deep(p) {
    font-size: 1.15rem;
    line-height: 1.9;
    color: #4a5568;
    margin-bottom: 1.5rem;
  }

  :deep(h2),
  :deep(h3) {
    color: $main;
    font-weight: 700;
    margin-bottom: 1rem;
  }
}
</style>
