<template>
  <div class="contact-page-main">
    <PageHeader
      :title="isArabic ? pageData?.name : pageData?.englishName"
      :bg-image="apiBase + Header?.image1"
      :home-label="isArabic ? 'الرئيسية' : 'HOME'"
      :current-label="isArabic ? 'اتصل بنا' : 'CONTACT'"
    />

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

          <div
            class="col-12 text-center mt-5"
            v-if="useMenusSocial().value?.items?.length"
          >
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
// ... (Script remains exactly the same as your original)
const {
  public: { api, apiBase },
} = useRuntimeConfig();
const { locale } = useI18n();
const isArabic = computed(() => locale.value === "ar");

const { data: pageData } = await useGetSiteApi().GetAll(
  `${api.GetPagesDetail}/1`
);

const { data: Header } = await useGetSiteApi().GetAll(`${api.Blocks}/30`);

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
    ? pageData.value?.name
    : pageData.value?.englishName,
});
</script>

<style lang="scss" scoped>
// Remaining styles for the body of the page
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
