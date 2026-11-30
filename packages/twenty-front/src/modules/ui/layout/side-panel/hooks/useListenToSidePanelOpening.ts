import { useEffect } from 'react';
import { SIDE_PANEL_OPEN_EVENT_NAME } from '@/ui/layout/side-panel/utils/emitSidePanelOpenEvent';

export const useListenToSidePanelOpening = (callback: () => void) => {
  useEffect(() => {
    window.addEventListener(SIDE_PANEL_OPEN_EVENT_NAME, callback);

    return () => {
      window.removeEventListener(SIDE_PANEL_OPEN_EVENT_NAME, callback);
    };
  }, [callback]);
};
