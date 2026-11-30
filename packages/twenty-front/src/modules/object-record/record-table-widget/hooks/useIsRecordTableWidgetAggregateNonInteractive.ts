import { useContext } from 'react';
import { isDefined } from 'twenty-shared/utils';
import { RecordTableWidgetContext } from '@/object-record/record-table-widget/contexts/RecordTableWidgetContext';

export const useIsRecordTableWidgetAggregateNonInteractive = ():
  | boolean
  | undefined => {
  const recordTableWidgetContext = useContext(RecordTableWidgetContext);

  if (!isDefined(recordTableWidgetContext)) {
    return undefined;
  }

  return !recordTableWidgetContext.isPageLayoutInEditMode;
};
