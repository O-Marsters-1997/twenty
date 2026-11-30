import { useStore } from 'jotai';
import { useCallback } from 'react';
import { PageLayoutComponentInstanceContext } from '@/page-layout/states/contexts/PageLayoutComponentInstanceContext';
import { pageLayoutSelectedCellsComponentState } from '@/page-layout/states/pageLayoutSelectedCellsComponentState';
import { useAvailableComponentInstanceIdOrThrow } from '@/ui/utilities/state/component-state/hooks/useAvailableComponentInstanceIdOrThrow';
import { useAtomComponentStateCallbackState } from '@/ui/utilities/state/jotai/hooks/useAtomComponentStateCallbackState';

export const useChangePageLayoutDragSelection = (
  pageLayoutIdFromProps?: string,
) => {
  const pageLayoutId = useAvailableComponentInstanceIdOrThrow(
    PageLayoutComponentInstanceContext,
    pageLayoutIdFromProps,
  );

  const pageLayoutSelectedCellsState = useAtomComponentStateCallbackState(
    pageLayoutSelectedCellsComponentState,
    pageLayoutId,
  );

  const store = useStore();

  const changePageLayoutDragSelection = useCallback(
    (cellId: string, selected: boolean) => {
      if (!cellId.startsWith('cell-')) {
        return;
      }

      store.set(pageLayoutSelectedCellsState, (prev) => {
        const newSet = new Set(prev);
        if (selected) {
          newSet.add(cellId);
        } else {
          newSet.delete(cellId);
        }
        return newSet;
      });
    },
    [pageLayoutSelectedCellsState, store],
  );

  return { changePageLayoutDragSelection };
};
