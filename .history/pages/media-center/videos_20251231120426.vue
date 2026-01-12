<template>
  <div class="videos-page nav-margin">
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
          {{ $i18n.locale == "ar" ? "البوم الفيديو" : "Videos" }}
        </span>
      </h1>
    </div>

    <div class="cont">
      <div v-if="pending" class="loading">
        <ElementsSpinner></ElementsSpinner>
      </div>
      <div v-else class="videos-grid" :class="locale === 'ar' ? 'ar-flex' : ''">
        <div
          class="video-card"
          v-for="(video, index) in Videos?.items[0].blockVideos"
          :key="index"
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          <div class="video-thumbnail" @click="openModal(video.url)">
            <iframe
              class="video-iframe"
              :src="`https://www.youtube.com/embed/${video.url}`"
              frameborder="0"
              allowfullscreen
            ></iframe>
            <div class="video-overlay">
              <NuxtIcon name="play" class="play-icon" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Video Modal -->
    <div
      class="video-modal"
      :class="{ 'is-active': showModal }"
      @click="closeModal"
    >
      <button class="modal-close" @click.stop="closeModal">
        <Icon name="mdi:close" class="close-icon text-white" />
      </button>
      <div class="modal-content" @click.stop>
        <iframe
          class="modal-iframe"
          :src="`https://www.youtube.com/embed/${modalVideoUrl}?autoplay=1`"
          frameborder="0"
          allow="autoplay; encrypted-media"
          allowfullscreen
        ></iframe>
      </div>
    </div>
  </div>
</template>

<script setup>
const { locale } = useI18n();
const {
  public: { api, apiBase },
} = useRuntimeConfig();

// get Videos
const { data: Videos, pending } = await useGetSiteApi().GetAll(
  `${api.Blocks}?categoryId=11`
);

// Modal state
const showModal = ref(false);
const modalVideoUrl = ref("");

// Open modal and set the video URL
const openModal = (url) => {
  modalVideoUrl.value = url;
  showModal.value = true;
  document.body.style.overflow = "hidden";
};

// Close modal
const closeModal = () => {
  showModal.value = false;
  modalVideoUrl.value = "";
  document.body.style.overflow = "auto";
};

const links = computed(() => [
  { text: locale.value === "ar" ? "الرئيسية" : "Home", to: "/" },
  {
    text: locale.value === "ar" ? "البوم الفيديو" : "Videos",
    to: null,
  },
]);
</script>

<style lang="scss" scoped>
.videos-page {
  background-color: #000;
  color: #fff;
  padding-bottom: 30px;
  padding-top: 10px;
}

.loading {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 300px;
}

.videos-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
}

.video-card {
  background: #1a1a1a;
  border-radius: 12px;
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 20px rgba(212, 175, 55, 0.2);
  }
}

.video-thumbnail {
  position: relative;
  cursor: pointer;

  .video-iframe {
    width: 100%;
    height: 250px;
    display: block;
    border: none;
  }

  .video-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    opacity: 0;
    transition: opacity 0.3s ease;

    .play-icon {
      color: #d4af37;
      font-size: 3rem;
    }
  }

  &:hover .video-overlay {
    opacity: 1;
  }
}

.attachments {
  padding: 1rem;

  &-title {
    color: #d4af37;
    margin-bottom: 0.5rem;
    font-size: 1.2rem;
  }

  &-list {
    list-style: none;
    padding: 0;
    margin: 0;
  }
}

.attachment-item {
  margin-bottom: 0.5rem;
}

.attachment-link {
  display: flex;
  align-items: center;
  color: #fff;
  text-decoration: none;
  transition: color 0.3s ease;

  &:hover {
    color: #d4af37;
  }

  .attachment-icon {
    margin-right: 0.5rem;
    color: #d4af37;
  }
}

.video-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.9);
  backdrop-filter: blur(8px);
  z-index: 9999;
  display: flex;
  justify-content: center;
  align-items: center;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.3s ease, visibility 0.3s ease;

  &.is-active {
    opacity: 1;
    visibility: visible;
  }
}

.modal-content {
  width: 80%;
  max-width: 1000px;
  position: relative;
}

.modal-iframe {
  width: 100%;
  height: 500px;
  border: none;
  border-radius: 8px;

  @media (max-width: 768px) {
    height: 300px;
  }
}

.modal-close {
  position: absolute;
  top: 2rem;
  right: 2rem;
  background: rgba(212, 175, 55, 0.8);
  border: none;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  transition: background 0.3s ease;

  &:hover {
    background: rgba(212, 175, 55, 1);
  }

  .close-icon {
    color: #000;
    font-size: 1.5rem;
  }
}

/* Animation classes */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
