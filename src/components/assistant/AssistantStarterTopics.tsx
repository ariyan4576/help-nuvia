import { ChevronRight } from 'lucide-react';
import { ASSISTANT_STARTER_TOPICS, type AssistantStarterTopic } from '@/config/assistant-starters.config';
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
  // Step 2: the questions of the chosen topic
  if (topic) {
    return (
      <div className="assistant__starters">
        <button type="button" className="assistant__link-btn" onClick={() => onSelectTopic(null)}>
          {strings.allTopics}
        </button>
        <p className="assistant__topic-title">{topic.label[locale]}</p>
        <ul className="assistant__question-list">
          {topic.questions[locale].map((question) => (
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

  // Step 1: the main issue types
  return (
    <div className="assistant__starters">
      <div className="assistant__intro">
        <h2 className="assistant__intro-title">{strings.heroTitle}</h2>
        <h2 className="assistant__intro-title">{strings.heroSubtitle}</h2>
      </div>
      <div className="assistant__topic-grid">
        {ASSISTANT_STARTER_TOPICS.map((item) => {
          const Icon = item.icon;
          return (
            <button key={item.id} type="button" className="assistant__topic" onClick={() => onSelectTopic(item)}>
              <Icon size={22} color={item.color} aria-hidden="true" />
              <span>{item.label[locale]}</span>
            </button>
          );
        })}
      </div>
      <p className="assistant__notice">{strings.autoReplyNotice}</p>
    </div>
  );
}
