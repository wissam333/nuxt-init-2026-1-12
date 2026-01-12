<template>
  <div class="news-page nav-margin">
    <elementsLinks :links="links" />

    <div class="medical-gradient-bg">
      <PageHeader
        :title="locale === 'ar' ? 'آخر الأخبار' : 'Latest News'"
        :noImg="true"
        :home-label="locale === 'ar' ? 'الرئيسية' : 'HOME'"
        :current-label="locale === 'ar' ? 'الأخبار' : 'News'"
      />
    </div>

    <div class="container py-5">
      <div v-if="pending" class="text-center py-5">
        <ElementsSpinner />
      </div>

      <div v-else class="row g-4">
        <div
          v-for="newsItem in News?.items"
          :key="newsItem.id"
          class="col-md-6 col-lg-4"
        >
          <div class="news-card">
            <NuxtLink
              :to="`/media-center/news/${newsItem.id}`"
              class="image-wrapper"
            >
              <img
                :src="`${apiBase}${newsItem.image1}`"
                :alt="locale === 'ar' ? newsItem.name : newsItem.englishName"
                class="news-cover"
              />
              <div class="date-badge">
                <Icon name="mdi:calendar-blank" />
                {{ formatDate(newsItem.newDate || newsItem.date) }}
              </div>
              <div class="hover-overlay">
                <Icon name="mdi:eye-outline" class="view-icon" />
              </div>
            </NuxtLink>

            <div class="news-info">
              <h3 class="news-title">
                {{ locale === "ar" ? newsItem.name : newsItem.englishName }}
              </h3>

              <div
                class="news-excerpt mt-2"
                v-html="
                  truncateText(
                    locale === 'ar'
                      ? newsItem.description1
                      : newsItem.englishDescription1
                  )
                "
              ></div>

              <NuxtLink
                :to="`/media-center/news/${newsItem.id}`"
                class="read-more-btn mt-3"
              >
                {{ locale === "ar" ? "اقرأ المزيد" : "Read More" }}
                <Icon
                  :name="locale === 'ar' ? 'mdi:arrow-left' : 'mdi:arrow-right'"
                />
              </NuxtLink>

              <div
                v-if="newsItem.blockAttachements?.length"
                class="attachments-box mt-3 pt-3 border-top"
              >
                <p class="small-label">
                  {{ locale === "ar" ? "الملفات المرفقة" : "Attachments" }}:
                </p>
                <div class="d-flex flex-wrap gap-2">
                  <a
                    v-for="(file, fIdx) in newsItem.blockAttachements"
                    :key="fIdx"
                    :href="`${apiBase}${file.file}`"
                    target="_blank"
                    class="attachment-link"
                  >
                    <Icon name="mdi:file-document-outline" /> {{ file.name }}
                  </a>
                </div>
              </div>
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
  public: {
    apiBase,
    api: { Blocks },
  },
} = useRuntimeConfig();

// Fetch News Data (Category 1)
const { data: News, pending } = await useGetSiteApi().GetAll(
  `${Blocks}?categoryId=1`
);

const truncateText = (text) => {
  if (!text) return "";
  const cleanText = text.replace(/<\/?[^>]+(>|$)/g, ""); // Remove HTML tags
  return cleanText.length > 100
    ? cleanText.substring(0, 100) + "..."
    : cleanText;
};

const formatDate = (date) => {
  if (!date) return "";
  return new Date(date).toLocaleDateString(
    locale.value === "ar" ? "ar-EG" : "en-US",
    {
      day: "numeric",
      month: "short",
      year: "numeric",
    }
  );
};

const links = computed(() => [
  { text: locale.value === "ar" ? "الرئيسية" : "Home", to: "/" },
  { text: locale.value === "en" ? "News" : "الأخبار", to: null },
]);
</script>

<style lang="scss" scoped>
$main: #0077b6;
$dark: #1a202c;
$gray: #64748b;

.medical-gradient-bg {
  background: linear-gradient(135deg, $main 0%, #023e8a 100%);
  position: relative;
  overflow: hidden;
  &::before {
    content: "";
    position: absolute;
    inset: 0;
    opacity: 0.12;
    background-image: url("data:image/svg+xml,%3Csvg width='40' height='68' viewBox='0 0 40 68' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='20' cy='0' r='18' fill='%23fff'/%3E%3Ccircle cx='20' cy='68' r='18' fill='%23fff'/%3E%3Ccircle cx='0' cy='34' r='18' fill='%23fff'/%3E%3Ccircle cx='40' cy='34' r='18' fill='%23fff'/%3E%3C/svg%3E");
    background-size: 40px 68px;
  }
}

.news-card {
  background: #fff;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
  height: 100%;
  border: 1px solid #eee;
  display: flex;
  flex-direction: column;

  &:hover {
    transform: translateY(-10px);
    .hover-overlay {
      opacity: 1;
    }
    .news-cover {
      transform: scale(1.1);
    }
  }
}

.image-wrapper {
  position: relative;
  height: 220px;
  overflow: hidden;
  display: block;

  .news-cover {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s ease;
  }

  .date-badge {
    position: absolute;
    bottom: 15px;
    inset-inline-start: 15px;
    background: rgba($dark, 0.8);
    color: #fff;
    padding: 6px 14px;
    border-radius: 10px;
    font-size: 0.8rem;
    backdrop-filter: blur(4px);
    display: flex;
    align-items: center;
    gap: 6px;
    z-index: 2;
  }

  .hover-overlay {
    position: absolute;
    inset: 0;
    background: rgba($main, 0.4);
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.3s ease;
    .view-icon {
      font-size: 2.5rem;
      color: #fff;
    }
  }
}

.news-info {
  padding: 20px;
  flex-grow: 1;
  display: flex;
  flex-direction: column;

  .news-title {
    font-size: 1.2rem;
    font-weight: 700;
    color: $dark;
    line-height: 1.4;
    margin: 0;
  }

  .news-excerpt {
    font-size: 0.95rem;
    color: $gray;
    line-height: 1.6;
  }
}

.read-more-btn {
  color: $main;
  text-decoration: none;
  font-weight: 700;
  font-size: 0.9rem;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  margin-top: auto;
  &:hover {
    text-decoration: underline;
  }
}

.attachment-link {
  font-size: 0.8rem;
  color: $main;
  text-decoration: none;
  background: #f0f7ff;
  padding: 5px 10px;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  border: 1px solid rgba($main, 0.1);
  &:hover {
    background: $main;
    color: #fff;
  }
}

.small-label {
  font-size: 0.7rem;
  color: #999;
  text-transform: uppercase;
  font-weight: 800;
  margin-bottom: 8px;
}
</style>
