import * as stylex from '@stylexjs/stylex';
import { background } from 'twenty-ui/theme/tokens.stylex';
import { hasRecordGroupsComponentSelector } from '@/object-record/record-group/states/selectors/hasRecordGroupsComponentSelector';
import { RECORD_TABLE_COLUMN_DRAG_AND_DROP_WIDTH_CLASS_NAME } from '@/object-record/record-table/constants/RecordTableColumnDragAndDropWidthClassName';
import { isRecordTableRowActiveComponentFamilyState } from '@/object-record/record-table/states/isRecordTableRowActiveComponentFamilyState';
import { isRecordTableRowFocusActiveComponentState } from '@/object-record/record-table/states/isRecordTableRowFocusActiveComponentState';
import { isRecordTableRowFocusedComponentFamilyState } from '@/object-record/record-table/states/isRecordTableRowFocusedComponentFamilyState';
import { isRecordTableScrolledVerticallyComponentState } from '@/object-record/record-table/states/isRecordTableScrolledVerticallyComponentState';
import { mergeClassName } from '@/page-layout/utils/mergeClassName';
import { useAtomComponentFamilyStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomComponentFamilyStateValue';
import { useAtomComponentSelectorValue } from '@/ui/utilities/state/jotai/hooks/useAtomComponentSelectorValue';
import { useAtomComponentStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomComponentStateValue';
import { recordTableLayout } from '../../constants/recordTableLayout.stylex';

export const RecordTableHeaderDragDropColumn = () => {
  const isRecordTableScrolledVertically = useAtomComponentStateValue(
    isRecordTableScrolledVerticallyComponentState,
  );

  const isRecordTableRowFocusActive = useAtomComponentStateValue(
    isRecordTableRowFocusActiveComponentState,
  );

  const isRecordTableRowActive = useAtomComponentFamilyStateValue(
    isRecordTableRowActiveComponentFamilyState,
    0,
  );

  const isRecordTableRowFocused = useAtomComponentFamilyStateValue(
    isRecordTableRowFocusedComponentFamilyState,
    0,
  );

  const isFirstRowActiveOrFocused =
    isRecordTableRowActive ||
    (isRecordTableRowFocused && isRecordTableRowFocusActive);

  const hasRecordGroups = useAtomComponentSelectorValue(
    hasRecordGroupsComponentSelector,
  );

  const shouldDisplayBorderBottom =
    hasRecordGroups ||
    !isFirstRowActiveOrFocused ||
    isRecordTableScrolledVertically;

  const cellProps = stylex.props(
    styles.cell,
    shouldDisplayBorderBottom && styles.borderBottom,
  );

  return (
    <div
      {...mergeClassName(
        cellProps,
        `header-cell ${RECORD_TABLE_COLUMN_DRAG_AND_DROP_WIDTH_CLASS_NAME}`,
      )}
    />
  );
};

const styles = stylex.create({
  cell: {
    backgroundColor: background['--t-background-primary'],
    cursor: 'pointer',
    maxHeight: recordTableLayout.rowHeight,
    maxWidth: recordTableLayout.dragAndDropColumnWidth,
    minHeight: recordTableLayout.rowHeight,
    minWidth: recordTableLayout.dragAndDropColumnWidth,
    width: recordTableLayout.dragAndDropColumnWidth,
  },
  borderBottom: {
    borderBottomColor: background['--t-background-primary'],
    borderBottomStyle: 'solid',
    borderBottomWidth: 1,
  },
});
