import { createAtomState } from '@/ui/utilities/state/jotai/utils/createAtomState';
import type { CommandMenuItemFieldsFragment } from '~/generated-metadata/graphql';

export const commandMenuItemsDraftState = createAtomState<
  CommandMenuItemFieldsFragment[] | null
>({
  key: 'commandMenuItemsDraftState',
  defaultValue: null,
});
