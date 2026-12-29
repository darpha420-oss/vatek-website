globalThis.__nitro_main__ = import.meta.url;
import "./_libs/unenv.mjs";

import { H as HookableCore } from "./_libs/hookable.mjs";
import { d as defineLazyEventHandler, H as HTTPError, a as H3Core } from "./_libs/h3.mjs";
import { c as FastResponse } from "./_libs/srvx.mjs";


import "./_libs/rou3.mjs";





function lazyService(loader) {
  let promise, mod;
  return {
    fetch(req) {
      if (mod) {
        return mod.fetch(req);
      }
      if (!promise) {
        promise = loader().then((_mod) => mod = _mod.default || _mod);
      }
      return promise.then((mod2) => mod2.fetch(req));
    }
  };
}
const services = {
  ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs"))
};
globalThis.__nitro_vite_envs__ = services;
const assets = {
  "/sitemap.xml": {
    "type": "application/xml",
    "etag": '"aef-iBBIuqchNNtg/WNd3l1Jb/iIknI"',
    "mtime": "2026-12-22T15:35:49.970Z",
    "size": 2799,
    "path": "../public/sitemap.xml"
  },
  "/robots.txt": {
    "type": "text/plain; charset=utf-8",
    "etag": '"45-LSqGf/QstyYtDuuuQu/SNE2XXUw"',
    "mtime": "2026-12-11T14:34:30.000Z",
    "size": 69,
    "path": "../public/robots.txt"
  },
  "/fonts/font-2.woff2": {
    "type": "font/woff2",
    "etag": '"bcf0-F5X2UGD4ht5aiE8NIvR/qBczzLc"',
    "mtime": "2026-12-24T13:07:48.548Z",
    "size": 48368,
    "path": "../public/fonts/font-2.woff2"
  },
  "/fonts/font-1.woff2": {
    "type": "font/woff2",
    "etag": '"48ac-H5ZXCWBriIMIJsRe8OvP40hKpnQ"',
    "mtime": "2026-12-24T13:07:47.810Z",
    "size": 18604,
    "path": "../public/fonts/font-1.woff2"
  },
  "/fonts/font-3.woff2": {
    "type": "font/woff2",
    "etag": '"bcf0-F5X2UGD4ht5aiE8NIvR/qBczzLc"',
    "mtime": "2026-12-24T13:07:48.795Z",
    "size": 48368,
    "path": "../public/fonts/font-3.woff2"
  },
  "/fonts/font-4.woff2": {
    "type": "font/woff2",
    "etag": '"bcf0-F5X2UGD4ht5aiE8NIvR/qBczzLc"',
    "mtime": "2026-12-24T13:07:49.008Z",
    "size": 48368,
    "path": "../public/fonts/font-4.woff2"
  },
  "/fonts/font-5.woff2": {
    "type": "font/woff2",
    "etag": '"bcf0-F5X2UGD4ht5aiE8NIvR/qBczzLc"',
    "mtime": "2026-12-24T13:07:49.169Z",
    "size": 48368,
    "path": "../public/fonts/font-5.woff2"
  },
  "/assets/activity-CyO1GRU9.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"eb-AVk1UM6dwRNDM+azvMHJjeNwlRg"',
    "mtime": "2026-12-24T15:46:49.785Z",
    "size": 235,
    "path": "../public/assets/activity-CyO1GRU9.js"
  },
  "/fonts/font-6.woff2": {
    "type": "font/woff2",
    "etag": '"7ac8-TycgbEscr4t4BVl/y8aSL/WAXao"',
    "mtime": "2026-12-24T13:07:49.273Z",
    "size": 31432,
    "path": "../public/fonts/font-6.woff2"
  },
  "/fonts/font-7.woff2": {
    "type": "font/woff2",
    "etag": '"7ac8-TycgbEscr4t4BVl/y8aSL/WAXao"',
    "mtime": "2026-12-24T13:07:49.460Z",
    "size": 31432,
    "path": "../public/fonts/font-7.woff2"
  },
  "/assets/blog.index-CL_h7ZaU.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"114a-dPJ7DTaGlRqpI8fjUklk2jG413Q"',
    "mtime": "2026-12-24T15:46:49.787Z",
    "size": 4426,
    "path": "../public/assets/blog.index-CL_h7ZaU.js"
  },
  "/assets/admin-g_7nIACT.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"8ccb-BGR3dNU2NKqc1qIWysNUQairREA"',
    "mtime": "2026-12-24T15:46:49.784Z",
    "size": 36043,
    "path": "../public/assets/admin-g_7nIACT.js"
  },
  "/fonts/fonts.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"982-zmYVvL2vNwoXlD0r9H7dssAatLc"',
    "mtime": "2026-12-24T13:07:49.461Z",
    "size": 2434,
    "path": "../public/fonts/fonts.css"
  },
  "/assets/chart-column-c3DKfgNk.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"214-mptI9A2QDGM1H2+AeCGzCUOmprM"',
    "mtime": "2026-12-24T15:46:49.785Z",
    "size": 532,
    "path": "../public/assets/chart-column-c3DKfgNk.js"
  },
  "/assets/arrow-right-D9BNq_jk.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"a6-L3iv1Oq91ThujlvK7dAqfv78KDo"',
    "mtime": "2026-12-24T15:46:49.786Z",
    "size": 166,
    "path": "../public/assets/arrow-right-D9BNq_jk.js"
  },
  "/assets/check-Dk7u-t0v.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"78-jWRtRJMY+YM97+5wzh9whGF+P6o"',
    "mtime": "2026-12-24T15:46:49.786Z",
    "size": 120,
    "path": "../public/assets/check-Dk7u-t0v.js"
  },
  "/assets/blog._slug-Blfk5Jh_.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1734-iWLXyJRsfgvqQ30V7n94Zt5a3mc"',
    "mtime": "2026-12-24T15:46:49.787Z",
    "size": 5940,
    "path": "../public/assets/blog._slug-Blfk5Jh_.js"
  },
  "/assets/contacto-DWiduXud.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1666-s7s40S7+muPeyZVvD3Ll7nAhOUU"',
    "mtime": "2026-12-24T15:46:49.785Z",
    "size": 5734,
    "path": "../public/assets/contacto-DWiduXud.js"
  },
  "/assets/database-WbS4ozHc.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"164-tNrYF+CtlxNKbZKYr5z07L4tOps"',
    "mtime": "2026-12-24T15:46:49.785Z",
    "size": 356,
    "path": "../public/assets/database-WbS4ozHc.js"
  },
  "/assets/ciberseguranca-mocambique-BoRleSzv.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"177a-SAxD9GtIHz2skUh/QbjHOl7zvNo"',
    "mtime": "2026-12-24T15:46:49.784Z",
    "size": 6010,
    "path": "../public/assets/ciberseguranca-mocambique-BoRleSzv.js"
  },
  "/assets/eye-DFy82RAO.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"fc-26ZE3MgijiuegnzOL7SlrzVS3jo"',
    "mtime": "2026-12-24T15:46:49.785Z",
    "size": 252,
    "path": "../public/assets/eye-DFy82RAO.js"
  },
  "/assets/circle-check-CvpciPtG.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"ae-ooxPy5JlKaxF5RBhSkVLvilIQxE"',
    "mtime": "2026-12-24T15:46:49.785Z",
    "size": 174,
    "path": "../public/assets/circle-check-CvpciPtG.js"
  },
  "/assets/external-link-B5P9uKLO.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"fc-neE5RO3zMFmc1SGHluPkIixYU4Q"',
    "mtime": "2026-12-24T15:46:49.786Z",
    "size": 252,
    "path": "../public/assets/external-link-B5P9uKLO.js"
  },
  "/assets/graduation-cap-WMJlqq2N.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"14d-KFuGS+urCxsRvx35kKhrynhd9Wk"',
    "mtime": "2026-12-24T15:46:49.786Z",
    "size": 333,
    "path": "../public/assets/graduation-cap-WMJlqq2N.js"
  },
  "/assets/file-text-D0MiJC4l.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"182-01IZnyHklR0h2uKbJUgrNL9EZIo"',
    "mtime": "2026-12-24T15:46:49.785Z",
    "size": 386,
    "path": "../public/assets/file-text-D0MiJC4l.js"
  },
  "/assets/headphones-D1IX3Y-U.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"ee-plDkuRs6LqGizu2QhprDWtZGA0o"',
    "mtime": "2026-12-24T15:46:49.785Z",
    "size": 238,
    "path": "../public/assets/headphones-D1IX3Y-U.js"
  },
  "/assets/heart-BZ-L8Jj5.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"103-n6DO+6lpYngGDH6V5yjE+tJ1bp4"',
    "mtime": "2026-12-24T15:46:49.785Z",
    "size": 259,
    "path": "../public/assets/heart-BZ-L8Jj5.js"
  },
  "/assets/it-infraestrutura-mocambique-DnfFEupR.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1f38-shN3hvthlzKQlVPl42ysGig/X5k"',
    "mtime": "2026-12-24T15:46:49.785Z",
    "size": 7992,
    "path": "../public/assets/it-infraestrutura-mocambique-DnfFEupR.js"
  },
  "/assets/monitor-smartphone-APl5aUrI.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"437-egsOoYXA2RiEMmtVRCdxaoaF7hQ"',
    "mtime": "2026-12-24T15:46:49.785Z",
    "size": 1079,
    "path": "../public/assets/monitor-smartphone-APl5aUrI.js"
  },
  "/assets/inteligencia-artificial-mocambique-D26uWmCT.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"2306-NMSbGu6D2eDJfixKOrJETSv+JGE"',
    "mtime": "2026-12-24T15:46:49.785Z",
    "size": 8966,
    "path": "../public/assets/inteligencia-artificial-mocambique-D26uWmCT.js"
  },
  "/assets/send-CRS6by3H.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"123-JgXXsiM/hmjhvaa1MogeIcGSSfA"',
    "mtime": "2026-12-24T15:46:49.785Z",
    "size": 291,
    "path": "../public/assets/send-CRS6by3H.js"
  },
  "/assets/routes-X1byWDsJ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"20d37-iK7kh+Gd1KfoUApaD8b1fP7Jz2E"',
    "mtime": "2026-12-24T15:46:49.784Z",
    "size": 134455,
    "path": "../public/assets/routes-X1byWDsJ.js"
  },
  "/assets/SectionHeading-DIEx_L14.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"220-tTsw1uFTTX6/SYQIu7OhtJQON3o"',
    "mtime": "2026-12-24T15:46:49.786Z",
    "size": 544,
    "path": "../public/assets/SectionHeading-DIEx_L14.js"
  },
  "/assets/server-cog-Da0NH6IY.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"33f-3N84suZ0496DRqsVweJZN9E8icQ"',
    "mtime": "2026-12-24T15:46:49.785Z",
    "size": 831,
    "path": "../public/assets/server-cog-Da0NH6IY.js"
  },
  "/assets/servicos-DC-2xzNJ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"14b7-tQQzcIEOFXAbP3EbxQIoDTuFxzI"',
    "mtime": "2026-12-24T15:46:49.785Z",
    "size": 5303,
    "path": "../public/assets/servicos-DC-2xzNJ.js"
  },
  "/assets/shopping-cart-DOT1Z0p3.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1e2-FQzQBVAwipmzmK5/OKeAPTLmFHA"',
    "mtime": "2026-12-24T15:46:49.786Z",
    "size": 482,
    "path": "../public/assets/shopping-cart-DOT1Z0p3.js"
  },
  "/assets/shield-check-Cktygzbv.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"13c-yaVVMSdZ8Q/HaBP47+KvzrtHf+I"',
    "mtime": "2026-12-24T15:46:49.786Z",
    "size": 316,
    "path": "../public/assets/shield-check-Cktygzbv.js"
  },
  "/assets/solucoes-B3q9NxCS.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"58a1-RKw6zqzJ0B+iHQ5AvMpFpfe1YLc"',
    "mtime": "2026-12-24T15:46:49.785Z",
    "size": 22689,
    "path": "../public/assets/solucoes-B3q9NxCS.js"
  },
  "/assets/sobre-TvC6LXNv.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"abc-fAjtY9VxPomF2VruQgPfveYcnmQ"',
    "mtime": "2026-12-24T15:46:49.785Z",
    "size": 2748,
    "path": "../public/assets/sobre-TvC6LXNv.js"
  },
  "/assets/sparkles-DckWcyV5.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1ef-7ozdZPcACR4cN75zsh6sZbAtlhk"',
    "mtime": "2026-12-24T15:46:49.786Z",
    "size": 495,
    "path": "../public/assets/sparkles-DckWcyV5.js"
  },
  "/assets/target-B6H7a6-p.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"de-IGZ5jifFNShN1cCJlwwdGt9FR2Q"',
    "mtime": "2026-12-24T15:46:49.785Z",
    "size": 222,
    "path": "../public/assets/target-B6H7a6-p.js"
  },
  "/assets/styles-m9qhVjLe.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"14709-CCdxwrhz3bIbYd90Mcx6zNEBeV0"',
    "mtime": "2026-12-24T15:46:49.784Z",
    "size": 83721,
    "path": "../public/assets/styles-m9qhVjLe.css"
  },
  "/assets/index-DxylKql8.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"604a3-Qy0gVmv3nM4TyPRAjeOGizFjNwk"',
    "mtime": "2026-12-24T15:46:49.784Z",
    "size": 394403,
    "path": "../public/assets/index-DxylKql8.js"
  },
  "/assets/trending-up-gc0i57g_.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"42d-BzRiX4WpvY6E+ifpfhGl2L4iKTE"',
    "mtime": "2026-12-24T15:46:49.786Z",
    "size": 1069,
    "path": "../public/assets/trending-up-gc0i57g_.js"
  },
  "/assets/triangle-alert-BwGmbgub.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"36e-GKd3iimXyF+r7jN6P3JwolgLEUs"',
    "mtime": "2026-12-24T15:46:49.785Z",
    "size": 878,
    "path": "../public/assets/triangle-alert-BwGmbgub.js"
  },
  "/assets/websites-mocambique-D3kuq2wN.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1cbe-dyMo3g6rsVs32Yvpm3Ws2wLWP3c"',
    "mtime": "2026-12-24T15:46:49.786Z",
    "size": 7358,
    "path": "../public/assets/websites-mocambique-D3kuq2wN.js"
  }
};
const publicAssetBases = {};
function isPublicAssetURL(id = "") {
  if (assets[id]) {
    return true;
  }
  for (const base in publicAssetBases) {
    if (id.startsWith(base)) {
      return true;
    }
  }
  return false;
}
const headers = ((m) => function headersRouteRule(event) {
  for (const [key, value] of Object.entries(m.options || {})) {
    event.res.headers.set(key, value);
  }
});
const findRouteRules = /* @__PURE__ */ (() => {
  const $0 = [{ name: "headers", route: "/assets/**", handler: headers, options: { "cache-control": "public, max-age=31536000, immutable" } }];
  return (m, p) => {
    let r = [];
    if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
    let s = p.split("/"), l = s.length;
    if (l > 1) {
      if (s[1] === "assets") {
        r.unshift({ data: $0, params: { "_": s.slice(2).join("/") } });
      }
    }
    return r;
  };
})();
const _lazy_oHoI6e = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
const findRoute = /* @__PURE__ */ (() => {
  const data = { route: "/**", handler: _lazy_oHoI6e };
  return ((_m, p) => {
    return { data, params: { "_": p.slice(1) } };
  });
})();
const errorHandler$1 = (error, event) => {
  const res = defaultHandler(error, event);
  return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
  const unhandled = error.unhandled ?? !HTTPError.isError(error);
  const { status = 500, statusText = "" } = unhandled ? {} : error;
  if (status === 404) {
    const url = event.url || new URL(event.req.url);
    const baseURL = "/";
    if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) {
      return {
        status: 302,
        headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
      };
    }
  }
  const headers2 = new Headers(unhandled ? {} : error.headers);
  headers2.set("content-type", "application/json; charset=utf-8");
  const jsonBody = unhandled ? {
    status,
    unhandled: true
  } : typeof error.toJSON === "function" ? error.toJSON() : {
    status,
    statusText,
    message: error.message
  };
  return {
    status,
    statusText,
    headers: headers2,
    body: {
      error: true,
      ...jsonBody
    }
  };
}
const errorHandlers = [errorHandler$1];
async function errorHandler(error, event) {
  for (const handler of errorHandlers) {
    try {
      const response = await handler(error, event, { defaultHandler });
      if (response) {
        return response;
      }
    } catch (error2) {
      console.error(error2);
    }
  }
}
function createNitroApp() {
  const captureError = (error, errorCtx) => {
    if (errorCtx?.event) {
      const errors = errorCtx.event.req.context?.nitro?.errors;
      if (errors) {
        errors.push({ error, context: errorCtx });
      }
    }
  };
  const h3App = createH3App({
    onError(error, event) {
      return errorHandler(error, event);
    }
  });
  let appHandler = (req) => {
    req.context ||= {};
    req.context.nitro = req.context.nitro || { errors: [] };
    return h3App.fetch(req);
  };
  return {
    fetch: appHandler,
    h3: h3App,
    hooks: void 0,
    captureError
  };
}
function createH3App(config) {
  const h3App = new H3Core(config);
  h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
  h3App["~getMiddleware"] = (event, route) => {
    const pathname = event.url.pathname;
    const method = event.req.method;
    const middleware = [];
    const routeRules = getRouteRules(method, pathname);
    event.context.routeRules = routeRules?.routeRules;
    if (routeRules?.routeRuleMiddleware.length) {
      middleware.push(...routeRules.routeRuleMiddleware);
    }
    if (route?.data?.middleware?.length) {
      middleware.push(...route.data.middleware);
    }
    return middleware;
  };
  return h3App;
}
const APP_ID = "default";
function useNitroApp() {
  let instance = useNitroApp._instance;
  if (instance) {
    return instance;
  }
  instance = useNitroApp._instance = createNitroApp();
  globalThis.__nitro__ = globalThis.__nitro__ || {};
  globalThis.__nitro__[APP_ID] = instance;
  return instance;
}
function useNitroHooks() {
  const nitroApp = useNitroApp();
  const hooks = nitroApp.hooks;
  if (hooks) {
    return hooks;
  }
  return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
  const m = findRouteRules(method, pathname);
  if (!m?.length) {
    return { routeRuleMiddleware: [] };
  }
  const routeRules = {};
  for (const layer of m) {
    for (const rule of layer.data) {
      const currentRule = routeRules[rule.name];
      if (currentRule) {
        if (rule.options === false) {
          delete routeRules[rule.name];
          continue;
        }
        if (typeof currentRule.options === "object" && typeof rule.options === "object") {
          currentRule.options = {
            ...currentRule.options,
            ...rule.options
          };
        } else {
          currentRule.options = rule.options;
        }
        currentRule.route = rule.route;
        currentRule.params = {
          ...currentRule.params,
          ...layer.params
        };
      } else if (rule.options !== false) {
        routeRules[rule.name] = {
          ...rule,
          params: layer.params
        };
      }
    }
  }
  const middleware = [];
  const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
  for (const rule of orderedRules) {
    if (rule.options === false || !rule.handler) {
      continue;
    }
    middleware.push(rule.handler(rule));
  }
  return {
    routeRules,
    routeRuleMiddleware: middleware
  };
}
function createHandler(hooks) {
  const nitroApp = useNitroApp();
  const nitroHooks = useNitroHooks();
  return {
    async fetch(request, env, context) {
      globalThis.__env__ = env;
      augmentReq(request, {
        env,
        context
      });
      const ctxExt = {};
      const url = new URL(request.url);
      if (hooks.fetch) {
        const res = await hooks.fetch(request, env, context, url, ctxExt);
        if (res) {
          return res;
        }
      }
      return await nitroApp.fetch(request);
    },
    scheduled(controller, env, context) {
      globalThis.__env__ = env;
      context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
        controller,
        env,
        context
      }) || Promise.resolve());
    },
    email(message, env, context) {
      globalThis.__env__ = env;
      context.waitUntil(nitroHooks.callHook("cloudflare:email", {
        message,
        event: message,
        env,
        context
      }) || Promise.resolve());
    },
    queue(batch, env, context) {
      globalThis.__env__ = env;
      context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
        batch,
        event: batch,
        env,
        context
      }) || Promise.resolve());
    },
    tail(traces, env, context) {
      globalThis.__env__ = env;
      context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
        traces,
        env,
        context
      }) || Promise.resolve());
    },
    trace(traces, env, context) {
      globalThis.__env__ = env;
      context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
        traces,
        env,
        context
      }) || Promise.resolve());
    }
  };
}
function augmentReq(cfReq, ctx) {
  const req = cfReq;
  req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
  req.runtime ??= { name: "cloudflare" };
  req.runtime.cloudflare = {
    ...req.runtime.cloudflare,
    ...ctx
  };
  req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
const cloudflareModule = createHandler({ fetch(cfRequest, env, context, url) {
  if (env.ASSETS && isPublicAssetURL(url.pathname)) {
    return env.ASSETS.fetch(cfRequest);
  }
} });

/* --- aplicado por scripts/add-security-headers.mjs (idempotente) --- */
const __vatekSecHeaders = {
  "content-security-policy": "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests",
  "x-content-type-options": "nosniff",
  "x-frame-options": "DENY",
  "referrer-policy": "strict-origin-when-cross-origin",
  "permissions-policy": "camera=(), microphone=(), geolocation=(), payment=()",
  "strict-transport-security": "max-age=63072000; includeSubDomains"
};
const __vatekOrigHandler = cloudflareModule;
const __vatekWrapped = {
  ...__vatekOrigHandler,
  fetch: async (request, env, context) => {
    const res = await __vatekOrigHandler.fetch(request, env, context);
    try {
      const h = new Headers(res.headers);
      for (const [name, value] of Object.entries(__vatekSecHeaders)) {
        if (!h.has(name)) h.set(name, value);
      }
      return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
    } catch {
      return res;
    }
  },
};
export { __vatekWrapped as default };
