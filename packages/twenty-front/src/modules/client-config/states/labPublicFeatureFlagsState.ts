import { createAtomState } from '@/ui/utilities/state/jotai/utils/createAtomState';
import type { PublicFeatureFlag } from '~/generated-metadata/graphql';

export const labPublicFeatureFlagsState = createAtomState<PublicFeatureFlag[]>({
  key: 'labPublicFeatureFlagsState',
  defaultValue: [],
});
