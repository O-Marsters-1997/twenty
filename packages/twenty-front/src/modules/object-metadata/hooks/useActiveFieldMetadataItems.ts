import { useMemo } from 'react';
import { isDefined } from 'twenty-shared/utils';
import type { EnrichedObjectMetadataItem } from '@/object-metadata/types/EnrichedObjectMetadataItem';
import { dedupeMorphRelationFieldMetadataItems } from '@/object-metadata/utils/dedupeMorphRelationFieldMetadataItems';
import { isActiveFieldMetadataItem } from '@/object-metadata/utils/isActiveFieldMetadataItem';

export const useActiveFieldMetadataItems = ({
  objectMetadataItem,
}: {
  objectMetadataItem: EnrichedObjectMetadataItem;
}) => {
  const activeFieldMetadataItems = useMemo(
    () =>
      isDefined(objectMetadataItem)
        ? dedupeMorphRelationFieldMetadataItems(
            objectMetadataItem.readableFields.filter(
              (fieldMetadata) =>
                isActiveFieldMetadataItem({ fieldMetadata }) ||
                fieldMetadata.id ===
                  objectMetadataItem.labelIdentifierFieldMetadataId,
            ),
          )
        : [],
    [objectMetadataItem],
  );

  return { activeFieldMetadataItems };
};
