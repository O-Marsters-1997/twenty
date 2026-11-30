import { isDefined } from '@ui/utilities/utils/isDefined';
import { useCallback } from 'react';

export const useFocusedElementUnmountRef = (
  onFocusedElementUnmount: () => void,
) =>
  useCallback(
    (element: HTMLElement | null) => {
      if (!isDefined(element)) {
        return;
      }

      return () => {
        if (element.contains(element.ownerDocument.activeElement)) {
          onFocusedElementUnmount();
        }
      };
    },
    [onFocusedElementUnmount],
  );
