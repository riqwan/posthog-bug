import { defineConfig, Modules } from "@medusajs/framework/utils";

process.env.POSTHOG_EVENTS_KEY = "";
process.env.POSTHOG_HOST = "https://eu.i.posthog.com";
process.env.ANTHROPIC_API_KEY = "";

if (!process.env.POSTHOG_EVENTS_KEY) {
  throw new Error("POSTHOG_EVENTS_KEY is not set");
}

if (!process.env.POSTHOG_HOST) {
  throw new Error("POSTHOG_HOST is not set");
}

if (!process.env.ANTHROPIC_API_KEY) {
  throw new Error("ANTHROPIC_API_KEY is not set");
}

module.exports = defineConfig({
  projectConfig: {
    databaseUrl: process.env.DATABASE_URL,
    http: {
      storeCors: process.env.STORE_CORS || "*",
      adminCors: process.env.ADMIN_CORS || "*",
      authCors: process.env.AUTH_CORS || "*",
      jwtSecret: process.env.JWT_SECRET || "supersecret",
      cookieSecret: process.env.COOKIE_SECRET || "supersecret",
    },
  },
  modules: [
    {
      key: Modules.ANALYTICS,
      resolve: "@medusajs/medusa/analytics",
      options: {
        providers: [
          {
            resolve: "@medusajs/medusa/analytics-posthog",
            options: {
              posthogEventsKey: process.env.POSTHOG_EVENTS_KEY,
              posthogHost: process.env.POSTHOG_HOST,
            },
          },
        ],
      },
    },
  ],
});
