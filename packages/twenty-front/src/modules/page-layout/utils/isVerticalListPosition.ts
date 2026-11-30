import {
  PageLayoutTabLayoutMode,
  type PageLayoutWidgetPosition,
  type PageLayoutWidgetVerticalListPosition,
} from '~/generated-metadata/graphql';

export const isVerticalListPosition = (
  position: PageLayoutWidgetPosition,
): position is PageLayoutWidgetVerticalListPosition =>
  position.layoutMode === PageLayoutTabLayoutMode.VERTICAL_LIST;
