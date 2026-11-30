import { isDefined } from 'twenty-shared/utils';
import type { FieldMetadataItem } from '@/object-metadata/types/FieldMetadataItem';

export const fieldMetadataItemHasMorphRelations = (
  fieldMetadataItem: Pick<FieldMetadataItem, 'morphRelations'>,
) => {
  const morphRelations = fieldMetadataItem?.morphRelations;
  return isDefined(morphRelations) && morphRelations.length > 0;
};
