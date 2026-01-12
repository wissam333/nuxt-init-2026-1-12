export default defineNuxtRouteMiddleware((to) => {
  if (process.client) {
    console.log(useAuth().value);

    if (!useAuth().value.isAuthenticated) {
      return navigateTo("/auth/login");
    }
  }
});
