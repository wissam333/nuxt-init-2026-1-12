<template>
  <div class="news-detail-page nav-margin">
    <elementsLinks :links="links" />

    <div class="medical-gradient-bg">
      <div class="container py-5 text-center">
        <h1 class="text-white fw-bold mb-3">
          {{ locale === "ar" ? News?.name : News?.englishName }}
        </h1>
        <p class="text-white-50 date-header" v-if="News?.newsDate">
          <Icon name="mdi:calendar-month" class="me-1" />
          {{ formatDate(News?.newsDate) }}
        </p>
      </div>
    </div>

    <div class="container py-5 mt-n5">
      <div v-if="pending" class="text-center">
        <ElementsSpinner />
      </div>

      <div v-else>
        <template v-for="i in [1, 2, 3, 4]" :key="i">
          <div
            v-if="News?.[`description${i}`]"
            class="news-row row mb-5 align-items-center"
            :class="{ 'flex-row-reverse': i % 2 === 0 }"
          >
            <div
              class="col-lg-6 news-image-wrapper"
              :data-aos="
                locale === 'ar'
                  ? i % 2 === 0
                    ? 'fade-left'
                    : 'fade-right'
                  : i % 2 === 0
                  ? 'fade-right'
                  : 'fade-left'
              "
            >
              <div class="image-inner">
                <img
                  v-if="News?.[`image${i}`]"
                  :src="`${apiBase}${News?.[`image${i}`]}`"
                  :alt="News?.englishName"
                  class="featured-img"
                />
              </div>
            </div>

            <div
              class="col-lg-6"
              :data-aos="
                locale === 'ar'
                  ? i % 2 === 0
                    ? 'fade-right'
                    : 'fade-left'
                  : i % 2 === 0
                  ? 'fade-left'
                  : 'fade-right'
              "
            >
              <div class="glass-content-card">
                <div
                  class="content-html"
                  v-html="
                    locale === 'ar'
                      ? News?.[`description${i}`]
                      : News?.[`englishDescription${i}`]
                  "
                ></div>
              </div>
            </div>
          </div>
        </template>

        <div
          v-if="News?.blockPhotos?.length || News?.blockVideos?.length"
          class="media-section mt-5 pt-5 border-top"
        >
          <h2 class="section-title mb-4">
            <Icon name="mdi:folder-multiple-image" class="text-primary me-2" />
            {{ locale === "ar" ? "معرض الوسائط" : "Media Gallery" }}
          </h2>

          <div class="row g-4">
            <div class="col-lg-4" v-if="News?.blockPhotos?.length">
              <div class="gallery-trigger-card" @click="displaymain = true">
                <img
                  :src="`${apiBase}/${News?.blockPhotos[0].image}`"
                  class="cover-thumb"
                />
                <div class="overlay">
                  <Icon name="mdi:camera-plus" />
                  <span
                    >{{ News?.blockPhotos.length }}
                    {{ locale === "ar" ? "صور" : "Photos" }}</span
                  >
                </div>
              </div>

              <Galleria
                v-model:visible="displaymain"
                :value="News?.blockPhotos"
                :responsiveOptions="responsiveOptions"
                :circular="true"
                :fullScreen="true"
                :showItemNavigators="true"
              >
                <template #item="slotProps">
                  <img
                    :src="`${apiBase}/${slotProps.item.image}`"
                    class="galleria-img"
                  />
                </template>
                <template #thumbnail="slotProps">
                  <img
                    :src="`${apiBase}/${slotProps.item.image}`"
                    class="galleria-thumb"
                  />
                </template>
              </Galleria>
            </div>

            <div class="col-lg-8" v-if="News?.blockVideos?.length">
              <div class="row g-3">
                <div
                  v-for="video in News?.blockVideos"
                  :key="video.id"
                  class="col-md-6"
                >
                  <div class="video-container">
                    <iframe
                      :src="`https://www.youtube.com/embed/${video?.url}`"
                      frameborder="0"
                      allowfullscreen
                    ></iframe>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div v-if="News?.blockAttachements?.length" class="mt-5">
          <h4 class="mb-3 text-secondary">
            {{ locale === "ar" ? "الملفات المرفقة" : "Downloadable Resources" }}
          </h4>
          <div class="d-flex flex-wrap gap-3">
            <a
              v-for="file in News.blockAttachements"
              :key="file.id"
              :href="`${apiBase}/${file.file}`"
              target="_blank"
              class="modern-attachment-btn"
            >
              <Icon name="mdi:file-pdf-box" class="fs-4" />
              {{ file.name }}
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const { locale } = useI18n();
const {
  public: {
    apiBase,
    api: { Blocks },
  },
} = useRuntimeConfig();
const route = useRoute();
const displaymain = ref(false);

