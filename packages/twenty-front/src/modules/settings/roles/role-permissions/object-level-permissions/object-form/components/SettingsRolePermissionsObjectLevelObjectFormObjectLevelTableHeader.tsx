import { t } from '@lingui/core/macro';
import { TableHeader } from '@/ui/layout/table/components/TableHeader';
import { TableRow } from '@/ui/layout/table/components/TableRow';

export const SettingsRolePermissionsObjectLevelObjectFormObjectLevelTableHeader =
  () => (
    <TableRow gridAutoColumns="1fr 48px">
      <TableHeader>{t`Name`}</TableHeader>
      <TableHeader aria-label={t`Actions`}></TableHeader>
    </TableRow>
  );
