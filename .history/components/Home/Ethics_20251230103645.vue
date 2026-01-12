<template>
  <section class="ethics-section py-5">
    <div class="">
      <div v-if="loading" class="text-center py-5">
        <div class="spinner-border text-primary" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
      </div>

      <div
        v-else-if="item"
        class="ethics-card shadow rounded-4 overflow-hidden"
        :dir="isArabic ? 'rtl' : 'ltr'"
      >
        <div class="row g-0 align-items-stretch">
          <div class="col-lg-3 position-relative">
            <div class="image-wrapper h-100">
              <img
                :src="`${apiBase}${item.image1}`"
                :alt="getText(item, 'name')"
                class="img-fluid w-100 h-100 object-fit-cover"
              />

              <div class="overlays">
                <div class="big-plus-shape">
                          <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="40"
                  height="40"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
                </div>
                <div class="icon-square">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="heartbeat-icon"
                  >
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div class="col-lg-6">
            <div
              class="content-box h-100 d-flex flex-column justify-content-center"
            >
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

// Fetching from Category 6 based on your API response
const { data, pending: loading } = useGetSiteApi().GetAll(
  `${api.Blocks}?categoryId=6`
);

const isArabic = computed(() => locale.value === "ar");

// Target ID 15 based on your API response requirements
const item = computed(() => data.value?.items?.find((i) => i.id === 15));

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
// Variables based on the image design
$color-brand-green: #a4d026; // The lime green from the image
$color-text-white: #ffffff;
$color-overlay-blue: #158dbd; // Matching your previous component blue for the icon

.ethics-section {
  background-color: #fff;
}

.ethics-card {
  background-color: $color-brand-green;
  color: $color-text-white;
}

.image-wrapper {
  min-height: 400px;
  position: relative;

  // Creates a subtle overlay on the image if needed
  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(to right, rgba(0, 0, 0, 0.1), transparent);
    pointer-events: none;
  }
}

.content-box {
  padding: 3rem;

  @media (max-width: 768px) {
    padding: 2rem 1.5rem;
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
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.6;
  font-size: 1rem;

  // Handling the API HTML content structure
  :deep(p) {
    margin-bottom: 1.5rem;
    text-align: inherit !important; // Override inline styles from API if necessary
  }

  :deep(strong) {
    display: block; // Forces the title to its own line
    font-size: 1.25rem;
    font-weight: 700;
    color: #fff;
    margin-bottom: 0.25rem;
  }
}

// Decorative Elements Logic
.overlays {
  position: absolute;
  bottom: 0;
  left: 0; // Default LTR
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 2;

  // The Blue Heartbeat Icon
  .icon-square {
    position: absolute;
    bottom: 10%;
    left: 40px;
    width: 60px;
    height: 60px;
    background-color: $color-overlay-blue; // Using the blue from your palette
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.15);
    z-index: 3;

    .heartbeat-icon {
      width: 32px;
      height: 32px;
      stroke: #fff;
    }
  }
}

// RTL Adjustments
[dir="rtl"] {
  .overlays {
    left: auto;
    right: 0;

    .big-plus-shape {
      left: auto;
      right: -20px;
    }

    .icon-square {
      left: auto;
      right: 40px;
    }
  }
}
</style>
