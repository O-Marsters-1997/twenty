import { useEffect } from 'react';
import { SIDE_PANEL_CLOSE_EVENT_NAME } from '@/ui/layout/side-panel/utils/emitSidePanelCloseEvent';

export const useListenToSidePanelClosing = (callback: () => void) => {
  useEffect(() => {
    window.addEventListener(SIDE_PANEL_CLOSE_EVENT_NAME, callback);

    return () => {
      window.removeEventListener(SIDE_PANEL_CLOSE_EVENT_NAME, callback);
    };
  }, [callback]);
};
