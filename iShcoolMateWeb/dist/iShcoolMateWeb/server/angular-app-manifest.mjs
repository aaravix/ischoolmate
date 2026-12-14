
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: "/",
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "preload": [
      "chunk-YZRNB4ZQ.js"
    ],
    "route": "/"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-P7ZDDSWH.js"
    ],
    "route": "/login"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-GCCVKVSJ.js"
    ],
    "route": "/dashboard"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-GCCVKVSJ.js"
    ],
    "route": "/dashboard/admin"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-GCCVKVSJ.js"
    ],
    "route": "/dashboard/students"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-GCCVKVSJ.js"
    ],
    "route": "/dashboard/attendance"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-GCCVKVSJ.js"
    ],
    "route": "/dashboard/assignments"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-GCCVKVSJ.js"
    ],
    "route": "/dashboard/leave"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-GCCVKVSJ.js"
    ],
    "route": "/dashboard/messages"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-GCCVKVSJ.js"
    ],
    "route": "/dashboard/notifications"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-GCCVKVSJ.js"
    ],
    "route": "/dashboard/change-password"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-GCCVKVSJ.js"
    ],
    "route": "/dashboard/reset-password"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-GCCVKVSJ.js"
    ],
    "route": "/dashboard/teachers"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-GCCVKVSJ.js"
    ],
    "route": "/dashboard/staff"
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
    "index.csr.html": {size: 8269, hash: "002114acaeb2644bc84f2a8702e3940790df16f4e7bce089b1f2aa51046e38dd", text: () => import("./assets-chunks/index_csr_html.mjs").then(m => m.default)},
    "index.server.html": {size: 1204, hash: "9eb10aaf1a7ea1804ca83d96d615575ab91e2d44dfa03b8bd8fabde128894875", text: () => import("./assets-chunks/index_server_html.mjs").then(m => m.default)},
    "login/index.html": {size: 21207, hash: "504d89770a5370cc09193bae1f14a6b968d1d7774e1a792f3b9b1a53569e094c", text: () => import("./assets-chunks/login_index_html.mjs").then(m => m.default)},
    "index.html": {size: 24429, hash: "d9feae7663b0c55824f4abcd668569925a3d624bad08deebf31d4a332b7c19bc", text: () => import("./assets-chunks/index_html.mjs").then(m => m.default)},
    "forgot-password/index.html": {size: 17431, hash: "12150fd9830f14e7a4027d4373b8752dfab44100c3406d25e09edd9859d7f98e", text: () => import("./assets-chunks/forgot-password_index_html.mjs").then(m => m.default)},
    "styles-3AMAJEMK.css": {size: 24824, hash: "raB9hIdiAWc", text: () => import("./assets-chunks/styles-3AMAJEMK_css.mjs").then(m => m.default)}
  },
};
