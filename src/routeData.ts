import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

// Show the sidebar / mobile menu on every page, including the splash home page
export const onRequest = defineRouteMiddleware((context) => {
  context.locals.starlightRoute.hasSidebar = true;
});
