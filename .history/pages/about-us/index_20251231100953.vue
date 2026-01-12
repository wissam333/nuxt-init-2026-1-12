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

      <section class="values-section">
        <div class="container">
          <div class="section-title text-center mb-5">
            <h3 class="medical-title">
              {{ locale === "ar" ? "قيمنا" : "Our Values" }}
            </h3>
            <div class="title-separator"></div>
          </div>

          <div class="values-grid">
            <div v-for="val in values?.items" :key="val.id" class="value-card">
              <div class="icon-wrapper">
                <NuxtImg
                  :src="`${apiBase}${val.image1}`"
                  :alt="isArabic ? val.name : val.englishName"
                  format="webp"
                  loading="lazy"
                />
              </div>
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
$medical-blue: #0077b6; // Primary Medical Blue
$medical-light: #e3f2fd; // Backgrounds
$medical-dark: #023e8a; // Text headers
$medical-accent: #48cae4; // Hover states

.about-page {
  background: #fff;
  overflow-x: hidden; // Prevent horizontal scroll from decorations
}

.content-sections {
  padding-bottom: 60px;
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
      box-shadow: 0 15px 35px rgba(0, 119, 182, 0.15); // Blue-tinted shadow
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
    color: $medical-dark;
    font-weight: 700;
    margin-bottom: 1rem;
  }
}

/* --- Values Section --- */
.values-section {
  padding: 80px 0;
  background: linear-gradient(180deg, #fff 0%, $medical-light 100%);

  .medical-title {
    color: $medical-dark;
    font-weight: 800;
    font-size: 2rem;
  }

  .title-separator {
    height: 4px;
    width: 60px;
    background: $medical-accent;
    margin: 15px auto 0;
    border-radius: 2px;
  }
}

// THE 5-COLUMN GRID
.values-grid {
  display: grid;
  // This creates 5 equal columns
  grid-template-columns: repeat(5, 1fr);
  gap: 20px;
  margin-top: 40px;

  @media (max-width: 1200px) {
    // 3 on top, 2 below for medium screens
    grid-template-columns: repeat(3, 1fr);
  }

  @media (max-width: 768px) {
    // 1 per row mobile
    grid-template-columns: 1fr;
  }
}

.value-card {
  background: #fff;
  padding: 30px 20px;
  border-radius: 15px;
  text-align: center;
  border: 1px solid rgba(0, 0, 0, 0.03);
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
  transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  height: 100%; // Make them same height
  display: flex;
  flex-direction: column;
  align-items: center;

  &:hover {
    transform: translateY(-10px);
    box-shadow: 0 15px 30px rgba(0, 119, 182, 0.2);
    border-bottom: 4px solid $medical-accent;

    .icon-wrapper {
      background: $medical-blue;
      img {
        filter: brightness(0) invert(1); // Turn icon white
      }
    }
  }

  .icon-wrapper {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background: $medical-light;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 20px;
    transition: all 0.3s ease;

    img {
      width: 45px;
      height: 45px;
      object-fit: contain;
      transition: all 0.3s ease;
    }
  }

  h4 {
    color: $medical-dark;
    font-weight: 700;
    font-size: 1.1rem;
    margin-bottom: 12px;
  }

  p {
    line-height: 1.5;
    margin-bottom: 0;
  }
}
</style>
