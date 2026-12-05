import { ChevronRight } from 'lucide-react';
import {
  ASSISTANT_STARTER_TOPICS,
  isStarterLocaleReady,
  type AssistantStarterTopic,
} from '@/config/assistant-starters.config';
import type { Locale } from '@/config/site.config';
import type { AssistantStrings } from '@/i18n/assistant-strings';

interface Props {
  locale: Locale;
  strings: AssistantStrings;
  topic: AssistantStarterTopic | null;
  onSelectTopic: (topic: AssistantStarterTopic | null) => void;
  onAsk: (question: string) => void;
  disabled?: boolean;
}

export function AssistantStarterTopics({ locale, strings, topic, onSelectTopic, onAsk, disabled }: Props) {
  // No ready-made questions for this language yet: show a plain intro
  if (!isStarterLocaleReady(locale)) {
    return (
      <div className="assistant__intro">
        <h3 className="assistant__intro-title">{strings.heroTitle}</h3>
        <p className="assistant__intro-text">{strings.introHint}</p>
        <p className="assistant__notice">{strings.autoReplyNotice}</p>
      </div>
    );
  }

  if (topic) {
    const questions = topic.questions[locale] ?? [];
    return (
      <div className="assistant__starters">
        <button type="button" className="assistant__link-btn" onClick={() => onSelectTopic(null)}>
          {strings.allTopics}
        </button>
        <p className="assistant__topic-title">{topic.label[locale]}</p>
        <ul className="assistant__question-list">
          {questions.map((question) => (
            <li key={question}>
              <button
                type="button"
                className="assistant__question"
                disabled={disabled}
                onClick={() => onAsk(question)}
              >
                <span>{question}</span>
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div className="assistant__starters">
      <div className="assistant__intro">
        <h3 className="assistant__intro-title">{strings.heroTitle}</h3>
        <p className="assistant__intro-text">{strings.heroSubtitle}</p>
      </div>
      <div className="assistant__topic-grid">
        {ASSISTANT_STARTER_TOPICS.map((item) => {
          const Icon = item.icon;
          return (
            <button key={item.id} type="button" className="assistant__topic" onClick={() => onSelectTopic(item)}>
              <Icon size={22} aria-hidden="true" />
              <span>{item.label[locale]}</span>
            </button>
          );
        })}
      </div>
      <p className="assistant__notice">{strings.autoReplyNotice}</p>
    </div>
  );
}
