import { useContext } from 'react';
import { isDefined } from 'twenty-shared/utils';
import { RecordGroupContext } from '@/object-record/record-group/states/context/RecordGroupContext';

export const useCurrentRecordGroupId = (): string => {
  const context = useContext(RecordGroupContext);

  if (!isDefined(context)) {
    throw new Error(
      'useCurrentRecordGroupId must be used within a RecordGroupContextProvider.',
    );
  }

  if (!context.recordGroupId) {
    throw new Error(
      'RecordGroupContext is malformed. recordGroupId is missing.',
    );
  }

  return context.recordGroupId;
};
