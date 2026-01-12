<template>
  <div class="header-wrapper">
    <header
      class="page-header nav-margin-mobile"
      :class="noImg ? 'no-img' : ''"
    >
      <div
        class="bg-image"
        :class="$i18n.locale === 'ar' ? 'ar' : ''"
        :style="{
          backgroundImage: `url(${bgImage || '/path-to-default-image.jpg'})`,
        }"
      ></div>

      <div class="overlay"></div>

      <div class="container h-100 position-relative d-flex align-items-center">
        <h2 class="display-5 fw-bold text-white mb-0" data-aos="fade-right">
          {{ title }}
        </h2>
      </div>
    </header>

    <div class="breadcrumb-section" data-aos="fade-up">
      <div class="container">
        <div class="crumb-box">
          <div class="icon-box">
            <Icon name="mdi:home-outline" />
          </div>

          <div class="links text-uppercase">
            <NuxtLink to="/" class="home-link">
              {{ homeLabel }}
            </NuxtLink>

            <span class="separator">
              <Icon
                :name="
                  $i18n.locale === 'ar'
                    ? 'mdi:chevron-left'
                    : 'mdi:chevron-right'
                "
              />
            </span>

            <span class="current">
              {{ currentLabel }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  title: String,
  bgImage: String,
  noImg: Boolean,
  homeLabel: {
    type: String,
    default: "Home",
  },
  currentLabel: String,
});
</script>

<style lang="scss" scoped>
// 1. Wrapper
.header-wrapper {
  display: flex;
  flex-direction: column;
  width: 100%;
}

// 2. Header Image
.page-header {
  position: relative;
  aspect-ratio: 1920/400;
  min-height: 250px; // Ensure height on mobile
  overflow: hidden;
  display: flex;
  align-items: center;

  &.no-img {
    background: linear-gradient(135deg, #b9d91a 0%, #7d9312 100%);
    position: relative;

    // Your pattern styles
    &::before {
      content: "";
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      opacity: 0.15;
      background-image: url("data:image/svg+xml,%3Csvg width='40' height='68' viewBox='0 0 40 68' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Ccircle cx='20' cy='0' r='18'/%3E%3Ccircle cx='20' cy='68' r='18'/%3E%3Ccircle cx='0' cy='34' r='18'/%3E%3Ccircle cx='40' cy='34' r='18'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
      background-size: 40px 68px;
    }
  }

  .bg-image {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-size: cover;
    background-position: center top;
    z-index: 1;
  }

  .overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(
      90deg,
      rgba(0, 0, 0, 0.778) 0%,
      rgba(0, 0, 0, 0.444) 50%,
      rgba(0, 0, 0, 0.114) 100%
    );
    z-index: 2;
  }

  .container {
    z-index: 3;
    position: relative;
    h2 {
      @media (max-width: 991px) {
        font-size: 1.5rem !important;
        // Move text up slightly on mobile so breadcrumb doesn't cover it
        margin-bottom: 20px !important;
      }
    }
  }
}

// 3. The Hybrid Breadcrumb Styles
.breadcrumb-section {
  position: relative;
  z-index: 10;
  transition: all 0.3s ease;

  // --- DESKTOP STYLES (The "Strip") ---
  background-color: #fff;
  border-bottom: 1px solid #eee;
  padding: 15px 0;

  .crumb-box {
    display: flex;
    align-items: center;
    gap: 15px;
  }

  // --- MOBILE STYLES (The "Tab") ---
  @media (max-width: 991px) {
    background-color: transparent; // Remove strip background
    border-bottom: none;
    padding: 0;
    margin-top: -50px; // PULL UP: This overlaps it onto the image

    .crumb-box {
      background: #fff;
      display: inline-flex; // Shrink to fit content
      padding: 10px 20px;
      border-top-right-radius: 20px;
      border-top-left-radius: 20px;
      box-shadow: 0 -5px 15px rgba(0, 0, 0, 0.1);

      // Fix for RTL languages on mobile
      [dir="rtl"] & {
        border-top-right-radius: 0;
        border-top-left-radius: 20px; // Keep visual consistency
      }
    }
  }

  // --- SHARED INNER STYLES ---
  .icon-box {
    background: $main; // Ensure $main variable is available
    color: white;
    width: 28px;
    height: 28px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 6px;
    font-size: 1rem;
    flex-shrink: 0;
  }

  .links {
    font-size: 0.85rem;
    font-weight: 600;
    color: #333;
    display: flex;
    align-items: center;

    @media (max-width: 991px) {
      font-size: 0.75rem; // Slightly smaller on mobile
    }

    .home-link {
      color: #555;
      text-decoration: none;
    }

    .separator {
      margin: 0 8px;
      color: #999;
      display: flex;
      align-items: center;
      font-size: 1.1rem;
    }

    .current {
      color: $main;
      font-weight: 700;
      white-space: nowrap; // Prevent breaking line
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 150px; // Truncate if too long on mobile
    }
  }
}
</style>
