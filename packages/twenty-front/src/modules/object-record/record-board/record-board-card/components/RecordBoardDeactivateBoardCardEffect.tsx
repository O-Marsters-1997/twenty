import { useContext } from 'react';
import { RecordBoardContext } from '@/object-record/record-board/contexts/RecordBoardContext';
import { useActiveRecordBoardCard } from '@/object-record/record-board/hooks/useActiveRecordBoardCard';
import { useListenToSidePanelClosing } from '@/ui/layout/side-panel/hooks/useListenToSidePanelClosing';

export const RecordBoardDeactivateBoardCardEffect = () => {
  const { recordBoardId } = useContext(RecordBoardContext);
  const { deactivateBoardCard } = useActiveRecordBoardCard(recordBoardId);

  useListenToSidePanelClosing(() => {
    deactivateBoardCard();
  });

  return null;
};
