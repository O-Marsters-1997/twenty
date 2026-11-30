import { isRecordFilterValueValid } from 'twenty-shared/utils';
import type { RecordFilter } from '@/object-record/record-filter/types/RecordFilter';

export const isRecordFilterConsideredEmpty = (
  recordFilter: RecordFilter,
): boolean => {
  return !isRecordFilterValueValid(recordFilter);
};
