import { useCallback } from 'react';
import { useRecordIndexContextOrThrow } from '@/object-record/record-index/contexts/RecordIndexContext';
import { useCloseDropdown } from '@/ui/layout/dropdown/hooks/useCloseDropdown';
import { useSetAtomComponentState } from '@/ui/utilities/state/jotai/hooks/useSetAtomComponentState';
import { viewPickerIsPersistingComponentState } from '@/views/view-picker/states/viewPickerIsPersistingComponentState';
import { viewPickerModeComponentState } from '@/views/view-picker/states/viewPickerModeComponentState';
import { getViewPickerDropdownId } from '@/views/view-picker/utils/getViewPickerDropdownId';

export const useCloseAndResetViewPicker = () => {
  const setViewPickerMode = useSetAtomComponentState(
    viewPickerModeComponentState,
  );

  const setViewPickerIsPersisting = useSetAtomComponentState(
    viewPickerIsPersistingComponentState,
  );

  const { closeDropdown } = useCloseDropdown();
  const { recordIndexId } = useRecordIndexContextOrThrow();

  const closeAndResetViewPicker = useCallback(() => {
    const viewPickerDropdownId = getViewPickerDropdownId(recordIndexId);

    setViewPickerIsPersisting(false);
    setViewPickerMode('list');
    closeDropdown(`${viewPickerDropdownId}-calendar-field`);
    closeDropdown(`${viewPickerDropdownId}-kanban-field`);
    closeDropdown(`${viewPickerDropdownId}-view-type`);
    closeDropdown(viewPickerDropdownId);
  }, [
    closeDropdown,
    recordIndexId,
    setViewPickerIsPersisting,
    setViewPickerMode,
  ]);

  return { closeAndResetViewPicker };
};
