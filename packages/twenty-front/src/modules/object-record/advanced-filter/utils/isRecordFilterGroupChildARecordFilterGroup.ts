import type { RecordFilter } from '@/object-record/record-filter/types/RecordFilter';
import type { RecordFilterGroup } from '@/object-record/record-filter-group/types/RecordFilterGroup';

export const isRecordFilterGroupChildARecordFilterGroup = (
  child: RecordFilter | RecordFilterGroup,
): child is RecordFilterGroup => {
  return ('logicalOperator' satisfies keyof RecordFilterGroup) in child;
};
