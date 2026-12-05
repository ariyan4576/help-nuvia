import { Headset, Sparkles } from 'lucide-react';
import { useTypewriterText } from './useTypewriterText';
import type { AssistantMessage } from '@/types/assistant.types';
import type { AssistantStrings } from '@/i18n/assistant-strings';

interface Props {
  message: AssistantMessage;
  strings: AssistantStrings;
  handoffHref: string;
  disabled?: boolean;
  onSuggestion: (question: string) => void;
  onTypingDone: (id: number) => void;
}

export function AssistantMessageBubble({
  message,
  strings,
  handoffHref,
  disabled,
  onSuggestion,
  onTypingDone,
}: Props) {
  const shown = useTypewriterText(message.text, !!message.animate, () => onTypingDone(message.id));
  const typing = !!message.animate && shown.length < message.text.length;

  if (message.role === 'user') {
    return (
      <div className="assistant__user">
        <div className="assistant__user-bubble">{message.text}</div>
      </div>
    );
  }

  return (
    <div className="assistant__bot">
      <div className="assistant__sender">
        <span className="assistant__avatar assistant__avatar--small">
          <Headset size={13} aria-hidden="true" />
        </span>
        <span>{strings.botName}</span>
      </div>

      <div className={message.isError ? 'assistant__card assistant__card--error' : 'assistant__card'}>
        <div className="assistant__card-text">{shown}</div>

        {message.handoff && !typing && (
          <div className="assistant__card-action">
            <a className="assistant__handoff" href={handoffHref} rel="noopener">
              {strings.contactSupport}
            </a>
          </div>
        )}

        {!message.isError && !typing && (
          <div className="assistant__card-footer">
            <Sparkles size={13} aria-hidden="true" />
            {strings.aiGenerated}
          </div>
        )}
      </div>

      {message.suggestions && !typing && (
        <div className="assistant__suggestions">
          {message.suggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              className="assistant__suggestion"
              disabled={disabled}
              onClick={() => onSuggestion(suggestion)}
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
