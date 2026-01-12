<template>
  <div class="news-detail-page nav-margin bg-black">
    <!-- links -->
    <elementsLinks :links="links" />
    <div class="container">
      <div v-if="pending" class="text-center text-white">
        <ElementsSpinner></ElementsSpinner>
      </div>
      <div v-else class="container">
        <!-- Hero Title with Gold Gradient -->
        <div class="title-container">
          <h3 class="text-center page-title mb-5">
            <span>
              <NuxtImg
                width="40"
                format="webp"
                preload
                src="/logo/logo.png"
                alt="Logo"
              />
              {{ $i18n.locale === "ar" ? News?.name : News?.englishName }}
              <p class="date mt-3" v-if="News?.newsDate">
                {{ formatDate(News?.newsDate) }}
              </p>
            </span>
          </h3>
        </div>

        <div v-if="News?.description1" class="news-detail-wrapper row mb-5">
          <!-- :style="`background: url(${apiBase}${News?.image})`" -->
          <div
            class="news-image col-lg-6"
            :data-aos="$i18n.locale === 'ar' ? 'fade-right' : 'fade-left'"
          >
            <img
              v-if="News?.image1"
              :src="`${apiBase}${News?.image1}`"
              :alt="News?.englishName"
              loading="lazy"
              class="main-img"
            />
          </div>

          <div
            class="col-lg-6"
            :data-aos="$i18n.locale === 'ar' ? 'fade-left' : 'fade-right'"
          >
            <div class="text-container w-100">
              <div class="black-linear"></div>
              <div
                class="gold-card"
                v-html="
                  $i18n.locale === 'ar'
                    ? News?.description1
                    : News?.englishDescription1
                "
              ></div>
            </div>
          </div>
        </div>

        <div
          v-if="News?.description2"
          class="news-detail-wrapper row-reverse row mb-5"
        >
          <div
            class="news-image col-lg-6"
            :data-aos="$i18n.locale === 'ar' ? 'fade-right' : 'fade-left'"
          >
            <img
              v-if="News?.image2"
              :src="`${apiBase}/${News?.image2}`"
              :alt="News?.englishName"
              loading="lazy"
              class="main-img"
            />
          </div>

          <div
            class="col-lg-6"
            :data-aos="$i18n.locale === 'ar' ? 'fade-left' : 'fade-right'"
          >
            <div class="text-container w-100">
              <div class="black-linear"></div>
              <div
                class="gold-card"
                v-html="
                  $i18n.locale === 'ar'
                    ? News?.description2
                    : News?.englishDescription2
                "
              ></div>
            </div>
          </div>
        </div>

        <div v-if="News?.description3" class="news-detail-wrapper row mb-5">
          <div
            class="news-image col-lg-6"
            :data-aos="$i18n.locale === 'ar' ? 'fade-right' : 'fade-left'"
          >
            <img
              v-if="News?.image3"
              :src="`${apiBase}/${News?.image3}`"
              :alt="News?.englishName"
              loading="lazy"
              class="main-img"
            />
          </div>

          <div
            class="col-lg-6"
            :data-aos="$i18n.locale === 'ar' ? 'fade-left' : 'fade-right'"
          >
            <div class="text-container w-100">
              <div class="black-linear"></div>
              <div
                class="gold-card"
                v-html="
                  $i18n.locale === 'ar'
                    ? News?.description3
                    : News?.englishDescription3
                "
              ></div>
            </div>
          </div>
        </div>

        <div
          v-if="News?.description4"
          class="news-detail-wrapper row-reverse row mb-5"
        >
          <div
            class="news-image col-lg-6"
            :data-aos="$i18n.locale === 'ar' ? 'fade-right' : 'fade-left'"
          >
            <img
              v-if="News?.image4"
              :src="`${apiBase}/${News?.image4}`"
              :alt="News?.englishName"
              loading="lazy"
              class="main-img"
            />
            <!--  -->
          </div>

          <div
            class="col-lg-6"
            :data-aos="$i18n.locale === 'ar' ? 'fade-left' : 'fade-right'"
          >
            <div class="text-container w-100">
              <div class="black-linear"></div>
              <div
                class="gold-card"
                v-html="
                  $i18n.locale === 'ar'
                    ? News?.description4
                    : News?.englishDescription4
                "
              ></div>
            </div>
          </div>
        </div>

        <!-- Attachments  -->
        <h3 v-if="News?.blockAttachements?.length">
          {{ $t("Attachments") }} :
        </h3>
        <ul class="Attachments" v-if="News?.blockAttachements?.length">
          <li
            v-for="(attachment, index) in News.blockAttachements"
            :key="index"
          >
            <a :href="`${apiBase}/${attachment.file}`" target="_blank">{{
              attachment.name
            }}</a>
          </li>
        </ul>

        <!-- photo album -->
        <div class="">
          <h3
            class="mb-10"
            v-if="News?.blockPhotos?.length || News?.blockVideos?.length"
          >
            {{ $t("PhotoAlbum") + " & " + $t("Video") + " :" }}
          </h3>
          <div class="row">
            <div
              class="col-lg-3"
              data-aos="fade-up"
              v-if="News?.blockPhotos?.length"
            >
              <Galleria
                v-model:visible="displaymain"
                :value="News?.blockPhotos"
                :responsiveOptions="responsiveOptions"
                containerStyle="max-width: 50%"
                :circular="true"
                :fullScreen="true"
                :showItemNavigators="true"
                :showThumbnailNavigators="true"
              >
                <template #item="slotProps">
                  <img
                    :src="`${apiBase}/${slotProps.item.image}`"
                    :alt="slotProps.item.blockId"
                    style="
                      width: 100%;
                      display: block;
                      object-fit: contain;
                      border-radius: 8px;
                      height: 500px;
                    "
                  />
                </template>
                <template #thumbnail="slotProps">
                  <div style="padding: 20px; width: 150px; height: 150px">
                    <img
                      :src="`${apiBase}/${slotProps.item.image}`"
                      :alt="slotProps.item.blockId"
                      style="
                        display: block;
                        object-fit: cover;
                        width: 100%;
                        height: 100%;
                        border-radius: 8px;
                        border: 2px solid #32b34d;
                      "
                    />
                  </div>
                </template>
              </Galleria>

              <div class="images">
                <img
                  @click="displaymain = true"
                  v-if="News?.image1"
                  :src="`${apiBase}/${News?.image1}`"
                  alt=""
                />
                <img
                  v-else
                  @click="displaymain = true"
                  :src="`${apiBase}/${News?.blockPhotos[0].image}`"
                  alt=""
                />
              </div>
            </div>
            <div
              class="videos"
              data-aos="fade-up"
              v-if="News?.blockVideos?.length"
              :class="News.blockPhotos?.length ? ' col-lg-9' : ' col-lg-12'"
            >
              <div class="video row" v-for="video in News?.blockVideos">
                <iframe
                  :src="`https://www.youtube.com/embed/${video?.url}`"
                  style="border-radius: 12px; height: 340px"
                  :class="
                    News?.blockVideos?.length > 1 ? 'col-lg-6' : 'col-lg-12'
                  "
                ></iframe>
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

