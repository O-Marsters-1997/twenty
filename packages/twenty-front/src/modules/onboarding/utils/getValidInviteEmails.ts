import { z } from 'zod';
import { sanitizeEmailList } from '@/workspace/utils/sanitizeEmailList';

export const getValidInviteEmails = (
  emails: (string | undefined)[],
): string[] =>
  sanitizeEmailList(
    emails.filter(
      (email): email is string => z.email().safeParse(email).success,
    ),
  );
