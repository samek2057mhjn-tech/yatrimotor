const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://p2-admin-dash-qa.vercel.app/",
    viewportWidth: 1500,
    viewportHeight: 700,
    },
  },
);
