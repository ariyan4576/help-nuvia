import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, RotateCcw, SendHorizontal } from 'lucide-react';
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
  /** Where the back arrow leads (the help center home) */
  homeHref: string;
  /** Where "Contact support team" leads */
  handoffHref: string;
}

export default function AssistantChat({ locale, strings, homeHref, handoffHref }: Props) {
  const { messages, sending, slow, send, reset, markDone } = useAssistantChat(strings.errors);
  const [topic, setTopic] = useState<AssistantStarterTopic | null>(null);
  const [input, setInput] = useState('');
  const bodyRef = useRef<HTMLDivElement>(null);

  const started = messages.length > 0;

  useEffect(() => {
    const body = bodyRef.current;
    if (body) body.scrollTo({ top: body.scrollHeight, behavior: 'smooth' });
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
    <div className="assistant">
      <header className="assistant__header">
        <a className="assistant__back" href={homeHref} aria-label={strings.backLabel}>
          <ArrowLeft size={20} aria-hidden="true" />
        </a>
        <h1 className="assistant__title">{strings.botName}</h1>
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

      <div className="assistant__body" ref={bodyRef} aria-live="polite">
        <div className="assistant__content">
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
      </div>

      <form className="assistant__composer" onSubmit={handleSubmit}>
        <div className="assistant__composer-row">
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
        </div>
        <p className="assistant__disclaimer">{strings.disclaimer}</p>
      </form>
    </div>
  );
}