const { data: News, pending } = await useGetSiteApi().GetAll(
  `${Blocks}/${route.params.id}`
);

const formatDate = (dateStr) => {
  if (!dateStr) return "";
  return new Date(dateStr).toLocaleDateString(
    locale.value === "ar" ? "ar-EG" : "en-US",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );
};

const responsiveOptions = ref([
  { breakpoint: "1024px", numVisible: 5 },
  { breakpoint: "768px", numVisible: 3 },
]);

const links = computed(() => [
  { text: locale.value === "ar" ? "الرئيسية" : "Home", to: "/" },
  {
    text: locale.value === "en" ? "News" : "الأخبار",
    to: "/media-center/news",
  },
  {
    text: locale.value === "ar" ? News.value?.name : News.value?.englishName,
    to: null,
  },
]);
</script>

<style lang="scss" scoped>
$main: #0077b6;
$bg-light: #f8fafc;

.news-detail-page {
  background-color: $bg-light;
  min-height: 100vh;
}

/* Beehive Header */
.medical-gradient-bg {
  background: linear-gradient(135deg, $main 0%, #023e8a 100%);
  position: relative;
  padding: 60px 0 100px;
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    opacity: 0.1;
    background-image: url("data:image/svg+xml,%3Csvg width='40' height='68' viewBox='0 0 40 68' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='20' cy='0' r='18' fill='%23fff'/%3E%3Ccircle cx='20' cy='68' r='18' fill='%23fff'/%3E%3Ccircle cx='0' cy='34' r='18' fill='%23fff'/%3E%3Ccircle cx='40' cy='34' r='18' fill='%23fff'/%3E%3C/svg%3E");
    background-size: 40px 68px;
  }
}

/* Overlapping Content Style */
.news-row {
  .news-image-wrapper {
    z-index: 1;
    .image-inner {
      border-radius: 30px;
      overflow: hidden;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
      background: #fff;
      padding: 10px;
      .featured-img {
        width: 100%;
        height: auto;
        border-radius: 20px;
        transition: transform 0.5s ease;
        &:hover {
          transform: scale(1.02);
        }
      }
    }
  }

  .glass-content-card {
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(10px);
    padding: 40px;
    border-radius: 30px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.3);
    margin-inline-start: -60px; // The Overlap
    z-index: 2;
    position: relative;

    @media (max-width: 991px) {
      margin-inline-start: 0;
      margin-top: -40px;
      padding: 30px 20px;
    }

    &::before {
      content: "";
      position: absolute;
      top: 40px;
      inset-inline-start: 0;
      width: 4px;
      height: 40px;
      background: $main;
      border-radius: 0 4px 4px 0;
    }
  }
}

.content-html {
  :deep(p) {
    line-height: 1.8;
    color: #475569;
    font-size: 1.1rem;
  }
  :deep(strong) {
    color: $main;
  }
}

/* Gallery Trigger */
.gallery-trigger-card {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  cursor: pointer;
  height: 250px;
  .cover-thumb {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .overlay {
    position: absolute;
    inset: 0;
    background: rgba($main, 0.8);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    color: #fff;
    opacity: 0.9;
    transition: 0.3s;
    font-size: 1.5rem;
    &:hover {
      opacity: 1;
    }
    span {
      font-size: 1rem;
      margin-top: 10px;
      font-weight: bold;
    }
  }
}

/* Video Wrapper */
.video-container {
  border-radius: 20px;
  overflow: hidden;
  aspect-ratio: 16/9;
  iframe {
    width: 100%;
    height: 100%;
  }
}

/* Modern Attachment Button */
.modern-attachment-btn {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 24px;
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  color: $main;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
  &:hover {
    background: $main;
    color: #fff;
    transform: translateY(-3px);
  }
}

.galleria-img {
  width: 100%;
  max-height: 80vh;
  object-fit: contain;
}
.galleria-thumb {
  width: 100px;
  height: 100px;
  object-fit: cover;
}
</style>
