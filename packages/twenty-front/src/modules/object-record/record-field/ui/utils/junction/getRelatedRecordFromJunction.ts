import { safeGetNestedProperty } from 'twenty-shared/utils';
import { isObjectWithId } from '@/object-record/record-field/ui/utils/junction/isObjectWithId';
import type { ObjectRecord } from '@/object-record/types/ObjectRecord';

export const getRelatedRecordFromJunction = ({
  junctionRecord,
  relationFieldName,
}: {
  junctionRecord: object;
  relationFieldName: string;
}): ObjectRecord | undefined => {
  const relatedRecord = safeGetNestedProperty(
    junctionRecord,
    relationFieldName,
  );

  return isObjectWithId(relatedRecord) ? relatedRecord : undefined;
};
