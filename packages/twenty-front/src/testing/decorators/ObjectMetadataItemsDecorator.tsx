import type { Decorator } from '@storybook/react-vite';
import { useEffect } from 'react';

import { currentUserState } from '@/auth/states/currentUserState';
import { currentUserWorkspaceState } from '@/auth/states/currentUserWorkspaceState';
import { currentWorkspaceMemberState } from '@/auth/states/currentWorkspaceMemberState';
import { PreComputedChipGeneratorsProvider } from '@/object-metadata/components/PreComputedChipGeneratorsProvider';
import { objectMetadataItemsSelector } from '@/object-metadata/states/objectMetadataItemsSelector';
import { getRecordFromRecordNode } from '@/object-record/cache/utils/getRecordFromRecordNode';
import { useAtomStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomStateValue';
import { useSetAtomState } from '@/ui/utilities/state/jotai/hooks/useSetAtomState';
import type { WorkspaceMember } from '@/workspace-member/types/WorkspaceMember';
import { useLoadMockedMetadata } from '~/testing/hooks/useLoadMockedMetadata';
import { mockedWorkspaceMemberRecords } from '~/testing/mock-data/generated/data/workspaceMembers/mock-workspaceMembers-data';
import { mockedUserData } from '~/testing/mock-data/users';

export const ObjectMetadataItemsDecorator: Decorator = (
  Story,
  { parameters },
) => {
  const objectMetadataItems = useAtomStateValue(objectMetadataItemsSelector);
  const setCurrentWorkspaceMember = useSetAtomState(
    currentWorkspaceMemberState,
  );
  const setCurrentUser = useSetAtomState(currentUserState);
  const setCurrentUserWorkspace = useSetAtomState(currentUserWorkspaceState);

  const { loadMockedMetadataAtomic } = useLoadMockedMetadata();

  useEffect(() => {
    setCurrentWorkspaceMember(
      getRecordFromRecordNode<WorkspaceMember>({
        recordNode: mockedWorkspaceMemberRecords[0],
      }),
    );
    setCurrentUser(mockedUserData);
    setCurrentUserWorkspace(
      parameters.currentUserWorkspace ?? mockedUserData.currentUserWorkspace,
    );
    loadMockedMetadataAtomic();
  }, [
    setCurrentUser,
    setCurrentWorkspaceMember,
    setCurrentUserWorkspace,
    parameters.currentUserWorkspace,
    loadMockedMetadataAtomic,
  ]);

  return (
    <>
      <PreComputedChipGeneratorsProvider>
        {!!objectMetadataItems.length && <Story />}
      </PreComputedChipGeneratorsProvider>
    </>
  );
};
