<template>
  <div class="contact-page-main">
    <header class="page-header text-center" data-aos="fade-down">
      <div class="container">
        <h1 class="display-4 fw-bold">
          {{ isArabic ? pageData?.name : pageData?.englishName }}
        </h1>
        <p class="lead text-muted">
          {{ isArabic ? pageData?.captionArabic : pageData?.captionEnglish }}
        </p>
      </div>
    </header>

    <ContactSection v-if="pageData" :page-data="pageData" />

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

          <div class="col-12 text-center mt-5" v-if="socialLinks.length">
            <div class="social-row">
              <a
                v-for="social in socialLinks"
                :key="social.id"
                :href="social.url"
                target="_blank"
                class="social-btn-lg"
                data-aos="zoom-in"
              >
                <Icon :name="`mdi:${social.englishName.toLowerCase()}`" />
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
import ContactSection from "~/components/ContactSection.vue";

const {
  public: { api },
} = useRuntimeConfig();
const { locale } = useI18n();
const isArabic = computed(() => locale.value === "ar");

// 1. Fetch Page Data (ID 3)
const { data: pageData } = await useGetSiteApi().GetAll(
  `${api.GetPagesDetail}/3`
);

// 2. Fetch Socials
const { data: socialData } = useMenusSocial(); // Assuming this composable exists based on your prompt
const socialLinks = computed(() => socialData.value?.items || []);

// 3. Parse Description for Info Icons
// The API returns HTML in description1 like: <p>Nervagroup.com</p><p>04 36...</p>
const parsedInfo = computed(() => {
  if (!pageData.value) return {};
  const rawHtml = isArabic.value
    ? pageData.value.description1
    : pageData.value.englishDescription1;
  if (!rawHtml) return {};

  // Simple regex to grab p tag content
  const matches = [...rawHtml.matchAll(/<p[^>]*>(.*?)<\/p>/g)].map((m) => m[1]);

  // Mapping based on index (Risky but matches your prompt logic)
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
$lime: #c1d82f;

.page-header {
  padding-top: 120px;
  padding-bottom: 40px;
  background: #fff;

  h1 {
    color: #333;
  }
}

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
      color: $lime;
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
    border: 2px solid $lime;
    border-radius: 50%;
    color: $lime;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    transition: all 0.3s;

    &:hover {
      background: $lime;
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
