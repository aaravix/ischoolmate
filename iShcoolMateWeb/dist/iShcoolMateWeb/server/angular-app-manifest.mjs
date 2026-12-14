
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: "/",
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "preload": [
      "chunk-273HEKRZ.js"
    ],
    "route": "/"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-SLJSZH3K.js"
    ],
    "route": "/login"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-E6MJNM43.js",
      "chunk-O2KE55YD.js",
      "chunk-CQRQFVGN.js"
    ],
    "route": "/dashboard"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-7PP7J3IA.js",
      "chunk-O2KE55YD.js"
    ],
    "route": "/change-password"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-M6UF4JDO.js",
      "chunk-CQRQFVGN.js"
    ],
    "route": "/register"
  },
  {
    "renderMode": 2,
    "route": "/forgot-password"
  },
  {
    "renderMode": 2,
    "redirectTo": "/",
    "route": "/**"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    "index.csr.html": {size: 7729, hash: "fb7d8c312569cf7cb8f53e47dc8347bf7af47da264863e3813d98bbd212c3375", text: () => import("./assets-chunks/index_csr_html.mjs").then(m => m.default)},
    "index.server.html": {size: 1102, hash: "12ddd4456e5f9b230e460a7ca01d25a7d68b085b06bc599020b1c3652b6c62ad", text: () => import("./assets-chunks/index_server_html.mjs").then(m => m.default)},
    "change-password/index.html": {size: 240, hash: "db096474d521163c4f5fb7d700305222bcea1012b38583442ad232da75e59192", text: () => import("./assets-chunks/change-password_index_html.mjs").then(m => m.default)},
    "register/index.html": {size: 240, hash: "db096474d521163c4f5fb7d700305222bcea1012b38583442ad232da75e59192", text: () => import("./assets-chunks/register_index_html.mjs").then(m => m.default)},
    "dashboard/index.html": {size: 240, hash: "db096474d521163c4f5fb7d700305222bcea1012b38583442ad232da75e59192", text: () => import("./assets-chunks/dashboard_index_html.mjs").then(m => m.default)},
    "login/index.html": {size: 19617, hash: "0a24a91c6fab204bef31a6b21a2173245b77a67d79f36fd6758b247941d86160", text: () => import("./assets-chunks/login_index_html.mjs").then(m => m.default)},
    "index.html": {size: 23854, hash: "7ee8120546dbe8539a4b1a63be21d2264053a1a835a7715c77aea330817bcfe8", text: () => import("./assets-chunks/index_html.mjs").then(m => m.default)},
    "forgot-password/index.html": {size: 16561, hash: "059ecf9ef2e3299b5e555eae21f9fd4b874fc6453e0f4ca64426f3a34e48418d", text: () => import("./assets-chunks/forgot-password_index_html.mjs").then(m => m.default)},
    "styles-JHDTEPMF.css": {size: 23251, hash: "r+ixZHApLLE", text: () => import("./assets-chunks/styles-JHDTEPMF_css.mjs").then(m => m.default)}
  },
};
