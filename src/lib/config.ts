export const VERCEL_ENV = process.env.VERCEL_ENV;
export const VERCEL_GIT_COMMIT_SHA = process.env.VERCEL_GIT_COMMIT_SHA;

/** First 7 characters of the Git commit SHA, or undefined when unset. */
export function getShortCommitSha(): string | undefined {
  return VERCEL_GIT_COMMIT_SHA?.slice(0, 7);
}
