import type { z } from 'zod';
import type { urlRecursiveFilterGroupSchema } from '@/views/schemas/urlRecursiveFilterGroupSchema';

export type UrlRecursiveFilterGroup = z.infer<
  typeof urlRecursiveFilterGroupSchema
>;
