<template>
  <div>
    <ElementsLoader />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup>
const { locale } = useI18n();

// 1. Fetch data from our internal server route
// useFetch automatically handles SSR hydration and duplicates
const { data: globalData } = await useFetch("/api/global", {
  key: "app-global-data", // Unique key ensures data is shared between server & client
  lazy: false, // We want to block navigation until this loads (critical layout data)
});

// 2. Populate your global state composables
// We watch globalData just in case, but on initial load, it will be populated
if (globalData.value) {
  useMenus().value = globalData.value.menu;
  useMainSlider().value = globalData.value.slider;
  useMenusSocial().value = globalData.value.socials;
}

// 3. Head Management
const titles = { en: "Nerva", ar: "نيرفا" };
useHead({
  title: () => titles[locale.value],
});
</script>

<style lang="scss" scoped></style>
