import type {
  WorkflowDraftEmailAction,
  WorkflowSendEmailAction,
} from '@/workflow/types/Workflow';

export type WorkflowEmailAction =
  | WorkflowSendEmailAction
  | WorkflowDraftEmailAction;
