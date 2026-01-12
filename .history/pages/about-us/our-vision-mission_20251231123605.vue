<template>
  <div class="mission-vision-page nav-margin-mobile">
    <PageHeader
      :title="locale === 'ar' ? 'رؤيتنا و رسالتنا' : 'Our Vision And Mission'"
      :bg-image="apiBase + Header?.image1"
      :home-label="locale === 'ar' ? 'الرئيسية' : 'HOME'"
      :current-label="
        locale === 'ar' ? 'رؤيتنا و رسالتنا' : 'Our Vision And Mission'
      "
    />

    <div class="content-wrapper">
      <div class="container">
        <div v-if="pending" class="loading-state text-center py-5">
          <div class="spinner-border text-primary" role="status">
            <span class="visually-hidden">Loading...</span>
          </div>
        </div>

        <div v-else class="mv-grid">
          <div class="mv-card vision-card" v-if="Vision">
            <div class="card-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                <circle cx="12" cy="12" r="3"></circle>
              </svg>
            </div>
            <div class="card-text">
              <h2 class="card-title">
                {{ locale === "ar" ? Vision.name : Vision.englishName }}
              </h2>
              <div
                class="card-desc"
                v-html="
                  locale === 'ar'
                    ? Vision.description1
                    : Vision.englishDescription1
                "
              ></div>
            </div>
            <div class="card-bg-number">01</div>
          </div>

          <div class="mv-card mission-card" v-if="Mission">
            <div class="card-icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="22" y1="12" x2="18" y2="12"></line>
                <line x1="6" y1="12" x2="2" y2="12"></line>
                <line x1="12" y1="6" x2="12" y2="2"></line>
                <line x1="12" y1="22" x2="12" y2="18"></line>
              </svg>
            </div>
            <div class="card-text">
              <h2 class="card-title">
                {{ locale === "ar" ? Mission.name : Mission.englishName }}
              </h2>
              <div
                class="card-desc"
                v-html="
                  locale === 'ar'
                    ? Mission.description1
                    : Mission.englishDescription1
                "
              ></div>
            </div>
            <div class="card-bg-number">02</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const {
  public: { api },
} = useRuntimeConfig();
const { locale } = useI18n();

// 1. Fetch Data in Parallel
// We use Promise.all to ensure both requests fire at the same time
const { data: Vision, pending: p1 } = await useGetSiteApi().GetAll(
  `${api.Blocks}/7`
);
const { data: Mission, pending: p2 } = await useGetSiteApi().GetAll(
  `${api.Blocks}/8`
);

const { data: Header } = await useGetSiteApi().GetAll(`${api.Blocks}/31`);

// Combined pending state
const pending = computed(() => p1.value || p2.value);

// 2. SEO Meta
useSeoMeta({
  title: computed(() =>
    locale.value === "ar" ? "الرؤية والرسالة" : "Mission & Vision"
  ),
  description: computed(() =>
    locale.value === "ar"
      ? Vision.value?.description1
      : Vision.value?.englishDescription1
  ),
});
</script>

<style lang="scss" scoped>
// Variables
$text-color: #555;

.mission-vision-page {
  background: #fff;
}

.content-wrapper {
  padding: 80px 0;
  // Subtle decorative background
  background-image: radial-gradient(#e0fae5 2px, transparent 2px);
  background-size: 40px 40px;
}

.mv-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;

  @media (max-width: 991px) {
    grid-template-columns: 1fr;
  }
}

.mv-card {
  position: relative;
  background: #fff;
  padding: 50px 40px;
  border-radius: 20px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
  border: 1px solid rgba(0, 0, 0, 0.04);
  overflow: hidden;
  transition: all 0.4s ease;
  display: flex;
  flex-direction: column;
  align-items: flex-start;

  // RTL Fixes
  :deep([dir="rtl"]) & {
    align-items: flex-start;
    text-align: right;
  }

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 40px rgba(0, 119, 182, 0.15);
    border-color: $main;

    .card-icon {
      background: $main;
      color: #fff;
      transform: rotateY(180deg);
    }

    .card-bg-number {
      opacity: 0.1;
      transform: scale(1.2);
      color: $main;
    }
  }
}

.card-icon {
  width: 70px;
  height: 70px;
  background: #caf8cdd6;
  color: $main;
  border-radius: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 30px;
  transition: all 0.5s ease;

  svg {
    width: 35px;
    height: 35px;
  }
}

.card-title {
  color: $main;
  font-weight: 700;
  margin-bottom: 20px;
  position: relative;
  display: inline-block;
}

.card-desc {
  :deep(p) {
    font-size: 1.1rem;
    line-height: 1.8;
    color: $text-color;
    margin-bottom: 0;
  }
}

// Big watermark number in background (01, 02)
.card-bg-number {
  position: absolute;
  top: 10px;
  inset-inline-end: 20px; // Left in RTL, Right in LTR
  font-size: 6rem;
  font-weight: 900;
  color: #000;
  opacity: 0.03;
  transition: all 0.4s ease;
  z-index: 0;
  pointer-events: none;
}
</style>
