import { useAtomStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomStateValue';
import { workspaceAuthProvidersState } from '@/workspace/states/workspaceAuthProvidersState';

export const useHasMultipleAuthMethods = () => {
  const workspaceAuthProviders = useAtomStateValue(workspaceAuthProvidersState);

  if (!workspaceAuthProviders) {
    return false;
  }

  let enabledMethodsCount = 0;

  if (workspaceAuthProviders.google) enabledMethodsCount++;
  if (workspaceAuthProviders.password) enabledMethodsCount++;

  return enabledMethodsCount > 1;
};
