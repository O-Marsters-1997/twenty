import type { IconComponent } from 'twenty-ui/icon';
import type { ShortcutDefinition } from 'twenty-ui/primitives/typography';

export type SidePanelFooterCommandMenuItem = {
  id: string;
  label: string;
  Icon?: IconComponent;
  isPrimaryCTA?: boolean;
  isPinned?: boolean;
  onClick: () => void;
  disabled?: boolean;
  shortcut?: ShortcutDefinition;
};
