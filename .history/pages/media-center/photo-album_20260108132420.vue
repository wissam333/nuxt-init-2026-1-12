<template>
  <div class="album-page">
    <elementsLinks :links="links" />

    <PageHeader
      :title="locale === 'ar' ? 'ألبوم الصور' : 'Photo Album'"
      :noImg="true"
      :home-label="locale === 'ar' ? 'الرئيسية' : 'HOME'"
      :current-label="locale === 'ar' ? 'الألبوم' : 'Album'"
    />

    <div class="container py-5">
      <div v-if="pending" class="text-center py-5">
        <ElementsSpinner />
      </div>

      <div v-else class="row g-4">
        <div
          v-for="album in Photos?.items"
          :key="album.id"
          class="col-md-6 col-lg-4"
        >
          <div class="album-card">
            <div class="image-wrapper">
              <NuxtImg
                loading="lazy"
                format="webp"
                placeholder
                :src="`${apiBase}${
                  album.image1 || album.blockPhotos[0]?.image
                }`"
                :alt="locale === 'ar' ? album.name : album.englishName"
                class="album-cover"
                @click="openAlbum(album)"
              />
              <div class="photo-count">
                <Icon name="mdi:camera" />
                {{ (album.blockPhotos?.length || 0) + (album.image1 ? 1 : 0) }}
              </div>
              <div class="hover-overlay" @click="openAlbum(album)">
                <Icon name="mdi:magnify-plus" class="zoom-icon" />
              </div>
            </div>

            <div class="album-info">
              <h3 class="album-title">
                {{ locale === "ar" ? album.name : album.englishName }}
              </h3>

              <div class="hidden-gallery">
                <a
                  v-if="album.image1"
                  :data-fancybox="`gallery-${album.id}`"
                  :href="`${apiBase}${album.image1}`"
                  :data-caption="
                    locale === 'ar' ? album.name : album.englishName
                  "
                ></a>

                <a
                  v-for="(img, idx) in album.blockPhotos"
                  :key="idx"
                  :data-fancybox="`gallery-${album.id}`"
                  :href="`${apiBase}${img.image}`"
                  :data-caption="
                    locale === 'ar' ? album.name : album.englishName
                  "
                ></a>
              </div>

              <div
                v-if="album.blockAttachements?.length"
                class="attachments-box mt-3"
              >
                <p class="small-label">{{ $t("Attachments") }}:</p>
                <div class="d-flex flex-wrap gap-2">
                  <a
                    v-for="(file, fIdx) in album.blockAttachements"
                    :key="fIdx"
                    :href="`${apiBase}${file.file}`"
                    target="_blank"
                    class="attachment-link"
                  >
                    <Icon name="mdi:file-pdf-box" /> {{ file.name }}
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
import { Fancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox/fancybox.css";

const { locale } = useI18n();
const {
  public: {
    apiBase,
    api: { Blocks },
  },
} = useRuntimeConfig();

// Fetch Data
const { data: Photos, pending } = await useGetSiteApi().GetAll(
  `${Blocks}?categoryId=10&orderBy=date desc`
);

// Fancybox Initialization
onMounted(() => {
  Fancybox.bind("[data-fancybox]", {
    Hash: false,
    Thumbs: { autoStart: true },
    Toolbar: {
      display: {
        left: ["infobar"],
        middle: [
          "zoomIn",
          "zoomOut",
          "toggle1to1",
          "rotateCCW",
          "rotateCW",
          "flipX",
          "flipY",
        ],
        right: ["slideshow", "thumbs", "close"],
      },
    },
  });
});

onUnmounted(() => {
  Fancybox.destroy();
});

// Method to trigger the first image of the specific album
const openAlbum = (album) => {
  const firstLink = document.querySelector(
    `[data-fancybox="gallery-${album.id}"]`
  );
  if (firstLink) firstLink.click();
};

const links = computed(() => [
  { text: locale.value === "ar" ? "الرئيسية" : "Home", to: "/" },
  { text: locale.value === "en" ? "Photo Album" : "البوم الصور", to: null },
]);
</script>

<style lang="scss" scoped>
/* Styles remain unchanged as per your original design */
$main: #0077b6;
$dark: #1a202c;

.album-card {
  background: #fff;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s ease;
  height: 100%;
  border: 1px solid #eee;

  &:hover {
    transform: translateY(-10px);
    .hover-overlay {
      opacity: 1;
    }
    .album-cover {
      transform: scale(1.1);
    }
  }
}

.image-wrapper {
  position: relative;
  height: 250px;
  overflow: hidden;
  cursor: pointer;

  .album-cover {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s ease;
  }

  .photo-count {
    position: absolute;
    top: 15px;
    right: 15px;
    background: rgba($dark, 0.7);
    color: #fff;
    padding: 5px 12px;
    border-radius: 50px;
    font-size: 0.8rem;
    backdrop-filter: blur(4px);
    display: flex;
    align-items: center;
    gap: 5px;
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
    .zoom-icon {
      font-size: 3rem;
      color: #fff;
    }
  }
}

.album-info {
  padding: 20px;
  .album-title {
    font-size: 1.25rem;
    font-weight: 700;
    color: $dark;
    margin: 0;
  }
}

.attachment-link {
  font-size: 0.85rem;
  color: $main;
  text-decoration: none;
  background: #f0f7ff;
  padding: 4px 10px;
  border-radius: 6px;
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
  font-size: 0.75rem;
  color: #999;
  text-transform: uppercase;
  font-weight: 700;
  margin-bottom: 5px;
}

.hidden-gallery {
  display: none;
}
</style>
