import { isDefined } from 'twenty-shared/utils';
import { HeadlessEngineCommandWrapperEffect } from '@/command-menu-item/engine-command/components/HeadlessEngineCommandWrapperEffect';
import { useHeadlessCommandContextApi } from '@/command-menu-item/engine-command/hooks/useHeadlessCommandContextApi';
import { useOpenAddToMessageListInSidePanel } from '@/side-panel/hooks/useOpenAddToMessageListInSidePanel';

export const AddRecordsToMessageListCommand = () => {
  const { graphqlFilter } = useHeadlessCommandContextApi();

  const { openAddToMessageListInSidePanel } =
    useOpenAddToMessageListInSidePanel();

  if (!isDefined(graphqlFilter)) {
    throw new Error('Selected records filter is required to add to a list');
  }

  return (
    <HeadlessEngineCommandWrapperEffect
      execute={() => openAddToMessageListInSidePanel(graphqlFilter)}
    />
  );
};
