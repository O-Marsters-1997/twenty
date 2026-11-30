import type { Equal, Expect } from '@/testing';
import type {
  FIELD_METADATA_TYPES_WITHOUT_DEFAULT_VALUE,
  FieldMetadataDefaultValueMapping,
} from '@/types/FieldMetadataDefaultValue';
import type { FieldMetadataType } from '@/types/FieldMetadataType';

type ClassifiedFieldMetadataType =
  | keyof FieldMetadataDefaultValueMapping
  | (typeof FIELD_METADATA_TYPES_WITHOUT_DEFAULT_VALUE)[number];

type Unclassified = Exclude<FieldMetadataType, ClassifiedFieldMetadataType>;
type ExtraClassified = Exclude<ClassifiedFieldMetadataType, FieldMetadataType>;

type Assertions = [
  Expect<Equal<Unclassified, never>>,
  Expect<Equal<ExtraClassified, never>>,
];
