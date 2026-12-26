import { getShortCommitSha } from "../../../lib/config";

export async function GET() {
  const healthData = {
    status: "OK",
    commit: getShortCommitSha(),
  };
  return Response.json(healthData);
}
