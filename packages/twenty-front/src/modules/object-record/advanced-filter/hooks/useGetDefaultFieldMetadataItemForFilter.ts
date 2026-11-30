import { useStore } from 'jotai';
import { useCallback } from 'react';
import { availableFieldMetadataItemsForFilterFamilySelector } from '@/object-metadata/states/availableFieldMetadataItemsForFilterFamilySelector';
import type { EnrichedObjectMetadataItem } from '@/object-metadata/types/EnrichedObjectMetadataItem';
import type { FieldMetadataItem } from '@/object-metadata/types/FieldMetadataItem';

export const useGetDefaultFieldMetadataItemForFilter = () => {
  const store = useStore();
  const getDefaultFieldMetadataItemForFilter = useCallback(
    (objectMetadataItem: EnrichedObjectMetadataItem) => {
      const availableFieldMetadataItemsForFilter = store.get(
        availableFieldMetadataItemsForFilterFamilySelector.selectorFamily({
          objectMetadataItemId: objectMetadataItem.id,
        }),
      );

      const fieldMetadataItemForLabelIdentifier =
        availableFieldMetadataItemsForFilter.find(
          (fieldMetadataItem) =>
            fieldMetadataItem.id ===
            objectMetadataItem?.labelIdentifierFieldMetadataId,
        );

      const firstFieldMetadataItem =
        availableFieldMetadataItemsForFilter?.[0] as
          | FieldMetadataItem
          | undefined;

      const defaultFieldMetadataItemForFilter =
        fieldMetadataItemForLabelIdentifier ?? firstFieldMetadataItem;

      return { defaultFieldMetadataItemForFilter };
    },
    [store],
  );

  return {
    getDefaultFieldMetadataItemForFilter,
  };
};
