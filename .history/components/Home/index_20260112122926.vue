<template>
  <div style="overflow: hidden; height: 200vh" :key="locale">
    <!-- NOTE: before uncomment main-img add vaild api for the server/api/global-data.get.ts  -->

    <!-- <home-main-img></home-main-img> -->

    <!-- this is example there is no home-Healthcare-Services component -->
    <!-- <lazy-home-Healthcare-Services
      hydrate-on-visible
    ></lazy-home-Healthcare-Services> -->
  </div>
  <div></div>
</template>

<script setup>
const { locale } = useI18n();
</script>

<style lang="scss" scoped></style>
