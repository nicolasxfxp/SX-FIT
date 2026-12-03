const app = require('./app.json').expo;

module.exports = ({ config }) => ({
  ...config,
  ...app,
  android: {
    ...app.android,
    config: {
      ...app.android?.config,
      googleMaps: {
        apiKey: process.env.GOOGLE_MAPS_API_KEY || ''
      }
    }
  }
});
