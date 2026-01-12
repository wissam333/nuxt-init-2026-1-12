<template>
  <div class="services-page nav-margin-mobile">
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
        <div class="container">
          <div
            class="row align-items-center g-5"
            :class="{ 'flex-row-reverse': index % 2 !== 0 }"
          >
            <div class="col-lg-6">
              <div class="service-image-container">
                <NuxtImg
                  :src="apiBase + service.image1"
                  :alt="locale === 'ar' ? service.name : service.englishName"
                  class="service-main-img"
                  format="webp"
                  loading="lazy"
                />
                <div class="image-accent"></div>
              </div>
            </div>

            <div class="col-lg-6">
              <div class="service-text-box">
                <span class="service-index">0{{ index + 1 }}</span>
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

                <NuxtLink to="/contact" class="btn btn-medical mt-4">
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
</script>

<style lang="scss" scoped>
$medical-blue: #0077b6;
$medical-dark: #023e8a;
$medical-light: #f0f9ff;

// Smooth Scrolling for the Anchors
html {
  scroll-behavior: smooth;
}

.services-nav {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  z-index: 100;
  top: 70px; // Adjust based on your main Navbar height

  .nav-link-pill {
    padding: 8px 18px;
    border-radius: 50px;
    background: $medical-light;
    color: $medical-blue;
    text-decoration: none;
    font-size: 0.9rem;
    font-weight: 600;
    transition: all 0.3s ease;
    border: 1px solid transparent;

    &:hover {
      background: $medical-blue;
      color: white;
    }
  }
}

.service-block {
  padding: 100px 0;
  overflow: hidden;

  &.bg-light-medical {
    background-color: #fafcfd;
  }
}

.service-image-container {
  position: relative;
  z-index: 1;

  .service-main-img {
    width: 100%;
    height: 450px;
    object-fit: cover;
    border-radius: 30px;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  }

  .image-accent {
    position: absolute;
    width: 100%;
    height: 100%;
    border: 2px solid $medical-blue;
    top: 20px;
    inset-inline-start: 20px;
    border-radius: 30px;
    z-index: -1;
    opacity: 0.2;
  }
}

.service-text-box {
  .service-index {
    font-size: 3rem;
    font-weight: 900;
    color: $medical-blue;
    opacity: 0.1;
    display: block;
    line-height: 1;
  }

  .service-title {
    color: $medical-dark;
    font-weight: 800;
    font-size: 2.2rem;
    margin-top: -20px;
  }

  .title-bar {
    width: 60px;
    height: 4px;
    background: $medical-blue;
    margin: 15px 0 25px;
    border-radius: 2px;
  }

  .service-body {
    :deep(p) {
      font-size: 1.1rem;
      color: #555;
      line-height: 1.8;
    }
  }

  .placeholder-text {
    font-style: italic;
    opacity: 0.8;
  }
}

.btn-medical {
  background: $medical-blue;
  color: white;
  padding: 12px 30px;
  border-radius: 10px;
  font-weight: 600;
  transition: all 0.3s ease;

  &:hover {
    background: $medical-dark;
    transform: translateY(-2px);
    color: white;
  }
}

// Mobile Adjustments
@media (max-width: 991px) {
  .service-block {
    padding: 60px 0;
  }
  .service-image-container .service-main-img {
    height: 300px;
  }
  .service-text-box .service-title {
    font-size: 1.8rem;
  }
}
</style>
