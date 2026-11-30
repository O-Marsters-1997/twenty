import type { RecordGroupDefinition } from '@/object-record/record-group/types/RecordGroupDefinition';
import { createAtomFamilyState } from '@/ui/utilities/state/jotai/utils/createAtomFamilyState';

export const recordGroupDefinitionFamilyState = createAtomFamilyState<
  RecordGroupDefinition | undefined,
  RecordGroupDefinition['id']
>({
  key: 'recordGroupDefinitionFamilyState',
  defaultValue: undefined,
});
