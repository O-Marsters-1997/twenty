import type { EdgeProps } from '@xyflow/react';
import type { WorkflowDiagramEdge } from '@/workflow/workflow-diagram/types/WorkflowDiagram';

export type WorkflowDiagramEdgeComponentProps =
  EdgeProps<WorkflowDiagramEdge> & {
    sourceHandleId: string;
    targetHandleId: string;
  };
