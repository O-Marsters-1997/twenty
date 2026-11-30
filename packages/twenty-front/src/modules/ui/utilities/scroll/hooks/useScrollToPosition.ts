import { useCallback } from 'react';
import { useScrollWrapperHTMLElement } from '@/ui/utilities/scroll/hooks/useScrollWrapperHTMLElement';

export const useScrollToPosition = () => {
  const { scrollWrapperHTMLElement } = useScrollWrapperHTMLElement();

  const scrollToPosition = useCallback(
    (scrollPositionInPx: number) => {
      scrollWrapperHTMLElement?.scrollTo({
        top: scrollPositionInPx,
      });
    },
    [scrollWrapperHTMLElement],
  );

  return { scrollToPosition };
};
