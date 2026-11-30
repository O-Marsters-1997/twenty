import * as stylex from '@stylexjs/stylex';
import { type NodeViewProps, NodeViewWrapper } from '@tiptap/react';
import { spacing } from 'twenty-ui/theme/tokens.stylex';
import { VariableChip } from '@/object-record/record-field/ui/form-types/components/VariableChip';

const styles = stylex.create({
  wrapper: {
    paddingInline: spacing['--t-spacing-0_5'],
    display: 'inline-block',
    whiteSpace: 'nowrap',
  },
});

type WorkflowTextEditorVariableChipProps = NodeViewProps;

export const WorkflowTextEditorVariableChip = ({
  deleteNode,
  node,
  editor,
}: WorkflowTextEditorVariableChipProps) => {
  const attrs = node.attrs as {
    variable: string;
  };

  return (
    <NodeViewWrapper as="span" {...stylex.props(styles.wrapper)}>
      <VariableChip
        rawVariableName={attrs.variable}
        onRemove={editor.isEditable ? deleteNode : undefined}
      />
    </NodeViewWrapper>
  );
};
