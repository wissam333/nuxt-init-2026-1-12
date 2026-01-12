<template>
  <ClientOnly>
    <div
      class="pointer changelan"
      :class="$i18n.locale === 'ar' ? 'ar' : 'en'"
      @click="toggleLang"
    >
      <Icon name="i-ph-translate-bold" size="22" />
      {{ $i18n.locale == "ar" ? "English" : "العربية" }}
    </div>

    <template #fallback>
      <div class="pointer changelan" :style="`color: ${color};`">
        <span style="opacity: 0">...</span>
      </div>
    </template>
  </ClientOnly>
</template>

<script setup>
const { locale, setLocale } = useI18n();

const toggleLang = () => {
  const newLang = locale.value === "ar" ? "en" : "ar";
  setLocale(newLang);
};
</script>

<style lang="scss" scoped>
.changelan {
  font-size: 14px;
  color: var(--text-color);
  display: flex;
  align-items: center;
  gap: 10px;
  background: none;
  border: none;
  color: #333;
  font-size: 16px;
  cursor: pointer;
  padding: 10px;
  border-radius: 6px;
  transition: all 0.3s ease;

  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
    color: var(--accent-color);
  }
  cursor: pointer;
  &.en {
    font-family: alinma, "Arial", "sans-serif";
  }
  &.ar {
    font-family: Poppins, sans-serif;
  }
}
</style>
