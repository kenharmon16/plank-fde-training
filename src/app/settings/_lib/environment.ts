import { VERCEL_ENV } from "@/lib/config";

export type Environment = "production" | "preview" | "development" | "local";

/** The Vercel environment, or "local" when the app isn't running on Vercel. */
export function getEnvironment(): Environment {
  switch (VERCEL_ENV) {
    case "production":
    case "preview":
    case "development":
      return VERCEL_ENV;
    default:
      return "local";
  }
}
