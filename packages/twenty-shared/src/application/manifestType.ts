import type { AppLocale } from '@/translations';
import type { AgentManifest } from './agentManifestType';
import type { ApplicationManifest } from './applicationType';
import type { AssetManifest } from './assetManifestType';
import type { ConnectionProviderManifest } from './connectionProviderManifestType';
import type { FieldManifest } from './fieldManifestType';
import type {
  CommandMenuItemManifest,
  FrontComponentManifest,
} from './frontComponentManifestType';
import type { IndexManifest } from './indexManifestType';
import type { LogicFunctionManifest } from './logicFunctionManifestType';
import type { NavigationMenuItemManifest } from './navigationMenuItemManifestType';
import type { ObjectManifest } from './objectManifestType';
import type {
  PageLayoutManifest,
  PageLayoutTabManifest,
  StandalonePageLayoutWidgetManifest,
} from './pageLayoutManifestType';
import type { PermissionFlagManifest } from './permissionFlagManifestType';
import type { RoleManifest } from './roleManifestType';
import type { SettingsMenuItemManifest } from './settingsMenuItemManifestType';
import type { SkillManifest } from './skillManifestType';
import type { TimelineActivityTypeManifest } from './timelineActivityTypeManifestType';
import type {
  StandaloneViewFieldManifest,
  ViewManifest,
} from './viewManifestType';
import type { WorkflowManifest } from './workflowManifestType';

export type TranslationsManifest = Partial<
  Record<AppLocale, Record<string, string>>
>;

export type Manifest = {
  workflows?: WorkflowManifest[];
  application: ApplicationManifest;
  objects: ObjectManifest[];
  fields: FieldManifest[];
  indexes?: IndexManifest[];
  logicFunctions: LogicFunctionManifest[];
  frontComponents: FrontComponentManifest[];
  permissionFlags: PermissionFlagManifest[];
  roles: RoleManifest[];
  skills: SkillManifest[];
  agents: AgentManifest[];
  connectionProviders?: ConnectionProviderManifest[];
  publicAssets: AssetManifest[];
  views: ViewManifest[];
  viewFields: StandaloneViewFieldManifest[];
  navigationMenuItems: NavigationMenuItemManifest[];
  pageLayouts: PageLayoutManifest[];
  pageLayoutTabs: PageLayoutTabManifest[];
  pageLayoutWidgets: StandalonePageLayoutWidgetManifest[];
  commandMenuItems: CommandMenuItemManifest[];
  timelineActivityTypes: TimelineActivityTypeManifest[];
  settingsMenuItems: SettingsMenuItemManifest[];
  translations?: TranslationsManifest;
};
