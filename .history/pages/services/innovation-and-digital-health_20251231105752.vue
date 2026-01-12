<template>
  <div class="innovation-page nav-margin-mobile">
    <PageHeader
      :title="
        locale === 'ar'
          ? 'الابتكار والصحة الرقمية'
          : 'Innovation & Digital Health'
      "
      :bg-image="'/images/innovation-bg.jpg'"
      :home-label="locale === 'ar' ? 'الرئيسية' : 'HOME'"
      :current-label="locale === 'ar' ? 'الابتكار' : 'Innovation'"
    />

    <div class="container py-5" v-if="pending">
      <div class="text-center py-5">
        <div class="spinner-border text-primary"></div>
      </div>
    </div>

    <div v-else-if="item" class="innovation-content">
      <section class="hero-feature-section">
        <div class="tech-grid-overlay"></div>

        <div class="container">
          <div class="row align-items-center justify-content-center">
            <div class="col-lg-5 text-center mb-5 mb-lg-0">
              <div class="digital-icon-frame">
                <div class="pulse-ring"></div>
                <div class="pulse-ring delay-1"></div>
                <NuxtImg
                  :src="apiBase + item.image1"
                  :alt="locale === 'ar' ? item.name : item.englishName"
                  class="innovation-icon"
                  format="webp"
                />
                <div class="particle p1"></div>
                <div class="particle p2"></div>
                <div class="particle p3"></div>
              </div>
            </div>

            <div class="col-lg-7">
              <div
                class="innovation-card shadow-lg"
                :class="locale === 'ar' ? 'text-end' : 'text-start'"
              >
                <div class="badge-tech mb-3">
                  <span v-if="locale === 'ar'">رؤية المستقبل</span>
                  <span v-else>Future Vision</span>
                </div>

                <h2 class="display-5 fw-bold mb-4 text-gradient">
                  {{ locale === "ar" ? item.name : item.englishName }}
                </h2>

                <div
                  class="content-text"
                  v-html="
                    locale === 'ar'
                      ? item.description1
                      : item.englishDescription1
                  "
                ></div>

                <div class="features-list mt-4">
                  <div class="feature-tag">#DigitalTransformation</div>
                  <div class="feature-tag">#HealthTech</div>
                  <div class="feature-tag">#MedicalInnovation</div>
                </div>

                <hr class="my-5 opacity-10" />

                <div
                  class="d-flex flex-wrap gap-3"
                  :class="
                    locale === 'ar'
                      ? 'justify-content-start'
                      : 'justify-content-start'
                  "
                >
                  <NuxtLink to="/contact" class="btn btn-innovation">
                    {{
                      locale === "ar"
                        ? "تواصل معنا للابتكار"
                        : "Partner with us"
                    }}
                  </NuxtLink>
                </div>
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

const { data: res, pending } = await useGetSiteApi().GetAll(
  `${api.Blocks}?categoryId=5`
);

// Get the first (and only) item
const item = computed(() => res.value?.items?.[0]);
</script>

<style lang="scss" scoped>
$main: #0077b6;
$dark-blue: #023e8a;
$cyan: #00b4d8;

.innovation-page {
  background: #ffffff;
  overflow-x: hidden;
}

.hero-feature-section {
  position: relative;
  padding: 100px 0;
  min-height: 70vh;
  display: flex;
  align-items: center;
}

.tech-grid-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: linear-gradient(rgba($main, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba($main, 0.03) 1px, transparent 1px);
  background-size: 40px 40px;
  z-index: 0;
}

/* --- Digital Icon Styling --- */
.digital-icon-frame {
  position: relative;
  display: inline-block;
  z-index: 2;

  .innovation-icon {
    width: 280px;
    height: 280px;
    object-fit: contain;
    filter: drop-shadow(0 0 20px rgba($cyan, 0.3));
    position: relative;
    z-index: 5;
    animation: float 6s ease-in-out infinite;
  }
}

.pulse-ring {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 300px;
  height: 300px;
  border: 2px solid $cyan;
  border-radius: 50%;
  opacity: 0;
  animation: pulse 4s cubic-bezier(0.21, 0.53, 0.56, 0.8) infinite;
  &.delay-1 {
    animation-delay: 2s;
  }
}

@keyframes pulse {
  0% {
    transform: translate(-50%, -50%) scale(0.5);
    opacity: 0.5;
  }
  100% {
    transform: translate(-50%, -50%) scale(1.5);
    opacity: 0;
  }
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-20px);
  }
}

/* --- Content Card --- */
.innovation-card {
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(15px);
  border: 1px solid rgba($main, 0.1);
  padding: 60px;
  border-radius: 40px;
  position: relative;
  z-index: 2;
}

.text-gradient {
  background: linear-gradient(45deg, $dark-blue, $cyan);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.badge-tech {
  display: inline-block;
  padding: 6px 16px;
  background: $medical-soft; // your light blue variable
  color: $main;
  border-radius: 50px;
  font-weight: 700;
  font-size: 0.85rem;
  letter-spacing: 1px;
  text-transform: uppercase;
  border: 1px solid rgba($main, 0.2);
}

.content-text {
  :deep(strong) {
    color: $main;
    font-size: 1.4rem;
    display: block;
    margin-bottom: 10px;
  }
  :deep(p) {
    font-size: 1.15rem;
    line-height: 1.9;
    color: #444;
  }
}

.features-list {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  .feature-tag {
    font-size: 0.8rem;
    color: $cyan;
    background: rgba($cyan, 0.05);
    padding: 4px 12px;
    border-radius: 6px;
    font-weight: 600;
  }
}

.btn-innovation {
  background: linear-gradient(45deg, $main, $cyan);
  color: white;
  padding: 15px 40px;
  border-radius: 50px;
  font-weight: 700;
  box-shadow: 0 10px 20px rgba($main, 0.2);
  transition: all 0.3s ease;
  border: none;
  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 15px 30px rgba($main, 0.4);
    color: white;
  }
}

/* Particles */
.particle {
  position: absolute;
  width: 8px;
  height: 8px;
  background: $cyan;
  border-radius: 50%;
  opacity: 0.5;
  &.p1 {
    top: 10%;
    left: 10%;
    animation: float 4s infinite;
  }
  &.p2 {
    bottom: 20%;
    right: 10%;
    animation: float 5s infinite reverse;
  }
  &.p3 {
    top: 50%;
    right: -20px;
    animation: float 3s infinite 1s;
  }
}

@media (max-width: 991px) {
  .innovation-card {
    padding: 30px;
  }
  .innovation-icon {
    width: 200px;
    height: 200px;
  }
}
</style>
