import { useContext } from 'react';
import type { IconComponent } from 'twenty-ui/icon';
import { FieldContext } from '@/object-record/record-field/ui/contexts/FieldContext';
import { getFieldButtonIcon } from '@/object-record/record-field/ui/utils/getFieldButtonIcon';

export const useGetButtonIcon = (): IconComponent | undefined => {
  const { fieldDefinition } = useContext(FieldContext);

  return getFieldButtonIcon(fieldDefinition);
};
