import { TRIGGER_STEP_ID } from 'twenty-shared/workflow';
import type { WorkflowRunStepStatus } from '@/workflow/types/Workflow';

export const getIsInputTabDisabled = ({
  stepExecutionStatus,
  workflowSelectedNode,
}: {
  workflowSelectedNode: string;
  stepExecutionStatus: WorkflowRunStepStatus;
}) => {
  return (
    workflowSelectedNode === TRIGGER_STEP_ID ||
    stepExecutionStatus === 'NOT_STARTED'
  );
};
