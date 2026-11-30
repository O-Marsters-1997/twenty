import { isDefined } from 'twenty-shared/utils';
import type { EnrichedObjectMetadataItem } from '@/object-metadata/types/EnrichedObjectMetadataItem';
import type { FieldMetadataItem } from '@/object-metadata/types/FieldMetadataItem';
import { getTargetObjectMetadataIdsFromField } from './getTargetObjectMetadataIdsFromField';

export const getSearchableObjectMetadataItems = (
  targetFields: FieldMetadataItem[],
  objectMetadataItems: EnrichedObjectMetadataItem[],
): EnrichedObjectMetadataItem[] => {
  const targetObjectIds = targetFields.flatMap(
    getTargetObjectMetadataIdsFromField,
  );
  const uniqueTargetObjectIds = [...new Set(targetObjectIds)];

  return uniqueTargetObjectIds
    .map((id) => objectMetadataItems.find((item) => item.id === id))
    .filter(isDefined);
};
