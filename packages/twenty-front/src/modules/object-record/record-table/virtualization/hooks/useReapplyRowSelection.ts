import { useStore } from 'jotai';
import { useCallback } from 'react';
import { hasUserSelectedAllRecordsComponentState } from '@/object-record/record-selection/states/hasUserSelectedAllRecordsComponentState';
import { useSelectAllRows } from '@/object-record/record-table/hooks/internal/useSelectAllRows';
import { useAtomComponentStateCallbackState } from '@/ui/utilities/state/jotai/hooks/useAtomComponentStateCallbackState';

export const useReapplyRowSelection = () => {
  const { selectAllRows } = useSelectAllRows();

  const hasUserSelectedAllRecordsAtom = useAtomComponentStateCallbackState(
    hasUserSelectedAllRecordsComponentState,
  );

  const store = useStore();

  const reapplyRowSelection = useCallback(() => {
    if (store.get(hasUserSelectedAllRecordsAtom)) {
      selectAllRows();
    }
  }, [store, hasUserSelectedAllRecordsAtom, selectAllRows]);

  return {
    reapplyRowSelection,
  };
};
