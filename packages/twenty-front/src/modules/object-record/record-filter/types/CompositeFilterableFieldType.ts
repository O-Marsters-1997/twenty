import type { FilterableFieldType } from 'twenty-shared/types';
import type { CompositeFieldType } from '@/settings/data-model/types/CompositeFieldType';

export type CompositeFilterableFieldType = FilterableFieldType &
  CompositeFieldType;
