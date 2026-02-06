const { defineConfig } = require('cypress')

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://www.amazon.com',
    setupNodeEvents(on, config) {
      // Configuration des plugins
      return config
    },
    viewportWidth: 1280,
    viewportHeight: 720,
    video: false,
    specPattern: 'cypress/e2e/**/*.{js,jsx,ts,tsx}',
    supportFile: 'cypress/support/e2e.js'
  },
  env: {
    apiUrl: 'https://api.amazon.com'
  },
  screenshotsFolder: 'cypress/results/screenshots',
  videosFolder: 'cypress/results/videos',
  trashAssetsBeforeRuns: true,
  reporter: 'mochawesome',
  reporterOptions: {
    reportDir: 'cypress/results/reports',
    overwrite: false,
    html: true,
    json: true,
    timestamp: 'mmddyyyy_HHMMss'
  }
})