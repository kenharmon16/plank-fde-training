export const VERCEL_ENV = process.env.VERCEL_ENV;
export const VERCEL_GIT_COMMIT_SHA = process.env.VERCEL_GIT_COMMIT_SHA;
export const VERCEL_PROJECT_PRODUCTION_URL =
  process.env.VERCEL_PROJECT_PRODUCTION_URL;

/** The public address of the site, or localhost when not on Vercel. */
export function getSiteUrl(): URL {
  // Vercel gives the domain without a protocol.
  return new URL(
    VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000",
  );
}

/** First 7 characters of the Git commit SHA, or undefined when unset. */
export function getShortCommitSha(): string | undefined {
  return VERCEL_GIT_COMMIT_SHA?.slice(0, 7);
}
