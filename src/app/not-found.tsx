import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  // The layout's title template skips pages beside it.
  title: { absolute: "Page not found | WorkBot" },
  description: "The page you are looking for does not exist",
};

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col items-start gap-6 px-6 py-16">
      <p className="font-mono text-sm text-muted-foreground">404</p>
      <h1 className="font-heading text-4xl font-semibold tracking-tight">
        Page not found
      </h1>
      <p className="text-lg leading-8 text-muted-foreground">
        This page doesn&apos;t exist, or it may have moved.
      </p>
      <Link href="/" className={cn(buttonVariants({ size: "lg" }))}>
        Go to home
      </Link>
    </main>
  );
}
