// plugins/notifications.client.ts
import AWN from "awesome-notifications";
import "awesome-notifications/dist/style.css"; // Imported here instead of nuxt.config

export default defineNuxtPlugin(() => {
  const options = {
    // your options
  };
  const notifier = new AWN(options);

  return {
    provide: {
      awn: notifier
    }
  };
});