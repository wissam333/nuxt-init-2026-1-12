<template>
  <div class="pc-nav-content">
    <nuxt-link to="/" class="logo-wrapper">
      <div class="logo-container">
        <NuxtImg
          src="/logo/logo2.png"
          alt="Pan Africa"
          class="main-logo"
          preload
          fetchpriority="high"
          loading="eager"
          width="180"
          height="60"
          format="webp"
          fit="contain"
          background="transparent"
        />
      </div>
    </nuxt-link>

    <div class="nav-links-wrapper">
      <ul class="main-menu">
        <li v-for="menu in useMenus().value" :key="menu.id" class="menu-item">
          <div v-if="menu.type == 'Drop Down Menu'" class="dropdown-wrapper">
            <div class="menu-link has-dropdown">
              {{ locale === "ar" ? menu.name : menu.englishName }}
              <Icon
                name="material-symbols:arrow-drop-down-rounded"
                size="20px"
              />
            </div>
            <div class="dropdown-content">
              <nuxt-link
                v-for="child in menu.children"
                :key="child.id"
                :to="child.pageUrl"
                class="dropdown-child"
              >
                {{ locale === "ar" ? child.name : child.englishName }}
              </nuxt-link>
            </div>
          </div>

          <div v-else>
            <nuxt-link class="menu-link" :to="menu.pageUrl">
              {{ locale === "ar" ? menu.name : menu.englishName }}
            </nuxt-link>
          </div>
        </li>
      </ul>

      <div>
        <!-- Contact Button -->
        <nuxt-link to="/contact" class="contact-btn">
          <span>{{ locale === "ar" ? "اتصل بنا" : "Contact Us" }}</span>
          <Icon name="ic:round-arrow-outward" size="20" class="ms-1" />
        </nuxt-link>
      </div>
    </div>
  </div>
</template>

<script setup>
const { locale } = useI18n();
const props = defineProps({
  scrolled: {
    type: Boolean,
    default: false,
  },
});
</script>

<style lang="scss" scoped>
// Variables
$lime-green: #b8d91a; // Matched from image
$text-gray: #555555;
$text-hover: #b8d91a;

.pc-nav-content {
  display: flex;
  align-items: center;
  width: 100%;
  height: 100%;
}

// Logo Styling
.logo-wrapper {
  height: 100%;
  text-decoration: none;
  flex-shrink: 0;
  background-color: $lime-green;
}

.logo-container {
  background-color: $lime-green;
  height: 100%;
  padding: 0 40px; // Wide padding for the green box
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    max-width: 180px; // Adjust based on your actual logo file
    height: auto;
  }
}

// Navigation Styling
.nav-links-wrapper {
  flex-grow: 1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-left: 30px;
  padding-right: 30px;
}

.main-menu {
  display: flex;
  list-style: none;
  margin: 0;
  padding: 0;
  align-items: center;
  flex-wrap: wrap; // Allow wrap if titles are too long
}

.menu-item {
  margin: 0 12px; // Spacing between links

  .menu-link {
    color: $text-gray;
    font-size: 14px;
    text-decoration: none;
    transition: color 0.3s ease;
    cursor: pointer;
    white-space: nowrap;
    display: flex;

    &:hover,
    &.router-link-active {
      color: $text-hover;
    }
  }
}

// Dropdown Styles
.dropdown-wrapper {
  position: relative;
  padding: 20px 0px;
  &:hover .dropdown-content {
    visibility: visible;
    opacity: 1;
    transform: translateY(0);
  }
}

.dropdown-content {
  visibility: hidden;
  opacity: 0;
  position: absolute;
  top: 100%;
  inset-inline-start: 0;
  transform: translateY(10px);
  z-index: 1005;
  min-width: 220px;
  margin-top: 0px;
  background: white;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;

  .dropdown-child {
    display: block;
    padding: 10px 15px;
    color: $text-gray;
    text-decoration: none;
    font-size: 14px;
    border-bottom: 1px solid #f0f0f0;

    &:hover {
      background: #f9f9f9;
      color: $text-hover;
    }
  }
}

@media (max-width: 1300px) {
  .menu-item {
    margin: 0 8px;
    .menu-link {
      font-size: 12px;
    }
  }
  .logo-container {
    padding: 0 20px;
  }
}
.contact-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  padding: 8px 16px;
  background-color: var(--accent-color);
  color: white;
  border: none;
  font-weight: 500;
  font-size: 16px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
}

.contact-btn::after {
  content: "";
  position: absolute;
  top: -50%;
  left: -60%;
  width: 20%;
  height: 200%;
  background: rgba(255, 255, 255, 0.4);
  transform: rotate(30deg);
  transition: all 0.6s ease;
}

.contact-btn:hover {
  background-color: #39d3ee;
  transform: translateY(-2px);
}

.contact-btn:hover::after {
  left: 120%;
}
</style>
