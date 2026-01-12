<template>
  <div class="contact-page-main">
    <header class="page-header">
      <div 
        class="bg-image" 
        :style="{ backgroundImage: `url(${pageData?.image || '/path-to-default-image.jpg'})` }"
      ></div>
      
      <div class="overlay"></div>

      <div class="container h-100 position-relative d-flex align-items-center">
        <h1 class="display-3 fw-bold text-white mb-0" data-aos="fade-right">
          {{ isArabic ? pageData?.name : pageData?.englishName }}
        </h1>
      </div>

      <div class="breadcrumb-tab" data-aos="fade-up">
        <div class="container">
          <div class="tab-content">
            <div class="icon-box">
              <Icon name="mdi:home-outline" />
            </div>
            <div class="links text-uppercase">
              <NuxtLink to="/" class="text-dark text-decoration-none">
                {{ isArabic ? 'الرئيسية' : 'HOME' }}
              </NuxtLink> 
              <span class="mx-2">/</span>
              <span class="current fw-bold">
                {{ isArabic ? 'اتصل بنا' : 'CONTACT' }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>

    <Home-Contact v-if="pageData" :page-data="pageData" />

    <section class="info-section py-5">
      <div class="container">
        <div class="row justify-content-center">
          <div class="col-md-8 text-center" data-aos="fade-up">
            <div class="info-box-styled">
              <h3 class="mb-4">
                {{ isArabic ? "بيانات الاتصال" : "Contact Details" }}
              </h3>

              <div class="d-flex flex-wrap justify-content-center gap-4">
                <div v-if="parsedInfo.website" class="info-item">
                  <div class="icon-circle"><Icon name="mdi:web" /></div>
                  <span>{{ parsedInfo.website }}</span>
                </div>
                <div v-if="parsedInfo.phone" class="info-item">
                  <div class="icon-circle"><Icon name="mdi:phone" /></div>
                  <span dir="ltr">{{ parsedInfo.phone }}</span>
                </div>
                <div v-if="parsedInfo.poBox" class="info-item">
                  <div class="icon-circle"><Icon name="mdi:mailbox" /></div>
                  <span>{{ parsedInfo.poBox }}</span>
                </div>
              </div>
            </div>
          </div>

          <div class="col-12 text-center mt-5" v-if="useMenusSocial().value?.items.length">
            <div class="social-row">
              <a
                v-for="social in useMenusSocial().value?.items"
                :key="social.id"
                :href="social.url"
                target="_blank"
                class="social-btn-lg"
                data-aos="zoom-in"
              >
                <Icon :name="`ri:${social.englishName.toLowerCase()}-fill`" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="map-section" v-if="pageData?.geoLocation">
      <iframe
        :src="pageData.geoLocation"
        width="100%"
        height="450"
        style="border: 0"
        allowfullscreen=""
        loading="lazy"
        class="grayscale-map"
      ></iframe>
    </section>
  </div>
</template>

<script setup>
const {
  public: { api },
} = useRuntimeConfig();
const { locale } = useI18n();
const isArabic = computed(() => locale.value === "ar");

const { data: pageData } = await useGetSiteApi().GetAll(
  `${api.GetPagesDetail}/1`
);

const parsedInfo = computed(() => {
  if (!pageData.value) return {};
  const rawHtml = isArabic.value
    ? pageData.value.description1
    : pageData.value.englishDescription1;
  if (!rawHtml) return {};

  const matches = [...rawHtml.matchAll(/<p[^>]*>(.*?)<\/p>/g)].map((m) => m[1]);

  return {
    website: matches[0],
    phone: matches[1],
    poBox: matches[2],
    extra: matches[3],
  };
});

useSeoMeta({
  title: isArabic.value ? pageData.value?.name : pageData.value?.englishName,
  description: isArabic.value
    ? pageData.value?.captionArabic
    : pageData.value?.captionEnglish,
});
</script>

<style lang="scss" scoped>
// --- Header Styling Updated ---
.page-header {
  position: relative;
  height: 400px; // Adjust height as needed
  overflow: hidden;
  margin-bottom: 0;
  display: flex;
  align-items: center;

  // Background Image
  .bg-image {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-size: cover;
    background-position: center top; // Focus on face if person is in image
    z-index: 1;
  }

  // Dark Overlay
  .overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0) 100%);
    z-index: 2;
  }

  // Content (Title)
  .container {
    z-index: 3;
    position: relative;
  }

  // Breadcrumb Tab
  .breadcrumb-tab {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    z-index: 4;

    .tab-content {
      display: inline-flex;
      align-items: center;
      background: white;
      padding: 15px 30px 15px 20px;
      border-top-right-radius: 20px; // Creates the tab shape
      box-shadow: 0 -5px 15px rgba(0,0,0,0.1);
      gap: 15px;

      // RTL support for Arabic
      [dir="rtl"] & {
        border-top-right-radius: 0;
        border-top-left-radius: 20px;
      }

      .icon-box {
        background: #17a2b8; // Cyan/Teal color from image
        color: white;
        width: 32px;
        height: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 6px;
        font-size: 1.2rem;
      }

      .links {
        font-size: 0.9rem;
        font-weight: 600;
        letter-spacing: 1px;
        color: #333;

        .current {
          color: #333; // Dark text
        }
      }
    }
  }
}

// --- Existing Info Section Styling ---
.info-section {
  background: white;
}

.info-box-styled {
  background: #f8f9fa;
  padding: 40px;
  border-radius: 15px;
  border: 1px solid #eee;

  .info-item {
    display: flex;
    align-items: center;
    gap: 10px;
    background: white;
    padding: 10px 20px;
    border-radius: 50px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.05);
    transition: transform 0.3s;

    &:hover {
      transform: translateY(-3px);
    }

    .icon-circle {
      color: $main;
      font-size: 1.2rem;
    }

    span {
      font-weight: 500;
      color: #555;
    }
  }
}

.social-row {
  display: flex;
  gap: 15px;
  justify-content: center;

  .social-btn-lg {
    width: 50px;
    height: 50px;
    background: white;
    border: 2px solid $main;
    border-radius: 50%;
    color: $main;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    transition: all 0.3s;

    &:hover {
      background: $main;
      color: white;
      transform: scale(1.1);
    }
  }
}

.grayscale-map {
  filter: grayscale(100%);
  transition: filter 0.3s;
  &:hover {
    filter: grayscale(0%);
  }
}
</style>