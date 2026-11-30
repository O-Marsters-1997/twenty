import { createAtomState } from '@/ui/utilities/state/jotai/utils/createAtomState';
import type { ApiConfig } from '~/generated-metadata/graphql';

export const apiConfigState = createAtomState<ApiConfig | null>({
  key: 'apiConfigState',
  defaultValue: null,
});
