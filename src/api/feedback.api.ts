import { z } from 'zod';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';
import { getVisitorId } from '@/lib/visitor-storage';
import { FEEDBACK_REASONS } from '@/types/feedback.types';

// Same rules as the database constraints
const feedbackSchema = z.object({
  articleSlug: z.string().regex(/^[a-z0-9][a-z0-9/_-]{0,199}$/),
  locale: z.string().regex(/^[a-z]{2,3}(-[A-Za-z]{2,4})?$/),
  isHelpful: z.boolean(),
  reason: z.enum(FEEDBACK_REASONS).nullable(),
  comment: z.string().trim().max(500).nullable(),
});

export type ArticleFeedbackInput = z.infer<typeof feedbackSchema>;

export async function submitArticleFeedback(input: ArticleFeedbackInput): Promise<void> {
  if (!isSupabaseConfigured) {
    throw new Error('Feedback is not configured.');
  }

  const data = feedbackSchema.parse(input);

  const { error } = await supabase.rpc('submit_article_feedback', {
    p_article_slug: data.articleSlug,
    p_locale: data.locale,
    p_is_helpful: data.isHelpful,
    p_reason: data.reason,
    p_comment: data.comment && data.comment.length > 0 ? data.comment : null,
    p_visitor_id: getVisitorId(),
  });

  if (error) throw new Error(error.message);
}
