<template>
  <div class="contact-info-wrapper">
    <div class="contact-container">
      <div class="contact-inner">
        <div class="contact-left">
          <div class="contact-item border-right">
            <Icon name="ph:device-mobile" size="20" class="icon" />
            <ClientOnly>
              <span class="text">{{ useNumber().value }}</span>
            </ClientOnly>
          </div>

          <div class="contact-item border-right">
            <Icon name="ph:envelope-simple" size="20" class="icon" />
            <ClientOnly>
              <span class="text">{{ useEmail().value }}</span>
            </ClientOnly>
          </div>
        </div>

        <div class="contact-right">
          <div class="lang-toggle-wrapper border-left">
            <ElementsLanguageToggle />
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

.contact-container {
  height: 100%;
  width: 100%;
  padding: 0; // Replacement for px-0
}

.contact-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 100%;
}

.contact-left,
.contact-right {
  display: flex;
  align-items: center;
  height: 100%;
}

.contact-item {
  display: flex;
  align-items: center;
  height: 100%;
  padding: 0 30px;

  .icon {
    color: #ffffff;
  }

  .text {
    color: #ffffff;
    font-weight: 400;
    white-space: nowrap;
    margin: 0 0.5rem; // Replacement for mx-2
  }
}

.social-link,
.lang-toggle-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  width: 50px;
  color: #ffffff;
  transition: background 0.3s ease;

  &:hover {
    background-color: #333;
    color: #b8d91a;
  }
}

// Borders
.border-right {
  border-right: 1px solid rgba(255, 255, 255, 0.2);
}

.border-left {
  border-left: 1px solid rgba(255, 255, 255, 0.2);
}

// Responsive
@media (max-width: 991px) {
  .contact-item {
    padding: 0 10px;
    font-size: 11px;
  }

  .contact-right {
    display: none; // Hidden on tablets/small screens
  }
}

@media (max-width: 575px) {
  .contact-inner {
    justify-content: center;
  }

  .contact-left {
    flex-direction: column;
    width: 100%;
    justify-content: center;

    .contact-item {
      height: auto; // Allow stacking if needed
    }
  }

  .border-right {
    border: none;
  }
}
</style>
