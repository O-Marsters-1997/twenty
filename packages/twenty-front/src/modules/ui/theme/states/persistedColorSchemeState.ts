import type { ColorScheme } from '@/ui/theme/types/ColorScheme';
import { createAtomState } from '@/ui/utilities/state/jotai/utils/createAtomState';

export const persistedColorSchemeState = createAtomState<ColorScheme>({
  key: 'persistedColorSchemeState',
  defaultValue: 'System',
  useLocalStorage: true,
});
