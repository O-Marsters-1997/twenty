import { z } from 'zod';
import { fieldMetadataCurrencyFormat } from '@/object-record/record-field/ui/types/FieldMetadata';

export const currencyFieldSettingsSchema = z.object({
  format: z.enum(fieldMetadataCurrencyFormat),
  decimals: z.number().int().min(0).max(5).optional(),
});
