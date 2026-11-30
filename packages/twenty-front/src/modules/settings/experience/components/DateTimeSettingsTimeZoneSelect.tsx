import { t } from '@lingui/core/macro';
import type { SelectOption } from 'twenty-ui/primitives/input';
import { AVAILABLE_TIMEZONE_OPTIONS } from '@/localization/constants/AvailableTimezoneOptions';
import { detectTimeZone } from '@/localization/utils/detection/detectTimeZone';
import { findAvailableTimeZoneOption } from '@/localization/utils/findAvailableTimeZoneOption';
import { Select } from '@/ui/input/components/Select';

type DateTimeSettingsTimeZoneSelectProps = {
  value?: string;
  onChange: (nextValue: string) => void;
};

export const DateTimeSettingsTimeZoneSelect = ({
  value = detectTimeZone(),
  onChange,
}: DateTimeSettingsTimeZoneSelectProps) => {
  const systemTimeZone = detectTimeZone();

  const systemTimeZoneOption = findAvailableTimeZoneOption(systemTimeZone);

  return (
    <Select
      dropdownId="datetime-settings-time-zone"
      label={t`Time zone`}
      dropdownWidth={480}
      fullWidth
      value={value}
      pinnedOption={{
        label: t`System settings`,
        value: 'system',
        contextualText: systemTimeZoneOption?.label,
      }}
      options={AVAILABLE_TIMEZONE_OPTIONS as SelectOption<string>[]}
      onChange={onChange}
      withSearchInput
    />
  );
};
