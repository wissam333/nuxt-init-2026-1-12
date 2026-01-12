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
background: linear-gradient(135deg, #0077b6 0%, #023e8a 100%);
  position: relative;
  
  // Optional: Add a subtle pattern overlay using a tiny repeated PNG or SVG
  &::before {
    content: '';
    position: absolute;
    top: 0; left: 0; width: 100%; height: 100%;
    opacity: 0.1;
    background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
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
