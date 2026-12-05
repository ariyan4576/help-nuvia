import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  CheckCircle2,
  ChevronRight,
  Loader2,
  LogIn,
  Lock,
  MoreHorizontal,
  ShieldAlert,
  type LucideIcon,
} from 'lucide-react';
import { ContactApiError, submitContactMessage } from '@/api/contact.api';
import { createContactSchema, type ContactFormValues } from '@/lib/contact-validation';
import { CONTACT_TOPICS, type ContactTopic } from '@/types/contact.types';
import type { ContactStrings } from '@/i18n/contact-strings';
import type { Locale } from '@/config/site.config';
import './ContactForm.css';

interface Props {
  locale: Locale;
  strings: ContactStrings;
  responseDays: number;
  privacyHref: string;
}

const TOPIC_ICONS: Record<ContactTopic, LucideIcon> = {
  cant_login: LogIn,
  account_hacked: ShieldAlert,
  privacy_safety: Lock,
  other: MoreHorizontal,
};

type Step = 'topic' | 'form' | 'done';

export default function ContactForm({ locale, strings, responseDays, privacyHref }: Props) {
  const schema = useMemo(() => createContactSchema(strings.errors), [strings]);

  const [step, setStep] = useState<Step>('topic');
  const [ticket, setTicket] = useState(0);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      topic: 'other',
      name: '',
      email: '',
      username: '',
      relatedLink: '',
      message: '',
      website: '',
    },
  });

  const topic = watch('topic');
  const messageLength = watch('message')?.length ?? 0;
  const hackedTopic = topic === 'account_hacked';

  function chooseTopic(value: ContactTopic) {
    setValue('topic', value);
    setServerError(null);
    setStep('form');
  }

  async function onSubmit(values: ContactFormValues) {
    setServerError(null);

    // Bots fill the hidden field: pretend it worked, send nothing
    if (values.website) {
      setStep('done');
      return;
    }

    try {
      const number = await submitContactMessage({
        topic: values.topic,
        name: values.name,
        email: values.email,
        username: values.username,
        relatedLink: values.relatedLink,
        message: values.message,
        locale,
      });
      setTicket(number);
      setStep('done');
    } catch (error) {
      const code = error instanceof ContactApiError ? error.code : 'failed';
      setServerError(strings.errors[code]);
    }
  }

  const days = responseDays.toLocaleString(locale === 'bn' ? 'bn-BD' : 'en-US');

  if (step === 'done') {
    return (
      <section className="contact contact--done" aria-live="polite">
        <CheckCircle2 size={44} aria-hidden="true" />
        <h2>{strings.successTitle}</h2>
        <p>{strings.successBody}</p>
        {ticket > 0 && (
          <p className="contact__reference">
            {strings.referenceLabel}: <strong>C-{ticket}</strong>
          </p>
        )}
        <p className="contact__muted">{strings.responseTime.replace('{days}', days)}</p>
        <div className="contact__links">
          <a className="contact__btn" href={`/${locale}/assistant/`}>{strings.tryAssistant}</a>
          <a className="contact__btn" href={`/${locale}/`}>{strings.backToHelp}</a>
        </div>
      </section>
    );
  }

  if (step === 'topic') {
    return (
      <section className="contact">
        <h2 className="contact__title">{strings.chooseTitle}</h2>
        <p className="contact__muted">
          {strings.chooseHint}{' '}
          <a href={`/${locale}/assistant/`}>{strings.tryAssistant}</a>
        </p>
        <ul className="contact__topics">
          {CONTACT_TOPICS.map((value) => {
            const Icon = TOPIC_ICONS[value];
            return (
              <li key={value}>
                <button type="button" className="contact__topic" onClick={() => chooseTopic(value)}>
                  <span className="contact__topic-icon">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <span className="contact__topic-text">
                    <strong>{strings.topics[value].label}</strong>
                    <span>{strings.topics[value].hint}</span>
                  </span>
                  <ChevronRight size={18} aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ul>
      </section>
    );
  }

  return (
    <section className="contact">
      <button type="button" className="contact__link-btn" onClick={() => setStep('topic')}>
        {strings.changeTopic}
      </button>
      <h2 className="contact__title">{strings.topics[topic].label}</h2>

      <form className="contact__form" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="contact__field">
          <label htmlFor="contact-name">{strings.fields.name}</label>
          <input id="contact-name" type="text" autoComplete="name" {...register('name')} />
          {errors.name && <p className="contact__error" role="alert">{errors.name.message}</p>}
        </div>

        <div className="contact__field">
          <label htmlFor="contact-email">{strings.fields.email}</label>
          <input id="contact-email" type="email" autoComplete="email" inputMode="email" {...register('email')} />
          <p className="contact__help">{strings.fields.emailHelp}</p>
          {errors.email && <p className="contact__error" role="alert">{errors.email.message}</p>}
        </div>

        <div className="contact__field">
          <label htmlFor="contact-username">
            {strings.fields.username}{' '}
            {!hackedTopic && <span className="contact__optional">{strings.fields.optional}</span>}
          </label>
          <input
            id="contact-username"
            type="text"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            {...register('username')}
          />
          <p className="contact__help">
            {hackedTopic ? strings.fields.usernameHelpRequired : strings.fields.usernameHelp}
          </p>
          {errors.username && <p className="contact__error" role="alert">{errors.username.message}</p>}
        </div>

        {topic === 'privacy_safety' && (
          <div className="contact__field">
            <label htmlFor="contact-link">
              {strings.fields.link} <span className="contact__optional">{strings.fields.optional}</span>
            </label>
            <input id="contact-link" type="url" inputMode="url" autoCapitalize="none" {...register('relatedLink')} />
            <p className="contact__help">{strings.fields.linkHelp}</p>
            {errors.relatedLink && <p className="contact__error" role="alert">{errors.relatedLink.message}</p>}
          </div>
        )}

        <div className="contact__field">
          <label htmlFor="contact-message">{strings.fields.message}</label>
          <textarea id="contact-message" rows={6} maxLength={2000} {...register('message')} />
          <p className="contact__help contact__help--row">
            <span>{strings.fields.messageHelp}</span>
            <span>{messageLength}/2000</span>
          </p>
          {errors.message && <p className="contact__error" role="alert">{errors.message.message}</p>}
        </div>

        {/* Hidden trap for bots */}
        <div className="contact__trap" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input id="contact-website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
        </div>

        <p className="contact__warning">{strings.warning}</p>

        {serverError && <p className="contact__error contact__error--box" role="alert">{serverError}</p>}

        <button type="submit" className="contact__submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 size={16} className="contact__spin" aria-hidden="true" />
              {strings.sending}
            </>
          ) : (
            strings.submit
          )}
        </button>

        <p className="contact__muted contact__muted--small">
          {strings.privacyNote}{' '}
          <a href={privacyHref} rel="noopener">{strings.privacyLink}</a>.
        </p>
      </form>
    </section>
  );
}
