import { ReactNodeViewRenderer } from '@tiptap/react';
import { VariableTag } from '@/advanced-text-editor/extensions/variable-tag/VariableTag';
import { WorkflowTextEditorVariableChip } from '@/workflow/workflow-variables/components/WorkflowTextEditorVariableChip';

export const WorkflowVariableTag = VariableTag.extend({
  addNodeView() {
    return ReactNodeViewRenderer(WorkflowTextEditorVariableChip);
  },
});
