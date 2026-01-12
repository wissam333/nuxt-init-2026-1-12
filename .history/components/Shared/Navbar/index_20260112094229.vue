<template>
  <div class="navbar-wrapper">
    <div class="contact-bar" :class="{ 'contact-bar-hidden': scrolled }">
      <LazySharedNavbarContactInfo
        hydrate-on-media-query="(min-width: 992px)"
      />
    </div>

    <div class="top" :class="{ en: $i18n.locale === 'en', scrolled: scrolled }">
      <header class="header-content">
        <LazySharedNavbarMobileNav
          class="mobile"
          hydrate-on-media-query="(max-width: 991px)"
        />

        <LazySharedNavbarPcNav
          class="pc"
          :scrolled="scrolled"
          hydrate-on-media-query="(min-width: 992px)"
        />
      </header>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";

const scrolled = ref(false);

const handleScroll = () => {
  // Use requestAnimationFrame for performance
  requestAnimationFrame(() => {
    scrolled.value = window.scrollY > 50;
  });
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll, { passive: true });
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});
</script>
<style lang="scss" scoped>
$transition-duration: 0.3s;
$header-height-desktop: 60px; // Adjusted height
$header-height-mobile: 60px;

.navbar-wrapper {
  position: relative;
  width: 100%;
  z-index: 1000;
}

.contact-bar {
  position: relative; // Changed from fixed to flow naturally at top
  width: 100%;
  z-index: 1002;
  background-color: #000000; // Black background per image
  transition: all $transition-duration ease;
  height: 50px; // Fixed height for top bar

  &.contact-bar-hidden {
    opacity: 0;
    pointer-events: none;
  }
}

.top {
  position: sticky;
  top: 0;
  width: 100%;
  z-index: 1002;
  transition: all $transition-duration ease;
  background-color: #ffffff;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);

  &.scrolled {
    position: fixed;
    top: 0;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
    height: 60px;

    .header-content {
      height: 60px;
    }
  }

  .header-content {
    width: 100%;
    height: $header-height-desktop;
    padding: 0; // Removed padding to let logo touch edges
    display: flex;
    justify-content: space-between;
    align-items: center;
    transition: height $transition-duration ease;

    @media (max-width: 991px) {
      padding: 0 20px;
      height: $header-height-mobile !important;
    }
  }

  @media (max-width: 991px) {
    position: fixed;
    top: 0;

    &:not(.scrolled) {
      top: 50px; // Push down by height of contact bar
    }
  }
}
</style>
