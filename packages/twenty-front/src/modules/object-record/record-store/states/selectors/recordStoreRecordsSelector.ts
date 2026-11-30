import { isDefined } from 'twenty-shared/utils';
import { recordStoreFamilyState } from '@/object-record/record-store/states/recordStoreFamilyState';
import type { ObjectRecord } from '@/object-record/types/ObjectRecord';
import { createAtomFamilySelector } from '@/ui/utilities/state/jotai/utils/createAtomFamilySelector';

type RecordStoreRecordsFamilyKey = {
  recordIds: string[];
};

export const recordStoreRecordsSelector = createAtomFamilySelector<
  ObjectRecord[],
  RecordStoreRecordsFamilyKey
>({
  key: 'recordStoreRecordsSelector',
  get:
    ({ recordIds }: RecordStoreRecordsFamilyKey) =>
    ({ get }) =>
      recordIds
        .map((recordId) => get(recordStoreFamilyState, recordId))
        .filter(isDefined),
});
