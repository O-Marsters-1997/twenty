import type { IconComponent } from 'twenty-ui/icon';
import type { AvatarShape } from 'twenty-ui/primitives/data-display';

export type SelectableItem<T = object> = T & {
  id: string;
  name: string;
  avatarUrl?: string;
  avatarShape?: AvatarShape;
  AvatarIcon?: IconComponent;
  isSelected: boolean;
  isIconInverted?: boolean;
};
