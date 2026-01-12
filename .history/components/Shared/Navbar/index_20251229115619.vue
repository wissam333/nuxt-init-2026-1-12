<template>
  <div class="navbar-wrapper">
    <div
      class="contact-bar"
      :class="{
        'contact-bar-hidden': scrolled,
      }"
    >
      <SharedNavbarContactInfo v-if="!scrolled || !mobile" />
    </div>

    <div
      class="top"
      :class="{
        en: $i18n.locale === 'en',
        scrolled: scrolled,
      }"
    >
      <header class="header-content">
        <SharedNavbarMobileNav v-if="mobile"></SharedNavbarMobileNav>
        <SharedNavbarPcNav :scrolled="scrolled" v-else></SharedNavbarPcNav>
      </header>
    </div>
  </div>
</template>

<script setup>
let mobile = ref(false);
let scrolled = ref(false);

const checkWindowSize = () => {
  mobile.value = window.matchMedia("(max-width: 991px)").matches;
};

const handleScroll = () => {
  const currentScrollY = window.scrollY;
  scrolled.value = currentScrollY > 40;
};

onMounted(() => {
  checkWindowSize();
  window.addEventListener("resize", checkWindowSize);
  window.addEventListener("scroll", handleScroll);
});

onUnmounted(() => {
  window.removeEventListener("resize", checkWindowSize);
  window.removeEventListener("scroll", handleScroll);
});
</script>

<style lang="scss" scoped>
$transition-duration: 0.3s;
$header-height-desktop: 100px; // Adjusted height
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
    margin-top: -50px; // Hide by pulling up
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
  box-shadow: 0 2px 10px rgba(0,0,0,0.05);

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