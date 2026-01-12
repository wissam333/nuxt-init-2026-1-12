<template>
  <div class="services-page">
    <PageHeader
      :title="locale === 'ar' ? 'خدماتنا' : 'Our Services'"
      :bg-image="'/images/services-banner.jpg'"
      :home-label="locale === 'ar' ? 'الرئيسية' : 'HOME'"
      :current-label="locale === 'ar' ? 'الخدمات' : 'Services'"
    />

    <nav class="services-nav shadow-sm sticky-top" v-if="!pending">
      <div class="container d-flex justify-content-center flex-wrap gap-3 py-3">
        <a
          v-for="service in services?.items"
          :key="'nav-' + service.id"
          :href="'#service-' + service.id"
          class="nav-link-pill"
        >
          {{ locale === "ar" ? service.name : service.englishName }}
        </a>
      </div>
    </nav>

    <div class="container py-5" v-if="pending">
      <div class="text-center py-5">
        <div class="spinner-border text-lime"></div>
      </div>
    </div>

    <div v-else class="services-content-wrapper">
      <section
        v-for="(service, index) in services?.items"
        :key="service.id"
        :id="'service-' + service.id"
        class="service-block"
        :class="getSectionStyle(index)"
      >
        <div class="container">
          <div
            class="row align-items-center g-5"
            :class="{ 'flex-row-reverse': index % 2 !== 0 }"
          >
            <div class="col-lg-6">
              <div class="service-image-container">
                <img
                  :src="apiBase + service.image1"
                  :alt="service.englishName"
                  class="service-main-img"
                  loading="lazy"
                />

                <div class="number-badge">
                  <div class="circles"></div>
                  <span>{{ (index + 1).toString().padStart(2, "0") }}</span>
                </div>
              </div>
            </div>

            <div class="col-lg-6">
              <div class="service-text-box">
                <h2 class="service-title">
                  {{ locale === "ar" ? service.name : service.englishName }}
                </h2>
                <div class="title-bar"></div>

                <div
                  v-if="
                    locale === 'ar'
                      ? service.description1
                      : service.englishDescription1
                  "
                  class="service-body"
                  v-html="
                    locale === 'ar'
                      ? service.description1
                      : service.englishDescription1
                  "
                ></div>
                <div v-else class="service-body placeholder-text">
                  <p>
                    {{
                      locale === "ar"
                        ? "نحن ملتزمون بتقديم أعلى معايير الجودة في هذا المجال، مع التركيز على الابتكار ورضا العملاء."
                        : "We are committed to delivering the highest standards of quality in this field, focusing on innovation and customer satisfaction."
                    }}
                  </p>
                </div>

                <NuxtLink to="/contact" class="btn btn-custom mt-4">
                  {{ locale === "ar" ? "طلب الخدمة" : "Request Service" }}
                </NuxtLink>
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

const { data: services, pending } = await useGetSiteApi().GetAll(
  `${api.Blocks}?categoryId=2`
);

// Logic to alternate styles based on index, matching your reference patterns
// Pattern: Outline (White) -> Filled Grey -> Outline (White) -> Filled Green
const getSectionStyle = (index) => {
  const pattern = index % 4;
  if (pattern === 1) return "style-filled-grey"; // Dark Grey BG
  if (pattern === 3) return "style-filled-green"; // Lime BG
  return "style-outline"; // White BG
};
</script>

<style lang="scss" scoped>
// --- Variables from Reference ---
$color-lime: #c1d82f;
$color-grey: #7a7a7a;
$color-white: #ffffff;
$light-bg: #f9f9f9;

// --- Global Setup ---
html {
  scroll-behavior: smooth;
}

.text-lime {
  color: $color-lime !important;
}

// --- Navigation ---
.services-nav {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  z-index: 100;
  top: 70px; // Adjust based on your header
  border-bottom: 1px solid rgba($color-grey, 0.1);

  .nav-link-pill {
    padding: 10px 24px;
    border-radius: 50px;
    background: $light-bg;
    color: $color-grey;
    text-decoration: none;
    font-size: 0.95rem;
    font-weight: 700;
    transition: all 0.3s ease;
    border: 1px solid transparent;

    &:hover {
      background: $color-lime;
      color: $color-white;
      transform: translateY(-2px);
    }
  }
}

// --- Service Section General ---
.service-block {
  padding: 100px 0;
  overflow: hidden;
  position: relative;
  transition: background-color 0.3s ease;
}

