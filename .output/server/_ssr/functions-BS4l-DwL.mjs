import { T as TSS_SERVER_FUNCTION, c as createServerFn, s as setCookie, a as getCookie, b as getRequestIP } from "./index.mjs";
import { r as retryAfterMs, d as dbFirst, v as verifyPassword, a as recordFailure, l as logActivity, b as reset, p as purgeActivity, c as createSessionToken, e as readSessionToken, f as dbRun, g as publishDueArticles, h as listArticles, i as getStats, j as listActivity, k as getArticle, s as saveArticle, m as setArticleStatus, n as deleteArticle, o as listCategories, q as saveCategory, t as deleteCategory, u as listTags, w as saveTag, x as deleteTag, y as listMedia, z as saveMedia, A as deleteMedia, B as getSetting, C as setSetting, D as listApiTokens, E as createAgentToken, F as revokeAgentToken, G as slugify, H as listPublished, I as getPublishedBySlug, J as incrementViews, K as listRelated, L as listContactMessages, M as setContactMessageStatus, N as deleteContactMessage } from "./contact-Df5qkRC0.mjs";

import "../_libs/react.mjs";




import "../_libs/h3-v2.mjs";
import "../_libs/unenv.mjs";


import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";





import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/seroval.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "../_libs/tanstack__react-router.mjs";
import "../_libs/react-dom.mjs";
import "../_libs/isbot.mjs";
var createServerRpc = (serverFnMeta, splitImportFn) => {
  const url = "/_serverFn/" + serverFnMeta.id;
  return Object.assign(splitImportFn, {
    url,
    serverFnMeta,
    [TSS_SERVER_FUNCTION]: true
  });
};
const COOKIE = "vatek_cms_session";
const LOGIN_MAX_FAILURES = 5;
const LOGIN_WINDOW_MS = 15 * 6e4;
const LOGIN_LOCK_MS = 15 * 6e4;
const LOGIN_FAIL_DELAY_MS = 300;
const isProd = () => true;
function requestIp() {
  try {
    return getRequestIP({
      xForwardedFor: true
    }) ?? "local";
  } catch {
    return "local";
  }
}
async function userRow(uid) {
  return dbFirst("SELECT username, session_version FROM users WHERE id = ?", [uid]);
}
async function requireSession() {
  const session = readSessionToken(getCookie(COOKIE));
  if (!session) throw new Error("Não autenticado. Inicie sessão no painel.");
  const row = await userRow(session.uid);
  if (!row || row.session_version !== session.ver) {
    throw new Error("Sessão expirada ou revogada. Inicie sessão novamente.");
  }
  return session;
}
async function adminUser(session) {
  const row = await dbFirst("SELECT username FROM users WHERE id = ?", [session.uid]);
  return row?.username ?? "admin";
}
const login_createServerFn_handler = createServerRpc({
  id: "47ca45a4ca2b9ceb9125f1af7117fc5c848ef20dc005605c4288f02ee3071f71",
  name: "login",
  filename: "src/cms/functions.ts"
}, (opts) => login.__executeServer(opts));
const login = createServerFn({
  method: "POST"
}).validator((data) => data).handler(login_createServerFn_handler, async ({
  data
}) => {
  const username = data.username.trim();
  const ip = requestIp();
  const key = `login:${ip}:${username.toLowerCase()}`;
  const waitMs = await retryAfterMs(key);
  if (waitMs > 0) {
    throw new Error(`Demasiadas tentativas falhadas. Tente novamente dentro de ${Math.ceil(waitMs / 6e4)} minutos.`);
  }
  const row = await dbFirst("SELECT id, password_hash, session_version FROM users WHERE username = ?", [username]);
  if (!row || !verifyPassword(data.password, row.password_hash)) {
    await recordFailure(key, LOGIN_MAX_FAILURES, LOGIN_WINDOW_MS, LOGIN_LOCK_MS);
    await logActivity("login_failed", "user", row?.id ?? null, `${username} · ${ip}`, "anonymous");
    await new Promise((resolve) => setTimeout(resolve, LOGIN_FAIL_DELAY_MS));
    throw new Error("Credenciais inválidas.");
  }
  await reset(key);
  await purgeActivity(90);
  setCookie(COOKIE, createSessionToken(row.id, row.session_version), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 12,
    secure: isProd()
  });
  await logActivity("login", "user", row.id, username, "admin");
  return {
    username
  };
});
const logout_createServerFn_handler = createServerRpc({
  id: "4692e0eb13673fcebcf2539ed9f5e36f74ebc3c4827b788abad562f8f34453ab",
  name: "logout",
  filename: "src/cms/functions.ts"
}, (opts) => logout.__executeServer(opts));
const logout = createServerFn({
  method: "POST"
}).handler(logout_createServerFn_handler, async () => {
  const session = readSessionToken(getCookie(COOKIE));
  if (session) {
    await dbRun("UPDATE users SET session_version = session_version + 1 WHERE id = ?", [session.uid]);
    const row = await userRow(session.uid);
    await logActivity("logout", "user", session.uid, row?.username ?? "?", "admin");
  }
  setCookie(COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 0,
    secure: isProd()
  });
  return {
    ok: true
  };
});
const getSession_createServerFn_handler = createServerRpc({
  id: "38fd97d29f58e61df26dbdf3400ecf9b4a25cdbf76426e5dbee58e2762e5b8cb",
  name: "getSession",
  filename: "src/cms/functions.ts"
}, (opts) => getSession.__executeServer(opts));
const getSession = createServerFn({
  method: "GET"
}).handler(getSession_createServerFn_handler, async () => {
  const session = readSessionToken(getCookie(COOKIE));
  if (!session) return {
    authenticated: false,
    username: null
  };
  const row = await userRow(session.uid);
  if (!row || row.session_version !== session.ver) {
    return {
      authenticated: false,
      username: null
    };
  }
  return {
    authenticated: true,
    username: row.username
  };
});
const getDashboard_createServerFn_handler = createServerRpc({
  id: "bc723fda080128551f2ac80945ccc98a5ecff47a9f072a4b05a4f528afac3307",
  name: "getDashboard",
  filename: "src/cms/functions.ts"
}, (opts) => getDashboard.__executeServer(opts));
const getDashboard = createServerFn({
  method: "GET"
}).handler(getDashboard_createServerFn_handler, async () => {
  await requireSession();
  await publishDueArticles();
  const upcoming = await listArticles({
    status: "scheduled",
    limit: 10
  });
  const [stats, activity] = await Promise.all([getStats(), listActivity(12)]);
  return {
    stats,
    activity,
    upcoming
  };
});
const listArticlesFn_createServerFn_handler = createServerRpc({
  id: "d48f29195d9e7fe31389191d5b3e057f7ed7ce252f59a310cd2cc1384c8665e3",
  name: "listArticlesFn",
  filename: "src/cms/functions.ts"
}, (opts) => listArticlesFn.__executeServer(opts));
const listArticlesFn = createServerFn({
  method: "GET"
}).validator((data) => data).handler(listArticlesFn_createServerFn_handler, async ({
  data
}) => {
  await requireSession();
  return listArticles(data);
});
const getArticleFn_createServerFn_handler = createServerRpc({
  id: "cf4e1a78ea947cb563988670021530787cfe31c5b30336fac07f2af284409102",
  name: "getArticleFn",
  filename: "src/cms/functions.ts"
}, (opts) => getArticleFn.__executeServer(opts));
const getArticleFn = createServerFn({
  method: "GET"
}).validator((data) => data).handler(getArticleFn_createServerFn_handler, async ({
  data
}) => {
  await requireSession();
  return getArticle(data.id);
});
const saveArticleFn_createServerFn_handler = createServerRpc({
  id: "6b0115a09e56433f2d2d99b38b21ba31527f5a36498123e2a86e336d8069a183",
  name: "saveArticleFn",
  filename: "src/cms/functions.ts"
}, (opts) => saveArticleFn.__executeServer(opts));
const saveArticleFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(saveArticleFn_createServerFn_handler, async ({
  data
}) => {
  const session = await requireSession();
  if (!data.title?.trim()) throw new Error("O título é obrigatório.");
  return saveArticle(data, await adminUser(session));
});
const setArticleStatusFn_createServerFn_handler = createServerRpc({
  id: "ac37ca8d80979bc3d37b0d445d49d571a2b3c237f130fbac96c1c29385ce6ccb",
  name: "setArticleStatusFn",
  filename: "src/cms/functions.ts"
}, (opts) => setArticleStatusFn.__executeServer(opts));
const setArticleStatusFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(setArticleStatusFn_createServerFn_handler, async ({
  data
}) => {
  const session = await requireSession();
  return setArticleStatus(data.id, data.status, await adminUser(session));
});
const deleteArticleFn_createServerFn_handler = createServerRpc({
  id: "43d13819498f2edb2d7a16283c4b9de26525112881794f97c1df716b73d56ab1",
  name: "deleteArticleFn",
  filename: "src/cms/functions.ts"
}, (opts) => deleteArticleFn.__executeServer(opts));
const deleteArticleFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(deleteArticleFn_createServerFn_handler, async ({
  data
}) => {
  const session = await requireSession();
  return deleteArticle(data.id, await adminUser(session));
});
const listCategoriesFn_createServerFn_handler = createServerRpc({
  id: "281ed61e3c13b842a711ec81f3b7df71f8702f85bf447388bd77251f5e7e822f",
  name: "listCategoriesFn",
  filename: "src/cms/functions.ts"
}, (opts) => listCategoriesFn.__executeServer(opts));
const listCategoriesFn = createServerFn({
  method: "GET"
}).handler(listCategoriesFn_createServerFn_handler, async () => {
  await requireSession();
  return listCategories();
});
const saveCategoryFn_createServerFn_handler = createServerRpc({
  id: "fc9c7e85936908243e0811d083e18d944d69e70c76aa41baf13b1291837ab267",
  name: "saveCategoryFn",
  filename: "src/cms/functions.ts"
}, (opts) => saveCategoryFn.__executeServer(opts));
const saveCategoryFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(saveCategoryFn_createServerFn_handler, async ({
  data
}) => {
  await requireSession();
  if (!data.name?.trim()) throw new Error("O nome é obrigatório.");
  return saveCategory(data);
});
const deleteCategoryFn_createServerFn_handler = createServerRpc({
  id: "71f02ba9edeae4d1a0b1680f2e5a620a5311610662c1aad87524c0cf6e92ebfa",
  name: "deleteCategoryFn",
  filename: "src/cms/functions.ts"
}, (opts) => deleteCategoryFn.__executeServer(opts));
const deleteCategoryFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(deleteCategoryFn_createServerFn_handler, async ({
  data
}) => {
  await requireSession();
  return deleteCategory(data.id);
});
const listTagsFn_createServerFn_handler = createServerRpc({
  id: "d20b15592fe9e09d0f06d62f1359d4bea3316277c97d829d4176f3d4ff9920db",
  name: "listTagsFn",
  filename: "src/cms/functions.ts"
}, (opts) => listTagsFn.__executeServer(opts));
const listTagsFn = createServerFn({
  method: "GET"
}).handler(listTagsFn_createServerFn_handler, async () => {
  await requireSession();
  return listTags();
});
const saveTagFn_createServerFn_handler = createServerRpc({
  id: "c2b2d5316d9cb01945abb9adfb4e14a4dc2a08669a8557bdd2bea5415f780240",
  name: "saveTagFn",
  filename: "src/cms/functions.ts"
}, (opts) => saveTagFn.__executeServer(opts));
const saveTagFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(saveTagFn_createServerFn_handler, async ({
  data
}) => {
  await requireSession();
  return saveTag(data.name.trim());
});
const deleteTagFn_createServerFn_handler = createServerRpc({
  id: "606851ecf172d6e6fdf7d78881021857cfc549afd84f3a4dca9076e1d47d36e1",
  name: "deleteTagFn",
  filename: "src/cms/functions.ts"
}, (opts) => deleteTagFn.__executeServer(opts));
const deleteTagFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(deleteTagFn_createServerFn_handler, async ({
  data
}) => {
  await requireSession();
  return deleteTag(data.id);
});
const listMediaFn_createServerFn_handler = createServerRpc({
  id: "4222e9cda91ed80bfe8cb13c11c483b31adbfe26785428acd62b7148db8fdbb7",
  name: "listMediaFn",
  filename: "src/cms/functions.ts"
}, (opts) => listMediaFn.__executeServer(opts));
const listMediaFn = createServerFn({
  method: "GET"
}).handler(listMediaFn_createServerFn_handler, async () => {
  await requireSession();
  return listMedia();
});
const uploadMediaFn_createServerFn_handler = createServerRpc({
  id: "4bfb9e3c5f23c444ea3f9c4d6664023d3a83b1a8670fecaaa97a116051b47a76",
  name: "uploadMediaFn",
  filename: "src/cms/functions.ts"
}, (opts) => uploadMediaFn.__executeServer(opts));
const uploadMediaFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(uploadMediaFn_createServerFn_handler, async ({
  data
}) => {
  await requireSession();
  const file = data.get("file");
  const alt = String(data.get("alt") ?? "");
  if (!(file instanceof File)) throw new Error("Nenhum ficheiro recebido.");
  return saveMedia(file, alt);
});
const deleteMediaFn_createServerFn_handler = createServerRpc({
  id: "b357b979e4a03d8692f151813e576812c83f31f5856ba93cbd64d4a5459f6731",
  name: "deleteMediaFn",
  filename: "src/cms/functions.ts"
}, (opts) => deleteMediaFn.__executeServer(opts));
const deleteMediaFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(deleteMediaFn_createServerFn_handler, async ({
  data
}) => {
  await requireSession();
  return deleteMedia(data.id);
});
const listActivityFn_createServerFn_handler = createServerRpc({
  id: "ea6409c8ed08e2e6a0f65bd5b7a387fcf097b89745441d47d334c5a9ccea55b1",
  name: "listActivityFn",
  filename: "src/cms/functions.ts"
}, (opts) => listActivityFn.__executeServer(opts));
const listActivityFn = createServerFn({
  method: "GET"
}).handler(listActivityFn_createServerFn_handler, async () => {
  await requireSession();
  return listActivity(200);
});
const getSettingsFn_createServerFn_handler = createServerRpc({
  id: "eb9f23f9a474f9445cff60de7641384b6421b840d19f0a0978b97b9aeb79d9f6",
  name: "getSettingsFn",
  filename: "src/cms/functions.ts"
}, (opts) => getSettingsFn.__executeServer(opts));
const getSettingsFn = createServerFn({
  method: "GET"
}).handler(getSettingsFn_createServerFn_handler, async () => {
  await requireSession();
  const keys = ["site_name", "agent_tone", "agent_keywords", "approval_mode", "auto_publish", "agent_rules"];
  const values = await Promise.all(keys.map((key) => getSetting(key)));
  return Object.fromEntries(keys.map((key, index) => [key, values[index] ?? ""]));
});
const saveSettingsFn_createServerFn_handler = createServerRpc({
  id: "db32b68cc62264630083dfcbbddb0d942aedafd3213190af437dde2518e2310e",
  name: "saveSettingsFn",
  filename: "src/cms/functions.ts"
}, (opts) => saveSettingsFn.__executeServer(opts));
const saveSettingsFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(saveSettingsFn_createServerFn_handler, async ({
  data
}) => {
  const session = await requireSession();
  for (const [key, value] of Object.entries(data)) await setSetting(key, String(value));
  await logActivity("updated", "settings", null, "Configurações do agente", await adminUser(session));
  return {
    ok: true
  };
});
const listTokensFn_createServerFn_handler = createServerRpc({
  id: "809184fd78597e1de2040121e7c22f3c11cfb989d1ad2e3d1d61d04cb89fc2ff",
  name: "listTokensFn",
  filename: "src/cms/functions.ts"
}, (opts) => listTokensFn.__executeServer(opts));
const listTokensFn = createServerFn({
  method: "GET"
}).handler(listTokensFn_createServerFn_handler, async () => {
  await requireSession();
  return listApiTokens();
});
const createTokenFn_createServerFn_handler = createServerRpc({
  id: "0c5b8799e3fcc8e49dd469ced0625527c6ed290ab8012711d5322f0343ba8265",
  name: "createTokenFn",
  filename: "src/cms/functions.ts"
}, (opts) => createTokenFn.__executeServer(opts));
const createTokenFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(createTokenFn_createServerFn_handler, async ({
  data
}) => {
  await requireSession();
  return createAgentToken(data.name.trim() || "OpenBot");
});
const revokeTokenFn_createServerFn_handler = createServerRpc({
  id: "40715fa5d84b395444d5ff2218ed719c8c951afb67d21c58b7c13b124d149989",
  name: "revokeTokenFn",
  filename: "src/cms/functions.ts"
}, (opts) => revokeTokenFn.__executeServer(opts));
const revokeTokenFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(revokeTokenFn_createServerFn_handler, async ({
  data
}) => {
  await requireSession();
  return revokeAgentToken(data.id);
});
const generateDraftFn_createServerFn_handler = createServerRpc({
  id: "5b247bf2c0b334ec441432f2b8617f78e430fade4fbb6d3b42b24e4aa569b922",
  name: "generateDraftFn",
  filename: "src/cms/functions.ts"
}, (opts) => generateDraftFn.__executeServer(opts));
const generateDraftFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(generateDraftFn_createServerFn_handler, async ({
  data
}) => {
  const session = await requireSession();
  const topic = data.topic.trim();
  if (!topic) throw new Error("Indique o tema do artigo.");
  const title = topic.charAt(0).toUpperCase() + topic.slice(1);
  const content = [`## ${title}`, "", "> Rascunho inicial gerado pelo AI-CMS. O agente OpenBot completa o conteúdo antes da publicação.", "", "## Contexto", "", "O que é e porque importa para as empresas em Moçambique.", "", "## Como aplicar na sua empresa", "", "1. Avaliar a situação actual.", "2. Definir prioridades e responsáveis.", "3. Implementar e medir resultados.", "", "## Serviços VATEK relacionados", "", "- [Cibersegurança](/servicos)", "- [Consultoria IT](/servicos)", "- [Transformação digital](/servicos)", "", "## Precisa de ajuda?", "", "[Solicitar proposta](/contacto)"].join("\n");
  return saveArticle({
    title,
    slug: slugify(title),
    excerpt: `Guia prático: ${title.toLowerCase()}.`,
    content,
    status: "draft",
    seoTitle: `${title} | VATEK`,
    seoDescription: `Guia VATEK sobre ${title.toLowerCase()} para empresas em Moçambique.`,
    keywords: await getSetting("agent_keywords") ?? "",
    author: "OpenBot"
  }, await adminUser(session));
});
const runSchedulerFn_createServerFn_handler = createServerRpc({
  id: "123a78072d2b69539065039b1480fc8363824da2e55e00a54740871c1b738ff3",
  name: "runSchedulerFn",
  filename: "src/cms/functions.ts"
}, (opts) => runSchedulerFn.__executeServer(opts));
const runSchedulerFn = createServerFn({
  method: "POST"
}).handler(runSchedulerFn_createServerFn_handler, async () => {
  await requireSession();
  return {
    published: await publishDueArticles()
  };
});
const listPublishedFn_createServerFn_handler = createServerRpc({
  id: "30201f49b6a93fdab83c51c0e77bcc8d6f93c004f5ae83695169406c59c45e76",
  name: "listPublishedFn",
  filename: "src/cms/functions.ts"
}, (opts) => listPublishedFn.__executeServer(opts));
const listPublishedFn = createServerFn({
  method: "GET"
}).handler(listPublishedFn_createServerFn_handler, async () => {
  await publishDueArticles();
  return listPublished();
});
const getPublishedFn_createServerFn_handler = createServerRpc({
  id: "4496d6d94a1e05ee58c852af171157542869d276daca8ce146d2ed95e6ac2a3d",
  name: "getPublishedFn",
  filename: "src/cms/functions.ts"
}, (opts) => getPublishedFn.__executeServer(opts));
const getPublishedFn = createServerFn({
  method: "GET"
}).validator((data) => data).handler(getPublishedFn_createServerFn_handler, async ({
  data
}) => {
  await publishDueArticles();
  const article = await getPublishedBySlug(data.slug);
  if (article) await incrementViews(data.slug);
  return article;
});
const getRelatedFn_createServerFn_handler = createServerRpc({
  id: "9539d371fee6d0f55a2817d388544dcb838aaec0e3b0bbc651c271cc6c0318ec",
  name: "getRelatedFn",
  filename: "src/cms/functions.ts"
}, (opts) => getRelatedFn.__executeServer(opts));
const getRelatedFn = createServerFn({
  method: "GET"
}).validator((data) => data).handler(getRelatedFn_createServerFn_handler, async ({
  data
}) => listRelated(data.slug));
const listContactMessagesFn_createServerFn_handler = createServerRpc({
  id: "333b4b2ee8b4c1a3b98c03543626fe036e52733df2514f6df7bb176beb4ab4a1",
  name: "listContactMessagesFn",
  filename: "src/cms/functions.ts"
}, (opts) => listContactMessagesFn.__executeServer(opts));
const listContactMessagesFn = createServerFn({
  method: "GET"
}).handler(listContactMessagesFn_createServerFn_handler, async () => {
  await requireSession();
  return listContactMessages();
});
const setContactMessageStatusFn_createServerFn_handler = createServerRpc({
  id: "d877be84f984f233e119f3c31823488be80366ac15ca3c9f52114609d58d9bf2",
  name: "setContactMessageStatusFn",
  filename: "src/cms/functions.ts"
}, (opts) => setContactMessageStatusFn.__executeServer(opts));
const setContactMessageStatusFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(setContactMessageStatusFn_createServerFn_handler, async ({
  data
}) => {
  await requireSession();
  return setContactMessageStatus(data.id, data.status);
});
const deleteContactMessageFn_createServerFn_handler = createServerRpc({
  id: "b32e04f29242995ea504ded2017e76e8e87b928f58d02bab0ff2471b345fbbfd",
  name: "deleteContactMessageFn",
  filename: "src/cms/functions.ts"
}, (opts) => deleteContactMessageFn.__executeServer(opts));
const deleteContactMessageFn = createServerFn({
  method: "POST"
}).validator((data) => data).handler(deleteContactMessageFn_createServerFn_handler, async ({
  data
}) => {
  await requireSession();
  return deleteContactMessage(data.id);
});
export {
  createTokenFn_createServerFn_handler,
  deleteArticleFn_createServerFn_handler,
  deleteCategoryFn_createServerFn_handler,
  deleteContactMessageFn_createServerFn_handler,
  deleteMediaFn_createServerFn_handler,
  deleteTagFn_createServerFn_handler,
  generateDraftFn_createServerFn_handler,
  getArticleFn_createServerFn_handler,
  getDashboard_createServerFn_handler,
  getPublishedFn_createServerFn_handler,
  getRelatedFn_createServerFn_handler,
  getSession_createServerFn_handler,
  getSettingsFn_createServerFn_handler,
  listActivityFn_createServerFn_handler,
  listArticlesFn_createServerFn_handler,
  listCategoriesFn_createServerFn_handler,
  listContactMessagesFn_createServerFn_handler,
  listMediaFn_createServerFn_handler,
  listPublishedFn_createServerFn_handler,
  listTagsFn_createServerFn_handler,
  listTokensFn_createServerFn_handler,
  login_createServerFn_handler,
  logout_createServerFn_handler,
  revokeTokenFn_createServerFn_handler,
  runSchedulerFn_createServerFn_handler,
  saveArticleFn_createServerFn_handler,
  saveCategoryFn_createServerFn_handler,
  saveSettingsFn_createServerFn_handler,
  saveTagFn_createServerFn_handler,
  setArticleStatusFn_createServerFn_handler,
  setContactMessageStatusFn_createServerFn_handler,
  uploadMediaFn_createServerFn_handler
};
