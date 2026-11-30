import type { JSX, ReactNode } from 'react';
import type { IconComponent, TablerIconsProps } from 'twenty-ui/icon';
import type { TriggerEventType } from '@/ui/navigation/types/TriggerEventType';
import type { NavigationDrawerItemIndentationLevel } from './NavigationDrawerItemIndentationLevel';
import type { NavigationDrawerItemModifier } from './NavigationDrawerItemModifier';
import type { NavigationDrawerSubItemState } from './NavigationDrawerSubItemState';

export type NavigationDrawerItemProps = {
  className?: string;
  label: string;
  secondaryLabel?: string;
  indentationLevel?: NavigationDrawerItemIndentationLevel;
  subItemState?: NavigationDrawerSubItemState;
  to?: string;
  onClick?: () => void;
  Icon?: IconComponent | ((props: TablerIconsProps) => JSX.Element);
  active?: boolean;
  modifier?: NavigationDrawerItemModifier;
  rightOptions?: ReactNode;
  alwaysShowRightOptions?: boolean;
  isDragging?: boolean;
  isRightOptionsDropdownOpen?: boolean;
  triggerEvent?: TriggerEventType;
  preventCollapseOnMobile?: boolean;
  isSelectedInEditMode?: boolean;
  variant?: 'default' | 'tertiary' | 'placeholder';
  isUnread?: boolean;
};
