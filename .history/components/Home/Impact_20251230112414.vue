<template>
  <div class="impact-section py-5">
    <div class="cont">
      <div class="text-center mb-5" data-aos="fade-down">
        <h2 class="section-title">
          {{ isArabic ? "خلق تأثير دائم" : "Creating Lasting Impact" }}
        </h2>
      </div>

      <div v-if="pending" class="row g-4">
        <div class="col-md-4" v-for="n in 3" :key="n">
          <div class="skeleton-card"></div>
        </div>
      </div>

      <div v-else class="row g-0 justify-content-center">
        <div
          class="col-md-4 mb-5 mb-md-0"
          v-for="(item, index) in impactData?.items"
          :key="item.id"
        >
          <div
            class="impact-card text-center"
            :class="getCardColor(index)"
            data-aos="fade-up"
            :data-aos-delay="index * 150"
          >
            <div
              class="card-header-box d-flex justify-content-center align-items-start"
            >
              <h3 class="card-title mt-4">
                {{ isArabic ? item.name : item.englishName }}
              </h3>

              <div class="circle-badge shadow-sm">
                <div
                  class="circle-content"
                  v-html="
                    isArabic ? item.description1 : item.englishDescription1
                  "
                ></div>
              </div>
            </div>

            <div class="card-body-content">
              <div
                class="description-text"
                v-html="isArabic ? item.description2 : item.englishDescription2"
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const { locale } = useI18n();
const {
  public: { api },
} = useRuntimeConfig();

// Computed property for Language direction
const isArabic = computed(() => locale.value === "ar");

// --- Data Fetching ---
// Using your established pattern:
const { data: impactData, pending } = useGetSiteApi().GetAll(
  `${api.Blocks}?categoryId=8` // Changed categoryId to 8 based on your API response
);

/**
 * logic to alternate colors based on design:
 * Index 0 (First) = Green
 * Index 1 (Middle) = Grey
 * Index 2 (Last) = Green
 */
const getCardColor = (index) => {
  // If it's the second item (index 1), return grey, otherwise lime
  return index % 2 !== 0 ? "theme-grey" : "theme-lime";
};
</script>

<style lang="scss" scoped>
// Variables (Matching your reference)
$color-lime: #c1d82f;
$color-grey: #747678; // Slightly darker grey from image
$color-white: #ffffff;
$circle-size: 180px;

.impact-section {
  background-color: $color-white;
  overflow: hidden; // Prevents circle overflow if needed
}

.section-title {
  color: $color-lime;
  font-weight: 400; // The image shows a lighter font weight
  font-size: 2.5rem;
  margin-bottom: 3rem;
}

// --- Card Structure ---
.impact-card {
  position: relative;
  height: 100%;

  // 1. The Top Box
  .card-header-box {
    height: 200px; // Fixed height for the colored bar
    width: 100%;
    position: relative;
    padding: 1.5rem;
    transition: background-color 0.3s ease;

    .card-title {
      color: $color-white;
      font-size: 1.5rem;
      font-weight: 500;
      z-index: 2;
    }
  }

  // 2. The Circle (Absolute positioned to overlap)
  .circle-badge {
    position: absolute;
    bottom: 0;
    left: 50%;
    width: $circle-size;
    height: $circle-size;
    background: $color-white;
    border-radius: 50%;
    transform: translate(-50%, 50%); // Moves it down 50% of its own height
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10;

    // Circle Content (The big number)
    .circle-content {
      font-size: 3rem;
      font-weight: 600;
      color: #555; // Dark grey text inside circle

      // Deep selector because v-html injects <p> tags
      :deep(p) {
        margin: 0;
        line-height: 1;
      }
    }
  }

  // 3. The Bottom Text
  .card-body-content {
    padding-top: calc(
      #{$circle-size} / 2 + 2rem
    ); // Push text down to clear the circle
    padding-left: 2rem;
    padding-right: 2rem;
    padding-bottom: 2rem;

    .description-text {
      color: $color-grey;
      font-size: 1rem;
      line-height: 1.6;

      :deep(p) {
        margin-bottom: 0.5rem;
        text-align: center;
      }
    }
  }
}

// --- Themes ---
.theme-lime {
  .card-header-box {
    background-color: $color-lime;
  }

  // Optional: If you want the circle border to match the theme
  .circle-badge {
    border: 2px solid $color-lime;
  }
}

.theme-grey {
  .card-header-box {
    background-color: $color-grey;
  }

  .circle-badge {
    border: 2px solid $color-grey; // Or keep transparent/white if preferred
  }
}

// --- Skeleton Loading ---
.skeleton-card {
  height: 400px;
  background: #f0f0f0;
  border-radius: 4px;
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

// Mobile Responsiveness
@media (max-width: 768px) {
  .impact-card {
    margin-bottom: 60px; // Add space between stacked cards for the circle
  }

  .section-title {
    font-size: 2rem;
  }

  .card-header-box {
    height: 160px;
  }

  .circle-badge {
    width: 140px;
    height: 140px;

    .circle-content {
      font-size: 2rem;
    }
  }

  .card-body-content {
    padding-top: calc(140px / 2 + 1.5rem);
  }
}
</style>
