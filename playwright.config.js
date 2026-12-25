export default {
  testMatch: 'demo.spec.js',
  use: { baseURL: 'http://127.0.0.1:8137', channel: 'chrome' },
  webServer: { command: 'python -m http.server 8137 --bind 127.0.0.1', port: 8137 }
};
