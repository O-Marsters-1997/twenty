import { useLingui } from '@lingui/react/macro';
import { IconPlus } from 'twenty-ui/icon';
import { NavigationMenuItemAddDropdown } from '@/navigation-menu-item/edit/components/NavigationMenuItemAddDropdown';
import { NavigationMenuItemEntrance } from '@/navigation-menu-item/edit/components/NavigationMenuItemEntrance';
import { NavigationDrawerItem } from '@/ui/navigation/navigation-drawer/components/NavigationDrawerItem';

export const WorkspaceSectionAddMenuItemButton = () => {
  const { t } = useLingui();
  return (
    <NavigationMenuItemEntrance>
      <NavigationMenuItemAddDropdown>
        <NavigationDrawerItem
          Icon={IconPlus}
          label={t`Add menu item`}
          triggerEvent="CLICK"
          variant="tertiary"
        />
      </NavigationMenuItemAddDropdown>
    </NavigationMenuItemEntrance>
  );
};
