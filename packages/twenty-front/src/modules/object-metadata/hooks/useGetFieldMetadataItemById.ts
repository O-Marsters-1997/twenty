import { useStore } from 'jotai';
import { useCallback } from 'react';
import { objectMetadataItemsSelector } from '@/object-metadata/states/objectMetadataItemsSelector';
import type { EnrichedObjectMetadataItem } from '@/object-metadata/types/EnrichedObjectMetadataItem';
import type { FieldMetadataItem } from '@/object-metadata/types/FieldMetadataItem';
import { getFieldMetadataItemByIdOrThrow } from '@/object-metadata/utils/getFieldMetadataItemByIdOrThrow';

type GetFieldMetadataItemByIdOrThrowResult = {
  fieldMetadataItem: FieldMetadataItem;
  objectMetadataItem: EnrichedObjectMetadataItem;
};

export const useGetFieldMetadataItemByIdOrThrow = () => {
  const store = useStore();
  const getFieldMetadataItemByIdOrThrowCallback = useCallback(
    (fieldMetadataId: string): GetFieldMetadataItemByIdOrThrowResult => {
      const objectMetadataItems = store.get(objectMetadataItemsSelector.atom);

      return getFieldMetadataItemByIdOrThrow({
        fieldMetadataId,
        objectMetadataItems,
      });
    },
    [store],
  );

  return {
    getFieldMetadataItemByIdOrThrow: getFieldMetadataItemByIdOrThrowCallback,
  };
};
