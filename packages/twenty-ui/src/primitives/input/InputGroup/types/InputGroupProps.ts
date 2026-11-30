import type { useRender } from '@base-ui/react/use-render';
import type { InputSize } from '@ui/primitives/input/types/InputSize';
import type { ReactNode } from 'react';

export type InputGroupProps = useRender.ComponentProps<'div'> & {
  size?: InputSize;
  /** Content rendered before the input, such as a prefix or an icon. */
  startElement?: ReactNode;
  /** Content rendered after the input, such as a suffix or a button. */
  endElement?: ReactNode;
};
