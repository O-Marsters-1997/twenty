import { useMemo } from 'react';
import { useObjectMetadataItem } from '@/object-metadata/hooks/useObjectMetadataItem';
import { doesFieldMetadataItemMatchFieldMetadataId } from '@/object-metadata/utils/doesFieldMetadataItemMatchFieldMetadataId';
import { useTargetRecord } from '@/ui/layout/contexts/useTargetRecord';

export const useResolveFieldMetadataIdFromNameOrId = (
  fieldMetadataIdOrName: string,
): string | undefined => {
  const targetRecord = useTargetRecord();

  const { objectMetadataItem } = useObjectMetadataItem({
    objectNameSingular: targetRecord.targetObjectNameSingular,
  });

  // Only one field per morph group is served, so a sibling id resolves to its group's field.
  return useMemo(
    () =>
      objectMetadataItem.fields.find(
        (field) =>
          field.name === fieldMetadataIdOrName ||
          doesFieldMetadataItemMatchFieldMetadataId({
            fieldMetadataItem: field,
            fieldMetadataId: fieldMetadataIdOrName,
          }),
      )?.id,
    [objectMetadataItem.fields, fieldMetadataIdOrName],
  );
};
