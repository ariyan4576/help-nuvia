import { z } from 'zod';
import { CONTACT_TOPICS } from '@/types/contact.types';
import type { ContactStrings } from '@/i18n/contact-strings';

export function createContactSchema(errors: ContactStrings['errors']) {
  return z
    .object({
      topic: z.enum(CONTACT_TOPICS),
      name: z.string().trim().min(2, errors.name).max(80, errors.name),
      email: z.string().trim().max(254, errors.email).email(errors.email),
      username: z.string().trim().max(50, errors.username).regex(/^\S*$/, errors.username),
      relatedLink: z
        .string()
        .trim()
        .max(500, errors.link)
        .refine((value) => value === '' || /^https?:\/\//i.test(value), errors.link),
      message: z.string().trim().min(20, errors.message).max(2000, errors.message),
      // Hidden trap field: real people never fill it in
      website: z.string().optional(),
    })
    .superRefine((value, ctx) => {
      if (value.topic === 'account_hacked' && value.username === '') {
        ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['username'], message: errors.usernameRequired });
      }
    });
}

export type ContactFormValues = z.infer<ReturnType<typeof createContactSchema>>;
