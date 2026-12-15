const { getDefaultConfig } = require('expo/metro-config');
const axios = require('axios');

const config = getDefaultConfig(__dirname);
const https = require('node:https');

// Only the optional Expo Web preview uses this local, read-only route.
// Accept three published index files or one public guide. Never forward keys.
config.server.enhanceMiddleware = next => async (req, res, done) => {
  const prefix = '/guide-preview';
  if (!req.url.startsWith(prefix + '/')) return next(req, res, done);
  const path = req.url.slice(prefix.length);
  const isIndex = /^\/sitemap\/guide(_2|_3)?\.xml$/.test(path);
  const isGuide = /^\/Guide\/[^/?#\\]+\/\d+$/.test(path);
  if (req.method !== 'GET' || (!isIndex && !isGuide)) {
    res.writeHead(404).end();
    return;
  }
  try {
    const result = await axios.get('https://www.ifixit.com' + path, {
      timeout: 26000, responseType: 'text', maxContentLength: 7000000,
      httpsAgent: new https.Agent({ keepAlive: false }),
    });
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.end(result.data);
  } catch (error) {
    res.writeHead(error.response?.status || 502).end();
  }
};

module.exports = config;
