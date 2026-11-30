import type { InputSize } from '@ui/primitives/input/types/InputSize';
import { createContext } from 'react';

export const InputGroupContext = createContext<{ size: InputSize } | null>(
  null,
);
