import { DragDropProvider } from '@dnd-kit/react';
import type { ReactNode } from 'react';
import { useRecordBoardColumnDndKit } from '@/object-record/record-board/record-board-column/dnd/hooks/useRecordBoardColumnDndKit';
import { isRecordBoardViewSettingsReadOnlyComponentState } from '@/object-record/record-board/states/isRecordBoardViewSettingsReadOnlyComponentState';
import { RecordGroupReorderConfirmationModal } from '@/object-record/record-group/components/RecordGroupReorderConfirmationModal';
import { DND_KIT_PROVIDER_PLUGINS_WITHOUT_DROP_ANIMATION } from '@/ui/utilities/drag-and-drop/constants/DndKitProviderPluginsWithoutDropAnimation';
import { DND_KIT_SENSORS } from '@/ui/utilities/drag-and-drop/constants/DndKitSensors';
import { DragDropItemDndContext } from '@/ui/utilities/drag-and-drop/context/DragDropItemDndContext';
import type { DragDropItemData } from '@/ui/utilities/drag-and-drop/types/DragDropItemData';
import { useAtomComponentStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomComponentStateValue';

type RecordBoardColumnDndKitProviderProps = {
  children: ReactNode;
};

export const RecordBoardColumnDndKitProvider = ({
  children,
}: RecordBoardColumnDndKitProviderProps) => {
  const { contextValues, handlers, handlePendingReorderConfirmClick } =
    useRecordBoardColumnDndKit();

  const isRecordBoardViewSettingsReadOnly = useAtomComponentStateValue(
    isRecordBoardViewSettingsReadOnlyComponentState,
  );

  return (
    <>
      <DragDropItemDndContext.Provider value={contextValues}>
        <DragDropProvider<DragDropItemData>
          sensors={isRecordBoardViewSettingsReadOnly ? [] : DND_KIT_SENSORS}
          plugins={DND_KIT_PROVIDER_PLUGINS_WITHOUT_DROP_ANIMATION}
          onDragStart={handlers.onDragStart}
          onDragMove={handlers.onDragMove}
          onDragEnd={handlers.onDragEnd}
        >
          {children}
        </DragDropProvider>
      </DragDropItemDndContext.Provider>
      <RecordGroupReorderConfirmationModal
        onConfirmClick={handlePendingReorderConfirmClick}
      />
    </>
  );
};
