globalThis.__nitro_main__ = import.meta.url;
import "./_libs/unenv.mjs";

import { H as HookableCore } from "./_libs/hookable.mjs";
import { d as defineLazyEventHandler, H as HTTPError, a as H3Core } from "./_libs/h3.mjs";
import { d as FastResponse } from "./_libs/srvx.mjs";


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
  ["ssr"]: lazyService(() => import("./_ssr/index.mjs"))
};
globalThis.__nitro_vite_envs__ = services;
const assets = {
  "/robots.txt": {
    "type": "text/plain; charset=utf-8",
    "etag": '"49-0qpFIvTte7zNBVYCTGYkG9LI6Jk"',
    "mtime": "2026-12-29T15:54:10.233Z",
    "size": 73,
    "path": "../public/robots.txt"
  },
  "/fonts/font-2.woff2": {
    "type": "font/woff2",
    "etag": '"bcf0-F5X2UGD4ht5aiE8NIvR/qBczzLc"',
    "mtime": "2026-12-29T15:54:10.224Z",
    "size": 48368,
    "path": "../public/fonts/font-2.woff2"
  },
  "/fonts/font-1.woff2": {
    "type": "font/woff2",
    "etag": '"48ac-H5ZXCWBriIMIJsRe8OvP40hKpnQ"',
    "mtime": "2026-12-29T15:54:10.223Z",
    "size": 18604,
    "path": "../public/fonts/font-1.woff2"
  },
  "/sitemap.xml": {
    "type": "application/xml",
    "etag": '"b04-sQahFg9bRK3h20mFwL5cnutKdjU"',
    "mtime": "2026-12-29T15:54:10.233Z",
    "size": 2820,
    "path": "../public/sitemap.xml"
  },
  "/fonts/font-3.woff2": {
    "type": "font/woff2",
    "etag": '"bcf0-F5X2UGD4ht5aiE8NIvR/qBczzLc"',
    "mtime": "2026-12-29T15:54:10.225Z",
    "size": 48368,
    "path": "../public/fonts/font-3.woff2"
  },
  "/fonts/font-5.woff2": {
    "type": "font/woff2",
    "etag": '"bcf0-F5X2UGD4ht5aiE8NIvR/qBczzLc"',
    "mtime": "2026-12-29T15:54:10.228Z",
    "size": 48368,
    "path": "../public/fonts/font-5.woff2"
  },
  "/fonts/font-4.woff2": {
    "type": "font/woff2",
    "etag": '"bcf0-F5X2UGD4ht5aiE8NIvR/qBczzLc"',
    "mtime": "2026-12-29T15:54:10.227Z",
    "size": 48368,
    "path": "../public/fonts/font-4.woff2"
  },
  "/fonts/font-6.woff2": {
    "type": "font/woff2",
    "etag": '"7ac8-TycgbEscr4t4BVl/y8aSL/WAXao"',
    "mtime": "2026-12-29T15:54:10.230Z",
    "size": 31432,
    "path": "../public/fonts/font-6.woff2"
  },
  "/fonts/fonts.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"9bb-pIih7eneMfBV8DHfbctjzpeOtqk"',
    "mtime": "2026-12-29T15:54:10.232Z",
    "size": 2491,
    "path": "../public/fonts/fonts.css"
  },
  "/assets/activity-BSG1KtEM.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"eb-f2HOTGdjNRaHPRNL+M8dwjnyzO8"',
    "mtime": "2026-12-29T15:55:36.848Z",
    "size": 235,
    "path": "../public/assets/activity-BSG1KtEM.js"
  },
  "/fonts/font-7.woff2": {
    "type": "font/woff2",
    "etag": '"7ac8-TycgbEscr4t4BVl/y8aSL/WAXao"',
    "mtime": "2026-12-29T15:54:10.231Z",
    "size": 31432,
    "path": "../public/fonts/font-7.woff2"
  },
  "/assets/blog.index-BBCpSB8H.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"114a-O12R7Ochin+hbHLFsxPZayM4HoI"',
    "mtime": "2026-12-29T15:55:36.850Z",
    "size": 4426,
    "path": "../public/assets/blog.index-BBCpSB8H.js"
  },
  "/assets/check-DsunzQNd.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"78-DZL+bd4HXBlOUmYyzDapsYxcv/Q"',
    "mtime": "2026-12-29T15:55:36.848Z",
    "size": 120,
    "path": "../public/assets/check-DsunzQNd.js"
  },
  "/assets/blog._slug-P0bRrdwD.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1734-+LlM2IN48n4iBwnAL7fU8memtEM"',
    "mtime": "2026-12-29T15:55:36.850Z",
    "size": 5940,
    "path": "../public/assets/blog._slug-P0bRrdwD.js"
  },
  "/assets/admin-D6oLZOR7.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"8ccb-n0O+rk4YS63LN4FaABVFVcrRGOs"',
    "mtime": "2026-12-29T15:55:36.847Z",
    "size": 36043,
    "path": "../public/assets/admin-D6oLZOR7.js"
  },
  "/assets/arrow-right-j6bbmPo9.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"a6-UHKkKAzoNzo2GJP7rA3b3XPMTT8"',
    "mtime": "2026-12-29T15:55:36.848Z",
    "size": 166,
    "path": "../public/assets/arrow-right-j6bbmPo9.js"
  },
  "/assets/chart-column-Dl2tuFXl.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"214-p6nMsZt0rJ2RIEMIAY6Oq8igT8o"',
    "mtime": "2026-12-29T15:55:36.848Z",
    "size": 532,
    "path": "../public/assets/chart-column-Dl2tuFXl.js"
  },
  "/assets/circle-check-BoIVmQYl.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"ae-Oh3DkLHKQhHHF/24qwnLqRCGImo"',
    "mtime": "2026-12-29T15:55:36.848Z",
    "size": 174,
    "path": "../public/assets/circle-check-BoIVmQYl.js"
  },
  "/assets/contacto-CV_BRXyj.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1666-98Z+IN726trZVfqinllx1KFHo+8"',
    "mtime": "2026-12-29T15:55:36.847Z",
    "size": 5734,
    "path": "../public/assets/contacto-CV_BRXyj.js"
  },
  "/assets/file-text-Cr3DOImH.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"182-3EQ2jokCxBpNUvstf98Cs1TeUYM"',
    "mtime": "2026-12-29T15:55:36.848Z",
    "size": 386,
    "path": "../public/assets/file-text-Cr3DOImH.js"
  },
  "/assets/ciberseguranca-mocambique-C4wg8sWk.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"177a-UsR5md6b3qF8z2qysqYQeqI2NPM"',
    "mtime": "2026-12-29T15:55:36.847Z",
    "size": 6010,
    "path": "../public/assets/ciberseguranca-mocambique-C4wg8sWk.js"
  },
  "/assets/database-DPb14eXS.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"164-0W6nH9SfUrG6zPM4o9FdXaEbbKQ"',
    "mtime": "2026-12-29T15:55:36.848Z",
    "size": 356,
    "path": "../public/assets/database-DPb14eXS.js"
  },
  "/assets/eye-BDmfdM3l.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"fc-k07T1kCsro838Gt1Al3aBeoU+nU"',
    "mtime": "2026-12-29T15:55:36.848Z",
    "size": 252,
    "path": "../public/assets/eye-BDmfdM3l.js"
  },
  "/assets/external-link-BBXOOs2f.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"fc-SLGjS2poOpdKLgsplj9DA0JnZqc"',
    "mtime": "2026-12-29T15:55:36.848Z",
    "size": 252,
    "path": "../public/assets/external-link-BBXOOs2f.js"
  },
  "/assets/graduation-cap-BzjXi1jo.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"14d-cJTuC2LT/ygJTeLkrRy2T/yTP1w"',
    "mtime": "2026-12-29T15:55:36.848Z",
    "size": 333,
    "path": "../public/assets/graduation-cap-BzjXi1jo.js"
  },
  "/assets/headphones-CbLDAT2v.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"ee-eRM6xx27Orh7gghKT/LPQbrRZh0"',
    "mtime": "2026-12-29T15:55:36.848Z",
    "size": 238,
    "path": "../public/assets/headphones-CbLDAT2v.js"
  },
  "/assets/index-C0m4XtR9.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"20a69-8+LSfAeGHaIXw6oaK/zZo9YYn5U"',
    "mtime": "2026-12-29T15:55:36.845Z",
    "size": 133737,
    "path": "../public/assets/index-C0m4XtR9.js"
  },
  "/assets/heart-BsLM_cnu.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"103-S2SXhZnlHZnWVTvn0fe1EoMDuNM"',
    "mtime": "2026-12-29T15:55:36.848Z",
    "size": 259,
    "path": "../public/assets/heart-BsLM_cnu.js"
  },
  "/assets/inteligencia-artificial-mocambique-BWthmhQY.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"2306-HJYBPoK2YrXgV6K9qv85lLm4eww"',
    "mtime": "2026-12-29T15:55:36.848Z",
    "size": 8966,
    "path": "../public/assets/inteligencia-artificial-mocambique-BWthmhQY.js"
  },
  "/assets/monitor-smartphone-D1PIMNtO.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"437-M4JjYBkUr5U69v+fOAb6kiZVa+0"',
    "mtime": "2026-12-29T15:55:36.848Z",
    "size": 1079,
    "path": "../public/assets/monitor-smartphone-D1PIMNtO.js"
  },
  "/assets/it-infraestrutura-mocambique-D_r_xGNx.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1f38-O7zt3rkeWQX/SJKaQrIjexysQH0"',
    "mtime": "2026-12-29T15:55:36.848Z",
    "size": 7992,
    "path": "../public/assets/it-infraestrutura-mocambique-D_r_xGNx.js"
  },
  "/assets/SectionHeading-CXVJyow5.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"220-84sKnRnnCc6F6y72kVoleBxvW2E"',
    "mtime": "2026-12-29T15:55:36.848Z",
    "size": 544,
    "path": "../public/assets/SectionHeading-CXVJyow5.js"
  },
  "/assets/send-Ux3p76NR.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"123-Ed7sOooRtMUFEoaHdZ+RRrKEuYw"',
    "mtime": "2026-12-29T15:55:36.847Z",
    "size": 291,
    "path": "../public/assets/send-Ux3p76NR.js"
  },
  "/assets/server-cog-BlPmt6u6.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"33f-BNytWhOi4nr0xf7TcFl5jmmrJWU"',
    "mtime": "2026-12-29T15:55:36.848Z",
    "size": 831,
    "path": "../public/assets/server-cog-BlPmt6u6.js"
  },
  "/assets/servicos-DnUhVVZh.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"14b7-C4ZcxFCuVeMpy6efq2S+oGTeZ18"',
    "mtime": "2026-12-29T15:55:36.848Z",
    "size": 5303,
    "path": "../public/assets/servicos-DnUhVVZh.js"
  },
  "/assets/shield-check-7HV2c8iJ.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"13c-2bhvCKz8azNJ5CjvI1GKAC6tGw4"',
    "mtime": "2026-12-29T15:55:36.848Z",
    "size": 316,
    "path": "../public/assets/shield-check-7HV2c8iJ.js"
  },
  "/assets/shopping-cart-BoDpVVUX.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1e2-BzrnKS0IvAMPqCuAv8bNhejKShs"',
    "mtime": "2026-12-29T15:55:36.848Z",
    "size": 482,
    "path": "../public/assets/shopping-cart-BoDpVVUX.js"
  },
  "/assets/solucoes-h7AGGx-l.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"58a1-ytL7W1ri2ePHahsFCQs9p4QsEKQ"',
    "mtime": "2026-12-29T15:55:36.848Z",
    "size": 22689,
    "path": "../public/assets/solucoes-h7AGGx-l.js"
  },
  "/assets/sobre-D8bPVulq.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"abc-KdTNnQ8p+iVrJzeiBzqbEQBoxSI"',
    "mtime": "2026-12-29T15:55:36.848Z",
    "size": 2748,
    "path": "../public/assets/sobre-D8bPVulq.js"
  },
  "/assets/sparkles-CcMl0FKX.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1ef-qkK2R3v+oBjFymSKmZ3BqVwKWz4"',
    "mtime": "2026-12-29T15:55:36.848Z",
    "size": 495,
    "path": "../public/assets/sparkles-CcMl0FKX.js"
  },
  "/assets/target-BYroxUAW.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"de-bLKS6mSoXqSrNEDbTdBPZRg+HhE"',
    "mtime": "2026-12-29T15:55:36.848Z",
    "size": 222,
    "path": "../public/assets/target-BYroxUAW.js"
  },
  "/assets/trending-up-BCs_lvex.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"42d-9hBFljAWeiVfvT77OKhDXTFzsQQ"',
    "mtime": "2026-12-29T15:55:36.848Z",
    "size": 1069,
    "path": "../public/assets/trending-up-BCs_lvex.js"
  },
  "/assets/styles-m9qhVjLe.css": {
    "type": "text/css; charset=utf-8",
    "etag": '"14709-CCdxwrhz3bIbYd90Mcx6zNEBeV0"',
    "mtime": "2026-12-29T15:55:36.847Z",
    "size": 83721,
    "path": "../public/assets/styles-m9qhVjLe.css"
  },
  "/assets/index-C_FbNWn3.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"604a1-ogUE8ynyR0LA9Es4UgfWskT22sQ"',
    "mtime": "2026-12-29T15:55:36.847Z",
    "size": 394401,
    "path": "../public/assets/index-C_FbNWn3.js"
  },
  "/assets/triangle-alert-Bx6kIYtI.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"36e-HDWJjdHQ0cRiObQwxgBcqJiNw6E"',
    "mtime": "2026-12-29T15:55:36.848Z",
    "size": 878,
    "path": "../public/assets/triangle-alert-Bx6kIYtI.js"
  },
  "/assets/websites-mocambique-Cgyu5kj9.js": {
    "type": "text/javascript; charset=utf-8",
    "etag": '"1cbe-xXNpJQutboKvaP2D42MXnoRz3/s"',
    "mtime": "2026-12-29T15:55:36.848Z",
    "size": 7358,
    "path": "../public/assets/websites-mocambique-Cgyu5kj9.js"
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
const _lazy_gD_Vmb = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
const findRoute = /* @__PURE__ */ (() => {
  const data = { route: "/**", handler: _lazy_gD_Vmb };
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
