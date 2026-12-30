// The only module that reads process.env. Vercel sets these at build time and
// at runtime; the fallbacks apply everywhere else. `||` also covers empty values.
export const config = {
  environment: process.env.VERCEL_ENV || "development",
  commit: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) || "local",
};
