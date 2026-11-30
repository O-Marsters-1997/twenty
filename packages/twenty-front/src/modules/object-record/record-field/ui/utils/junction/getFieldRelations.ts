import { isDefined } from 'twenty-shared/utils';
import type { FieldMetadataItem } from '@/object-metadata/types/FieldMetadataItem';

export const getFieldRelations = (
  fieldMetadataItem: Pick<FieldMetadataItem, 'relation' | 'morphRelations'>,
) => [
  ...(isDefined(fieldMetadataItem.relation)
    ? [fieldMetadataItem.relation]
    : []),
  ...(fieldMetadataItem.morphRelations ?? []),
];