const displaymain = ref(false);

const responsiveOptions = ref([
  {
    breakpoint: "1500px",
    numVisible: 5,
  },
  {
    breakpoint: "1024px",
    numVisible: 3,
  },
  {
    breakpoint: "768px",
    numVisible: 2,
  },
  {
    breakpoint: "560px",
    numVisible: 1,
  },
]);

// format date
const formatDate = (dateStr) => {
  // Create a new Date object from the input string
  const dateObj = new Date(dateStr);

  // Extract the year, month, and day parts
  const year = dateObj.getFullYear();
  const month = String(dateObj.getMonth() + 1).padStart(2, "0"); // Months are zero-based, so add 1
  const day = String(dateObj.getDate()).padStart(2, "0");

  // Return the formatted date string
  return `${year}-${month}-${day}`;
};

const route = useRoute();
const router = useRouter();

const { data: News, pending } = await useGetSiteApi().GetAll(
  `${Blocks}/${route.params.id}`
);

const handleClick = (event) => {
  // Check if the click was on the .p-galleria-mask element
  if (event.target.classList.contains("p-galleria-mask")) {
    displaymain.value = false;
  }
};

onMounted(() => {
  document.addEventListener("click", handleClick);
});

// Remove event listener on unmounted
onUnmounted(() => {
  document.removeEventListener("click", handleClick);
});

