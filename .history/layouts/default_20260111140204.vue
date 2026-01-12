<template>
  <div>
    <div :class="locale == 'ar' ? 'bodyAR' : 'bodyEN'">
      <SharedNavbar />
        <slot />
      <LazySharedFooter />
    </div>
  </div>
</template>

<script setup>
const { locale } = useI18n();
</script>
<style lang="scss" scoped></style>
