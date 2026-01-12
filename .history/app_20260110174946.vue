<template>
  <div>
    <ElementsLoader />
    <NuxtLayout>
      <main>
        <NuxtPage />
      </main>
    </NuxtLayout>
  </div>
</template>

<script setup lang="ts">
const { data: globalData } = await useAsyncData("globalData", () =>
  $fetch("/api/global-data")
);

const { locale } = useI18n();

if (globalData.value) {
  const activeSortedMenus = globalData.value.menu?.filter(
    (i: any) => i.isActive
  );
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
