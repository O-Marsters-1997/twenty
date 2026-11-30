import type { FieldDefinition } from '@/object-record/record-field/ui/types/FieldDefinition';
import type {
  FieldMetadata,
  FieldTsVectorMetadata,
} from '@/object-record/record-field/ui/types/FieldMetadata';

import { FieldMetadataType } from '~/generated-metadata/graphql';

export const isFieldTsVector = (
  field: Pick<FieldDefinition<FieldMetadata>, 'type'>,
): field is FieldDefinition<FieldTsVectorMetadata> =>
  field.type === FieldMetadataType.TS_VECTOR;
