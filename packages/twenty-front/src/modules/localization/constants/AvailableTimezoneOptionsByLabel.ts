import { IANA_TIME_ZONES } from 'twenty-shared/constants';
import type { SelectOption } from 'twenty-ui/primitives/input';
import { formatTimeZoneLabel } from '@/localization/utils/formatTimeZoneLabel';

const { AVAILABLE_TIME_ZONE_OPTIONS_BY_LABEL } = {
  AVAILABLE_TIME_ZONE_OPTIONS_BY_LABEL: IANA_TIME_ZONES.reduce<
    Record<string, SelectOption>
  >((result, ianaTimeZone) => {
    if (
      formatTimeZoneLabel(ianaTimeZone).slice(11).includes('GMT') ||
      formatTimeZoneLabel(ianaTimeZone).slice(11).includes('UTC') ||
      formatTimeZoneLabel(ianaTimeZone).slice(11).includes('UCT') ||
      formatTimeZoneLabel(ianaTimeZone) in result
    ) {
      return result;
    }

    return {
      ...result,
      [formatTimeZoneLabel(ianaTimeZone)]: {
        label: formatTimeZoneLabel(ianaTimeZone),
        value: ianaTimeZone,
      },
    };
  }, {}),
};

export { AVAILABLE_TIME_ZONE_OPTIONS_BY_LABEL };
