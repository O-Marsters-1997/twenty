import { isDefined } from 'twenty-shared/utils';
import type { FieldMetadataItem } from '@/object-metadata/types/FieldMetadataItem';

export const getTargetObjectMetadataIdsFromField = (
  field: FieldMetadataItem,
): string[] => {
  if (isDefined(field.morphRelations) && field.morphRelations.length > 0) {
    return field.morphRelations
      .map((morphRelation) => morphRelation.targetObjectMetadata.id)
      .filter(isDefined);
  }

  const targetId = field.relation?.targetObjectMetadata.id;
  return targetId ? [targetId] : [];
};
