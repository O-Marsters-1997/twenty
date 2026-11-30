import z from 'zod';
import { ViewSortDirection } from '~/generated-metadata/graphql';

export const sortUrlQueryParamsSchema = z.object({
  sort: z
    .record(z.string(), z.enum([ViewSortDirection.ASC, ViewSortDirection.DESC]))
    .optional(),
});

export type SortQueryParams = z.infer<typeof sortUrlQueryParamsSchema>;
