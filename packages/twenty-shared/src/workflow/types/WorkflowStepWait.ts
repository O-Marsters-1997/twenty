import type z from 'zod';
import type { workflowStepWaitSchema } from '@/workflow/schemas/workflow-step-wait-schema';

export type WorkflowStepWait = z.infer<typeof workflowStepWaitSchema>;
