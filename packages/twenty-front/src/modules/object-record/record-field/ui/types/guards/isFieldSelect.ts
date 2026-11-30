import type { FieldDefinition } from '@/object-record/record-field/ui/types/FieldDefinition';
import type {
  FieldMetadata,
  FieldSelectMetadata,
} from '@/object-record/record-field/ui/types/FieldMetadata';
import { FieldMetadataType } from '~/generated-metadata/graphql';

export const isFieldSelect = (
  field: Pick<FieldDefinition<FieldMetadata>, 'type'>,
): field is FieldDefinition<FieldSelectMetadata> =>
  field.type === FieldMetadataType.SELECT;
