import type { EntryPayload, ExitPayload, UpdateBracketsPayload, WebhookResponse } from '../types/webhook.types';

async function post(baseUrl: string, path: string, body: object): Promise<WebhookResponse> {
  const url = `${baseUrl.replace(/\/$/, '')}${path}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });

  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    const message =
      Array.isArray(data?.message)
        ? data.message.join(', ')
        : data?.message ?? `HTTP ${res.status}`;
    throw new Error(message);
  }

  return data as WebhookResponse;
}

export function sendEntry(baseUrl: string, payload: EntryPayload): Promise<WebhookResponse> {
  return post(baseUrl, '/webhook/entry', payload);
}

export function sendExit(baseUrl: string, payload: ExitPayload): Promise<WebhookResponse> {
  return post(baseUrl, '/webhook/exit', payload);
}

export function sendUpdateBrackets(
  baseUrl: string,
  payload: UpdateBracketsPayload,
): Promise<WebhookResponse> {
  return post(baseUrl, '/webhook/update-brackets', payload);
}
