<template>
  <div class="services-page">
    <PageHeader
      :title="
        locale === 'ar'
          ? 'خدمات الرعاية الصحية الشاملة'
          : 'Comprehensive Health Care Services'
      "
      :bg-image="apiBase + Header?.image1"
      :home-label="locale === 'ar' ? 'الرئيسية' : 'HOME'"
      :current-label="
        locale === 'ar'
          ? 'خدمات الرعاية الصحية الشاملة'
          : 'Comprehensive Health Care Services'
      "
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

    <div v-else class="services-content-wrapper mb-4">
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
            <div class="col-lg-5">
              <div class="service-image-container">
                <NuxtImg
                loading="lazy"
                format="webp"
                placeholder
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

            <div class="col-lg-7">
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

const { data: Header } = await useGetSiteApi().GetAll(`${api.Blocks}/32`);

const getSectionStyle = (index) => {
  const pattern = index % 4;
  if (pattern === 1) return "style-filled-grey";
  if (pattern === 3) return "style-filled-green";
  return "style-outline";
};
</script>

<style lang="scss" scoped>
// Variables
$color-grey: #7a7a7a;
$color-white: #ffffff;
$light-bg: #f9f9f9;

.text-lime {
  color: $main !important;
}

// --- Navigation ---
.services-nav {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  z-index: 100;
  top: 70px;
  border-bottom: 1px solid rgba($color-grey, 0.1);

  @media (max-width: 991px) {
    display: none;
  }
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
      background: $main;
      color: $color-white;
      transform: translateY(-2px);
    }
  }
}

// --- Section General ---
.service-block {
  padding: 80px 0;
  overflow: hidden;
  position: relative;
  scroll-margin-top: 100px;
}

// --- Image Container (The Box) ---
.service-image-container {
  position: relative;
  height: 320px; /* Reduced height for Icon look */
  width: 100%;
  max-width: 450px; /* Limit width */
  margin: 0 auto;
  border-radius: 40px;

  /* Flexbox to center the icon */
  display: flex;
  align-items: center;
  justify-content: center;

  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;

  // The Icon Itself
  .service-main-img {
    width: 120px; /* Icon Size */
    height: 120px;
    object-fit: contain;
    transition: transform 0.5s ease;
    z-index: 1;
  }

  &:hover .service-main-img {
    transform: scale(1.1) rotate(5deg);
  }

  // Number Badge
  .number-badge {
    position: absolute;
    bottom: 0;
    right: 0;
    width: 70px;
    height: 70px;
    background: $color-white;
    border-top-left-radius: 35px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 800;
    font-size: 1.5rem;
    z-index: 2;

    span {
      position: absolute;
      top: 22px;
      inset-inline-start: 22px;
    }

    .circles {
      position: absolute;
      width: 55px;
      height: 55px;
      border-radius: 50%;
      border-top-right-radius: 0;
      border-bottom-left-radius: 0;
      z-index: -1;
      top: 7px;
      inset-inline-start: 7px;
    }

    &::before {
      content: "";
      position: absolute;
      top: -20px;
      inset-inline-start: -20px;
      right: 0;
      bottom: 0;
      z-index: -1;
      border-radius: 50%;
    }
  }
}

// --- Text ---
.service-text-box {
  .service-title {
    font-weight: 800;
    font-size: 2.2rem;
    margin-bottom: 20px;
  }
  .title-bar {
    width: 60px;
    height: 5px;
    background: $main;
    margin-bottom: 30px;
    border-radius: 10px;
  }
  .service-body {
    :deep(p) {
      font-size: 1.1rem;
      line-height: 1.8;
      margin-bottom: 1.5rem;
    }
  }
}

// --- Button ---
.btn-custom {
  padding: 12px 30px;
  border-radius: 12px;
  font-weight: 700;
  text-transform: uppercase;
  transition: all 0.3s ease;
  border: 2px solid transparent;
  display: inline-block;
  text-decoration: none;
}

// ==========================================
// THEME LOGIC
// ==========================================

// 1. OUTLINE (White BG)
.style-outline {
  background-color: $color-white;

  .service-image-container {
    background-color: $light-bg; // Light Grey box
    border: 2px solid rgba($main, 0.2);

    // Force icon to be LIME to match theme
    .service-main-img {
      filter: sepia(100%) hue-rotate(40deg) saturate(1000%);
    }

    .number-badge {
      color: $main;
      &::before {
        background: transparent;
      } // curve fix
      .circles {
        border: 2px solid $main;
        background: transparent;
      }
    }
  }

  .service-title {
    color: $main;
  }
  .service-body {
    color: $color-grey;
  }

  .btn-custom {
    background: $main;
    color: $color-white;
    &:hover {
      background: transparent;
      border-color: $main;
      color: $main;
    }
  }
}

// 2. FILLED GREY (Grey BG)
.style-filled-grey {
  background-color: $color-grey;

  .service-image-container {
    background-color: $color-white; // White box

    // Force icon to be GREY
    .service-main-img {
      filter: brightness(0) opacity(0.6); // Dark grey icon
    }

    .number-badge {
      color: $color-grey;
      &::before {
        background: $color-white;
      }
      .circles {
        background-color: $color-grey;
        color: white;
      }
      span {
        color: white;
      }
    }
  }

  .service-title {
    color: $color-white;
  }
  .service-body {
    color: rgba(255, 255, 255, 0.9);
  }
  .title-bar {
    background: $color-white;
  }

  .btn-custom {
    background: $color-white;
    color: $color-grey;
    &:hover {
      background: $main;
      color: $color-white;
    }
  }
}

// 3. FILLED GREEN (Lime BG)
.style-filled-green {
  background-color: $main;

  .service-image-container {
    background-color: $color-white; // White box

    // Force icon to be LIME
    .service-main-img {
      filter: sepia(100%) hue-rotate(40deg) saturate(1000%);
    }

    .number-badge {
      color: $main;
      &::before {
        background: $color-white;
      }
      .circles {
        background-color: $main;
        color: white;
      }
      span {
        color: white;
      }
    }
  }

  .service-title {
    color: $color-white;
  }
  .service-body {
    color: rgba(255, 255, 255, 0.95);
  }
  .title-bar {
    background: $color-white;
  }

  .btn-custom {
    background: $color-white;
    color: $main;
    &:hover {
      background: $color-grey;
      color: $color-white;
    }
  }
}

// --- Mobile ---
@media (max-width: 991px) {
  .service-image-container {
    height: 250px;
    margin-bottom: 30px;
    .service-main-img {
      width: 90px;
      height: 90px;
    }
  }
}
</style>
