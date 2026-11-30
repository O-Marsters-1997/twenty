import type { FieldDefinition } from '@/object-record/record-field/ui/types/FieldDefinition';
import type {
  FieldMetadata,
  FieldNumberMetadata,
} from '@/object-record/record-field/ui/types/FieldMetadata';
import { FieldMetadataType } from '~/generated-metadata/graphql';

export const isFieldNumber = (
  field: Pick<FieldDefinition<FieldMetadata>, 'type'>,
): field is FieldDefinition<FieldNumberMetadata> =>
  field.type === FieldMetadataType.NUMBER;
