<template>
  <div class="news nav-margin bg-black">
    <!-- links -->
    <elementsLinks :links="links" />

    <!-- Hero Title with Gold Gradient -->
    <div class="title-container">
      <h1 class="text-center page-title mb-5">
        <span>
          <NuxtImg
            width="40"
            format="webp"
            preload
            src="/logo/logo.png"
            alt="Logo"
          />
          {{ $i18n.locale == "en" ? "News" : "الأخبار" }}
        </span>
      </h1>
    </div>

    <div class="news-wrapper container mb-15">
      <div class="row mb-5">
        <div v-if="loadingNews" class="text-center text-white">
          <ElementsSpinner></ElementsSpinner>
        </div>
        <nuxt-link
          v-else
          :to="`/media-center/news/${newsItem?.id?.toString()}`"
          v-for="newsItem in News?.items"
          :key="newsItem?.id"
          class="news-block col-lg-5"
          data-aos="fade-up"
        >
          <div class="news-img">
            <img
              v-if="newsItem?.image1"
              :src="`${apiBase}${newsItem?.image1}`"
              :alt="newsItem?.englishName"
            />
          </div>
          <div class="news-title" :class="locale === 'ar' ? 'ar' : ''">
            <h5 class="">
              {{ locale === "ar" ? newsItem?.name : newsItem?.englishName }}
              <div
                class="pt-5 desc"
                v-html="
                  locale === 'ar'
                    ? truncateDescription1(newsItem?.description1)
                    : truncateDescription1(newsItem?.englishDescription1)
                "
              ></div>
            </h5>
          </div>
        </nuxt-link>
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

// get News

const { data: News, pending } = await useGetSiteApi().GetAll(
  `${Blocks}?categoryId=1`
);

// cut the desc
const truncateDescription1 = (desc) => {
  const wordLimit = 20;
  const words = desc?.split(" ");
  if (words?.length <= wordLimit) {
    return desc;
  }
  return words?.slice(0, wordLimit).join(" ") + "...";
};

const links = computed(() => [
  { text: locale.value === "ar" ? "الرئيسية" : "Home", to: "/" },
  {
    text: locale.value === "en" ? "News" : "الأخبار",
    to: null,
  },
]);
</script>
<style lang="scss" scoped>
.news {
  background-color: #fff;
  padding-bottom: 30px;
  padding-top: 10px;

  .news-wrapper {
    .news-block {
      position: relative;
      cursor: pointer;
      overflow: hidden;
      &:hover {
        .news-img {
          img {
            transform: scale(1.1);
          }
        }
        .news-title {
          height: 200px;
        }
      }
      .news-img {
        height: 400px;
        overflow: hidden;
        border-top-left-radius: 8px;
        border-top-right-radius: 8px;
        border: 1px solid $main;
        img {
          height: 100%;
          width: 100%;
          border-top-left-radius: 8px;
          border-top-right-radius: 8px;
          transition: all 0.3s ease;
          object-fit: contain;
        }
      }
      .news-title {
        background: linear-gradient(360deg, #e2bf80de, $second);
        padding: 20px;
        color: #fff;
        position: absolute;
        bottom: 0px;
        width: calc(100% - 25px);
        transition: all 0.3s ease-in-out;
        height: 60px;
        h5 {
          font-size: 16px;
          height: 25px;
        }
      }
      .desc {
        font-size: 14px !important;
      }
    }
  }
}
</style>
