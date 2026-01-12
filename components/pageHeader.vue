<template>
  <header class="page-header nav-margin-mobile" :class="noImg ? 'no-img' : ''">
    <div
      class="bg-image"
      :class="$i18n.locale === 'ar' ? 'ar' : ''"
      :style="{
        backgroundImage: `url(${bgImage || '/path-to-default-image.jpg'})`,
      }"
    ></div>

    <div class="overlay"></div>

    <div class="container h-100 position-relative d-flex align-items-center">
      <h2
        ref="titleRef"
        class="display-5 fw-bold text-white mb-0 v-hide-fade-right"
        :class="{ 'v-show-reveal': titleVisible }"
      >
        {{ title }}
      </h2>
    </div>

    <div
      ref="tabRef"
      class="breadcrumb-tab v-hide-fade-up"
      :class="{ 'v-show-reveal': tabVisible }"
    >
      <div class="container">
        <div class="tab-content">
          <div class="icon-box">
            <Icon name="mdi:home-outline" />
          </div>
          <div class="links text-uppercase">
            <NuxtLink to="/" class="text-dark text-decoration-none">
              {{ homeLabel }}
            </NuxtLink>
            <span class="mx-2">/</span>
            <span class="current fw-bold">
              {{ currentLabel }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </header>

  <div
    ref="stripRef"
    class="breadcrumb-strip v-hide-fade-up"
    :class="{ 'v-show-reveal': stripVisible }"
  >
    <div class="container">
      <div class="strip-content">
        <div class="icon-box">
          <Icon name="mdi:home-outline" />
        </div>

        <div class="links text-uppercase">
          <NuxtLink to="/" class="home-link">
            {{ homeLabel }}
          </NuxtLink>

          <span class="separator">
            <Icon name="mdi:chevron-right" v-if="$i18n.locale !== 'ar'" />
            <Icon name="mdi:chevron-left" v-else />
          </span>

          <span class="current">
            {{ currentLabel }}
          </span>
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

// Scroll Reveal Logic
// We use a low threshold (0.1) so it triggers as soon as the page loads
const { target: titleRef, isVisible: titleVisible } = useScrollReveal(0.1);
const { target: tabRef, isVisible: tabVisible } = useScrollReveal(0.1);
const { target: stripRef, isVisible: stripVisible } = useScrollReveal(0.1);
</script>

<style lang="scss" scoped>
.page-header {
  position: relative;
  aspect-ratio: 1920/400;
  overflow: hidden;
  margin-bottom: 0;
  display: flex;
  align-items: center;

  &.no-img {
    background: linear-gradient(135deg, #b9d91a 0%, #7d9312 100%);
    position: relative;
    overflow: hidden;

    &::before {
      content: "";
      position: absolute;
      inset: 0;
      opacity: 0.15;
      background-image: url("data:image/svg+xml,%3Csvg width='40' height='68' viewBox='0 0 40 68' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Ccircle cx='20' cy='0' r='18'/%3E%3Ccircle cx='20' cy='68' r='18'/%3E%3Ccircle cx='0' cy='34' r='18'/%3E%3Ccircle cx='40' cy='34' r='18'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
      background-size: 40px 68px;
    }

    &::after {
      content: "";
      position: absolute;
      inset: 0;
      background: radial-gradient(
        circle at center,
        rgba(255, 255, 255, 0.1) 0%,
        transparent 80%
      );
      pointer-events: none;
    }
  }

  .bg-image {
    position: absolute;
    inset: 0;
    background-size: cover;
    background-position: center top;
    z-index: 1;
    // Add a slight zoom effect on load
    animation: headerZoom 10s infinite alternate ease-in-out;
  }

  .overlay {
    position: absolute;
    inset: 0;
    background: linear-gradient(
      90deg,
      rgba(0, 0, 0, 0.7) 0%,
      rgba(0, 0, 0, 0.4) 50%,
      rgba(0, 0, 0, 0.1) 100%
    );
    z-index: 2;

    [dir="rtl"] & {
      background: linear-gradient(
        270deg,
        rgba(0, 0, 0, 0.7) 0%,
        rgba(0, 0, 0, 0.4) 50%,
        rgba(0, 0, 0, 0.1) 100%
      );
    }
  }

  .container {
    z-index: 3;
    h2 {
      transition: opacity 1s ease, transform 1s cubic-bezier(0.16, 1, 0.3, 1);
      @media (max-width: 991px) {
        font-size: 1.5rem !important;
      }
    }
  }

  .breadcrumb-tab {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    z-index: 4;
    transition: transform 0.8s ease 0.3s, opacity 0.8s ease 0.3s;

    @media (max-width: 991px) {
      display: none;
    }

    .tab-content {
      display: inline-flex;
      align-items: center;
      background: white;
      padding: 15px 30px;
      border-radius: 20px 20px 0 0;
      box-shadow: 0 -5px 15px rgba(0, 0, 0, 0.08);
      gap: 15px;

      [dir="rtl"] & {
        border-radius: 20px 20px 0 0; // Fixed symmetry
      }

      .icon-box {
        background: $main;
        color: white;
        width: 32px;
        height: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 6px;
      }

      .links {
        font-size: 0.9rem;
        font-weight: 600;
        color: #333;
      }
    }
  }
}

.breadcrumb-strip {
  display: none;
  @media (max-width: 991px) {
    display: block;
    background-color: #fff;
    border-bottom: 1px solid #eee;
    padding: 12px 0;
    position: relative;
    z-index: 10;

    .strip-content {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .icon-box {
      background: $main;
      color: white;
      width: 28px;
      height: 28px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 6px;
      font-size: 1rem;
    }

    .links {
      font-size: 0.75rem;
      font-weight: 600;
      color: #666;
      display: flex;
      align-items: center;

      .home-link {
        color: #333;
        text-decoration: none;
        &:hover {
          color: $main;
        }
      }

      .separator {
        margin: 0 5px;
        color: #ccc;
        display: flex;
        align-items: center;
      }

      .current {
        color: $main;
        font-weight: 700;
      }
    }
  }
}

@keyframes headerZoom {
  from {
    transform: scale(1);
  }
  to {
    transform: scale(1.1);
  }
}
</style>
