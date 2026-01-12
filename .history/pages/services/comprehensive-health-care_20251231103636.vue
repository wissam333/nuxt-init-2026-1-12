<template>
  <div class="services-page nav-margin-mobile">
    <PageHeader
      :title="locale === 'ar' ? 'خدماتنا' : 'Our Services'"
      :bg-image="'/images/services-banner.jpg'"
      :home-label="locale === 'ar' ? 'الرئيسية' : 'HOME'"
      :current-label="locale === 'ar' ? 'الخدمات' : 'Services'"
    />

    <section class="services-grid-section">
      <div class="container">
        <div class="section-intro text-center mb-5">
          <h2 class="medical-title">
            {{
              locale === "ar"
                ? "حلول رعاية صحية متكاملة"
                : "Comprehensive Healthcare Solutions"
            }}
          </h2>
          <p class="text-muted mx-auto" style="max-width: 700px">
            {{
              locale === "ar"
                ? "نحن نقدم مجموعة واسعة من الخدمات الطبية المصممة لتلبية احتياجات المرضى والمؤسسات الصحية عبر القارة."
                : "We provide a wide range of medical services designed to meet the needs of patients and healthcare institutions across the continent."
            }}
          </p>
        </div>

        <div v-if="pending" class="text-center py-5">
          <div class="spinner-border text-primary"></div>
        </div>

        <div v-else class="row g-4">
          <div
            v-for="service in services?.items"
            :key="service.id"
            class="col-lg-6"
          >
            <div class="service-horizontal-card">
              <div class="service-image-box">
                <NuxtImg
                  :src="apiBase + service.image1"
                  :alt="locale === 'ar' ? service.name : service.englishName"
                  loading="lazy"
                  format="webp"
                />
                <div class="service-number">0{{ service.id - 1 }}</div>
              </div>

              <div class="service-details">
                <h3 class="service-name">
                  {{ locale === "ar" ? service.name : service.englishName }}
                </h3>

                <div
                  v-if="
                    locale === 'ar'
                      ? service.description1
                      : service.englishDescription1
                  "
                  class="service-desc"
                  v-html="
                    locale === 'ar'
                      ? service.description1
                      : service.englishDescription1
                  "
                ></div>

                <div v-else class="service-desc-placeholder">
                  {{
                    locale === "ar"
                      ? "رعاية طبية احترافية وموثوقة."
                      : "Professional and reliable medical care."
                  }}
                </div>

                <NuxtLink :to="`/services/${service.id}`" class="service-link">
                  {{ locale === "ar" ? "اقرأ المزيد" : "Read More" }}
                  <span class="icon-arrow">→</span>
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const {
  public: { apiBase, api },
} = useRuntimeConfig();
const { locale } = useI18n();

// Fetching Services Category (ID 2 based on your JSON)
const { data: services, pending } = await useGetSiteApi().GetAll(
  `${api.Blocks}?categoryId=2`
);

useSeoMeta({
  title: computed(() =>
    locale.value === "ar" ? "خدماتنا - بان أفريكا" : "Our Services - Pan Africa"
  ),
});
</script>

<style lang="scss" scoped>
$medical-blue: #0077b6;
$medical-light: #f8fbff;
$text-dark: #2d3436;

.services-grid-section {
  padding: 80px 0;
  background-color: #fff;
}

.medical-title {
  color: $medical-blue;
  font-weight: 800;
  margin-bottom: 1rem;
}

/* --- Service Card Styling --- */
.service-horizontal-card {
  display: flex;
  background: #fff;
  border-radius: 20px;
  overflow: hidden;
  height: 100%;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
  border: 1px solid #f0f0f0;
  transition: all 0.4s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 40px rgba(0, 119, 182, 0.12);
    border-color: $medical-blue;

    .service-image-box img {
      transform: scale(1.1);
    }

    .icon-arrow {
      transform: translateX(5px);
    }
  }

  @media (max-width: 576px) {
    flex-direction: column;
  }
}

.service-image-box {
  flex: 0 0 40%;
  position: relative;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s ease;
  }

  .service-number {
    position: absolute;
    top: 15px;
    inset-inline-start: 15px;
    background: rgba($medical-blue, 0.9);
    color: #fff;
    width: 35px;
    height: 35px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 0.8rem;
    font-weight: bold;
    backdrop-filter: blur(4px);
  }
}

.service-details {
  flex: 1;
  padding: 30px;
  display: flex;
  flex-direction: column;
  justify-content: center;

  .service-name {
    font-size: 1.4rem;
    font-weight: 700;
    color: $text-dark;
    margin-bottom: 15px;
  }

  .service-desc,
  .service-desc-placeholder {
    font-size: 0.95rem;
    color: #636e72;
    line-height: 1.6;
    margin-bottom: 20px;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .service-link {
    text-decoration: none;
    color: $medical-blue;
    font-weight: 700;
    font-size: 0.9rem;
    display: flex;
    align-items: center;
    gap: 8px;
    transition: all 0.3s ease;

    .icon-arrow {
      transition: transform 0.3s ease;
    }
  }
}

/* RTL Adjustments */
[dir="rtl"] {
  .service-link .icon-arrow {
    transform: scaleX(-1);
  }
  .service-horizontal-card:hover .icon-arrow {
    transform: scaleX(-1) translateX(5px);
  }
}
</style>
