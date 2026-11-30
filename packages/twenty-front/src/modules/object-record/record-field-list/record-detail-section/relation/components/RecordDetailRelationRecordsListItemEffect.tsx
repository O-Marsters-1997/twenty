import { useEffect } from 'react';
import { isDefined } from 'twenty-shared/utils';
import { useFindOneRecord } from '@/object-record/hooks/useFindOneRecord';
import { useUpsertRecordsInStore } from '@/object-record/record-store/hooks/useUpsertRecordsInStore';

type RecordDetailRelationRecordsListItemEffectProps = {
  relationRecordId: string;
  relationObjectMetadataNameSingular: string;
};

export const RecordDetailRelationRecordsListItemEffect = ({
  relationRecordId,
  relationObjectMetadataNameSingular,
}: RecordDetailRelationRecordsListItemEffectProps) => {
  const { record } = useFindOneRecord({
    objectNameSingular: relationObjectMetadataNameSingular,
    objectRecordId: relationRecordId,
  });

  const { upsertRecordsInStore } = useUpsertRecordsInStore();

  useEffect(() => {
    if (isDefined(record)) {
      upsertRecordsInStore({ partialRecords: [record] });
    }
  }, [record, upsertRecordsInStore]);

  return null;
};
