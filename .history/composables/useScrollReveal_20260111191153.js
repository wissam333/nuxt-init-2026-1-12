// composables/useScrollReveal.ts
export const useScrollReveal = (threshold = 0.1) => {
  const target = ref(null);
  const isVisible = ref(false);

  // Use the VueUse observer
  const { stop } = useIntersectionObserver(
    target,
    ([{ isIntersecting }]) => {
      if (isIntersecting) {
        isVisible.value = true;
        // Stop observing once visible to save memory/resources
        stop();
      }
    },
    { threshold }
  );

  return {
    target,
    isVisible,
  };
};
