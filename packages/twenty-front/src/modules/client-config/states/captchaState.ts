import { createAtomState } from '@/ui/utilities/state/jotai/utils/createAtomState';
import type { Captcha } from '~/generated-metadata/graphql';

export const captchaState = createAtomState<Captcha | null>({
  key: 'captchaState',
  defaultValue: null,
});
