import type { Leaf } from 'twenty-shared/workflow';
import type { RecordNode } from '@/workflow/workflow-variables/types/RecordNode';

export type FindRecordsOutputSchema = {
  first: RecordNode;
  all: Leaf | undefined;
  totalCount: Leaf;
};
