import { DialogComponentInstanceContext } from '@/ui/layout/dialog/contexts/DialogComponentInstanceContext';
import { createAtomComponentState } from '@/ui/utilities/state/jotai/utils/createAtomComponentState';

export const isDialogOpenedComponentState = createAtomComponentState<boolean>({
  key: 'isDialogOpenedComponentState',
  defaultValue: false,
  componentInstanceContext: DialogComponentInstanceContext,
});
