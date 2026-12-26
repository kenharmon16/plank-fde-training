import { Badge } from "@/components/ui/badge";

import type { Environment } from "../_lib/environment";

const badges = {
  production: { label: "Production", variant: "default" },
  preview: { label: "Preview", variant: "secondary" },
  development: { label: "Development", variant: "outline" },
  local: { label: "Local", variant: "outline" },
} as const;

export function EnvironmentBadge({
  environment,
}: {
  environment: Environment;
}) {
  const { label, variant } = badges[environment];

  return <Badge variant={variant}>{label}</Badge>;
}
