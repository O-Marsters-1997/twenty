import type { RefObject } from 'react';
import { useChangePageLayoutDragSelection } from '@/page-layout/hooks/useChangePageLayoutDragSelection';
import { useEndPageLayoutDragSelection } from '@/page-layout/hooks/useEndPageLayoutDragSelection';
import { useStartPageLayoutDragSelection } from '@/page-layout/hooks/useStartPageLayoutDragSelection';
import { DragSelect } from '@/ui/utilities/drag-select/components/DragSelect';

export const PageLayoutGridLayoutDragSelector = ({
  gridContainerRef,
}: {
  gridContainerRef: RefObject<HTMLDivElement | null>;
}) => {
  const { startPageLayoutDragSelection } = useStartPageLayoutDragSelection();
  const { changePageLayoutDragSelection } = useChangePageLayoutDragSelection();
  const { endPageLayoutDragSelection } = useEndPageLayoutDragSelection();

  return (
    <DragSelect
      selectableItemsContainerRef={gridContainerRef}
      onDragSelectionStart={startPageLayoutDragSelection}
      onDragSelectionChange={changePageLayoutDragSelection}
      onDragSelectionEnd={endPageLayoutDragSelection}
    />
  );
};
