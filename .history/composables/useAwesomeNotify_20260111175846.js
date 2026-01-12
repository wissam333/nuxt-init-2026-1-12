let awnInstance = null;
let loading = null;

export async function useAwesomeNotify() {
  if (process.server) return null;

  if (awnInstance) return awnInstance;

  if (!loading) {
    loading = (async () => {
      await import("awesome-notifications/dist/style.css");
      const module = await import("awesome-notifications");
      const AWN = module.default;
      awnInstance = new AWN();
      return awnInstance;
    })();
  }

  return loading;
}
