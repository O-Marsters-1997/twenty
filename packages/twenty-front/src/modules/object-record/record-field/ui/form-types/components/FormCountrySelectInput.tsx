import { t } from '@lingui/core/macro';
import { useMemo } from 'react';
import { IconCircleOff, type IconComponentProps } from 'twenty-ui/icon';
import type { SelectOption } from 'twenty-ui/primitives/input';
import { FormSelectFieldInput } from '@/object-record/record-field/ui/form-types/components/FormSelectFieldInput';
import { useCountries } from '@/ui/input/components/internal/hooks/useCountries';
import type { VariablePickerComponent } from '@/ui/input/types/VariablePickerComponent';

export const FormCountrySelectInput = ({
  selectedCountryName,
  onChange,
  label,
  readonly = false,
  VariablePicker,
}: {
  selectedCountryName: string;
  onChange: (country: string) => void;
  label?: string;
  readonly?: boolean;
  VariablePicker?: VariablePickerComponent;
}) => {
  const countries = useCountries();

  const options: SelectOption[] = useMemo(() => {
    const countryList = countries.map<SelectOption>(
      ({ countryName, Flag }) => ({
        label: countryName,
        value: countryName,
        Icon: (props: IconComponentProps) =>
          Flag({ width: props.size, height: props.size }),
      }),
    );
    return [
      {
        label: t`No country`,
        value: '',
        Icon: IconCircleOff,
      },
      ...countryList,
    ];
  }, [countries]);

  const onCountryChange = (country: string | null) => {
    if (readonly) {
      return;
    }

    if (country === null) {
      onChange('');
    } else {
      onChange(country);
    }
  };

  return (
    <FormSelectFieldInput
      label={label}
      onChange={onCountryChange}
      options={options}
      defaultValue={selectedCountryName}
      readonly={readonly}
      VariablePicker={VariablePicker}
    />
  );
};
