import { createAtomState } from '@/ui/utilities/state/jotai/utils/createAtomState';
import type { AuthProviders } from '~/generated-metadata/graphql';

export const authProvidersState = createAtomState<AuthProviders>({
  key: 'authProvidersState',
  defaultValue: {
    google: true,
    magicLink: false,
    password: true,
  },
});
