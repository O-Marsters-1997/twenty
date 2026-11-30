import { format, isValid } from 'date-fns';
import { isDefined } from 'twenty-shared/utils';
import { useDateTimeFormat } from '@/localization/hooks/useDateTimeFormat';
import { getDateTimeFormatStringFoDatePickerInputMask } from '~/utils/date-utils';

export const useParseJSDateToIMaskDateTimeInputString = () => {
  const { dateFormat, timeFormat } = useDateTimeFormat();

  const parseJSDateToDateTimeInputString = (date: Date) => {
    if (!isDefined(date) || !isValid(date)) {
      return '';
    }

    const parsingFormat = getDateTimeFormatStringFoDatePickerInputMask({
      dateFormat,
      timeFormat,
    });

    return format(date, parsingFormat);
  };

  return {
    parseJSDateToDateTimeInputString,
  };
};
