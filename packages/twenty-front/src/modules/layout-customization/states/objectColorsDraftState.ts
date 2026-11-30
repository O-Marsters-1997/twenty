import type { ThemeColor } from 'twenty-ui/theme';
import { createAtomState } from '@/ui/utilities/state/jotai/utils/createAtomState';

export const objectColorsDraftState = createAtomState<
  Record<string, ThemeColor>
>({
  key: 'objectColorsDraftState',
  defaultValue: {},
});
