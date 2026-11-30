import { DEFAULT_SETTINGS_DRAFT_ROLE } from '@/settings/roles/constants/DefaultSettingsDraftRole';
import type { RoleWithPartialMembers } from '@/settings/roles/types/RoleWithPartialMembers';
import { createAtomFamilyState } from '@/ui/utilities/state/jotai/utils/createAtomFamilyState';

export const settingsDraftRoleFamilyState = createAtomFamilyState<
  RoleWithPartialMembers,
  string
>({
  key: 'settingsDraftRoleFamilyState',
  scope: 'routed-flow',
  defaultValue: DEFAULT_SETTINGS_DRAFT_ROLE,
});
