import type { FieldDefinition } from '@/object-record/record-field/ui/types/FieldDefinition';
import type {
  FieldMetadata,
  FieldRatingMetadata,
} from '@/object-record/record-field/ui/types/FieldMetadata';
import { FieldMetadataType } from '~/generated-metadata/graphql';

export const isFieldRating = (
  field: Pick<FieldDefinition<FieldMetadata>, 'type'>,
): field is FieldDefinition<FieldRatingMetadata> =>
  field.type === FieldMetadataType.RATING;
