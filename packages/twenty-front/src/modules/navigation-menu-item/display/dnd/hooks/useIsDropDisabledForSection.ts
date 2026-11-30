import { useContext } from 'react';
import { isDefined } from 'twenty-shared/utils';
import { NavigationDragSourceContext } from '@/navigation-menu-item/common/contexts/NavigationDragSourceContext';
import { canNavigationMenuItemBeDroppedIn } from '@/navigation-menu-item/common/utils/canNavigationMenuItemBeDroppedIn';

export const useIsDropDisabledForSection = (isWorkspaceSection: boolean) => {
  const { sourceDroppableId } = useContext(NavigationDragSourceContext);
  if (!isDefined(sourceDroppableId)) {
    return false;
  }
  const sourceIsWorkspace = canNavigationMenuItemBeDroppedIn({
    navigationMenuItemSection: 'workspace',
    droppableId: sourceDroppableId,
  });
  return sourceIsWorkspace !== isWorkspaceSection;
};
