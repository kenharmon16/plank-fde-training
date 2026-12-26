import { getShortCommitSha } from '../../../lib/config';

export async function GET(request: Request) {
    const healthData = {
        "status": "OK",
        "commit": getShortCommitSha()
    };
    return Response.json(healthData);
}