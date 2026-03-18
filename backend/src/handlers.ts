import { addActivity, listActivities, type Activity } from "./store";

type LambdaEvent = {
  body?: string | null;
};

type LambdaResponse = {
  statusCode: number;
  headers: Record<string, string>;
  body: string;
};

function json(statusCode: number, payload: unknown): LambdaResponse {
  return {
    statusCode,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*"
    },
    body: JSON.stringify(payload)
  };
}

export async function getActivities(): Promise<LambdaResponse> {
  return json(200, {
    items: listActivities(),
    count: listActivities().length
  });
}

export async function createActivity(event: LambdaEvent): Promise<LambdaResponse> {
  return json(501, {
    error: "Not implemented",
    message: "Implement createActivity in backend/src/handlers.ts"
  });
}

export function buildActivity(author: string, message: string): Activity {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    author,
    message,
    createdAt: new Date().toISOString()
  };
}
