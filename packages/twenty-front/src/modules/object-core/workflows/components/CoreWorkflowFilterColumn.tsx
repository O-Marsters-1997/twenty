import * as stylex from '@stylexjs/stylex';
import { useContext } from 'react';
import type { StepFilter, StepFilterGroup } from 'twenty-shared/types';
import { spacing } from 'twenty-ui/theme/tokens.stylex';
import { CoreWorkflowFilterFieldSelect } from '@/object-core/workflows/components/CoreWorkflowFilterFieldSelect';
import { CoreWorkflowFilterValueInput } from '@/object-core/workflows/components/CoreWorkflowFilterValueInput';
import { AdvancedFilterSidePanelColumn } from '@/object-record/advanced-filter/side-panel/components/AdvancedFilterSidePanelColumn';
import { WorkflowStepFilterLogicalOperatorCell } from '@/workflow/workflow-steps/filters/components/WorkflowStepFilterLogicalOperatorCell';
import { WorkflowStepFilterOperandSelect } from '@/workflow/workflow-steps/filters/components/WorkflowStepFilterOperandSelect';
import { WorkflowStepFilterOptionsDropdown } from '@/workflow/workflow-steps/filters/components/WorkflowStepFilterOptionsDropdown';
import { WorkflowStepFilterContext } from '@/workflow/workflow-steps/filters/states/context/WorkflowStepFilterContext';

type CoreWorkflowFilterColumnProps = {
  stepFilterGroup: StepFilterGroup;
  stepFilter: StepFilter;
  stepFilterIndex: number;
};

const styles = stylex.create({
  container: {
    gap: spacing['--t-spacing-1'],
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

export const CoreWorkflowFilterColumn = ({
  stepFilterGroup,
  stepFilter,
  stepFilterIndex,
}: CoreWorkflowFilterColumnProps) => {
  const { readonly } = useContext(WorkflowStepFilterContext);

  return (
    <AdvancedFilterSidePanelColumn>
      <div {...stylex.props(styles.container)}>
        <WorkflowStepFilterLogicalOperatorCell
          index={stepFilterIndex}
          stepFilterGroup={stepFilterGroup}
        />
        {!readonly && (
          <WorkflowStepFilterOptionsDropdown stepFilterId={stepFilter.id} />
        )}
      </div>
      <CoreWorkflowFilterFieldSelect stepFilter={stepFilter} />
      <WorkflowStepFilterOperandSelect stepFilter={stepFilter} />
      <CoreWorkflowFilterValueInput stepFilter={stepFilter} />
    </AdvancedFilterSidePanelColumn>
  );
};
