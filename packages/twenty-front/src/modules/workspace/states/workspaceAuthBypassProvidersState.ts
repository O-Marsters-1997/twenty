import { createAtomState } from '@/ui/utilities/state/jotai/utils/createAtomState';
import type { AuthBypassProviders } from '~/generated-metadata/graphql';

export const workspaceAuthBypassProvidersState =
  createAtomState<AuthBypassProviders | null>({
    key: 'workspaceAuthBypassProvidersState',
    defaultValue: null,
  });
