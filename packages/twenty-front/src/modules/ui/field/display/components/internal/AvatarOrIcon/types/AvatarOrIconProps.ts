import type { Nullable } from 'twenty-shared/types';
import type { IconComponent } from 'twenty-ui/icon';
import type {
  AvatarProps,
  AvatarShape,
} from 'twenty-ui/primitives/data-display';

export type AvatarOrIconProps = Pick<
  AvatarProps,
  'src' | 'name' | 'colorSeed'
> & {
  shape?: Nullable<AvatarShape>;
  Icon?: IconComponent;
  IconColor?: string;
  IconBackgroundColor?: string;
  isIconInverted?: boolean;
  onClick?: () => void;
};
