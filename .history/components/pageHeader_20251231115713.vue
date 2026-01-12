<template>
  <header class="page-header">
    <div
      class="bg-image"
      :style="{
        backgroundImage: `url(${bgImage || '/path-to-default-image.jpg'})`,
      }"
    ></div>

    <div class="overlay"></div>

    <div class="container h-100 position-relative d-flex align-items-center">
      <h1 class="display-3 fw-bold text-white mb-0" data-aos="fade-right">
        {{ title }}
      </h1>
    </div>

    <div class="breadcrumb-tab" data-aos="fade-up">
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
</template>

<script setup>
defineProps({
  title: String,
  bgImage: String,
  homeLabel: {
    type: String,
    default: "Home",
  },
  currentLabel: String,
});
</script>

<style lang="scss" scoped>
.page-header {
  position: relative;
  height: 400px;
  overflow: hidden;
  margin-bottom: 0;
  display: flex;
  align-items: center;
  // Deep medical blue gradient
  background: linear-gradient(135deg, #0077b6 0%, #023e8a 100%);
  position: relative;
  overflow: hidden;
  min-height: 300px; // Ensures enough height for the pattern to show
  display: flex;
  align-items: center;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0.12;

    // Larger circles (r='6') with wider spacing (80px)
    background-image: url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Ccircle fill='%23ffffff' cx='40' cy='40' r='6'/%3E%3C/g%3E%3C/svg%3E");
    background-size: 80px 80px;
  }

  // Adding a secondary, smaller decorative circle layer for depth
  &::after {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0.05;
    background-image: url("data:image/svg+xml,%3Csvg width='120' height='120' viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle fill='%23ffffff' cx='20' cy='20' r='15'/%3E%3C/svg%3E");
    background-size: 120px 120px;
    z-index: 0;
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
      rgba(0, 0, 0, 0.7) 0%,
      rgba(0, 0, 0, 0.3) 50%,
      rgba(0, 0, 0, 0) 100%
    );
    z-index: 2;
  }

  .container {
    z-index: 3;
    position: relative;
  }

  .breadcrumb-tab {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    z-index: 4;

    .tab-content {
      display: inline-flex;
      align-items: center;
      background: white;
      padding: 15px 30px 15px 20px;
      border-top-right-radius: 20px;
      border-top-left-radius: 20px;
      box-shadow: 0 -5px 15px rgba(0, 0, 0, 0.1);
      gap: 15px;

      [dir="rtl"] & {
        border-top-right-radius: 0;
        border-top-left-radius: 20px;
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
        font-size: 1.2rem;
      }

      .links {
        font-size: 0.9rem;
        font-weight: 600;
        letter-spacing: 1px;
        color: #333;
      }
    }
  }
}
</style>
