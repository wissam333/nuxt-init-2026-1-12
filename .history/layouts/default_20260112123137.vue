<template>
  <div>
    <div :class="locale == 'ar' ? 'bodyAR' : 'bodyEN'">
      <SharedNavbar />
      <main id="main-content">
        <slot />
      </main>

      <!-- NOTE: before uncomment add vaild api for the server/api/global-data.get.ts  -->
      <!-- <LazySharedFooter hydrate-on-visible /> -->
    </div>
  </div>
</template>

<script setup>
const { locale } = useI18n();
</script>
<style lang="scss" scoped></style>
