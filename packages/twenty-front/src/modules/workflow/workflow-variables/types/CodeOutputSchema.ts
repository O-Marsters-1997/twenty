import type { BaseOutputSchemaV2 } from 'twenty-shared/workflow';
import type { LinkOutputSchema } from '@/workflow/workflow-variables/types/LinkOutputSchema';

export type CodeOutputSchema = LinkOutputSchema | BaseOutputSchemaV2;
