import { z } from 'zod';
import type { AssistantIntent, AssistantReply, AssistantErrorCode } from '@/types/assistant.types';

const BASE = ((import.meta.env.PUBLIC_ASSISTANT_API_URL as string | undefined) ?? '').replace(/\/$/, '');

// The free hosting plan can take up to a minute to wake the server up
const TIMEOUT_MS = 70_000;

export class AssistantApiError extends Error {
  code: AssistantErrorCode;

  constructor(code: AssistantErrorCode) {
    super(code);
    this.name = 'AssistantApiError';
    this.code = code;
  }
}

const replySchema = z.object({
  reply: z.string().min(1),
  intent: z.string().nullish().transform((v) => v ?? 'answer'),
  confidence: z.number().nullish().transform((v) => v ?? 0),
  handoff: z.boolean().nullish().transform((v) => v ?? false),
  suggestions: z.array(z.string()).nullish().transform((v) => v ?? []),
  bot_name: z.string().nullish().transform((v) => v ?? ''),
});

export async function askAssistant(message: string): Promise<AssistantReply> {
  if (!BASE) throw new AssistantApiError('not_configured');

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(`${BASE}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
      signal: controller.signal,
    });

    if (response.status === 429) throw new AssistantApiError('rate_limited');
    if (!response.ok) throw new AssistantApiError('unavailable');

    const parsed = replySchema.safeParse(await response.json());
    if (!parsed.success) throw new AssistantApiError('unavailable');

    return { ...parsed.data, intent: parsed.data.intent as AssistantIntent };
  } catch (error) {
    if (error instanceof AssistantApiError) throw error;
    if (error instanceof DOMException && error.name === 'AbortError') {
      throw new AssistantApiError('timeout');
    }
    throw new AssistantApiError('network');
  } finally {
    clearTimeout(timer);
  }
}
