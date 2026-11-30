import { isDefined } from 'twenty-shared/utils';
import type { FieldMetadataItem } from '@/object-metadata/types/FieldMetadataItem';
import { isManyToOneRelationField } from '@/object-metadata/utils/isManyToOneRelationField';

export const canAddRecordGroupForFieldMetadataItem = (
  fieldMetadataItem?: FieldMetadataItem,
): fieldMetadataItem is FieldMetadataItem =>
  isDefined(fieldMetadataItem) &&
  isManyToOneRelationField(fieldMetadataItem) &&
  isDefined(fieldMetadataItem.relation?.targetObjectMetadata?.nameSingular);
