import { createAtomState } from '@/ui/utilities/state/jotai/utils/createAtomState';
import type { AuthProviders } from '~/generated-metadata/graphql';

export const workspaceAuthProvidersState =
  createAtomState<AuthProviders | null>({
    key: 'workspaceAuthProvidersState',
    defaultValue: null,
  });
