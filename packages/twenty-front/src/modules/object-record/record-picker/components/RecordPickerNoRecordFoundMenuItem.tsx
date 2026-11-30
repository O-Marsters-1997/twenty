import { useLingui } from '@lingui/react/macro';
import { ListItem } from 'twenty-ui/primitives/navigation';

export const RecordPickerNoRecordFoundMenuItem = () => {
  const { t } = useLingui();
  return <ListItem disabled>{t`No records found`}</ListItem>;
};
