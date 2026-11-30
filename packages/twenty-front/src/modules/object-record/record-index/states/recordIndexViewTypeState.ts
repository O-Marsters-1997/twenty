import { createAtomComponentState } from '@/ui/utilities/state/jotai/utils/createAtomComponentState';
import { ViewComponentInstanceContext } from '@/views/states/contexts/ViewComponentInstanceContext';
import type { ViewType } from '@/views/types/ViewType';

export const recordIndexViewTypeState = createAtomComponentState<
  ViewType | undefined
>({
  key: 'recordIndexViewTypeState',
  defaultValue: undefined,
  componentInstanceContext: ViewComponentInstanceContext,
});
