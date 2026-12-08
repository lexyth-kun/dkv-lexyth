/**
 * Cloudflare Pages Edge Middleware
 * Routes custom subdomain https://quiz.smkbinabangsa.biz.id/* directly to /quiz/*
 * while preserving /api/* endpoints and shared /assets/*, /icons/*, /fonts/* paths.
 */

const SHARED_PREFIXES = [
  "/api/",
  "/quiz/",
  "/assets/",
  "/icons/",
  "/images/",
  "/thumbnails/",
  "/downloads/"
];

const SHARED_EXACT = new Set([
  "/favicon.ico",
  "/favicon-32x32.png",
  "/apple-touch-icon.png",
  "/drive-config.json"
]);

export async function onRequest(context) {
  const { request, next, env } = context;
  const url = new URL(request.url);
  const host = (url.hostname || "").toLowerCase();

  const isQuizSubdomain =
    host === "quiz.smkbinabangsa.biz.id" ||
    host.startsWith("quiz.");

  if (!isQuizSubdomain) {
    return next();
  }

  const path = url.pathname || "/";

  if (path === "/quiz") {
    const cleanUrl = new URL(request.url);
    cleanUrl.pathname = "/";
    return Response.redirect(cleanUrl.toString(), 302);
  }

  if (SHARED_EXACT.has(path)) {
    return next();
  }

  for (let i = 0; i < SHARED_PREFIXES.length; i++) {
    if (path.startsWith(SHARED_PREFIXES[i])) {
      return next();
    }
  }

  const rewritten = new URL(request.url);
  if (path === "/" || path === "/index.html" || path === "/join" || path === "/host" || path === "/guru") {
    rewritten.pathname = "/quiz/index.html";
  } else {
    rewritten.pathname = "/quiz" + (path.startsWith("/") ? path : "/" + path);
  }

  if (env && env.ASSETS && typeof env.ASSETS.fetch === "function") {
    return env.ASSETS.fetch(new Request(rewritten.toString(), request));
  }

  return next();
}
