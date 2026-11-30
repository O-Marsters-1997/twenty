import type { SyncableEntityOptions } from '@/application/syncableEntityOptionsType';
import type {
  PageLayoutTabLayoutMode,
  PageLayoutType,
  PageLayoutWidgetConditionalDisplay,
  PageLayoutWidgetPosition,
  PageLayoutWidgetUniversalConfiguration,
  PageLayoutWidgetVerticalListHeightBehavior,
  WidgetType,
} from '@/types';

export type PageLayoutWidgetManifest = SyncableEntityOptions & {
  title: string;
  type: WidgetType;
  objectUniversalIdentifier?: string;
  conditionalDisplay?: PageLayoutWidgetConditionalDisplay;
  position?: PageLayoutWidgetPosition;
  heightBehavior?: PageLayoutWidgetVerticalListHeightBehavior;
  configuration: PageLayoutWidgetUniversalConfiguration;
};

export type StandalonePageLayoutWidgetManifest = PageLayoutWidgetManifest & {
  pageLayoutTabUniversalIdentifier: string;
  position: PageLayoutWidgetPosition;
};

export type PageLayoutTabManifest = SyncableEntityOptions & {
  title: string;
  position: number;
  icon?: string;
  layoutMode?: PageLayoutTabLayoutMode;
  widgets?: PageLayoutWidgetManifest[];
  pageLayoutUniversalIdentifier?: string;
};

export type PageLayoutManifest = SyncableEntityOptions & {
  name: string;
  type: PageLayoutType;
  objectUniversalIdentifier?: string;
  defaultTabToFocusOnMobileAndSidePanelUniversalIdentifier?: string;
  isFirstTabPinned?: boolean;
  tabs?: PageLayoutTabManifest[];
};
