import { FieldMetadataType } from 'twenty-shared/types';
import type { FieldMetadataItem } from '@/object-metadata/types/FieldMetadataItem';
import { hasJunctionConfig } from './hasJunctionConfig';

export const isConfiguredJunctionRelationField = (
  fieldMetadataItem: Pick<FieldMetadataItem, 'type' | 'settings'>,
): boolean =>
  fieldMetadataItem.type === FieldMetadataType.RELATION &&
  hasJunctionConfig(fieldMetadataItem.settings);
