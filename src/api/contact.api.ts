import { isSupabaseConfigured, supabase } from '@/lib/supabase';
import { getVisitorId } from '@/lib/visitor-storage';
import type { ContactTopic } from '@/types/contact.types';

export type ContactApiErrorCode = 'not_configured' | 'too_many' | 'failed';

export class ContactApiError extends Error {
  code: ContactApiErrorCode;

  constructor(code: ContactApiErrorCode) {
    super(code);
    this.name = 'ContactApiError';
    this.code = code;
  }
}

export interface ContactMessageInput {
  topic: ContactTopic;
  name: string;
  email: string;
  username: string;
  relatedLink: string;
  message: string;
  locale: string;
}

/** Returns the ticket number of the saved message. */
export async function submitContactMessage(input: ContactMessageInput): Promise<number> {
  if (!isSupabaseConfigured) throw new ContactApiError('not_configured');

  const { data, error } = await supabase.rpc('submit_contact_message', {
    p_category: input.topic,
    p_name: input.name,
    p_email: input.email,
    p_message: input.message,
    p_username: input.username || null,
    p_related_link: input.relatedLink || null,
    p_locale: input.locale,
    p_visitor_id: getVisitorId(),
  });

  if (error) {
    throw new ContactApiError(error.message.includes('Too many') ? 'too_many' : 'failed');
  }
  if (typeof data !== 'number') throw new ContactApiError('failed');

  return data;
}
