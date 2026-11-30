import { t } from '@lingui/core/macro';
import type { SettingsRoleObjectPermissionKey } from '@/settings/roles/role-permissions/objects-permissions/constants/SettingsRoleObjectPermissionIconConfig';

export const objectPermissionKeyToHumanReadable = (
  objectPermissionKey: SettingsRoleObjectPermissionKey,
) => {
  const permissionAction: Record<SettingsRoleObjectPermissionKey, string> = {
    canReadObjectRecords: t`see`,
    canUpdateObjectRecords: t`update`,
    canSoftDeleteObjectRecords: t`delete`,
    canDestroyObjectRecords: t`destroy`,
  };

  return permissionAction[objectPermissionKey];
};
