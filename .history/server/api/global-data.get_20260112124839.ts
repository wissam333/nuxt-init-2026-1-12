// server/api/global-data.get.ts
export default defineCachedEventHandler(
  async (event) => {
    const config = useRuntimeConfig();

    // 1. Define External APIs
    // (Fixed typo: MainMenueURL -> MainMenuURL)
    const MainMenuURL = `https://admin.pan-africa.net/api/v1/menus/GetMenuMaster?categoryId=1&pageSize=1000`;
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
      const [menuRes, sliderRes, socialsRes] = await Promise.all([
        $fetch<any>(MainMenuURL, fetchOptions),
        $fetch<any>(MainSliderURL, fetchOptions),
        $fetch<any>(SocialsURL, fetchOptions),
      ]);

      // ---------------------------------------------------------
      // 3. TRANSFORMERS
      // ---------------------------------------------------------

      // A. Recursive Menu Transformer
      const cleanMenu = (item: any): any => {
        return {
          id: item.id,
          name: item.name,
          englishName: item.englishName,
          pageUrl: item.pageUrl,
          isActive: item.isActive,
          type: item.type, // Added: Crucial for distinguishing Dropdowns vs Links
          // Recursion:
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
        // Logic: In your data 'url' was null but 'pageUrl' was "/9".
        // This preserves the fallback so the link isn't empty.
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
      return {
        menu: [],
        slider: [],
        socials: [],
      };
    }
  },
  {
    // CONFIGURATION
    // maxAge: Cache duration in seconds (1 hour)
    maxAge: 3600,
    name: "global-data-cache",
    // swr: Return stale cache immediately, then refresh in background
    swr: true,
  }
);
