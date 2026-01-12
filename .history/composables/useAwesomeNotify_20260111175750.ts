let awnInstance: any = null
let loading: Promise<any> | null = null

export async function useAwesomeNotify() {
  if (process.server) return null

  if (awnInstance) return awnInstance

  if (!loading) {
    loading = (async () => {
      await import("awesome-notifications/dist/style.css")
      const { default: AWN } = await import("awesome-notifications")
      awnInstance = new AWN()
      return awnInstance
    })()
  }

  return loading
}
