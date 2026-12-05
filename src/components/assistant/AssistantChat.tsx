import { useEffect, useRef, useState } from 'react';
import { Headset, RotateCcw, SendHorizontal } from 'lucide-react';
import { AssistantMessageBubble } from './AssistantMessageBubble';
import { AssistantStarterTopics } from './AssistantStarterTopics';
import { AssistantTypingIndicator } from './AssistantTypingIndicator';
import { useAssistantChat } from './useAssistantChat';
import type { AssistantStarterTopic } from '@/config/assistant-starters.config';
import type { Locale } from '@/config/site.config';
import type { AssistantStrings } from '@/i18n/assistant-strings';
import './AssistantChat.css';

interface Props {
  locale: Locale;
  strings: AssistantStrings;
  handoffHref: string;
}

export default function AssistantChat({ locale, strings, handoffHref }: Props) {
  const { messages, sending, slow, send, reset, markDone } = useAssistantChat(strings.errors);
  const [topic, setTopic] = useState<AssistantStarterTopic | null>(null);
  const [input, setInput] = useState('');
  const listRef = useRef<HTMLDivElement>(null);

  const started = messages.length > 0;

  // Scroll only the chat box, never the whole page
  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTo({ top: list.scrollHeight, behavior: 'smooth' });
  }, [messages, sending]);

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!input.trim() || sending) return;
    void send(input);
    setInput('');
  }

  function handleReset() {
    reset();
    setTopic(null);
    setInput('');
  }

  return (
    <section className="assistant" aria-label={strings.botName}>
      <header className="assistant__header">
        <span className="assistant__avatar">
          <Headset size={16} aria-hidden="true" />
        </span>
        <p className="assistant__title">{strings.botName}</p>
        {started && (
          <button
            type="button"
            className="assistant__icon-btn"
            onClick={handleReset}
            disabled={sending}
            aria-label={strings.reset}
            title={strings.reset}
          >
            <RotateCcw size={18} aria-hidden="true" />
          </button>
        )}
      </header>

      <div className="assistant__body" ref={listRef} aria-live="polite">
        {!started ? (
          <AssistantStarterTopics
            locale={locale}
            strings={strings}
            topic={topic}
            onSelectTopic={setTopic}
            onAsk={(question) => void send(question)}
            disabled={sending}
          />
        ) : (
          <>
            {messages.map((message) => (
              <AssistantMessageBubble
                key={message.id}
                message={message}
                strings={strings}
                handoffHref={handoffHref}
                disabled={sending}
                onSuggestion={(question) => void send(question)}
                onTypingDone={markDone}
              />
            ))}

            {sending && (
              <div className="assistant__bot">
                <div className="assistant__sender">
                  <span>{strings.botName}</span>
                </div>
                <div className="assistant__thinking">
                  <span>{slow ? strings.slow : strings.thinking}</span>
                  {!slow && <AssistantTypingIndicator />}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      <form className="assistant__composer" onSubmit={handleSubmit}>
        <input
          className="assistant__input"
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={strings.placeholder}
          maxLength={500}
          autoComplete="off"
          aria-label={strings.placeholder}
        />
        <button
          type="submit"
          className="assistant__send"
          disabled={!input.trim() || sending}
          aria-label={strings.send}
        >
          <SendHorizontal size={18} aria-hidden="true" />
        </button>
      </form>
      <p className="assistant__disclaimer">{strings.disclaimer}</p>
    </section>
  );
}
