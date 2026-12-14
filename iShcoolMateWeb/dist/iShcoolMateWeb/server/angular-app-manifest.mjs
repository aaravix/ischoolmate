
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
      "chunk-LTGOOMMF.js"
    ],
    "route": "/login"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-OGMKSI7B.js"
    ],
    "route": "/dashboard"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-OGMKSI7B.js"
    ],
    "route": "/dashboard/admin"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-OGMKSI7B.js"
    ],
    "route": "/dashboard/register"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-OGMKSI7B.js"
    ],
    "route": "/dashboard/students"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-OGMKSI7B.js"
    ],
    "route": "/dashboard/attendance"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-OGMKSI7B.js"
    ],
    "route": "/dashboard/assignments"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-OGMKSI7B.js"
    ],
    "route": "/dashboard/leave"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-OGMKSI7B.js"
    ],
    "route": "/dashboard/messages"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-OGMKSI7B.js"
    ],
    "route": "/dashboard/notifications"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-OGMKSI7B.js"
    ],
    "route": "/dashboard/change-password"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-OGMKSI7B.js"
    ],
    "route": "/dashboard/reset-password"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-OGMKSI7B.js"
    ],
    "route": "/dashboard/teachers"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-OGMKSI7B.js"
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
    "index.csr.html": {size: 8760, hash: "337840de606251703e408798585a9d41122b0c9590f6a72eb32a7278b201b7ff", text: () => import("./assets-chunks/index_csr_html.mjs").then(m => m.default)},
    "index.server.html": {size: 1204, hash: "b0029ab8823224122e89f1e3f848bea645a4acd636c9fc1681678b90f71fa9b0", text: () => import("./assets-chunks/index_server_html.mjs").then(m => m.default)},
    "index.html": {size: 24933, hash: "6ac5af3408e76ef9a6c21a77e7017e2ceb0f7640bb20a9eb1a6fbb21428c2b58", text: () => import("./assets-chunks/index_html.mjs").then(m => m.default)},
    "forgot-password/index.html": {size: 17935, hash: "28be0b698f4edaa02f896b82f524560f8a0e8077324848cadebdcae33fa271d2", text: () => import("./assets-chunks/forgot-password_index_html.mjs").then(m => m.default)},
    "login/index.html": {size: 21708, hash: "d64af58d4884ab72de4143e99a09b6013c2b9c08934ec8de7f3109d929de0f4d", text: () => import("./assets-chunks/login_index_html.mjs").then(m => m.default)},
    "styles-OBPFTIP4.css": {size: 27440, hash: "5ZRzL1rAkgY", text: () => import("./assets-chunks/styles-OBPFTIP4_css.mjs").then(m => m.default)}
  },
};
