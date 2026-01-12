export const useAppSeo = (title, description, image) => {
  const {
    public: { apiBase },
  } = useRuntimeConfig();
  const route = useRoute();
  const { locale } = useI18n(); // Detect language for htmlAttrs

  const seoImage = image
    ? image.startsWith("http")
      ? image
      : `${apiBase}${image}`
    : "/logo/logo.png"; // Use Nerva's default OG image

  // Update this to your Nerva production URL
  const canonical = `https://nerva-online.com${route.path}`;

  useSeoMeta({
    title: `${title} | ${locale.value === "ar" ? "نيرفا" : "Nerva"}`, // Changed brand name
    ogTitle: title,
    description: description,
    ogDescription: description,
    ogImage: seoImage,
    twitterCard: "summary_large_image",
  });

  useHead({
    link: [{ rel: "canonical", href: canonical }],
    // Dynamically set lang based on current locale
    htmlAttrs: { lang: locale.value },
  });
};
