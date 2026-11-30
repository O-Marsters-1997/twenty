import { isDefined } from 'twenty-shared/utils';
import type { EnrichedObjectMetadataItem } from '@/object-metadata/types/EnrichedObjectMetadataItem';
import type { FieldMetadataItem } from '@/object-metadata/types/FieldMetadataItem';

type GetMockFieldMetadataItemOrThrowProps = {
  objectMetadataItem: EnrichedObjectMetadataItem;
  fieldName: string;
};

export const getMockFieldMetadataItemOrThrow = ({
  objectMetadataItem,
  fieldName,
}: GetMockFieldMetadataItemOrThrowProps): FieldMetadataItem => {
  const fieldMetadataItem = objectMetadataItem.fields.find(
    (field) => field.name === fieldName,
  );

  if (!isDefined(fieldMetadataItem)) {
    throw new Error(`Field metadata item with name ${fieldName} not found`);
  }

  return fieldMetadataItem;
};
