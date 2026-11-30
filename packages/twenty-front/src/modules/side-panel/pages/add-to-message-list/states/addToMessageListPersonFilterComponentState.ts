import type { RecordGqlOperationFilter } from 'twenty-shared/types';
import { SidePanelPageComponentInstanceContext } from '@/side-panel/states/contexts/SidePanelPageComponentInstanceContext';
import { createAtomComponentState } from '@/ui/utilities/state/jotai/utils/createAtomComponentState';

export const addToMessageListPersonFilterComponentState =
  createAtomComponentState<RecordGqlOperationFilter>({
    key: 'side-panel/add-to-message-list-person-filter',
    defaultValue: {},
    componentInstanceContext: SidePanelPageComponentInstanceContext,
  });
