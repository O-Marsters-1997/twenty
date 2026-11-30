import type { ButtonProps } from '@ui/primitives/input/Button/types/ButtonProps';
import { createContext } from 'react';

type ButtonGroupContextValue = Pick<
  ButtonProps,
  'variant' | 'color' | 'size'
> & {
  attached: boolean;
};

export const ButtonGroupContext = createContext<ButtonGroupContextValue | null>(
  null,
);