// --- Image & Badge Area ---
.service-image-container {
  position: relative;
  height: 400px;
  width: 100%;
  border-radius: 30px;
  overflow: hidden; // Ensures image stays within rounded corners
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08);
  background: $color-white;

  .service-main-img {
    width: 100%;
    height: 100%;
    object-fit: cover; // Changed to cover to fill the box nicely
    transition: transform 0.5s ease;
  }

  &:hover .service-main-img {
    transform: scale(1.05);
  }

  // Imported Badge Style
  .number-badge {
    position: absolute;
    bottom: -2px;
    right: -2px; // Or left depending on locale/direction
    width: 80px;
    height: 80px;
    background: $color-white;
    border-top-left-radius: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 800;
    font-size: 1.8rem;
    z-index: 2;
    color: $color-lime; // Default color

    span {
      position: absolute;
      top: 25px;
      inset-inline-start: 25px;
    }

    .circles {
      position: absolute;
      width: 65px;
      height: 65px;
      border-radius: 50%;
      border-top-right-radius: 0;
      border-bottom-left-radius: 0;
      z-index: -1;
      top: 8px;
      inset-inline-start: 8px;
      background-color: $light-bg; // Default
    }

    &::before {
      content: "";
      position: absolute;
      top: -20px;
      inset-inline-start: -20px;
      right: 0;
      bottom: 0;
      z-index: -1;
      // This creates the "cutout" effect parent color
    }
  }
}

// --- Text Styling ---
.service-text-box {
  .service-title {
    font-weight: 800;
    font-size: 2.5rem;
    margin-bottom: 20px;
  }

  .title-bar {
    width: 80px;
    height: 5px;
    background: $color-lime;
    margin-bottom: 30px;
    border-radius: 10px;
  }

  .service-body {
    :deep(p) {
      font-size: 1.15rem;
      line-height: 1.8;
      margin-bottom: 1.5rem;
    }
  }

  .placeholder-text {
    font-style: italic;
    opacity: 0.8;
  }
}

// --- Button ---
.btn-custom {
  padding: 14px 35px;
  border-radius: 15px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  transition: all 0.3s ease;
  border: 2px solid transparent;
  display: inline-block;
  text-decoration: none;
}

// ==========================================
// THEME VARIANTS (Matching Reference Logic)
// ==========================================

// 1. Outline / White Theme (Default)
.style-outline {
  background-color: $color-white;

  .service-title {
    color: $color-lime;
  }
  .service-body {
    color: $color-grey;
  }

  .number-badge {
    color: $color-lime;
    .circles {
      border: 2px solid $color-lime;
      background: transparent;
    }
  }

  .btn-custom {
    background: $color-lime;
    color: $color-white;
    &:hover {
      background: transparent;
      border-color: $color-lime;
      color: $color-lime;
    }
  }
}

// 2. Filled Grey Theme
.style-filled-grey {
  background-color: $color-grey;

  .service-title {
    color: $color-white;
  }
  .service-body {
    color: rgba(255, 255, 255, 0.9);
  }
  .title-bar {
    background: $color-white;
  }

  .service-image-container {
    // Make image border/accent pop against grey
    border: 4px solid rgba(255, 255, 255, 0.1);
  }

  .number-badge {
    color: $color-grey; // Text color matches section bg
    .circles {
      background-color: $color-grey;
    }
  }

  .btn-custom {
    background: $color-white;
    color: $color-grey;
    &:hover {
      background: $color-lime;
      color: $color-white;
    }
  }
}

// 3. Filled Lime Theme
.style-filled-green {
  background-color: $color-lime;

  .service-title {
    color: $color-white;
  }
  .service-body {
    color: rgba(255, 255, 255, 0.95);
  }
  .title-bar {
    background: $color-white;
  }

  .number-badge {
    color: $color-lime; // Text color matches section bg
    .circles {
      background-color: $color-lime;
    }
  }

  .btn-custom {
    background: $color-white;
    color: $color-lime;
    &:hover {
      background: $color-grey;
      color: $color-white;
    }
  }
}

// --- Mobile Adjustments ---
@media (max-width: 991px) {
  .service-block {
    padding: 60px 0;
  }
  .service-image-container {
    height: 300px;
    margin-bottom: 30px;
  }
  .service-text-box .service-title {
    font-size: 2rem;
  }
}
</style>
