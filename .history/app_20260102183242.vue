<template>
  <div>
    <ElementsLoader />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
// 1. Fetch from our internal OPTIMIZED server route
// Nuxt will automatically infer the types from the server file return value
const { data: globalData } = await useAsyncData("globalData", () =>
  $fetch("/api/global-data")
);

const { locale } = useI18n();

// 2. Distribute the cleaned data
if (globalData.value) {
  // Logic for menus
  const activeSortedMenus = globalData.value.menu?.filter(
    (i: any) => i.isActive
  );
  // If you need sorting by levelOrder, ensure you add 'levelOrder' to the server transformer first.
  // Based on your requested fields, you didn't ask for levelOrder, so I assume sorting is not needed or handled by index.

  useMenus().value = activeSortedMenus || [];
  useMainSlider().value = globalData.value.slider || [];
  useMenusSocial().value = globalData.value.socials || [];
}

// 3. Page Title
const titles: Record<string, string> = { en: "Pan Africa", ar: "عموم أفريقيا" };
useHead({
  title: () => titles[locale.value],
});
</script>
