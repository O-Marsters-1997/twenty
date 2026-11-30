import {
  NAVIGATION_DRAWER_TABS,
  type NavigationDrawerActiveTab,
} from '@/ui/navigation/states/navigationDrawerTabs';
import { createAtomState } from '@/ui/utilities/state/jotai/utils/createAtomState';

export const navigationDrawerActiveTabState =
  createAtomState<NavigationDrawerActiveTab>({
    key: 'navigationDrawerActiveTab',
    defaultValue: NAVIGATION_DRAWER_TABS.NAVIGATION_MENU,
  });
