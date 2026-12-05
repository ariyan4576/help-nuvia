import { useEffect, useId, useState } from 'react';
import { CheckCircle2, Loader2, ThumbsDown, ThumbsUp } from 'lucide-react';
import clsx from 'clsx';
import { submitArticleFeedback } from '@/api/feedback.api';
import { readStoredVote, storeVote } from '@/lib/visitor-storage';
import { FEEDBACK_REASONS, type FeedbackReason } from '@/types/feedback.types';
import type { FeedbackStrings } from '@/i18n/ui-strings';
import './ArticleFeedbackWidget.css';

interface Props {
  articleSlug: string;
  locale: string;
  strings: FeedbackStrings;
}

type Step = 'ask' | 'details' | 'done';

export default function ArticleFeedbackWidget({ articleSlug, locale, strings }: Props) {
  const storageKey = `${locale}:${articleSlug}`;
  const questionId = useId();
  const commentId = useId();

  const [step, setStep] = useState<Step>('ask');
  const [reason, setReason] = useState<FeedbackReason | null>(null);
  const [comment, setComment] = useState('');
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  // Remember an earlier vote (browser only, so it runs after hydration)
  useEffect(() => {
    if (readStoredVote(storageKey) !== null) setStep('done');
  }, [storageKey]);

  async function send(isHelpful: boolean) {
    setBusy(true);
    setFailed(false);
    try {
      await submitArticleFeedback({
        articleSlug,
        locale,
        isHelpful,
        reason: isHelpful ? null : reason,
        comment: isHelpful ? null : comment.trim() || null,
      });
      storeVote(storageKey, isHelpful);
      setStep('done');
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  if (step === 'done') {
    return (
      <section className="feedback feedback--done" aria-live="polite">
        <CheckCircle2 size={20} aria-hidden="true" />
        <p>{strings.thanks}</p>
      </section>
    );
  }

  return (
    <section className="feedback" aria-labelledby={questionId}>
      {step === 'ask' ? (
        <div className="feedback__row">
          <p id={questionId} className="feedback__question">{strings.question}</p>
          <div className="feedback__actions">
            <button type="button" className="feedback__btn" disabled={busy} onClick={() => void send(true)}>
              <ThumbsUp size={16} aria-hidden="true" />
              {strings.yes}
            </button>
            <button type="button" className="feedback__btn" disabled={busy} onClick={() => setStep('details')}>
              <ThumbsDown size={16} aria-hidden="true" />
              {strings.no}
            </button>
          </div>
        </div>
      ) : (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (reason) void send(false);
          }}
        >
          <p id={questionId} className="feedback__question">{strings.whatWentWrong}</p>

          <div className="feedback__reasons" role="radiogroup" aria-labelledby={questionId}>
            {FEEDBACK_REASONS.map((item) => (
              <button
                key={item}
                type="button"
                role="radio"
                aria-checked={reason === item}
                className={clsx('feedback__chip', reason === item && 'is-selected')}
                onClick={() => setReason(item)}
              >
                {strings.reasons[item]}
              </button>
            ))}
          </div>

          <label className="feedback__label" htmlFor={commentId}>{strings.commentLabel}</label>
          <textarea
            id={commentId}
            className="feedback__textarea"
            rows={3}
            maxLength={500}
            value={comment}
            placeholder={strings.commentPlaceholder}
            onChange={(event) => setComment(event.target.value)}
          />

          <div className="feedback__actions">
            <button type="submit" className="feedback__btn feedback__btn--primary" disabled={!reason || busy}>
              {busy ? (
                <>
                  <Loader2 size={16} className="feedback__spin" aria-hidden="true" />
                  {strings.sending}
                </>
              ) : (
                strings.send
              )}
            </button>
            <button
              type="button"
              className="feedback__btn"
              disabled={busy}
              onClick={() => {
                setStep('ask');
                setFailed(false);
              }}
            >
              {strings.cancel}
            </button>
          </div>
        </form>
      )}

      {failed && (
        <p role="alert" className="feedback__error">{strings.error}</p>
      )}
    </section>
  );
          }
