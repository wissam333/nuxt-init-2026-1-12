<template>
  <div class="pc-nav-content">
    <nuxt-link to="/" class="logo-wrapper">
      <div class="logo-container">
         <img src="/logo/logo2.png" alt="Pan Africa" class="main-logo" />
      </div>
    </nuxt-link>

    <div class="nav-links-wrapper">
      <ul class="main-menu">
        <li
          v-for="menu in Menus"
          :key="menu.id"
          class="menu-item"
        >
          <div v-if="menu.type == 'Drop Down Menu'" class="dropdown-wrapper">
            <div class="menu-link has-dropdown">
              {{ locale === "ar" ? menu.name : menu.englishName }}
              <Icon name="material-symbols:arrow-drop-down-rounded" size="20px" />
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

// Exact Menu Items from the Image
const Menus = ref([
  { id: 1, type: "Link", name: "الرئيسية", englishName: "Home", pageUrl: "/" },
  { id: 2, type: "Link", name: "من نحن", englishName: "About us", pageUrl: "/about" },
  { id: 3, type: "Link", name: "خدمات الرعاية الصحية", englishName: "Comprehensive Healthcare Services", pageUrl: "/services" },
  { id: 4, type: "Link", name: "الابتكار والصحة الرقمية", englishName: "Innovation & Digital Health", pageUrl: "/innovation" },
  { id: 5, type: "Link", name: "قيمنا الجوهرية", englishName: "Our Core Values", pageUrl: "/values" },
  { id: 6, type: "Link", name: "برنامج الامتثال", englishName: "Anti-Fraud Compliance Program", pageUrl: "/compliance" },
  { id: 7, type: "Link", name: "المركز الإعلامي", englishName: "Media Center", pageUrl: "/media" },
  { id: 8, type: "Link", name: "اتصل بنا", englishName: "Contact us", pageUrl: "/contact" },
]);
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
  justify-content: flex-start; // Align links to the right (or center based on pref)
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

    &:hover, &.router-link-active {
      color: $text-hover;
    }
  }
}

// Dropdown Styles
.dropdown-wrapper {
  position: relative;
  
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
  left: 0;
  transform: translateY(10px);
  z-index: 1005;
  min-width: 220px;
  padding-top: 15px;
  background: white;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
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
</style>