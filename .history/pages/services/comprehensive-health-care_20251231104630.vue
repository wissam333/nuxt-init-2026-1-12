<template>
  <div class="services-page nav-margin-mobile">
    <PageHeader
      :title="$i18n.locale === 'ar' ? 'خدماتنا' : 'Our Services'"
      :bg-image="'/images/services-banner.jpg'"
      :home-label="$i18n.locale === 'ar' ? 'الرئيسية' : 'HOME'"
      :current-label="$i18n.locale === 'ar' ? 'الخدمات' : 'Services'"
    />

    <nav class="services-nav shadow-sm sticky-top" v-if="!pending">
      <div class="container d-flex justify-content-center flex-wrap gap-3 py-3">
        <a
          v-for="service in services?.items"
          :key="'nav-' + service.id"
          :href="'#service-' + service.id"
          class="nav-link-pill"
        >
          {{ $i18n.locale === "ar" ? service.name : service.englishName }}
        </a>
      </div>
    </nav>

    <div class="container py-5" v-if="pending">
      <div class="text-center py-5">
        <div class="spinner-border text-primary"></div>
      </div>
    </div>

    <div v-else class="services-content-wrapper">
      <section
        v-for="(service, index) in services?.items"
        :key="service.id"
        :id="'service-' + service.id"
        class="service-block"
        :class="{ 'bg-light-medical': index % 2 !== 0 }"
      >
        <div
          class="decor-dots"
          :class="index % 2 === 0 ? 'pos-right' : 'pos-left'"
        ></div>

        <div class="container">
          <div
            class="row align-items-center g-5"
            :class="{ 'flex-row-reverse': index % 2 !== 0 }"
          >
            <div class="col-lg-5 text-center">
              <div class="icon-wrapper" :class="'color-' + (index % 3)">
                <div class="floating-bg"></div>
                <NuxtImg
                  :src="apiBase + service.image1"
                  :alt="
                    $i18n.locale === 'ar' ? service.name : service.englishName
                  "
                  class="service-icon"
                  format="webp"
                  loading="lazy"
                />
                <div class="orbit-ring"></div>
              </div>
            </div>

            <div class="col-lg-7">
              <div
                class="service-text-box"
                :class="$i18n.locale === 'ar' ? 'text-end' : 'text-start'"
              >
                <div
                  class="d-flex align-items-center gap-3 mb-2"
                  :class="$i18n.locale === 'ar' ? 'flex-row-reverse' : ''"
                >
                  <span class="service-index">0{{ index + 1 }}</span>
                  <div class="index-line"></div>
                </div>

                <h2 class="service-title">
                  {{
                    $i18n.locale === "ar" ? service.name : service.englishName
                  }}
                </h2>

                <div
                  v-if="
                    $i18n.locale === 'ar'
                      ? service.description1
                      : service.englishDescription1
                  "
                  class="service-body"
                  v-html="
                    $i18n.locale === 'ar'
                      ? service.description1
                      : service.englishDescription1
                  "
                ></div>
                <div v-else class="service-body placeholder-text">
                  <p>
                    {{
                      $i18n.locale === "ar"
                        ? "نحن ملتزمون بتقديم أعلى معايير الجودة في هذا المجال، مع التركيز على الابتكار ورضا العملاء."
                        : "We are committed to delivering the highest standards of quality in this field, focusing on innovation and customer satisfaction."
                    }}
                  </p>
                </div>

                <NuxtLink to="/contact" class="btn btn-medical-outline mt-4">
                  <span>{{
                    $i18n.locale === "ar" ? "طلب الخدمة" : "Request Service"
                  }}</span>
                  <i class="bi bi-arrow-right-short"></i>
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
</script>
<style lang="scss" scoped>
$medical-blue: #0077b6;
$medical-soft: #e0f2fe;
$main: #0077b6; // Adjust to your theme color variable

.service-block {
  padding: 120px 0;
  position: relative;
  overflow: hidden;

  &.bg-light-medical {
    background-color: #f8fbff;
  }
}

/* --- ICON STYLING --- */
.icon-wrapper {
  position: relative;
  display: inline-block;
  padding: 40px;

  .service-icon {
    width: 180px; /* Smaller, icon-sized */
    height: 180px;
    object-fit: contain;
    position: relative;
    z-index: 2;
    filter: drop-shadow(0 10px 15px rgba(0, 0, 0, 0.1));
    transition: transform 0.5s ease;
  }

  .floating-bg {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 250px;
    height: 250px;
    background: radial-gradient(
      circle,
      $medical-soft 0%,
      rgba(255, 255, 255, 0) 70%
    );
    border-radius: 50%;
    z-index: 1;
  }

  .orbit-ring {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 300px;
    height: 300px;
    border: 1px dashed rgba($main, 0.2);
    border-radius: 50%;
    animation: rotateOrbit 20s linear infinite;
  }

  &:hover {
    .service-icon {
      transform: scale(1.1) translateY(-10px);
    }
    .orbit-ring {
      border-color: rgba($main, 0.5);
    }
  }
}

@keyframes rotateOrbit {
  from {
    transform: translate(-50%, -50%) rotate(0deg);
  }
  to {
    transform: translate(-50%, -50%) rotate(360deg);
  }
}

/* --- TEXT & DECORATION --- */
.service-text-box {
  .service-index {
    font-size: 1.2rem;
    font-weight: 800;
    color: $main;
    background: $medical-soft;
    width: 45px;
    height: 45px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 12px;
  }

  .index-line {
    height: 2px;
    width: 50px;
    background: $main;
    opacity: 0.3;
  }

  .service-title {
    font-size: 2.5rem;
    font-weight: 800;
    color: #1a365d;
    margin-bottom: 20px;
  }

  .service-body {
    :deep(p) {
      font-size: 1.15rem;
      color: #4a5568;
      line-height: 1.8;
    }
  }
}

.btn-medical-outline {
  border: 2px solid $main;
  color: $main;
  padding: 10px 25px;
  border-radius: 50px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  gap: 10px;
  transition: all 0.3s ease;
  text-decoration: none;

  &:hover {
    background: $main;
    color: white;
    transform: translateX(5px);
  }
}

/* --- DECORATIVE ELEMENTS --- */
.decor-dots {
  position: absolute;
  width: 200px;
  height: 200px;
  background-image: radial-gradient(circle, #cbd5e0 1px, transparent 1px);
  background-size: 20px 20px;
  opacity: 0.3;
  z-index: 0;

  &.pos-right {
    right: -50px;
    top: 10%;
  }
  &.pos-left {
    left: -50px;
    bottom: 10%;
  }
}

// Responsive
@media (max-width: 991px) {
  .service-block {
    padding: 60px 0;
  }
  .icon-wrapper .service-icon {
    width: 120px;
    height: 120px;
  }
  .icon-wrapper .floating-bg {
    width: 180px;
    height: 180px;
  }
  .icon-wrapper .orbit-ring {
    width: 220px;
    height: 220px;
  }
  .service-text-box .service-title {
    font-size: 1.8rem;
  }
}
</style>
