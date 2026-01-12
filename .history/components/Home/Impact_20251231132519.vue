<template>
  <div class="impact-section py-5">
    <div class="container">
      <div class="text-center mb-5" data-aos="fade-down">
        <h2 class="section-title fw-bold">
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

              <div
                class="circle-badge shadow-sm"
                data-aos="zoom-in"
                :data-aos-delay="index * 200 + 200"
                ref="circleRefs"
                :data-id="item.id"
                :data-raw-html="
                  isArabic ? item.description1 : item.englishDescription1
                "
              >
                <div class="circle-content fw-bold">
                  <p>
                    <span class="counter-number">{{
                      animatedCounts[item.id]?.val || 0
                    }}</span>
                    <span class="counter-suffix">{{
                      animatedCounts[item.id]?.suffix || ""
                    }}</span>
                  </p>
                </div>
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
import { reactive, ref, computed, watch, onMounted } from "vue";

const { locale } = useI18n();
const {
  public: { api },
} = useRuntimeConfig();

const isArabic = computed(() => locale.value === "ar");

// Store references to the DOM elements for intersection observing
const circleRefs = ref([]);
// Reactive storage for our running numbers: { [id]: { val: 0, suffix: '%' } }
const animatedCounts = reactive({});

const { data: impactData, pending } = useGetSiteApi().GetAll(
  `${api.Blocks}?categoryId=8`
);

// --- 1. Helper: Extract Number & Suffix from HTML ---
// Input: "<p>100%</p>" -> Output: { number: 100, suffix: "%" }
const parseContent = (htmlString) => {
  if (!htmlString) return { number: 0, suffix: "" };

  // Remove HTML tags to get raw text
  const text = htmlString.replace(/<[^>]*>/g, "");

  // Regex to find the first number (integer or float)
  const numberMatch = text.match(/[\d\.]+/);
  const number = numberMatch ? parseFloat(numberMatch[0]) : 0;

  // Remove the number from text to get the suffix (e.g., "%" or " Years")
  const suffix = text.replace(/[\d\.]+/g, "").trim();

  return { number, suffix };
};

// --- 2. Animation Engine ---
const runCounterAnimation = (id, targetValue) => {
  if (!animatedCounts[id]) animatedCounts[id] = { val: 0, suffix: "" };

  const duration = 2000; // 2 seconds
  const start = 0;
  const startTime = performance.now();

  const step = (currentTime) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // EaseOutQuart (starts fast, slows down at the end)
    const ease = 1 - Math.pow(1 - progress, 4);

    // Update the reactive value
    animatedCounts[id].val = Math.floor(start + (targetValue - start) * ease);

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      animatedCounts[id].val = targetValue; // Ensure it ends exactly on target
    }
  };

  requestAnimationFrame(step);
};

// --- 3. Observer Logic ---
// We watch for when the data loads, then set up the observer
watch(impactData, () => {
  // Give Vue a tick to render the DOM elements before observing
  setTimeout(() => {
    setupIntersectionObserver();
  }, 100);
});

onMounted(() => {
  // If data is already there (cached), start the observer
  if (impactData.value) {
    setupIntersectionObserver();
  }
});

const setupIntersectionObserver = () => {
  if (!circleRefs.value.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const id = el.dataset.id;
          const rawHtml = el.dataset.rawHtml;

          // Parse the target number
          const { number, suffix } = parseContent(rawHtml);

          // Initialize suffix immediately
          if (!animatedCounts[id]) animatedCounts[id] = { val: 0, suffix: "" };
          animatedCounts[id].suffix = suffix;

          // Start animation
          runCounterAnimation(id, number);

          // Stop observing this element once triggered
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  ); // Trigger when 50% visible

  circleRefs.value.forEach((el) => observer.observe(el));
};

// Style Logic
const getCardColor = (index) => {
  return index % 2 !== 0 ? "theme-grey" : "theme-lime";
};
</script>

<style lang="scss" scoped>
$color-lime: #c1d82f;
$color-grey: #747678;
$color-white: #ffffff;
$circle-size: 180px;

.impact-section {
  background-color: $color-white;
  overflow: hidden;
}

.section-title {
  color: $color-lime;
  font-weight: 400;
  font-size: 2.2rem;
  margin-bottom: 3rem;
}

// --- Card Structure ---
.impact-card {
  position: relative;
  height: 100%;

  .card-header-box {
    height: 200px;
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

  .circle-badge {
    position: absolute;
    bottom: 0;
    left: 50%;
    width: $circle-size;
    height: $circle-size;
    background-color: $color-white;
    border-radius: 50%;
    transform: translate(-50%, 50%);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 10;
    transition: all 0.3s ease;
    overflow: hidden;
    cursor: pointer;

    ::before {
      content: "";
      position: absolute;
      top: -50%;
      left: -120%;
      width: 100%;
      height: 200%;
      background-color: #39d3ee;
      transform: rotate(30deg);
      transition: all 0.6s ease;
      z-index: -1;
    }
    ::after {
      content: "";
      position: absolute;
      top: -50%;
      left: -60%;
      width: 20%;
      height: 200%;
      background: rgba(255, 255, 255, 0.4);
      transform: rotate(30deg);
      transition: all 1s ease;
    }

    &:hover ::after {
      left: 120%;
    }

    &:hover ::before {
      left: 0%;
    }
    &:hover {
      p {
        color: #fff;
      }
    }
    .circle-content {
      font-size: 3rem;
      font-weight: 600;
      color: #555;

      // Ensure the reconstructed P tag behaves nicely
      p {
        margin: 0;
        line-height: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.6s ease;
        gap: 2px; // Space between number and suffix
      }
    }
  }

  .card-body-content {
    padding-top: calc(#{$circle-size} / 2 + 2rem);
    padding-left: 2rem;
    padding-right: 2rem;
    padding-bottom: 2rem;

    .description-text {
      color: $color-grey;
      font-size: 1rem;
      line-height: 1.6;
      text-align: center;

      :deep(p) {
        margin-bottom: 0.5rem;
      }
    }
  }
}

// --- Themes ---
.theme-lime {
  .card-header-box {
    background-color: $color-lime;
  }
  .circle-badge {
    border: 2px solid $color-lime;
  }
}

.theme-grey {
  .card-header-box {
    background-color: $color-grey;
  }
  .circle-badge {
    border: 2px solid $color-grey;
  }
}

// --- Skeleton ---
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

// Mobile
@media (max-width: 768px) {
  .impact-card {
    margin-bottom: 60px;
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
