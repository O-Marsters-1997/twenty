import type { Button as ButtonPrimitive } from '@base-ui/react/button';
import type { ListItemProps } from '@ui/primitives/navigation/ListItem/types/ListItemProps';
import type { ComponentPropsWithRef } from 'react';

export type ListItemButtonProps = Omit<
  ComponentPropsWithRef<'button'>,
  'color'
> &
  Pick<ButtonPrimitive.Props, 'focusableWhenDisabled'> &
  Pick<
    ListItemProps,
    | 'color'
    | 'selected'
    | 'focused'
    | 'indicator'
    | 'startIcon'
    | 'endIcon'
    | 'description'
    | 'descriptionPlacement'
    | 'shortcut'
    | 'shortcutJoinLabel'
    | 'hasSubmenu'
  >;
