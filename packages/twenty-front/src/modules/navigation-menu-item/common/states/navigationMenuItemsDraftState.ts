import { createAtomState } from '@/ui/utilities/state/jotai/utils/createAtomState';
import type { NavigationMenuItem } from '~/generated-metadata/graphql';

export const navigationMenuItemsDraftState = createAtomState<
  NavigationMenuItem[] | null
>({
  key: 'navigationMenuItemsDraftState',
  defaultValue: null,
});
