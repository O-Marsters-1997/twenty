import type { Leaf } from 'twenty-shared/workflow';
import type { RecordNode } from '@/workflow/workflow-variables/types/RecordNode';

export type WaitForEventOutputSchema = {
  record: RecordNode;
  recordId: Leaf;
  before?: RecordNode;
  updatedFields?: Leaf;
  hasTimedOut: Leaf;
};
