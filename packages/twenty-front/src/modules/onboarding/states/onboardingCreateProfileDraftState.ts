import type { FullNameMetadata } from 'twenty-shared/types';
import { createAtomState } from '@/ui/utilities/state/jotai/utils/createAtomState';

export const onboardingCreateProfileDraftState =
  createAtomState<FullNameMetadata | null>({
    key: 'onboardingCreateProfileDraftState',
    defaultValue: null,
  });
