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

// 1. Fetch from our internal cached API
// lazy: false ensures this blocks navigation until data is ready (SSR friendly)
const { data: globalData } = await useAsyncData("globalData", () =>
  $fetch("/api/global-data")
);

// 2. Distribute data to state
// We use 'watch' or 'immediate execution' to ensure this updates if data changes
if (globalData.value) {
  const activeSortedMenus = globalData.value.menu?.items
    ?.filter((i) => i.isActive)
    .sort((a, b) => a.levelOrder - b.levelOrder);

  // Assuming these are composables that hold global state
  useMenus().value = activeSortedMenus || [];
  useMainSlider().value = globalData.value.slider?.items || [];
  useMenusSocial().value = globalData.value.socials || [];
}

// 3. Head Management
const titles = { en: "Pan Africa", ar: "عموم أفريقيا" };
useHead({
  title: () => titles[locale.value],
});
</script>
