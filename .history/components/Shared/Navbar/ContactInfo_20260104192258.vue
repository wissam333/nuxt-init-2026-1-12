<template>
  <div class="contact-info-wrapper">
    <div class="container-fluid px-0 h-100">
      <div class="d-flex justify-content-between align-items-center h-100">
        <div class="d-flex align-items-center h-100 contact-left">
          <div class="contact-item border-right">
            <Icon name="ph:device-mobile" size="20" class="icon" />
            <ClientOnly>
              <span class="text mx-2">{{ useNumber().value }}</span>
            </ClientOnly>
            <!-- <span class="mx-2">|</span> -->
            <!-- <span class="text">+249 127 816 210</span> -->
          </div>

          <div class="contact-item border-right">
            <Icon name="ph:envelope-simple" size="20" class="icon" />
            <ClientOnly>
              <span class="text mx-2">{{ useEmail().value }}</span>
            </ClientOnly>
          </div>
        </div>

        <div class="d-flex align-items-center h-100 contact-right">
          <div class="lang-toggle-wrapper border-left">
            <ElementsLanguageToggle></ElementsLanguageToggle>
          </div>
          <a
            v-for="social in useMenusSocial().value"
            :key="social.id"
            :href="social?.url"
            target="_blank"
            class="social-link border-left"
            v-show="social.isActive"
            :aria-label="social.englishName"
          >
            <Icon
              :name="`ri:${social.englishName.toLowerCase()}-fill`"
              size="18"
            />
          </a>

          <!-- <a href="#" class="social-link border-left border-right-end">
            <Icon name="ri:instagram-line" size="18" />
          </a> -->
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const {
  public: { apiBase, api },
} = useRuntimeConfig();
</script>

<style lang="scss" scoped>
.contact-info-wrapper {
  background-color: #000000;
  color: #ffffff;
  height: 50px;
  width: 100%;
  font-size: 14px;
}

.contact-item {
  display: flex;
  align-items: center;
  height: 50px;
  padding: 0 30px;

  .icon {
    color: #ffffff;
  }

  .text {
    color: #ffffff;
    font-weight: 400;
    white-space: nowrap;
  }
}

.social-link,
.lang-toggle-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 50px;
  width: 50px;
  color: #ffffff;
  transition: background 0.3s ease;

  &:hover {
    background-color: #333;
    color: #b8d91a; // Green accent on hover
  }
}

// Borders to match the image separator style
.border-right {
  border-right: 1px solid rgba(255, 255, 255, 0.2);
}

.border-left {
  border-left: 1px solid rgba(255, 255, 255, 0.2);
}

.border-right-end {
  border-right: 1px solid rgba(255, 255, 255, 0.2);
}

// Responsive
@media (max-width: 991px) {
  .contact-item {
    padding: 0 10px;
    font-size: 11px;
  }
  .social-link,
  .lang-toggle-wrapper {
    width: 50px;
  }
  .contact-right {
    display: none !important;
  }
}
@media (max-width: 575px) {
  .contact-left {
    flex-direction: column;
    justify-content: center !important;
    align-items: center !important;
    width: 100% !important;
  }
  .border-right {
    border: none !important;
  }
}
</style>
