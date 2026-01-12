// composables/useAwesomeNotify.ts
export async function useAwesomeNotify() {
  if (process.server) return null

  await import("awesome-notifications/dist/style.css")
  const { default: AWN } = await import("awesome-notifications")

  return new AWN()
}
