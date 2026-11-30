import { useStore } from 'jotai';
import { useCallback } from 'react';
import { PageLayoutComponentInstanceContext } from '@/page-layout/states/contexts/PageLayoutComponentInstanceContext';
import { pageLayoutSelectedCellsComponentState } from '@/page-layout/states/pageLayoutSelectedCellsComponentState';
import { useAvailableComponentInstanceIdOrThrow } from '@/ui/utilities/state/component-state/hooks/useAvailableComponentInstanceIdOrThrow';
import { useAtomComponentStateCallbackState } from '@/ui/utilities/state/jotai/hooks/useAtomComponentStateCallbackState';

export const useStartPageLayoutDragSelection = (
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

  const startPageLayoutDragSelection = useCallback(() => {
    store.set(pageLayoutSelectedCellsState, new Set());
  }, [pageLayoutSelectedCellsState, store]);

  return { startPageLayoutDragSelection };
};
