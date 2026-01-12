// server/api/global-data.get.ts
export default defineCachedEventHandler(
  async (event) => {
    const config = useRuntimeConfig();

    // 1. Define External APIs
    const MainMenueURL = `https://admin.pan-africa.net/api/v1/menus/GetMenuMaster?categoryId=1&pageSize=1000`;
    const MainSliderURL = `https://admin.pan-africa.net/api/blocks?categoryId=1&pageSize=1000`;
    const SocialsURL = `https://admin.pan-africa.net/api/v1/menus/GetMenuMaster?categoryId=2&pageSize=1000`;

    const fetchOptions = {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
        Accept: "application/json",
        "Accept-Language": "en-US,en;q=0.9",
        Origin: "https://nerva-online.com",
      },
    };

    try {
      // 2. Fetch all data in parallel
      // We use <any> here because we don't care about typing the 'Incoming' messy data,
      // we only care about typing the 'Outgoing' clean data.
      const [menuRes, sliderRes, socialsRes] = await Promise.all([
        $fetch<any>(MainMenueURL, fetchOptions),
        $fetch<any>(MainSliderURL, fetchOptions),
        $fetch<any>(SocialsURL, fetchOptions),
      ]);

      // ---------------------------------------------------------
      // 3. TRANSFORMERS (The logic to strip junk)
      // ---------------------------------------------------------

      // A. Recursive Menu Transformer
      // This loops through items, and if they have children, cleans them too.
      const cleanMenu = (item: any): any => {
        return {
          id: item.id,
          name: item.name,
          englishName: item.englishName,
          pageUrl: item.pageUrl,
          isActive: item.isActive,
          // Recursion happens here:
          children:
            item.children && item.children.length > 0
              ? item.children.map(cleanMenu)
              : [],
        };
      };

      // B. Slider Transformer
      const cleanSlider = (item: any) => ({
        id: item.id,
        name: item.name,
        englishName: item.englishName,
        urlField: item.urlField,
        isActive: item.isActive,
        image1: item.image1,
        image2: item.image2,
        description1: item.description1,
        englishDescription1: item.englishDescription1,
      });

      // C. Socials Transformer
      const cleanSocial = (item: any) => ({
        id: item.id,
        name: item.name,
        englishName: item.englishName,
        isActive: item.isActive,
        // Fallback: If 'url' is null in API, try 'pageUrl', otherwise empty string
        url: item.url || item.pageUrl || "",
      });

      // ---------------------------------------------------------
      // 4. Return Optimized Payload
      // ---------------------------------------------------------
      return {
        menu: (menuRes.items || []).map(cleanMenu),
        slider: (sliderRes.items || []).map(cleanSlider),
        socials: (socialsRes.items || []).map(cleanSocial),
      };
    } catch (err) {
      console.error("Global Data Fetch Error:", err);
      // Fail gracefully so the app doesn't crash
      return {
        menu: [],
        slider: [],
        socials: [],
      };
    }
  },
  {
    // Cache for 1 hour (3600 seconds)
    // swr: true means "Stale While Revalidate" -> Instant response from cache, updates in background
    maxAge: 3600,
    name: "global-data-cache",
    swr: true,
  }
);
