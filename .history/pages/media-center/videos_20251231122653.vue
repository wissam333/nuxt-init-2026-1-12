<template>
  <div class="videos-page nav-margin">
    <elementsLinks :links="links" />

    <div class="medical-gradient-bg">
      <PageHeader
        :title="locale === 'ar' ? 'ألبوم الفيديو' : 'Video Album'"
        :noImg="true"
        :home-label="locale === 'ar' ? 'الرئيسية' : 'HOME'"
        :current-label="locale === 'ar' ? 'الفيديوهات' : 'Videos'"
      />
    </div>

    <div class="container py-5">
      <div v-if="pending" class="text-center py-5">
        <ElementsSpinner />
      </div>

      <div v-else class="row g-4">
        <template v-for="block in Videos?.items" :key="block.id">
          <div
            class="col-md-6 col-lg-4"
            v-for="(video, vIndex) in block.blockVideos"
            :key="vIndex"
            data-aos="fade-up"
          >
            <div class="modern-video-card" @click="openModal(video.urlField)">
              <div class="thumbnail-wrapper">
                <img
                  :src="`https://img.youtube.com/vi/${video.urlField}/hqdefault.jpg`"
                  class="video-thumb"
                  alt="Video Thumbnail"
                />
                <div class="play-overlay">
                  <div class="play-button">
                    <Icon name="mdi:play" />
                  </div>
                </div>
              </div>
              <div class="video-info">
                <h3 class="video-title">
                  {{
                    locale === "ar"
                      ? video.title || "فيديو طبي"
                      : video.englishTitle || "Medical Video"
                  }}
                </h3>
                <div class="video-meta">
                  <Icon name="mdi:youtube" class="text-danger" />
                  <span>YouTube Content</span>
                </div>
              </div>
            </div>
          </div>
        </template>
      </div>
    </div>

    <Transition name="fade">
      <div v-if="showModal" class="video-modal-overlay" @click="closeModal">
        <button class="modal-close-btn" @click="closeModal">
          <Icon name="mdi:close" />
        </button>
        <div class="modal-body" @click.stop>
          <div class="ratio ratio-16x9">
            <iframe
              :src="`https://www.youtube.com/embed/${modalVideoUrl}?autoplay=1`"
              frameborder="0"
              allow="autoplay; encrypted-media"
              allowfullscreen
            ></iframe>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup>
const { locale } = useI18n();
const {
  public: { api },
} = useRuntimeConfig();

// Fetch Videos (Category 11)
const { data: Videos, pending } = await useGetSiteApi().GetAll(
  `${api.Blocks}?categoryId=11&orderBy=date desc`
);

// Modal state
const showModal = ref(false);
const modalVideoUrl = ref("");

const openModal = (url) => {
  modalVideoUrl.value = url;
  showModal.value = true;
  document.body.style.overflow = "hidden";
};

const closeModal = () => {
  showModal.value = false;
  modalVideoUrl.value = "";
  document.body.style.overflow = "auto";
};

const links = computed(() => [
  { text: locale.value === "ar" ? "الرئيسية" : "Home", to: "/" },
  { text: locale.value === "ar" ? "ألبوم الفيديو" : "Videos", to: null },
]);
</script>

<style lang="scss" scoped>
$main: #0077b6;
$bg-light: #f8fafc;
$dark-text: #1e293b;

.videos-page {
  background-color: $bg-light;
  min-height: 100vh;
}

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

.modern-video-card {
  background: #fff;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.05);
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.165, 0.84, 0.44, 1);
  height: 100%;
  border: 1px solid #f1f5f9;

  &:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);

    .video-thumb {
      transform: scale(1.1);
    }

    .play-button {
      transform: scale(1.2);
      background: $main;
      color: #fff;
    }
  }
}

.thumbnail-wrapper {
  position: relative;
  height: 200px;
  overflow: hidden;

  .video-thumb {
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.6s ease;
  }

  .play-overlay {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.2);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .play-button {
    width: 60px;
    height: 60px;
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(4px);
    color: $main;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2rem;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  }
}

.video-info {
  padding: 20px;

  .video-title {
    font-size: 1.1rem;
    font-weight: 700;
    color: $dark-text;
    margin-bottom: 10px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .video-meta {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 0.85rem;
    color: #64748b;
  }
}

/* Modal Styling */
.video-modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(15, 23, 42, 0.95);
  backdrop-filter: blur(10px);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.modal-body {
  width: 100%;
  max-width: 1000px;
  background: #000;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
}

.modal-close-btn {
  position: absolute;
  top: 30px;
  right: 30px;
  background: #fff;
  border: none;
  width: 45px;
  height: 45px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: $dark-text;
  cursor: pointer;
  transition: 0.3s;
  z-index: 10001;
  &:hover {
    background: $main;
    color: #fff;
    transform: rotate(90deg);
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
