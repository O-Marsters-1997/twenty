import { isDefined } from 'twenty-shared/utils';
import { useCurrentPageLayout } from '@/page-layout/hooks/useCurrentPageLayout';

export const useCurrentPageLayoutOrThrow = () => {
  const { currentPageLayout } = useCurrentPageLayout();

  if (!isDefined(currentPageLayout)) {
    throw new Error('No current page layout found');
  }

  return { currentPageLayout };
};
