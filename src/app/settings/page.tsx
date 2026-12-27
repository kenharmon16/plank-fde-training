import type { Metadata } from "next";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getShortCommitSha } from "@/lib/config";

import { EnvironmentBadge } from "./_components/environment-badge";
import { getEnvironment } from "./_lib/environment";

export const metadata: Metadata = {
  title: "Settings | WorkBot",
  description: "The environment and commit WorkBot is running from",
  // Keep /settings out of robots.txt, or crawlers never see this tag.
  robots: { index: false },
};

export default function SettingsPage() {
  const commit = getShortCommitSha();

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-6 py-12">
      <h1 className="font-heading text-2xl font-semibold">Settings</h1>
      <Card>
        <CardHeader>
          <CardTitle>Deployment</CardTitle>
          <CardDescription>
            Where this app is running and the commit it was built from.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <dl className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-4">
              <dt className="text-muted-foreground">Environment</dt>
              <dd>
                <EnvironmentBadge environment={getEnvironment()} />
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="text-muted-foreground">Commit</dt>
              <dd>
                {commit ? (
                  <code className="font-mono">{commit}</code>
                ) : (
                  "Unavailable"
                )}
              </dd>
            </div>
          </dl>
        </CardContent>
      </Card>
    </main>
  );
}
