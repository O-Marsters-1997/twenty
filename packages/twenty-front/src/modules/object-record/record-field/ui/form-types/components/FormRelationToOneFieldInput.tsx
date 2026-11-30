import { isObject } from '@sniptt/guards';
import { isDefined } from 'twenty-shared/utils';
import type { JsonValue } from 'type-fest';
import { FormSingleRecordPicker } from '@/object-record/record-field/ui/form-types/components/FormSingleRecordPicker';
import type {
  FieldRelationToOneValue,
  FieldRelationValue,
} from '@/object-record/record-field/ui/types/FieldMetadata';
import type { VariablePickerComponent } from '@/ui/input/types/VariablePickerComponent';

export type FormRelationToOneFieldInputProps = {
  label?: string;
  objectNameSingular?: string;
  defaultValue?: FieldRelationValue<FieldRelationToOneValue> | string | null;
  onChange: (value: JsonValue) => void;
  onClear?: () => void;
  readonly?: boolean;
  VariablePicker?: VariablePickerComponent;
};

const isFieldRelationToOneValue = (
  value: FormRelationToOneFieldInputProps['defaultValue'],
): value is FieldRelationValue<FieldRelationToOneValue> => {
  return isObject(value) && isDefined(value?.id);
};

export const FormRelationToOneFieldInput = ({
  label,
  objectNameSingular,
  onChange,
  onClear,
  defaultValue,
  readonly,
  VariablePicker,
}: FormRelationToOneFieldInputProps) => {
  return (
    isDefined(objectNameSingular) && (
      <FormSingleRecordPicker
        label={label}
        defaultValue={
          isFieldRelationToOneValue(defaultValue)
            ? defaultValue?.id
            : defaultValue
        }
        onChange={onChange}
        onClear={onClear}
        objectNameSingulars={[objectNameSingular]}
        disabled={readonly}
        VariablePicker={VariablePicker}
      />
    )
  );
};
