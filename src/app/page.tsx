import type { Metadata } from "next";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { LandingHeader } from "./_components/landing-header";

export const metadata: Metadata = {
  // The layout's title template skips pages beside it.
  title: { absolute: "WorkBot | AI assistant and workflow engine" },
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <LandingHeader />
      <main className="mx-auto flex w-full max-w-3xl flex-col gap-6 px-6 py-16">
        <h1 className="font-heading text-4xl font-semibold tracking-tight">
          WorkBot
        </h1>
        <p className="text-lg leading-8 text-muted-foreground">
          WorkBot is an AI assistant and workflow engine for operations, finance
          and support teams, and the customers they serve. It answers questions
          from company policies with sources, takes in work from email,
          documents and tickets, and acts in the systems a company already runs,
          asking a person to approve what matters.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/settings" className={cn(buttonVariants({ size: "lg" }))}>
            Open settings
          </Link>
          {/* A plain link, because Link can request API routes early. */}
          <a
            href="/api/health"
            className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
          >
            Check health
          </a>
        </div>
      </main>
    </>
  );
}