const links = computed(() => [
  { text: locale.value === "ar" ? "الرئيسية" : "Home", to: "/" },
  {
    text: locale.value === "en" ? "News" : "الأخبار",
    to: null,
  },
  {
    text: locale.value === "ar" ? News.value?.name : News.value?.englishName,
    to: null,
  },
]);
</script>
<style lang="scss" scoped>
.container {
  position: relative;
}
.rtl {
  direction: rtl;
}
.news-detail-page {
  background-color: #fff;
  position: relative;
  padding-bottom: 30px;
  padding-top: 10px;

  .news-detail-wrapper {
    .news-image {
      background-position: center !important;
      background-repeat: no-repeat !important;
      background-size: cover !important;
      height: 500px;
      @media (max-width: 991px) {
        height: 300px;
      }
      .main-img {
        width: 100%;
        height: 100%;
        object-fit: contain;
        margin-bottom: 20px;
      }
    }
    .news-content {
      background-color: #fff;
      padding: 32px 24px;
      margin-inline-start: -60px;
      border: 1px solid $second;

      @media (max-width: 991px) {
        margin-top: 30px;
        margin-inline-start: 0px;
      }
      .news-description {
        font-size: 16px;
      }
    }
  }
}
.other-img {
  margin-bottom: 40px;
  img {
    object-fit: cover;
    border-radius: 30px;
  }
}
.row {
  overflow: hidden;
}
.images {
  margin-bottom: 50px;
  position: relative;
  color: #fff;
  border-radius: 16px;
  img {
    width: 100%;
    height: 340px;
    border-radius: 8px;
    border: 1px solid $main;
    object-fit: cover;
    cursor: pointer;
  }
  .img-title {
    position: absolute;
    top: 35%;
    right: auto;
    left: 0;
    padding: 30px;
    color: #fff;
    font-size: 40px;
    font-weight: bold;
    &.ar {
      right: 0;
      left: auto;
    }
  }
}
.date {
  font-weight: bold;
  font-style: italic;
  font-size: 14px;
}
.news-title {
  @media (max-width: 991px) {
    img {
      display: none;
    }
  }
}
.col-lg-6 {
  display: flex;
  align-items: center;
}

.text-container {
  flex: 1;
  position: relative;
  margin-inline-start: -50px;
  z-index: 2;

  &::before {
    content: "";
    position: absolute;
    inset-inline-start: 13px;
    top: 70px;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: linear-gradient(to right, $main, $second);
    outline: 2px solid $main;
    outline-offset: 2px;
    z-index: 2;
  }

  &::after {
    content: "";
    position: absolute;
    inset-inline-start: 15.5px;
    top: 105px;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: linear-gradient(to right, $main, $second);
    outline: 2px solid $main;
    outline-offset: 2px;
    z-index: 2;
  }

  .black-linear {
    position: absolute;
    inset-inline-start: 0px;
    bottom: 0;
    width: 30px;
    height: 100%;
    background: linear-gradient(0deg, #101010, transparent);
    z-index: 3;
  }

  @media (max-width: 991px) {
    margin-inline-start: 0;
    margin-top: -20px;
  }
}

.gold-card {
  background: rgba(20, 20, 20, 0.8);
  padding-inline-start: 40px;
  padding-inline-end: 20px;
  padding-top: 30px;
  padding-bottom: 20px;
  // border-inline-start: 1px solid $main;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
  position: relative;
  backdrop-filter: blur(5px);
  min-height: 200px;
  display: flex;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: linear-gradient(90deg, $main, $second);
  }

  &::after {
    content: "";
    position: absolute;
    inset-inline-start: 19px;
    top: 53px;
    height: calc(100% - 53px);
    width: 1px;
    background-color: $main;
  }

  &::before {
    content: "";
    position: absolute;
    inset-inline-start: 11px;
    top: 33px;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: linear-gradient(to right, $main, $second);
    outline: 2px solid $main;
    outline-offset: 2px;
    z-index: 2;
  }

  @media (max-width: 991px) {
    padding-inline-start: 40px;
    padding-inline-end: 5px;
    min-height: auto;
  }

  :deep(p) {
    color: #f0f0f0;
    line-height: 1.8;
    margin-bottom: 20px;
    font-size: 1rem;
    text-align: start;
  }

  :deep(strong) {
    color: $main;
    font-weight: 600;
  }

  :deep(a) {
    color: $main;
    text-decoration: none;
    transition: all 0.3s ease;

    &:hover {
      color: #f9d423;
      text-decoration: underline;
    }
  }

  :deep(ul),
  :deep(ol) {
    text-align: start;
    padding-inline-start: 20px;
  }

  :deep(li) {
    margin-bottom: 10px;
  }
}
</style>
