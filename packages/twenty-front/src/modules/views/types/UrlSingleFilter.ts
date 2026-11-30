import type { z } from 'zod';
import type { urlSingleFilterSchema } from '@/views/schemas/urlSingleFilterSchema';

export type UrlSingleFilter = z.infer<typeof urlSingleFilterSchema>;
