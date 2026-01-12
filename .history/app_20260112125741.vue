<template>
  <div>
    <ElementsLoader />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup>
// NOTE: before uncomment add vaild api for the server/api/global-data.get.ts
// const { data: globalData } = await useAsyncData("globalData", () =>
//   $fetch("/api/global-data")
// );

const { locale } = useI18n();

// if (globalData.value) {
//   const activeSortedMenus = globalData.value.menu?.filter((i) => i.isActive);
//   useMenus().value = activeSortedMenus || [];
//   useMainSlider().value = globalData.value.slider || [];
//   useMenusSocial().value = globalData.value.socials || [];
// }

// 3. Page Title
const titles = { en: "Pan Africa", ar: "عموم أفريقيا" };
useHead({
  title: () => titles[locale.value],
});

// Dynamic Page Title Template
useHead({
  htmlAttrs: {
    lang: computed(() => locale.value),
    dir: computed(() => (locale.value === "ar" ? "rtl" : "ltr")),
  },
});

// Global Default Meta
useSeoMeta({
  ogSiteName: "NERVA",
  twitterCard: "summary_large_image",
  ogImage: "/logo/logo-web.png",
});
</script>
