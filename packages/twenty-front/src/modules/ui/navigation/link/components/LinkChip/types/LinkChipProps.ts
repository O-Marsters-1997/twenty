import type { ComponentPropsWithRef, MouseEvent } from 'react';
import type { Link } from 'react-router-dom';
import type { ChipProps } from 'twenty-ui/primitives/data-display';
import type { TriggerEventType } from '@/ui/navigation/types/TriggerEventType';

export type LinkChipProps = Omit<
  ChipProps,
  'render' | 'ref' | 'onClick' | 'onMouseDown'
> &
  Pick<ComponentPropsWithRef<typeof Link>, 'target' | 'ref'> & {
    to: string;
    onClick?: (event: MouseEvent<HTMLElement>) => void;
    onMouseDown?: (event: MouseEvent<HTMLElement>) => void;
    triggerEvent?: TriggerEventType;
  };
