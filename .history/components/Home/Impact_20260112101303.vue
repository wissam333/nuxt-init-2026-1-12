<template>
  <div class="impact-section py-5">
    <div class="container">
      <div
        ref="headerRef"
        class="text-center mb-5 v-hide-fade-down"
        :class="{ 'v-show-reveal': headerVisible }"
      >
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
            ref="cardRefs"
            class="impact-card text-center v-hide-fade-up"
            :class="[getCardColor(index), { 'v-show-reveal': cardsVisible }]"
            :style="{ transitionDelay: `${index * 0.15}s` }"
          >
            <div
              class="card-header-box d-flex justify-content-center align-items-start"
            >
              <h3 class="card-title mt-4">
                {{ isArabic ? item.name : item.englishName }}
              </h3>

              <div
                class="circle-badge"
                :data-id="item.id"
                :data-raw-html="
                  isArabic ? item.description1 : item.englishDescription1
                "
              >
                <div class="circle-content fw-bold">
                  <p>
                    <span class="counter-number">
                      {{ animatedCounts[item.id]?.val || 0 }}
                    </span>
                    <span class="counter-suffix">
                      {{ animatedCounts[item.id]?.suffix || "" }}
                    </span>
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
const { locale } = useI18n();
const {
  public: { api },
} = useRuntimeConfig();

const isArabic = computed(() => locale.value === "ar");
const animatedCounts = reactive({});

// 1. Scroll Reveal Logic
const { target: headerRef, isVisible: headerVisible } = useScrollReveal(0.1);
const { target: cardRefs, isVisible: cardsVisible } = useScrollReveal(0.1);

// 2. Data Fetching
const { data: impactData, pending } = useGetSiteApi().GetAll(
  `${api.Blocks}?categoryId=8`
);

// --- 3. Animation Engine (Numbers) ---
const parseContent = (htmlString) => {
  if (!htmlString) return { number: 0, suffix: "" };
  const text = htmlString.replace(/<[^>]*>/g, "");
  const numberMatch = text.match(/[\d\.]+/);
  const number = numberMatch ? parseFloat(numberMatch[0]) : 0;
  const suffix = text.replace(/[\d\.]+/g, "").trim();
  return { number, suffix };
};

const runCounterAnimation = (id, targetValue) => {
  if (!animatedCounts[id]) animatedCounts[id] = { val: 0, suffix: "" };
  const duration = 2000;
  const start = 0;
  const startTime = performance.now();

  const step = (currentTime) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - progress, 4); // EaseOutQuart

    animatedCounts[id].val = Math.floor(start + (targetValue - start) * ease);

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      animatedCounts[id].val = targetValue;
    }
  };
  requestAnimationFrame(step);
};

// Trigger counter animation only when cards become visible
watch(cardsVisible, (visible) => {
  if (visible && impactData.value?.items) {
    impactData.value.items.forEach((item) => {
      const rawHtml = isArabic.value
        ? item.description1
        : item.englishDescription1;
      const { number, suffix } = parseContent(rawHtml);

      if (!animatedCounts[item.id]) {
        animatedCounts[item.id] = { val: 0, suffix: suffix };
      }
      runCounterAnimation(item.id, number);
    });
  }
});

const getCardColor = (index) => {
  return index % 2 !== 0 ? "theme-grey" : "theme-lime";
};
</script>

<style lang="scss" scoped>
$color-grey: #747678;
$color-white: #ffffff;
$circle-size: 180px;

.impact-section {
  background-color: $color-white;
  overflow: hidden;
}

.section-title {
  color: $main;
  font-weight: 400;
  font-size: 2.2rem;
  margin-bottom: 3rem;
}

.impact-card {
  position: relative;
  height: 100%;
  // Ensure the internal transition for hover doesn't conflict with reveal
  transition: transform 0.4s ease, box-shadow 0.4s ease, opacity 1.2s ease,
    transform 1.2s ease;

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
    overflow: hidden;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
    cursor: pointer;

    &::before {
      content: "";
      position: absolute;
      top: -50%;
      left: -120%;
      width: 100%;
      height: 200%;
      background-color: $main;
      transform: rotate(30deg);
      transition: all 0.6s ease;
      z-index: -1;
    }

    .circle-content {
      font-size: 3rem;
      font-weight: 600;
      color: #555;

      p {
        margin: 0;
        line-height: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.4s ease;
        gap: 2px;
      }
    }

    &:hover {
      &::before {
        left: 0%;
      }
      .circle-content p {
        color: #fff;
      }
    }
  }

  .card-body-content {
    padding-top: calc(#{$circle-size} / 2 + 2rem);
    padding-left: 2rem;
    padding-right: 2rem;
    padding-bottom: 3rem;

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

.theme-lime .card-header-box {
  background-color: $main;
}
.theme-grey .card-header-box {
  background-color: $color-grey;
}

.skeleton-card {
  height: 400px;
  background: #f0f0f0;
  border-radius: 12px;
  animation: pulse 1.5s infinite;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 0.6;
  }
  50% {
    opacity: 1;
  }
}

@media (max-width: 768px) {
  .impact-card {
    margin-bottom: 0px !important;
  }
  .section-title {
    font-size: 1.8rem;
  }
  .circle-badge {
    width: 140px;
    height: 140px;
    .circle-content {
      font-size: 2.2rem;
    }
  }
  .card-body-content {
    padding-top: calc(140px / 2 + 1.5rem);
  }
}
</style>
