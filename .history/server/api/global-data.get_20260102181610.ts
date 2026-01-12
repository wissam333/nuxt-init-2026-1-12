// server/api/global-data.get.ts
export default defineCachedEventHandler(async (event) => {
  const config = useRuntimeConfig()
  
  // Define external URLs
  const MainMenueURL = `https://admin.pan-africa.net/api/v1/menus/GetMenuMaster?categoryId=1&pageSize=1000`
  const MainSliderURL = `https://admin.pan-africa.net/api/blocks?categoryId=1&pageSize=1000`
  const SocialsURL = `https://admin.pan-africa.net/api/v1/menus/GetMenuMaster?categoryId=2&pageSize=1000`

  const fetchOptions = {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
      Accept: "application/json",
      "Accept-Language": "en-US,en;q=0.9",
      Origin: "https://nerva-online.com",
    },
  }

  try {
    // Run fetches in parallel
    const [menu, slider, socials] = await Promise.all([
      $fetch(MainMenueURL, fetchOptions),
      $fetch(MainSliderURL, fetchOptions),
      $fetch(SocialsURL, fetchOptions),
    ])

    // Optional: Transform data here to reduce payload size before sending to client
    // e.g., return menu.items.map(m => ({ id: m.id, title: m.title }))

    return {
      menu,
      slider,
      socials
    }
  } catch (err) {
    console.error("Server API Fetch Error:", err)
    // Return empty structure to prevent app crash
    return { menu: null, slider: null, socials: null }
  }
}, {
  // CONFIGURATION FOR PERFORMANCE
  maxAge: 60 * 60, // Cache this response for 1 hour (3600 seconds)
  name: 'global-data-cache',
  swr: true, // Stale-While-Revalidate: Serve old data instantly while fetching new data in background
})