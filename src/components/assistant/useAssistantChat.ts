import { useCallback, useRef, useState } from 'react';
import { AssistantApiError, askAssistant } from '@/api/assistant.api';
import type { AssistantErrorCode, AssistantMessage } from '@/types/assistant.types';

const SLOW_AFTER_MS = 8_000;

export function useAssistantChat(errorStrings: Record<AssistantErrorCode, string>) {
  const [messages, setMessages] = useState<AssistantMessage[]>([]);
  const [sending, setSending] = useState(false);
  const [slow, setSlow] = useState(false);
  const nextId = useRef(1);
  const busy = useRef(false);

  const send = useCallback(
    async (raw: string) => {
      const text = raw.trim();
      if (!text || busy.current) return;

      busy.current = true;
      setSending(true);
      setSlow(false);
      const slowTimer = window.setTimeout(() => setSlow(true), SLOW_AFTER_MS);

      setMessages((current) => [...current, { id: nextId.current++, role: 'user', text }]);

      try {
        const result = await askAssistant(text);
        setMessages((current) => [
          ...current,
          {
            id: nextId.current++,
            role: 'bot',
            text: result.reply,
            suggestions: result.suggestions.length > 0 ? result.suggestions : undefined,
            handoff: result.handoff,
            animate: true,
          },
        ]);
      } catch (error) {
        const code: AssistantErrorCode = error instanceof AssistantApiError ? error.code : 'unavailable';
        setMessages((current) => [
          ...current,
          { id: nextId.current++, role: 'bot', text: errorStrings[code], isError: true },
        ]);
      } finally {
        window.clearTimeout(slowTimer);
        busy.current = false;
        setSending(false);
        setSlow(false);
      }
    },
    [errorStrings],
  );

  const markDone = useCallback((id: number) => {
    setMessages((current) => current.map((m) => (m.id === id ? { ...m, animate: false } : m)));
  }, []);

  const reset = useCallback(() => {
    if (busy.current) return;
    setMessages([]);
  }, []);

  return { messages, sending, slow, send, reset, markDone };
}
