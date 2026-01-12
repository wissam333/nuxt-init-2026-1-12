<template>
  <div style="overflow: hidden" :key="locale">
    <home-main-img></home-main-img>
    <lazy-home-Healthcare-Services
      hydrate-on-visible
    ></lazy-home-Healthcare-Services>
    <lazy-home-About hydrate-on-visible></lazy-home-About>
    <lazy-home-Values hydrate-on-visible></lazy-home-Values>
    <lazy-home-Digital-Health hydrate-on-visible></lazy-home-Digital-Health>
    <lazy-home-Ethics hydrate-on-visible></lazy-home-Ethics>
    <lazy-home-Compliance hydrate-on-visible></lazy-home-Compliance>
    <lazy-home-Impact hydrate-on-visible></lazy-home-Impact>
    <lazy-home-Contact hydrate-on-visible></lazy-home-Contact>
  </div>
  <div></div>
</template>

<script setup>
const { locale } = useI18n();
</script>

<style lang="scss" scoped></style>
