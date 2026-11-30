import { useEffect } from 'react';
import { isDefined } from 'twenty-shared/utils';
import { currentWorkspaceMemberState } from '@/auth/states/currentWorkspaceMemberState';
import { persistedUiScaleStepState } from '@/ui/theme/states/persistedUiScaleStepState';
import { useAtomStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomStateValue';
import { useSetAtomState } from '@/ui/utilities/state/jotai/hooks/useSetAtomState';

// BaseThemeProvider reads the persisted step before login; keep it following the workspace member, the synced source of truth
export const UserUiScaleProviderEffect = () => {
  const currentWorkspaceMember = useAtomStateValue(currentWorkspaceMemberState);
  const setPersistedUiScaleStep = useSetAtomState(persistedUiScaleStepState);

  useEffect(() => {
    if (isDefined(currentWorkspaceMember?.uiScale)) {
      setPersistedUiScaleStep(currentWorkspaceMember.uiScale);
    }
  }, [currentWorkspaceMember?.uiScale, setPersistedUiScaleStep]);

  return <></>;
};
