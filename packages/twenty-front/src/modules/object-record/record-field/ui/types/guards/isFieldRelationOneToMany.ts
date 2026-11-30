import type { FieldDefinition } from '@/object-record/record-field/ui/types/FieldDefinition';
import type {
  FieldMetadata,
  FieldRelationMetadata,
} from '@/object-record/record-field/ui/types/FieldMetadata';
import { isFieldRelation } from '@/object-record/record-field/ui/types/guards/isFieldRelation';
import { RelationType } from '~/generated-metadata/graphql';

export const isFieldRelationOneToMany = (
  field: Pick<FieldDefinition<FieldMetadata>, 'type' | 'metadata'>,
): field is FieldDefinition<FieldRelationMetadata> =>
  isFieldRelation(field) &&
  field.metadata.relationType === RelationType.ONE_TO_MANY;
