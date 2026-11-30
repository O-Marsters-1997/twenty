import { v4 } from 'uuid';
import type { OutputSchemaField } from '@/ai/types/OutputSchemaField';

export const createDefaultOutputSchemaField = (): OutputSchemaField => ({
  id: v4(),
  name: '',
  description: '',
  type: 'string',
});
